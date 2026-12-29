/* @layer core @kind logic */
import type { LobbySetupMessage } from '@drizztdourden08/archipelia-lobby-protocol';
import { PLAY_PROTOCOL_VERSION } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby, LobbyMember } from '@archipelia/model';

const setupMessage = ({ setup }: Lobby, member: LobbyMember): LobbySetupMessage[] => {
  if (!setup || member.protocol !== PLAY_PROTOCOL_VERSION) return [];
  const { game, play, options, facts, form, seed, data } = setup;
  return [{ type: 'lobby.setup', setup: { game, play, options, facts, ...(form ? { form } : {}), ...(seed === undefined ? {} : { seed }), ...(data ? { data: { ...data, fileId: data.sha256 } } : {}) } }];
};

export { setupMessage };
