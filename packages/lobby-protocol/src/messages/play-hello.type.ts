/* @layer protocol @kind types */
import type { LobbyKind, PlayUploadKind } from '../protocol/play.type';
import type { BuildRule } from '../protocol/proof.type';
import type { ClientInfo, LobbyRef, ProtocolOffer, SlotEntry, WorldEntry } from './hello.type';
import type { IdentityKey } from './proof.type';
import type { GameRef, LobbySetup } from './setup.type';
import type { UploadBegin } from './upload.type';

type PlayHello = {
  type: 'hello';
  seq?: number;
  protocol: ProtocolOffer;
  lobby: LobbyRef;
  resume?: string | null;
  host?: string;
  client: ClientInfo;
  player: { displayName: string };
  seat?: string;
  game?: GameRef;
  buildCode: string;
  identity?: IdentityKey;
  capabilities: string[];
  archipelago?: { version: string };
  worlds?: WorldEntry[];
  slots?: SlotEntry[];
};

type AccessAnswer = { password?: string };

type LobbyOpen = {
  type: 'lobby.open';
  seq?: number;
  protocol: ProtocolOffer;
  lobby: LobbyKind & { name: string; listed?: boolean; builds?: BuildRule };
  setup: LobbySetup;
  access: AccessAnswer;
};

type LobbyOpenReply = {
  type: 'lobby.open.reply';
  re?: number;
  protocol: { name: string; version: number };
  lobby: { code: string; joinToken: string; hostToken: string };
};

type PlayUploadBegin = Omit<UploadBegin, 'kind'> & { kind: PlayUploadKind };

export type { AccessAnswer, LobbyOpen, LobbyOpenReply, PlayHello, PlayUploadBegin };
