/* @layer core @kind logic */
import type { Failure, TableKeeper } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENTS_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { sendToAudience } from '../live/send-to-audience';
import { NOT_HOST } from '../race/race.constants';
import { BAD_KEEPER } from './table.constants';
import { tableSender } from './table-sender';
import { tableState } from './table-state';

const setKeeper = async (ctx: LobbyContext, ref: MemberRef, { keeper, kinds }: TableKeeper): Promise<Failure | null> => {
  const sender = await tableSender(ctx, ref);
  if (!sender.ok) return sender.failure;
  const lobby = sender.value;
  if (lobby.members.find((member) => member.id === ref.memberId)?.host !== true) return NOT_HOST;
  if (keeper !== undefined && !lobby.members.some((member) => member.id === keeper && member.admission === 'approved')) return BAD_KEEPER;
  ctx.tables.keep(lobby.id, keeper ?? null, kinds);
  sendToAudience(ctx, lobby, { capability: EVENTS_CAPABILITY }, tableState(lobby, ctx.tables.tableOf(lobby.id)));
  return null;
};

export { setKeeper };
