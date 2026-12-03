/* @layer core @kind types */
import type { Session } from '@archipelia/model';
import type { LiveSession, ServiceDeps } from './service-deps.type';

type ResumeRun = {
  deps: ServiceDeps;
  live: Map<string, LiveSession>;
  pending: Map<string, AbortController>;
  update: (session: Session, patch: Partial<Session>) => Promise<Session>;
  onExit: (id: string) => void;
};

export type { ResumeRun };
