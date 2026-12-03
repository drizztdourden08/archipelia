/* @layer core @kind types */
import type { EngineRuntime } from '@archipelia/model';
import type { HostLogLine } from '@archipelia/hosts';
import type { LiveSession, ServiceDeps } from './service-deps.type';

type HostRun = { deps: ServiceDeps; live: Map<string, LiveSession>; signal?: AbortSignal; runtime?: EngineRuntime | undefined; history?: readonly HostLogLine[] };

export type { HostRun };
