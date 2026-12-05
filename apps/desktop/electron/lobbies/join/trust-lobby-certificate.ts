/* @layer electron-main @kind logic */
import { isPin } from '../../../src/lobbies/is-pin';
import type { KnownLobbies } from '../lobbies.type';
import { BAD_FINGERPRINT } from './join.constants';

const trustLobbyCertificate = async (pins: KnownLobbies, host: string, port: number, sha256: string) => {
  if (!isPin(sha256) || host.trim() === '' || !Number.isInteger(port)) throw new Error(BAD_FINGERPRINT);
  await pins.trust(host.trim(), port, sha256);
};

export { trustLobbyCertificate };
