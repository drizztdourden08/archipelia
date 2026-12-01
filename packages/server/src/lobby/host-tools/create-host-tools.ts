/* @layer core @kind logic */
import type { DataFiles } from '@archipelia/model';
import { ensureHostTool } from './ensure-host-tool';
import { fetchToolBytes } from './fetch-tool-bytes';
import type { EnsureHostTools, FetchBytes } from './host-tools.type';

const createHostTools = (files: DataFiles, fetchBytes: FetchBytes = fetchToolBytes, platform: string = process.platform): EnsureHostTools =>
  async (tools) => {
    const ready = [];
    for (const tool of tools) ready.push(await ensureHostTool({ files, fetchBytes, platform }, tool));
    return ready;
  };

export { createHostTools };
