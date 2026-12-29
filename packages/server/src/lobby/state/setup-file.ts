/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';
import type { MemberFile } from './member-files.type';

const setupFile = (lobby: Lobby, member: LobbyMember): MemberFile[] => {
  const data = lobby.setup?.data;
  return data && member.host ? [{ sha256: data.sha256, size: data.size, kind: 'setup' }] : [];
};

export { setupFile };
