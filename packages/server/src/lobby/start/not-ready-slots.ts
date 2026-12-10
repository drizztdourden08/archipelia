/* @layer core @kind logic */
import type { Lobby, LobbyMember, SlotUpload } from '@archipelia/model';
import { liveMembers } from '../state/live-members';
import { NOT_READY_REASONS, PENDING_REASON } from './start.constants';

const reasonOf = (member: LobbyMember, slot: SlotUpload): string | null => {
  if (member.admission === 'pending') return PENDING_REASON;
  if (slot.state === 'ok') return null;
  const reason = NOT_READY_REASONS[slot.state];
  return slot.state === 'refused' && slot.reason ? `${reason}: ${slot.reason}` : reason;
};

const notReadySlots = (lobby: Lobby): string[] =>
  liveMembers(lobby).flatMap((member) => member.slots.flatMap((slot) => {
    const reason = reasonOf(member, slot);
    return reason ? [`${slot.name} (${member.displayName}) ${reason}`] : [];
  }));

export { notReadySlots };
