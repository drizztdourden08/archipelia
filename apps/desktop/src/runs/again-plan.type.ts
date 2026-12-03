/* @layer renderer-app @kind types */
type AgainPlan =
  | { kind: 'new' }
  | { kind: 'resume'; tabId: string }
  | { kind: 'blocked'; reason: string };

export type { AgainPlan };
