/* @layer protocol @kind logic */
import { checkClientVersion } from '../../version/check-client-version';
import { PROTOCOL_NAME, SUPPORTED_PROTOCOL_VERSIONS } from '../../protocol/protocol.constants';
import type { ClientInfo } from '../../messages/hello.type';
import { JOIN_TEXT } from './join.constants';
import type { LobbyLink } from './join.type';
import { joinStop } from './join-stop';

const checkLobby = async (link: LobbyLink, code: string, client: ClientInfo, ap?: string) => {
  const reply = await link.request({ type: 'lobby.info', protocol: { name: PROTOCOL_NAME, versions: SUPPORTED_PROTOCOL_VERSIONS }, lobby: { code } });
  if (reply.type === 'error') throw joinStop('failed', reply.message);
  if (reply.type !== 'lobby.info.reply') throw joinStop('failed', JOIN_TEXT.noReply);
  const { lobby } = reply;
  const mismatch = ap === undefined ? null : checkClientVersion(lobby.engine.ap, { client, archipelago: { version: ap } });
  if (mismatch) throw joinStop('failed', mismatch.message);
  if (!lobby.joinable) throw joinStop('failed', JOIN_TEXT.notJoinable);
  if (!lobby.allowUnlisted) throw joinStop('failed', JOIN_TEXT.listedOnly);
  return { lobbyName: lobby.name, ap: lobby.engine.ap };
};

export { checkLobby };
