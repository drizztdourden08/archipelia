/* @layer electron-main @kind logic */
import { joinAddress } from '../../src/lobbies/join-address';
import { openLobbyTransport } from '../lobbies/join/open-lobby-transport';
import type { KnownLobbies } from '../lobbies/lobbies.type';

const connectJoin = (address: string, pins?: KnownLobbies) => {
  const parsed = joinAddress(address);
  return 'problem' in parsed ? Promise.reject(new Error(parsed.problem)) : openLobbyTransport(parsed.target, pins);
};

export { connectJoin };
