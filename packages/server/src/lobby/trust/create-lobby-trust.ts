/* @layer core @kind logic */
import type { DataFiles } from '@archipelia/model';
import { loadRegistry, loadTrustedRoot, verifyProof, verifyWorld } from '@archipelia/trust';
import { isOffline, offlineFetch } from '../../offline';
import type { LobbyTrust } from '../lobby-service.type';

const createLobbyTrust = (cache: DataFiles, env: NodeJS.ProcessEnv = process.env): LobbyTrust => {
  const offline = isOffline(env);
  const trustedRoot = async () => (await loadTrustedRoot({ files: cache, ...(offline ? { fetchRoot: offlineFetch } : {}) })).root;
  return {
    registry: async () => (await loadRegistry({ files: cache, ...(offline ? { fetch: offlineFetch } : {}) })).registry,
    verifyProof: async (sha256, bundle, client) => verifyProof(sha256, bundle, client, await trustedRoot()),
    verifyWorld: async (bytes, bundle, client) => verifyWorld(bytes, bundle, client, await trustedRoot()),
  };
};

export { createLobbyTrust };
