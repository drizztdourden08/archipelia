/* @layer server @kind logic */
import { DOMAIN } from '@archipelia/model';
import { ADMIN_TOKEN_FILE } from '@archipelia/server';
import { createNodeDomains } from '@archipelia/server/node';
import { loadConfig } from '../../config/load-config';
import { fingerprintOf } from '../../tls/fingerprint-of';
import type { CliContext } from '../cli.type';
import { LOCAL_HOST } from './target.constants';
import type { AdminTarget } from './target.type';
import { localCertificate } from './local-certificate';
import { readTokenFile } from './read-token-file';

const localTarget = async ({ dataDir, args, env }: Pick<CliContext, 'dataDir' | 'args' | 'env'>): Promise<AdminTarget> => {
  const { config } = loadConfig(dataDir, args, env);
  const token = await readTokenFile(createNodeDomains(dataDir).domain(DOMAIN.server).path(ADMIN_TOKEN_FILE));
  const label = `this machine (port ${config.port})`;
  const certificate = await localCertificate(dataDir, config.tls);
  if (certificate) return { url: `wss://${LOCAL_HOST}:${config.port}`, pin: fingerprintOf(certificate), token, label, local: true };
  return { url: `ws://${LOCAL_HOST}:${config.port}`, token, label, local: true };
};

export { localTarget };
