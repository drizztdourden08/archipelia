/* @layer core @kind types */

type LobbySeekClaim = { seeker: string; hider: string; at: number; place?: string; answer?: boolean };

type LobbySeekCommit = { member: string; commitment: string; done?: boolean };

type LobbySeekReveal = { member: string; place: string; x?: number; y?: number };

type LobbyPlaceMode = 'commit' | 'seal';

type LobbyRound = {
  number: number;
  placeMode?: LobbyPlaceMode;
  hiderMoves?: boolean;
  findRange?: number;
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
