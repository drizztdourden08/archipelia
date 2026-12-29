/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { startSeek } from './seek-kit';

describe('I-266 the event table', { tags: ['critical'] }, () => {
  test('numbers events in one order, refuses a keeper kind from anyone else and replays the table to a late joiner', async () => {
    const { playerOf, enter, stop } = await startSeek(['Ann']);
    const [host, ann] = [playerOf('Host'), playerOf('Ann')] as const;
    host.client.send({ type: 'event.append', seq: 2, kind: 'score', body: { points: 1 } });
    for (const player of [host, ann]) expect(await player.client.next('event.entry')).toMatchObject({ number: 1, from: host.id, kind: 'score', body: { points: 1 } });

    ann.client.send({ type: 'event.append', seq: 2, kind: 'score', body: { points: 9 } });
    expect(await ann.client.next('error')).toMatchObject({ code: 'not-keeper', re: 2 });

    host.client.send({ type: 'table.keeper', seq: 3, kinds: ['score'] });
    expect(await ann.client.next('table.state')).toMatchObject({ keeper: host.id, kinds: ['score'], count: 1 });
    ann.client.send({ type: 'event.append', seq: 3, kind: 'chat', body: 'found the attic' });
    ann.client.send({ type: 'event.append', seq: 4, kind: 'score', body: { points: 9 } });
    expect(await ann.client.next('error')).toMatchObject({ code: 'not-keeper', re: 4 });
    host.client.send({ type: 'event.append', seq: 4, kind: 'score', body: { points: 2 } });
    const numbers = [await host.client.next('event.entry'), await host.client.next('event.entry')].map((entry) => [entry.number, entry.kind, entry.from]);
    expect(numbers).toEqual([[2, 'chat', ann.id], [3, 'score', host.id]]);

    const late = await enter('Bob');
    expect(await late.client.next('table.state')).toMatchObject({ keeper: host.id, kinds: ['score'], count: 3 });
    const replay = await late.client.next('event.table');
    expect(replay.done).toBe(true);
    expect(replay.entries.map((entry) => [entry.number, entry.kind, entry.body])).toEqual([[1, 'score', { points: 1 }], [2, 'chat', 'found the attic'], [3, 'score', { points: 2 }]]);
    await stop();
  });
});
