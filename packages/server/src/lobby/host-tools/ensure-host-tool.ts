/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import type { HostTool } from '@archipelia/trust';
import { READY_MARKER } from './host-tools.constants';
import type { HostToolDeps, ReadyHostTool } from './host-tools.type';
import { installHostTool } from './install-host-tool';
import { withInstallLock } from './install-lock';

const reusable = async ({ files }: HostToolDeps, base: string, sha256: string): Promise<string | null> => {
  const marker = await files.readJson<unknown>(`${base}/${READY_MARKER}`, null);
  if (!isRecord(marker) || marker.sha256 !== sha256 || typeof marker.exe !== 'string') return null;
  return (await files.exists(`${base}/${marker.exe}`)) ? marker.exe : null;
};

const ensureHostTool = async (deps: HostToolDeps, tool: HostTool): Promise<ReadyHostTool> => {
  const asset = tool.assets[deps.platform as keyof HostTool['assets']];
  const label = `The host tool ${tool.id} ${tool.version}`;
  if (!asset) {
    deps.log(`host tool ${tool.id} ${tool.version}: failed: no build for ${deps.platform}`);
    throw new Error(`${label} has no build for ${deps.platform}.`);
  }
  const base = `${tool.id}/${tool.version}`;
  try {
    const exe = await withInstallLock(`${tool.id}@${tool.version}`, async () => {
      const cached = await reusable(deps, base, asset.sha256);
      if (cached) {
        deps.log(`host tool ${tool.id} ${tool.version}: cache hit at ${deps.files.path(base)}`);
        return cached;
      }
      const installed = await installHostTool(deps, tool, asset, base);
      await deps.files.writeJson(`${base}/${READY_MARKER}`, { sha256: asset.sha256, exe: installed });
      return installed;
    });
    return { tool, exePath: deps.files.path(`${base}/${exe}`), dir: deps.files.path(base) };
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    deps.log(`host tool ${tool.id} ${tool.version}: failed: ${reason}`);
    throw new Error(`${label} could not be prepared: ${reason}.`, { cause: error });
  }
};

export { ensureHostTool };
