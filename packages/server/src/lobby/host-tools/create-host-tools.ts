/* @layer core @kind logic */
import type { DataFiles } from '@archipelia/model';
import { HOST_TOOLS_DIR_ENV, isOffline } from '../../offline';
import { ensureHostTool } from './ensure-host-tool';
import { fetchToolBytes } from './fetch-tool-bytes';
import type { EnsureHostTools, FetchBytes } from './host-tools.type';

const createHostTools = (files: DataFiles, fetchBytes: FetchBytes = fetchToolBytes, platform: string = process.platform, env: NodeJS.ProcessEnv = process.env): EnsureHostTools =>
  async (tools) => {
    const ready = [];
    const deps = { files, fetchBytes, platform, offline: isOffline(env), seedDir: env[HOST_TOOLS_DIR_ENV] || undefined };
    for (const tool of tools) ready.push(await ensureHostTool(deps, tool));
    return ready;
  };

export { createHostTools };
