/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { DOMAIN } from '@archipelia/model';
import { createNodeDomains } from '@archipelia/server/node';
import type { ServerConfig } from '../../config/server-config.type';
import { TLS_CERT_FILE } from '../../tls/tls.constants';

const localCertificate = async (dataDir: string, tls: ServerConfig['tls']): Promise<string | null> => {
  if (tls.cert !== '') return readFile(tls.cert, 'utf8');
  return (await createNodeDomains(dataDir).domain(DOMAIN.server).readText(TLS_CERT_FILE)) ?? null;
};

export { localCertificate };
