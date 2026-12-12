/* @layer core @kind logic */
import type { HostLogLine } from '@archipelia/hosts';
import type { LiveSession, ServiceDeps } from './service-deps.type';
import { SERVER_LINES } from './session-service.constants';

const runLogOf = (files: ServiceDeps['files'], live: ReadonlyMap<string, LiveSession>) => async (id: string): Promise<HostLogLine[]> =>
  live.get(id)?.log ?? files.readJson<HostLogLine[]>(`${id}/${SERVER_LINES}`, []).catch(() => []);

export { runLogOf };
