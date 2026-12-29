/* @layer core @kind types */
type LobbyRacerState = 'waiting' | 'ready' | 'running' | 'paused' | 'finished' | 'forfeit' | 'removed';

type LobbyStandingsVisibility = 'all' | 'finished' | 'end';

type LobbyRace = { lateJoin: boolean; visibility: LobbyStandingsVisibility; startAt?: number; countdownMs?: number; endedAt?: number };

type LobbyRacer = {
  state: LobbyRacerState;
  progress?: { values: number[]; text?: string };
  timeMs?: number;
  runHash?: string;
  reportedAt?: number;
  arrivedAt?: number;
};

type LobbyIdentity = { publicKey: string; nonce: string; state: 'pending' | 'verified' | 'failed'; counter: number };

export type { LobbyIdentity, LobbyRace, LobbyRacer, LobbyRacerState, LobbyStandingsVisibility };
