/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';
import { isSeekRoom } from '../seek/is-seek-room';
import { rejected } from '../state/rejected';
import { NAME_HOLDERS, NAME_TAKEN } from './join.constants';

const keyOf = (name: string): string => name.trim().toLowerCase();

const claimName = (draft: Lobby, memberId: string, displayName: string): void => {
  if (!isSeekRoom(draft)) return;
  const wanted = keyOf(displayName);
  const taken = draft.members.some((member) => member.id !== memberId && NAME_HOLDERS.includes(member.admission) && keyOf(member.displayName) === wanted);
  if (taken) throw rejected(NAME_TAKEN);
};

export { claimName };
