/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { CLAIM_MIN_INTERVAL_MS, placeCommitmentOf } from '@drizztdourden08/archipelia-lobby-protocol';
import { hasClaim, startSeek, stateUntil } from './seek-kit';

const ANN_SALT = 'ann-salt-0123456789';
const BOB_SALT = 'bob-salt-0123456789';

describe('I-266 a hide and seek round on a self room', { tags: ['critical'] }, () => {
  test('two hiders commit, one seeker claims, reveals are checked and the score is kept', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob']);
    const [host, ann, bob] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id, bob.id], hideMs: 60000, seekMs: 60000 });
    expect(await stateUntil(ann.client, (state) => state.phase === 'hiding')).toMatchObject({ round: 1, hiders: [ann.id, bob.id], seekers: [host.id] });

    ann.client.send({ type: 'place.commit', seq: 2, round: 1, commitment: await placeCommitmentOf({ round: 1, member: ann.id, place: 'attic', salt: ANN_SALT }) });
    bob.client.send({ type: 'place.commit', seq: 2, round: 1, commitment: await placeCommitmentOf({ round: 1, member: bob.id, place: 'cellar', salt: BOB_SALT }) });
    const committed = await stateUntil(host.client, (state) => state.committed.length === 2);
    expect(JSON.stringify(committed)).not.toContain('attic');

    advance(60000);
    host.client.send({ type: 'seek.found', seq: 3, round: 1, hider: ann.id, place: 'attic' });
    await stateUntil(host.client, (state) => state.claims.length === 1);
    advance(CLAIM_MIN_INTERVAL_MS);
    host.client.send({ type: 'seek.found', seq: 4, round: 1, hider: bob.id, place: 'garden' });
    await stateUntil(bob.client, (state) => state.phase === 'revealing');
    bob.client.send({ type: 'seek.answer', seq: 3, round: 1, seeker: host.id, found: false });
    await stateUntil(host.client, hasClaim('denied', { hider: bob.id }));

    ann.client.send({ type: 'place.reveal', seq: 3, round: 1, place: 'attic', salt: 'wrong-salt-0123456789' });
    expect(await ann.client.next('error')).toMatchObject({ code: 'reveal-mismatch', re: 3 });
    ann.client.send({ type: 'place.reveal', seq: 4, round: 1, place: 'attic', salt: ANN_SALT });
    bob.client.send({ type: 'place.reveal', seq: 4, round: 1, place: 'cellar', salt: BOB_SALT });

    const results = await host.client.next('round.results');
    expect(results.hiders.map((row) => [row.displayName, row.verdict, row.place])).toEqual([['Ann', 'revealed', 'attic'], ['Bob', 'revealed', 'cellar']]);
    expect(results.finds.map((find) => [find.seeker, find.hider, find.by])).toEqual([[host.id, ann.id, 'reveal']]);
    expect(results.points.map((row) => [row.displayName, row.round, row.total])).toEqual([['Ann', 0, 0], ['Bob', 1, 1], ['Host', 1, 1]]);
    expect(await bob.client.next('round.results')).toEqual(results);
    await stop();
  });
});

describe('I-266 turns and hider answers on a self room', { tags: ['critical'] }, () => {
  test('refuses moves out of turn, takes a hider answer and rotates the hider', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    ann.client.send({ type: 'round.begin', seq: 2, hideMs: 1000 });
    expect((await ann.client.next('error')).code).toBe('not-host');
    host.client.send({ type: 'round.begin', seq: 2, hideMs: 60000 });
    expect(await stateUntil(ann.client, (state) => state.phase === 'hiding')).toMatchObject({ hiders: [host.id], seekers: [ann.id] });
    ann.client.send({ type: 'place.commit', seq: 3, round: 1, commitment: 'a'.repeat(64) });
    expect((await ann.client.next('error')).code).toBe('round-phase');
    ann.client.send({ type: 'seek.found', seq: 4, round: 1, hider: host.id });
    expect((await ann.client.next('error')).code).toBe('round-phase');

    host.client.send({ type: 'place.commit', seq: 3, round: 1, commitment: await placeCommitmentOf({ round: 1, member: host.id, place: 'roof', salt: ANN_SALT }) });
    await stateUntil(ann.client, (state) => state.committed.includes(host.id));
    advance(60000);
    ann.client.send({ type: 'seek.found', seq: 5, round: 1, hider: host.id });
    await stateUntil(host.client, (state) => state.phase === 'revealing');
    host.client.send({ type: 'seek.answer', seq: 4, round: 1, seeker: ann.id, found: true });
    host.client.send({ type: 'place.reveal', seq: 5, round: 1, place: 'roof', salt: ANN_SALT });
    const results = await ann.client.next('round.results');
    expect(results.finds.map((find) => [find.seeker, find.hider, find.by])).toEqual([[ann.id, host.id, 'hider']]);
    expect(results.points.map((row) => [row.displayName, row.round, row.total])).toEqual([['Host', 0, 0], ['Ann', 1, 1]]);

    host.client.send({ type: 'round.begin', seq: 6, hideMs: 60000 });
    expect(await stateUntil(host.client, (state) => state.round === 2)).toMatchObject({ hiders: [ann.id], seekers: [host.id] });
    await stop();
  });
});

describe('I-266 ending a round early or with a seeker gone', { tags: ['critical'] }, () => {
  test('round.end while hiding closes the round and a hider without a place is absent', async () => {
    const { playerOf, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id], hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    host.client.send({ type: 'round.end', seq: 3 });
    expect((await ann.client.next('round.results')).hiders.map((row) => row.verdict)).toEqual(['absent']);
    await stop();
  });

  test('a seeker who leaves does not hold the round', async () => {
    const { playerOf, advance, stop } = await startSeek(['Ann', 'Bob'], [{ name: 'placeMode', value: 'seal' }]);
    const [host, ann, bob] = [playerOf('Host'), playerOf('Ann'), playerOf('Bob')] as const;
    host.client.send({ type: 'round.begin', seq: 2, hiders: [ann.id], hideMs: 60000 });
    await stateUntil(ann.client, (state) => state.phase === 'hiding');
    ann.client.send({ type: 'place.seal', seq: 2, round: 1, place: 'attic' });
    await stateUntil(host.client, (state) => state.committed.length === 1);
    advance(60000);
    host.client.send({ type: 'seek.found', seq: 3, round: 1, hider: ann.id, place: 'attic' });
    await stateUntil(ann.client, (state) => state.claims.length === 1);
    bob.client.send({ type: 'leave', seq: 2 });
    expect((await ann.client.next('round.results')).finds.map((find) => find.seeker)).toEqual([host.id]);
    await stop();
  });
});
