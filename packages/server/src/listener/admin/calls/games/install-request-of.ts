/* @layer core @kind logic */
import type { InstallRequest } from '@archipelia/catalog';
import type { AdminSession } from '../../admin.type';
import { adminParams } from '../../admin-params';

const installRequestOf = (request: Record<string, unknown>, session: AdminSession): InstallRequest => {
  const params = adminParams(request);
  const kind = params.text('kind');
  if (kind === 'official') return { kind, apworld: params.text('apworld') };
  if (kind === 'file') return { kind, ...session.uploads.take(params.text('uploadId')) };
  if (kind !== 'index') throw new Error('kind is index, official or file');
  const tag = params.maybeText('tag');
  return { kind, apworld: params.text('apworld'), version: params.maybeText('version') ?? '', ...(tag ? { tag } : {}) };
};

export { installRequestOf };
