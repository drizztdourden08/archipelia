/* @layer core @kind logic */
import type { Failure, RelayMessage, RelaySend } from '@drizztdourden08/archipelia-lobby-protocol';
import { RELAY_CAPABILITY, RELAY_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { NO_SUCH_PLAYER } from './live.constants';
import { liveSender } from './live-sender';
import { sendToAudience } from './send-to-audience';

const handleRelay = async (ctx: LobbyContext, ref: MemberRef, { to, data }: RelaySend): Promise<Failure | null> => {
  const sender = await liveSender(ctx, ref);
  if (!sender.ok) return sender.failure;
  const lobby = sender.value;
  if (to !== undefined && (to === ref.memberId || !lobby.members.some((member) => member.id === to))) return NO_SUCH_PLAYER;
  const bytes = Buffer.byteLength(data, 'base64');
  if (bytes > RELAY_MAX_BYTES || !ctx.live.spend(ref, bytes, ctx.now())) return null;
  const target = to === undefined ? {} : { to };
  const message: RelayMessage = { type: 'relay.message', from: ref.memberId, data, ...target };
  sendToAudience(ctx, lobby, { capability: RELAY_CAPABILITY, except: ref.memberId, ...target }, message);
  return null;
};

export { handleRelay };
