/* @layer protocol @kind types */
import type { LobbyKind, PlayLobbyPhase } from '../protocol/play.type';
import type { BuildOutcome, BuildRule, IdentityState } from '../protocol/proof.type';
import type { BrowsedLobby, LobbyBrowseReply } from './browse.type';
import type { IdentityChallenge } from './proof.type';
import type { EngineRef, LobbyInfoReply, LobbyState, StateMember, Welcome } from './server.type';
import type { GameRef, SharedSetup } from './setup.type';

type PlayFacts = LobbyKind & { game?: string; gameVersion?: string };

type PlayLobbyInfo = Omit<LobbyInfoReply['lobby'], 'engine' | 'phase'> &
  PlayFacts & { engine?: EngineRef; phase: PlayLobbyPhase };

type PlayLobbyInfoReply = Omit<LobbyInfoReply, 'lobby'> & { lobby: PlayLobbyInfo };

type PlayBrowsedLobby = Omit<BrowsedLobby, 'engine'> & PlayFacts & { engine?: EngineRef };

type PlayLobbyBrowseReply = Omit<LobbyBrowseReply, 'lobbies'> & { lobbies: PlayBrowsedLobby[] };

type PlayWelcomeLobby = Omit<Welcome['lobby'], 'engine' | 'phase'> &
  LobbyKind & { engine?: EngineRef; phase: PlayLobbyPhase };

type PlayWelcome = Omit<Welcome, 'lobby' | 'member'> & {
  lobby: PlayWelcomeLobby;
  identity?: IdentityChallenge;
  member: Welcome['member'] & { host: boolean };
};

type PlayStateMember = StateMember & {
  host: boolean;
  buildCode: string;
  game?: GameRef;
  identity?: IdentityState;
  build?: BuildOutcome;
  away?: true;
};

type PlayLobbyState = Omit<LobbyState, 'phase' | 'engine' | 'members'> &
  LobbyKind & { phase: PlayLobbyPhase; engine?: EngineRef; members: PlayStateMember[]; lateJoin?: boolean; builds?: BuildRule };

type LobbySetupMessage = { type: 'lobby.setup'; setup: SharedSetup };

type PlayLobbyProgress = { type: 'lobby.progress'; phase: PlayLobbyPhase; step: string; fraction: number };

export type {
  LobbySetupMessage,
  PlayBrowsedLobby,
  PlayLobbyBrowseReply,
  PlayLobbyInfo,
  PlayLobbyInfoReply,
  PlayLobbyProgress,
  PlayLobbyState,
  PlayStateMember,
  PlayWelcome,
  PlayWelcomeLobby,
};
