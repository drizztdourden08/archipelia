/* @layer core @kind logic */
import type { InstallRequest } from '@archipelia/catalog';
import type { AdminTools } from '../../../listener.type';

const withConsent = async (tools: AdminTools, wanted: InstallRequest, accept: boolean): Promise<InstallRequest> => {
  if (!accept || wanted.kind === 'official') return wanted;
  const preview = await tools.catalog.packages(wanted);
  if (preview.packages.length === 0 && !preview.sources?.length) return wanted;
  const consent = { sha256: preview.sha256, packages: preview.packages.map((entry) => entry.pin), ...(preview.sources ? { sources: preview.sources } : {}) };
  return { ...wanted, acceptPackages: consent };
};

export { withConsent };
