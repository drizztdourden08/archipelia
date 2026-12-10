/* @layer tests @kind test */
import { afterEach, describe, expect, test } from 'vitest';
import type { HostLogLine } from '@archipelia/hosts';
import { startLobbyRig } from '../../src/testing';
import { toolsOf } from './admin-calls-kit';

const stops: (() => Promise<void>)[] = [];

afterEach(async () => {
  await Promise.all(stops.splice(0).map((stop) => stop()));
});

const start = async () => {
  const history: HostLogLine[] = Array.from({ length: 250 }, (_, at) => ({ at, text: `line ${at}` }));
  const watchers = new Set<(sessionId: string, line: HostLogLine) => void>();
  const rig = await startLobbyRig(toolsOf({
    roomLog: {
      lines: () => Promise.resolve(history),
      watch: (listener) => {
        watchers.add(listener);
        return () => watchers.delete(listener);
      },
    },
  }));
  stops.push(rig.stop);
  const lobby = await rig.service.create({ name: 'Friday', engine: { id: 'e', ap: '0.6.8', python: '3.12.0' } });
  Object.assign((await rig.service.get(lobby.id)) ?? {}, { sessionId: 's1' });
  const say = (sessionId: string, text: string) => watchers.forEach((watcher) => watcher(sessionId, { at: 9, text }));
  return { rig, lobbyId: lobby.id, watchers, say };
};

describe('I-210 log.follow streams the room log of a lobby', { tags: ['critical'] }, () => {
  test('replies with the last 200 lines, then pushes each new line until unfollow', async () => {
    const { rig, lobbyId, say, watchers } = await start();
    const { lines } = (await rig.call('log.follow', { lobbyId })) as { lines: { at: number; line: string }[] };
    expect(lines).toHaveLength(200);
    expect(lines[0]).toEqual({ at: 50, line: 'line 50' });
    say('other', 'not this room');
    say('s1', '/players done');
    expect(rig.events).toEqual([{ type: 'log.line', lobbyId, line: '/players done', at: 9 }]);
    await rig.call('log.unfollow', { lobbyId });
    expect(watchers.size).toBe(0);
  });

  test('following again replaces the first follow, closing the session stops it, and a lobby with no room is refused', async () => {
    const { rig, lobbyId, watchers } = await start();
    await rig.call('log.follow', { lobbyId });
    await rig.call('log.follow', { lobbyId });
    expect(watchers.size).toBe(1);
    await expect(rig.call('log.follow', { lobbyId: 'missing' })).rejects.toThrow('no room log');
    await rig.stop();
    expect(watchers.size).toBe(0);
  });
});
