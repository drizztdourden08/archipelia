/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { appendEvent } from './append-event';
import { setKeeper } from './set-keeper';
import type { TableRequest } from './table.type';

const handleTable = (ctx: LobbyContext, ref: MemberRef, message: TableRequest): Promise<Failure | null> => {
  switch (message.type) {
    case 'event.append':
      return appendEvent(ctx, ref, message);
    case 'table.keeper':
      return setKeeper(ctx, ref, message);
  }
};

export { handleTable };
