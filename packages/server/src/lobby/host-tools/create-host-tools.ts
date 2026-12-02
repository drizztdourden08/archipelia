/* @layer core @kind logic */
import { HOST_TOOLS_DIR_ENV, isOffline } from '../../offline';
import { ensureHostTool } from './ensure-host-tool';
import { fetchToolBytes } from './fetch-tool-bytes';
import type { EnsureHostTools, FetchBytes, HostToolPorts } from './host-tools.type';

const createHostTools = ({ files, log = () => undefined }: HostToolPorts, fetchBytes: FetchBytes = fetchToolBytes, platform: string = process.platform, env: NodeJS.ProcessEnv = process.env): EnsureHostTools =>
  async (tools) => {
    const ready = [];
    const deps = { files, log, fetchBytes, platform, offline: isOffline(env), seedDir: env[HOST_TOOLS_DIR_ENV] };
    for (const tool of tools) ready.push(await ensureHostTool(deps, tool));
    return ready;
  };

export { createHostTools };
