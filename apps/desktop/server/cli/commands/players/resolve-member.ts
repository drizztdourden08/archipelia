/* @layer server @kind logic */
import type { AdminLobby, AdminLobbyMember } from '@archipelia/model';

const resolveMember = (lobby: AdminLobby, ref: string): AdminLobbyMember => {
  const wanted = ref.trim().toLowerCase();
  const byId = lobby.members.filter((member) => member.id.toLowerCase() === wanted);
  const found = byId.length > 0 ? byId : lobby.members.filter((member) => member.displayName.toLowerCase() === wanted);
  const [first] = found;
  if (!first) throw new Error(`No member of "${lobby.name}" is called or has the id "${ref}". Members: ${lobby.members.map((member) => `${member.displayName} (${member.id})`).join(', ') || 'none'}.`);
  if (found.length > 1) throw new Error(`More than one member is called "${ref}". Use the id: ${found.map((member) => member.id).join(', ')}.`);
  return first;
};

export { resolveMember };
