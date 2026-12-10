/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';

const slotState = (slot: { state: string; reason?: string }): string => (slot.reason ? `${slot.state}: ${slot.reason}` : slot.state);

const memberRows = (members: AdminLobby['members']): string[][] => members.flatMap((member) => {
  const lead = [member.id, member.displayName, member.admission];
  if (member.slots.length === 0) return [[...lead, '-', '-', '-']];
  return member.slots.map((slot) => [...lead, slot.name, slot.game, slotState(slot)]);
});

export { memberRows };
