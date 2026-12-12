/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { createReachQueue } from '../../src/tracker/create-reach-queue';
import { trackerArgs } from '../../src/tracker/tracker-args';
import { TRACKER_SCRIPT } from '../../src/tracker/tracker-script.constants';
import { trackerMessageOf } from '../../src/tracker/tracker-message-of';

const noTable = () => undefined;

describe('tracker worker', { tags: ['critical'] }, () => {
  test('reads only marked lines that carry a known message', () => {
    expect(trackerMessageOf('@tracker {"type":"reach","id":1,"reach":[]}')).toEqual({ type: 'reach', id: 1, reach: [] });
    expect(trackerMessageOf('@tracker {"type":"table","table":{"slots":[],"locations":[]}}')?.type).toBe('table');
    expect(trackerMessageOf('@tracker {"type":"other"}')).toBeNull();
    expect(trackerMessageOf('@tracker {broken')).toBeNull();
    expect(trackerMessageOf('Generating for 2 players')).toBeNull();
  });

  test('regenerates only when it has a seed and players', () => {
    expect(trackerArgs('t.py', { zip: 'a.zip', onTable: noTable })).toEqual(['t.py', '--zip', 'a.zip']);
    const args = trackerArgs('t.py', { zip: 'a.zip', onTable: noTable, regenerate: { playersDir: 'p', seed: '7', spoiler: 3, skipBalancing: true } });
    expect(args).toEqual(['t.py', '--zip', 'a.zip', '--players', 'p', '--seed', '7', '--spoiler', '3', '--skip-balancing']);
  });

  test('K1 I-244 hands the host options to the engine and never opens a window', () => {
    const regenerate = { playersDir: 'p', seed: '7', spoiler: 0 as const, options: { 'a_options.exe': 'C:\\a.exe' } };
    expect(trackerArgs('t.py', { zip: 'a.zip', onTable: noTable, regenerate }).slice(-2)).toEqual(['--options', '{"a_options.exe":"C:\\\\a.exe"}']);
    expect(TRACKER_SCRIPT).toContain('host_settings.no_gui = True');
  });

  test('answers each reach request by its id and fails the rest on exit', async () => {
    const queue = createReachQueue();
    const sent: string[] = [];
    const first = queue.ask([{ slot: 1, ids: [5] }], (text) => sent.push(text));
    const second = queue.ask([], (text) => sent.push(text));
    expect(JSON.parse(sent[0] ?? '')).toEqual({ id: 1, checked: [{ slot: 1, ids: [5] }] });
    queue.answer({ type: 'reach', id: 1, reach: [{ slot: 1, ids: [6] }] });
    await expect(first).resolves.toEqual([{ slot: 1, ids: [6] }]);
    queue.failAll(new Error('gone'));
    await expect(second).rejects.toThrow('gone');
  });
});
