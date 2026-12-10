/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';

const currentHost = (lobby: Lobby): LobbyMember | undefined =>
  lobby.members.find((member) => member.kind === 'host' && member.admission === 'approved');

export { currentHost };
