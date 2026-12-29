/* @layer core @kind logic */
import type { Lobby } from '@archipelia/model';

const seekPlayers = ({ members }: Lobby, connected: readonly string[]): string[] =>
  members.filter((member) => member.admission === 'approved' && connected.includes(member.id)).map((member) => member.id);

export { seekPlayers };
