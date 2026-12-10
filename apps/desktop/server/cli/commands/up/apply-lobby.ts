/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { AdminClient } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { CommandContext } from '../../cli.type';
import type { Multiworld } from '../../multiworld/multiworld.type';
import { reportStep } from './report-step';
import type { LobbyPlan } from './up.type';

const hostSlotNames = (lobby: AdminLobby): string[] => lobby.members.filter((member) => member.kind === 'host').flatMap((member) => member.slots.map((slot) => slot.name));

const clearHostSlots = async (client: AdminClient, lobby: AdminLobby): Promise<void> => {
  for (const name of hostSlotNames(lobby)) await client.call('host.slot.remove', { lobbyId: lobby.id, name });
};

const applyLobby = async (client: AdminClient, context: CommandContext, plan: LobbyPlan, multiworld: Multiworld): Promise<AdminLobby> => {
  if (plan.action === 'create' || !plan.existing) {
    const made = (await client.call('lobby.create', multiworld.settings)) as AdminLobby;
    reportStep(context, 'lobby', `Made lobby "${made.name}" (${made.id}). Invite code: ${made.code}`, { id: made.id, code: made.code });
    return made;
  }
  const { existing } = plan;
  await clearHostSlots(client, existing);
  const updated = (await client.call('lobby.update', { lobbyId: existing.id, ...multiworld.settings })) as AdminLobby;
  reportStep(context, 'lobby', `Reused lobby "${updated.name}" (${updated.id}) and replaced its host slots. Invite code: ${updated.code}`, { id: updated.id, code: updated.code });
  return updated;
};

export { applyLobby };
