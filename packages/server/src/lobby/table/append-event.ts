/* @layer core @kind logic */
import type { EventAppend, Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENT_BODY_MAX_BYTES, EVENTS_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyContext } from '../lobby-context.type';
import type { MemberRef } from '../lobby-service.type';
import { sendToAudience } from '../live/send-to-audience';
import { keeperOf } from './keeper-of';
import { keeperOwns } from './keeper-owns';
import { BODY_TOO_LARGE, NOT_KEEPER, TABLE_FULL } from './table.constants';
import { tableSender } from './table-sender';

const appendEvent = async (ctx: LobbyContext, ref: MemberRef, { kind, body }: EventAppend): Promise<Failure | null> => {
  const sender = await tableSender(ctx, ref);
  if (!sender.ok) return sender.failure;
  const lobby = sender.value;
  const table = ctx.tables.tableOf(lobby.id);
  if (keeperOwns(table, kind) && keeperOf(lobby, table) !== ref.memberId) return NOT_KEEPER;
  const size = Buffer.byteLength(JSON.stringify(body), 'utf8');
  if (size > EVENT_BODY_MAX_BYTES) return BODY_TOO_LARGE;
  const row = ctx.tables.append(lobby.id, { from: ref.memberId, at: ctx.now(), kind, body }, size);
  if (!row) return TABLE_FULL;
  sendToAudience(ctx, lobby, { capability: EVENTS_CAPABILITY }, { type: 'event.entry', ...row });
  return null;
};

export { appendEvent };
