/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { handleLive } from './handle-live';
import { handlePicture } from './handle-picture';
import { handleRelay } from './handle-relay';
import type { LiveRequest } from './live.type';

const handleLiveRequest = (ctx: LobbyContext, ref: MemberRef, message: LiveRequest): Promise<Failure | null> => {
  switch (message.type) {
    case 'live.send':
      return handleLive(ctx, ref, message);
    case 'picture.send':
      return handlePicture(ctx, ref, message);
    case 'relay.send':
      return handleRelay(ctx, ref, message);
  }
};

export { handleLiveRequest };
