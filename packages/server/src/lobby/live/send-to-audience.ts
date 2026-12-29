/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { liveReceivers } from './live-receivers';
import type { Audience } from './live.type';

const sendToAudience = (ctx: LobbyContext, lobby: Lobby, audience: Audience, message: PlayServerMessage): void => {
  for (const memberId of liveReceivers(ctx, lobby, audience)) ctx.hub.send({ lobbyId: lobby.id, memberId }, message);
};

export { sendToAudience };
