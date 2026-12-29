/* @layer core @kind types */

type LobbySeekClaim = { seeker: string; hider: string; at: number; place?: string; answer?: boolean };

type LobbySeekCommit = { member: string; commitment: string };

type LobbySeekReveal = { member: string; place: string };

type LobbyPlaceMode = 'commit' | 'seal';

type LobbyRound = {
  number: number;
  placeMode?: LobbyPlaceMode;
  hiders: string[];
  seekers: string[];
  startedAt: number;
  hideEndsAt: number;
  seekEndsAt?: number;
  revealFrom?: number;
  closedAt?: number;
  commits: LobbySeekCommit[];
  claims: LobbySeekClaim[];
  reveals: LobbySeekReveal[];
};

type LobbySeekScore = { member: string; points: number };

type LobbySeek = { round?: LobbyRound; scores: LobbySeekScore[] };

export type { LobbyPlaceMode, LobbyRound, LobbySeek, LobbySeekClaim, LobbySeekCommit, LobbySeekReveal, LobbySeekScore };
