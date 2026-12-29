/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { LIVE_FRAMES_PER_SECOND, PICTURE_BASE64_MAX, PLACE_CHANGE_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import { dataOf, settled, startSeek, stateUntil } from './seek-kit';

describe('I-266 pictures and live frames', { tags: ['critical'] }, () => {
  test('a picture reaches every other member and one sent too soon is dropped', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob']);
    const [host, ann, bob] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob')] as const;
    host.client.send({ type: 'picture.send', seq: 2, mime: 'image/png', data: dataOf('first'), width: 2, height: 2 });
    host.client.send({ type: 'picture.send', seq: 3, mime: 'image/png', data: dataOf('second') });
    expect(() => host.client.send({ type: 'picture.send', seq: 4, mime: 'image/png', data: 'A'.repeat(PICTURE_BASE64_MAX + 4) })).toThrow();
    await settled(host, 5);
    advance(1000);
    host.client.send({ type: 'picture.send', seq: 6, mime: 'image/webp', data: dataOf('third') });
    for (const guest of [ann, bob]) {
      expect(await guest.client.next('picture.show')).toMatchObject({ from: host.id, mime: 'image/png', data: dataOf('first'), width: 2, height: 2 });
      expect(await guest.client.next('picture.show')).toMatchObject({ from: host.id, mime: 'image/webp', data: dataOf('third') });
    }
    ann.client.send({ type: 'picture.send', seq: 2, mime: 'image/jpeg', data: dataOf('from Ann') });
    expect(await host.client.next('picture.show')).toMatchObject({ from: ann.id, data: dataOf('from Ann') });
    await stop();
  });

  test('a picture that decodes past the byte limit is dropped without using up the interval', async () => {
    const { playerOf, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'picture.send', seq: 2, mime: 'image/png', data: 'A'.repeat(PICTURE_BASE64_MAX) });
    host.client.send({ type: 'picture.send', seq: 3, mime: 'image/png', data: dataOf('small') });
    expect(await ann.client.next('picture.show')).toMatchObject({ from: host.id, data: dataOf('small') });
    await stop();
  });
});

describe('I-266 live frames in a round', { tags: ['critical'] }, () => {
  test('frames reach only the roles allowed to see them during a round', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob', 'Cid']);
    const [host, ann, bob, cid] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob'), playerOf('Cid')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id, bob.id], hideMs: 60000 });
    await stateUntil(cid.client, (state) => state.phase === 'hiding');

    cid.client.send({ type: 'live.send', seq: 2, data: dataOf('cid 1') });
    expect(await host.client.next('live.frame')).toMatchObject({ from: cid.id, data: dataOf('cid 1') });
    ann.client.send({ type: 'live.send', seq: 2, data: dataOf('ann 1') });
    await settled(ann, 3);
    bob.client.send({ type: 'live.send', seq: 2, data: dataOf('bob 1') });
    expect(await ann.client.next('live.frame')).toMatchObject({ from: bob.id, data: dataOf('bob 1') });

    advance(60000);
    host.client.send({ type: 'live.send', seq: 3, data: dataOf('host 1'), place: 'attic' });
    await settled(host, 4);
    ann.client.send({ type: 'live.send', seq: 4, data: dataOf('ann 2'), place: 'attic' });
    await settled(ann, 5);
    cid.client.send({ type: 'live.send', seq: 3, data: dataOf('cid 2') });
    expect(await host.client.next('live.frame')).toMatchObject({ from: ann.id, data: dataOf('ann 2'), place: 'attic' });
    expect(await host.client.next('live.frame')).toMatchObject({ from: cid.id, data: dataOf('cid 2') });
    await settled(cid, 4);
    host.client.send({ type: 'live.send', seq: 5, data: dataOf('host 2') });
    expect(await cid.client.next('live.frame')).toMatchObject({ from: host.id, data: dataOf('host 2') });
    ann.client.send({ type: 'live.send', seq: 6, data: dataOf('ann 3') });
    expect([(await bob.client.next('live.frame')).data, (await bob.client.next('live.frame')).data]).toEqual([dataOf('ann 1'), dataOf('ann 3')]);
    await stop();
  });

  test('a changed place sent too soon in a round is dropped', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann'], [{ name: 'hidersSeeSeekers', value: true }]);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [host.id], hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    host.client.send({ type: 'live.send', seq: 3, data: dataOf('host here'), place: 'attic' });
    await settled(host, 4);
    ann.client.send({ type: 'live.send', seq: 2, data: dataOf('first'), place: 'attic' });
    ann.client.send({ type: 'live.send', seq: 3, data: dataOf('too soon'), place: 'cellar' });
    ann.client.send({ type: 'live.send', seq: 4, data: dataOf('same'), place: 'attic' });
    await settled(ann, 5);
    advance(PLACE_CHANGE_MIN_INTERVAL_MS);
    ann.client.send({ type: 'live.send', seq: 6, data: dataOf('moved') });
    const got = [await host.client.next('live.frame'), await host.client.next('live.frame'), await host.client.next('live.frame')];
    expect(got.map((frame) => frame.data)).toEqual([dataOf('first'), dataOf('same'), dataOf('moved')]);
    await stop();
  });
});

describe('I-266 live frames outside a round', { tags: ['critical'] }, () => {
  test('outside a round every member gets the frames, at most the rate a second', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    const burst = Array.from({ length: LIVE_FRAMES_PER_SECOND + 1 }, (_, index) => dataOf(`frame ${index}`));
    burst.forEach((data, index) => ann.client.send({ type: 'live.send', seq: index + 2, data }));
    await settled(ann, 100);
    advance(1000);
    ann.client.send({ type: 'live.send', seq: 101, data: dataOf('later') });
    const got: string[] = [];
    for (let index = 0; index <= LIVE_FRAMES_PER_SECOND; index += 1) got.push((await host.client.next('live.frame')).data);
    expect(got).toEqual([...burst.slice(0, LIVE_FRAMES_PER_SECOND), dataOf('later')]);
    await stop();
  });
});
