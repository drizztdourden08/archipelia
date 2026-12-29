/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import { handleLiveRequest } from '../live/handle-live-request';
import { isLiveRequest } from '../live/is-live-request';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { handleRace } from '../race/handle-race';
import { handleSeek } from '../seek/handle-seek';
import { isSeekRequest } from '../seek/is-seek-request';
import { handleTable } from '../table/handle-table';
import { isTableRequest } from '../table/is-table-request';
import type { PlayRequest } from './protocol.type';

const handlePlay = (ctx: LobbyContext, ref: MemberRef, message: PlayRequest): Promise<Failure | null> => {
  if (isLiveRequest(message)) return handleLiveRequest(ctx, ref, message);
  if (isSeekRequest(message)) return handleSeek(ctx, ref, message);
  if (isTableRequest(message)) return handleTable(ctx, ref, message);
  return handleRace(ctx, ref, message);
};

export { handlePlay };
