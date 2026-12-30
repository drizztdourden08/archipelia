/* @layer electron-main @kind logic */
import { createSecureContext } from 'node:tls';
import type { DataFiles } from '@archipelia/model';
import { keptCertificate } from '@archipelia/server/node';
import { HOME_CERTIFICATE, HOME_TLS_FAILED } from './lobbies.constants';
import type { LobbyServerDeps } from './lobbies.type';

const homeTls = async (files: DataFiles) => {
  const made = await keptCertificate(files, HOME_CERTIFICATE);
  createSecureContext(made);
  return { ...made, homeOnly: true };
};

const listenAtHome = ({ listen, files, log }: Pick<LobbyServerDeps, 'listen' | 'files' | 'log'>): LobbyServerDeps['listen'] => async (options) => {
  const tls = await homeTls(files).catch(() => null);
  if (!tls) log(HOME_TLS_FAILED);
  return listen(tls ? { ...options, tls } : options);
};

export { listenAtHome };
