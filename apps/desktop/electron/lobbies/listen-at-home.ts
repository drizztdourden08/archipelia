/* @layer electron-main @kind logic */
import { keptCertificate } from '@archipelia/server/node';
import { HOME_CERTIFICATE } from './lobbies.constants';
import type { LobbyServerDeps } from './lobbies.type';

const listenAtHome = ({ listen, files }: Pick<LobbyServerDeps, 'listen' | 'files'>): LobbyServerDeps['listen'] => async (options) =>
  listen({ ...options, tls: { ...(await keptCertificate(files, HOME_CERTIFICATE)), homeOnly: true } });

export { listenAtHome };
