/* @layer server @kind logic */
import type { AdminLobby, AdminLobbyMember } from '@archipelia/model';
import { addressOf } from '../room/address-of';

const byId = (members: readonly AdminLobbyMember[]): Map<string, AdminLobbyMember> => new Map(members.map((member) => [member.id, member]));

const gone = (member: AdminLobbyMember | undefined): boolean => member === undefined || member.admission === 'removed';

const memberLines = (before: AdminLobby, after: AdminLobby): string[] => {
  const was = byId(before.members);
  const now = byId(after.members);
  const lines: string[] = [];
  now.forEach((member, id) => {
    const old = was.get(id);
    if (gone(old) && !gone(member)) lines.push(`${member.displayName} joined`);
    if (old?.admission !== 'pending' && member.admission === 'pending') lines.push(`${member.displayName} is waiting for approval`);
  });
  was.forEach((member, id) => {
    if (!gone(member) && gone(now.get(id))) lines.push(`${member.displayName} left`);
  });
  return lines;
};

const roomLines = (before: AdminLobby, after: AdminLobby): string[] => {
  const up = (lobby: AdminLobby) => lobby.room?.state === 'hosting';
  if (!up(before) && up(after)) return [`room is up at ${addressOf(after)}`];
  if (up(before) && !up(after)) return ['room is down'];
  return [];
};

const describeChange = (before: AdminLobby, after: AdminLobby): string[] => [
  ...(before.phase === after.phase ? [] : [`phase changed from ${before.phase} to ${after.phase}`]),
  ...memberLines(before, after),
  ...roomLines(before, after),
];

export { describeChange };
