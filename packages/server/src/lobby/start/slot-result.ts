/* @layer core @kind logic */
import type { LobbyStarted } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyRoom } from '@archipelia/model';

const slotResult = (room: LobbyRoom, slot: string, game: string): LobbyStarted['slots'][number] => ({
  name: slot,
  game,
  team: 0,
  files: room.files.filter((file) => file.slot === slot).map(({ fileId, name, size, sha256 }) => ({ fileId, name, size, sha256 })),
});

export { slotResult };
