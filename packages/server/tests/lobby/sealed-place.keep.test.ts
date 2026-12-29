/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { CLAIM_MIN_INTERVAL_MS } from '@drizztdourden08/archipelia-lobby-protocol';
import { settled, startSeek, stateUntil } from './seek-kit';

const SEAL = [{ name: 'placeMode', value: 'seal' }];

describe('I-266 sealed places', { tags: ['critical'] }, () => {
  test('the server judges each find by the sealed place and tells only the finder', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob', 'Cid'], SEAL);
    const [host, ann, bob, cid] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob'), playerOf('Cid')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id, bob.id], hideMs: 60000, seekMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    ann.client.send({ type: 'place.commit', seq: 2, round: 1, commitment: 'a'.repeat(64) });
    expect(await ann.client.next('error')).toMatchObject({ code: 'round-phase', re: 2 });
    ann.client.send({ type: 'place.seal', seq: 3, round: 1, place: 'attic' });
    bob.client.send({ type: 'place.seal', seq: 2, round: 1, place: 'cellar' });
    expect(JSON.stringify(await stateUntil(cid.client, (state) => state.committed.length === 2))).not.toContain('attic');

    advance(60000);
    cid.client.send({ type: 'seek.found', seq: 2, round: 1, hider: ann.id, place: 'garden' });
    await stateUntil(cid.client, (state) => state.claims.some((claim) => claim.seeker === cid.id && claim.state === 'denied'));
    host.client.send({ type: 'seek.found', seq: 3, round: 1, hider: ann.id, place: 'attic' });
    expect(await host.client.next('place.found')).toEqual({ type: 'place.found', round: 1, hider: ann.id, place: 'attic' });
    advance(CLAIM_MIN_INTERVAL_MS);
    cid.client.send({ type: 'seek.found', seq: 3, round: 1, hider: bob.id, place: 'cellar' });
    expect(await cid.client.next('place.found')).toEqual({ type: 'place.found', round: 1, hider: bob.id, place: 'cellar' });
    await stop();
  });

  test('hiding ends early when every hider is done and a confirmed claim survives a wrong one', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob'], SEAL);
    const [host, ann, bob] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id], hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    ann.client.send({ type: 'place.seal', seq: 2, round: 1, place: 'attic', done: true });
    await stateUntil(host.client, (state) => state.phase === 'seeking');
    host.client.send({ type: 'seek.found', seq: 3, round: 1, hider: ann.id, place: 'attic' });
    await stateUntil(host.client, (state) => state.claims.some((claim) => claim.state === 'confirmed'));
    host.client.send({ type: 'seek.found', seq: 4, round: 1, hider: ann.id, place: 'garden' });
    expect(await host.client.next('error')).toMatchObject({ code: 'too-soon', re: 4 });
    advance(CLAIM_MIN_INTERVAL_MS);
    host.client.send({ type: 'seek.found', seq: 5, round: 1, hider: ann.id, place: 'garden' });
    await settled(host, 6);
    bob.client.send({ type: 'seek.found', seq: 2, round: 1, hider: ann.id, place: 'attic' });
    expect((await ann.client.next('round.results')).finds.map((find) => find.seeker)).toEqual([host.id, bob.id]);
    await stop();
  });

  test('a moving hider is found only within the find range', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann'], [...SEAL, { name: 'hiderMoves', value: true }, { name: 'findRange', value: 2 }]);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id], hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    ann.client.send({ type: 'place.seal', seq: 2, round: 1, place: 'attic', x: 1, y: 1, done: true });
    await stateUntil(ann.client, (state) => state.phase === 'seeking');
    ann.client.send({ type: 'place.seal', seq: 3, round: 1, place: 'cellar', x: 10, y: 10 });
    await settled(ann, 4);
    host.client.send({ type: 'seek.found', seq: 3, round: 1, hider: ann.id, place: 'cellar', x: 13, y: 10 });
    await stateUntil(host.client, (state) => state.claims.some((claim) => claim.state === 'denied'));
    advance(CLAIM_MIN_INTERVAL_MS);
    host.client.send({ type: 'seek.found', seq: 4, round: 1, hider: ann.id, place: 'cellar' });
    await stateUntil(host.client, (state) => state.claims.some((claim) => claim.state === 'denied'));
    advance(CLAIM_MIN_INTERVAL_MS);
    host.client.send({ type: 'seek.found', seq: 5, round: 1, hider: ann.id, place: 'cellar', x: 12, y: 8 });
    expect(await host.client.next('place.found')).toMatchObject({ hider: ann.id, place: 'cellar' });
    await stop();
  });

  test('a commitment lobby refuses a sealed place', async () => {
    const { playerOf, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    host.client.send({ type: 'place.seal', seq: 3, round: 1, place: 'roof' });
    expect(await host.client.next('error')).toMatchObject({ code: 'round-phase', re: 3 });
    await stop();
  });
});
