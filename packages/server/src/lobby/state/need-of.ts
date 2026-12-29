/* @layer core @kind logic */
import type { Lobby, LobbyMember } from '@archipelia/model';
import type { LobbyStore } from '../lobby-service.type';
import { memberFiles } from './member-files';
import { setupFile } from './setup-file';

const needOf = async (store: LobbyStore, lobby: Lobby, member: LobbyMember): Promise<string[]> => {
  const wanted = [...new Set([...memberFiles(lobby, member), ...setupFile(lobby, member)].map((file) => file.sha256))];
  const held = await Promise.all(wanted.map((sha256) => store.hasFile(lobby.id, sha256)));
  return wanted.filter((_sha256, index) => !held[index]);
};

export { needOf };
