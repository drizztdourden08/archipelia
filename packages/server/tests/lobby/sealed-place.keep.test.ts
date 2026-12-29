/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { startSeek, stateUntil } from './seek-kit';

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
    cid.client.send({ type: 'seek.found', seq: 3, round: 1, hider: bob.id, place: 'cellar' });
    expect(await cid.client.next('place.found')).toEqual({ type: 'place.found', round: 1, hider: bob.id, place: 'cellar' });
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
