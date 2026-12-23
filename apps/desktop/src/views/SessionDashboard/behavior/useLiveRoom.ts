/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { setPlayers } from '@archipelia/model';
import type { Session } from '@archipelia/model';
import type { HostLogLine } from '@archipelia/hosts';
import { checksFromLog, clientCountsFromLog, hintsFromLog, IDLE_ROOM, playerRows, presenceOf, roomPlayersOf, targetKey, watchTarget } from '@archipelia/sessions/live-room';
import type { ConsoleRoom } from './console-room.type';
import { knownChecks } from './known-checks';
import { trackerCheckedOf } from './tracker-checked-of';
import { useSavedChecks } from './useSavedChecks';
import { holdLiveRoom } from './hold-live-room';
import { appApi } from '../../../ipc/app-api';
import { useLiveRoomStore } from '../../../stores/useLiveRoomStore';
import type { LiveConnection } from '../SessionDashboard.type';

const useLiveRoom = (session: Session | null, lines: readonly HostLogLine[]) => {
  const sessionId = session?.id ?? null;
  const snapshot = useLiveRoomStore((state) => (sessionId === null ? undefined : state.rooms[sessionId])) ?? IDLE_ROOM;
  const { phase, error, players, names: gameNames, statuses, watched, hints, retryAt, attempt, attempts, retrying, passwordNeed } = snapshot;
  const retry = useCallback(() => { if (sessionId !== null) void appApi().liveRoomRetry(sessionId); }, [sessionId]);
  const givePassword = useCallback((password: string) => { if (sessionId !== null) void appApi().liveRoomGivePassword(sessionId, password); }, [sessionId]);
  const saved = useSavedChecks(session);
  const target = useMemo(() => (session ? watchTarget(session) : null), [session]);
  const targetRef = useRef(target);
  targetRef.current = target;
  const key = targetKey(target);

  useEffect(() => (targetRef.current ? holdLiveRoom(targetRef.current) : undefined), [key]);

  const planned = session?.snapshot.players;
  const names = useMemo(() => setPlayers(planned ?? []).map((player) => player.name), [planned]);
  const texts = useMemo(() => lines.map((line) => line.text), [lines]);
  const logChecks = useMemo(() => checksFromLog(texts, names), [texts, names]);
  const online = useMemo(() => presenceOf(texts, names), [texts, names]);
  const clients = useMemo(() => clientCountsFromLog(texts), [texts]);
  const live = phase === 'live' && players.length > 0;
  const room: ConsoleRoom = useMemo(() => ({ players: live ? players : [], names: live ? gameNames : {} }), [live, players, gameNames]);
  const rows = useMemo(
    () => {
      const seats = live ? players : roomPlayersOf(planned ?? []);
      return playerRows({ players: seats, statuses: live ? statuses : {}, watched: live ? watched : [], logChecks: knownChecks(logChecks, seats, saved), online, clients });
    },
    [live, players, planned, statuses, watched, logChecks, saved, online, clients],
  );

  const checked = useMemo(() => (live ? trackerCheckedOf(watched) : saved.map(({ slot, ids }) => ({ slot, ids }))), [live, watched, saved]);

  const logHints = useMemo(() => (phase === 'live' ? [] : hintsFromLog(texts)), [phase, texts]);

  const connection: LiveConnection = useMemo(
    () => ({ phase, error, retryAt, attempt, attempts, retrying, onRetry: retry }),
    [phase, error, retryAt, attempt, attempts, retrying, retry],
  );

  return { checked, connection, givePassword, hints: phase === 'live' ? hints : logHints, passwordNeed, phase, players: rows, room };
};

export { useLiveRoom };
