/* @layer core @kind logic */
import type { Failure, PictureSend, PictureShow } from '@drizztdourden08/archipelia-lobby-protocol';
import { PICTURE_CAPABILITY, PICTURE_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { liveReceivers } from './live-receivers';
import { liveSender } from './live-sender';

const handlePicture = async (ctx: LobbyContext, ref: MemberRef, { mime, data, width, height }: PictureSend): Promise<Failure | null> => {
  const sender = await liveSender(ctx, ref);
  if (!sender.ok) return sender.failure;
  const lobby = sender.value;
  const now = ctx.now();
  if (Buffer.byteLength(data, 'base64') > PICTURE_MAX_BYTES || !ctx.live.picture(ref, now)) return null;
  const sides = { ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }) };
  const show: PictureShow = { type: 'picture.show', from: ref.memberId, at: now, mime, data, ...sides };
  for (const memberId of liveReceivers(ctx, lobby, ref.memberId, PICTURE_CAPABILITY)) ctx.hub.send({ lobbyId: lobby.id, memberId }, show);
  return null;
};

export { handlePicture };
