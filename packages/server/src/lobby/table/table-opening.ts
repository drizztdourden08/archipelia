/* @layer core @kind logic */
import type { PlayServerMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENTS_CAPABILITY, PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';
import type { LobbyContext } from '../lobby-context.type';
import { LIVE_PLAYS } from '../live/live.constants';
import { kindOf } from '../state/kind-of';
import { tablePages } from './table-pages';
import { tableState } from './table-state';

const tableOpening = (ctx: LobbyContext, lobby: Lobby, memberId: string): PlayServerMessage[] => {
  const member = lobby.members.find((candidate) => candidate.id === memberId);
  const speaks = member?.admission === 'approved' && member.protocol === PLAY_PROTOCOL_VERSION && member.client?.capabilities.includes(EVENTS_CAPABILITY) === true;
  if (!speaks || !LIVE_PLAYS.includes(kindOf(lobby).play)) return [];
  const table = ctx.tables.tableOf(lobby.id);
  return [tableState(lobby, table), ...tablePages(table.entries)];
};

export { tableOpening };
