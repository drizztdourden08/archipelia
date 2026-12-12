/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { setPlayers } from '@archipelia/model';
import type { Session } from '@archipelia/model';
import type { HostLogLine } from '@archipelia/hosts';
import { checksFromLog, clientCountsFromLog, hintsFromLog, playerRows, presenceOf, roomPasswordNeed, roomPlayersOf, scopedTo, targetKey, watchTarget } from '@archipelia/sessions/live-room';
import type { ConsoleRoom } from './console-room.type';
import { holdLiveRoom } from './hold-live-room';
import { IDLE } from '../../../stores/live-room-store.constants';
import { useLiveRoomStore } from '../../../stores/useLiveRoomStore';
import type { LiveConnection } from '../SessionDashboard.type';

const useLiveRoom = (session: Session | null, lines: readonly HostLogLine[]) => {
  const store = useLiveRoomStore();
  const sessionId = session?.id ?? null;
  const { phase, error, players, names: gameNames, statuses, watched, hints, connect, retry, retryAt, attempt, attempts, retrying } = scopedTo(store, sessionId, { ...store, ...IDLE });
  const passwordNeed = roomPasswordNeed(store, sessionId);
  const target = useMemo(() => (session ? watchTarget(session) : null), [session]);
  const targetRef = useRef(target);
  targetRef.current = target;
  const key = targetKey(target);

  useEffect(() => (targetRef.current ? holdLiveRoom(targetRef.current) : undefined), [key]);

  const submitPassword = useCallback((password: string) => {
    if (targetRef.current) void connect(targetRef.current, password);
  }, [connect]);

  const planned = session?.snapshot.players;
  const names = useMemo(() => setPlayers(planned ?? []).map((player) => player.name), [planned]);
  const texts = useMemo(() => lines.map((line) => line.text), [lines]);
  const logChecks = useMemo(() => checksFromLog(texts, names), [texts, names]);
  const online = useMemo(() => presenceOf(texts, names), [texts, names]);
  const clients = useMemo(() => clientCountsFromLog(texts), [texts]);
  const live = phase === 'live' && players.length > 0;
  const room: ConsoleRoom = useMemo(() => ({ players: live ? players : [], names: live ? gameNames : {} }), [live, players, gameNames]);
  const rows = useMemo(
    () => playerRows({ players: live ? players : roomPlayersOf(planned ?? []), statuses: live ? statuses : {}, watched: live ? watched : [], logChecks, online, clients }),
    [live, players, planned, statuses, watched, logChecks, online, clients],
  );

  const logHints = useMemo(() => (phase === 'live' ? [] : hintsFromLog(texts)), [phase, texts]);

  const connection: LiveConnection = useMemo(
    () => ({ phase, error, retryAt, attempt, attempts, retrying, onPassword: submitPassword, onRetry: retry }),
    [phase, error, retryAt, attempt, attempts, retrying, submitPassword, retry],
  );

  return { connection, hints: phase === 'live' ? hints : logHints, passwordNeed, phase, players: rows, room, watched: live ? watched : IDLE.watched };
};

export { useLiveRoom };
