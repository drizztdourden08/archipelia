/* @layer server @kind logic */
import { DOMAIN } from '@archipelia/model';
import { ADMIN_TOKEN_FILE } from '@archipelia/server';
import { createNodeDomains } from '@archipelia/server/node';
import { loadConfig } from '../../config/load-config';
import { EXIT, SERVER_COMMAND } from '../cli.constants';
import type { CommandSpec } from '../cli.type';
import { emitResult } from '../output/emit-result';
import { readHealth } from '../read-health';
import { tlsLine } from '../tls-line';
import { withCore } from '../with-core';

const statusCommand: CommandSpec = {
  group: '',
  name: 'status',
  usage: 'status',
  summary: 'show the data folder, the health, TLS and the engine',
  flags: [],
  run: async (context) => {
    const { dataDir, args, env, out } = context;
    const { config, file } = loadConfig(dataDir, args, env);
    const health = await readHealth(dataDir);
    const files = createNodeDomains(dataDir).domain(DOMAIN.server);
    const present = await files.exists(ADMIN_TOKEN_FILE);
    const engine = await withCore({ ...context, out: () => undefined }, (core) => core.engine.status());
    const tls = await tlsLine(dataDir, config.tls);
    const result = { dataDir, configFile: file, port: config.port, network: config.network, healthy: health.healthy, health: health.text, tokenFile: files.path(ADMIN_TOKEN_FILE), tokenPresent: present, tls, engine };
    emitResult(context, result, () => {
      out(`data folder: ${dataDir}`);
      out(`configuration: ${file ?? 'none, the defaults and the environment apply'}`);
      out(`lobby port: ${config.port}, network: ${config.network}, public address lookup: ${config.publicLookup ? 'on' : 'off'}`);
      const gone = health.text.includes('no readable health file') || health.text.includes('heartbeat is stale');
      out(health.healthy || !gone ? `health: ${health.text}` : `health: no server is running in this data folder. Start it with: ${SERVER_COMMAND} start`);
      out(`admin token: ${result.tokenFile} (${present ? 'present' : 'not made yet'})`);
      out(tls);
      out(`engine: ${engine.state}${engine.apVersion ? `, Archipelago ${engine.apVersion}, Python ${engine.pythonVersion ?? '?'}` : ''}${engine.error ? ` (${engine.error})` : ''}`);
    });
    return health.healthy ? EXIT.ok : EXIT.failed;
  },
};

export { statusCommand };
