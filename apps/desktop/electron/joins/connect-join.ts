/* @layer electron-main @kind logic */
import { joinAddress } from '@drizztdourden08/archipelia-lobby-protocol';
import { openLobbyTransport } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { KnownLobbies } from '../lobbies/lobbies.type';

const connectJoin = (address: string, pins?: KnownLobbies) => {
  const parsed = joinAddress(address);
  return 'problem' in parsed ? Promise.reject(new Error(parsed.problem)) : openLobbyTransport(parsed.target, pins);
};

export { connectJoin };
