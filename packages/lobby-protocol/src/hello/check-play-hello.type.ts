/* @layer protocol @kind types */
import type { GameRef } from '../messages/setup.type';
import type { LobbyKind } from '../protocol/play.type';

type PlayHelloLobby = LobbyKind & { game?: GameRef };

export type { PlayHelloLobby };
