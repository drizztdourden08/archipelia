/* @layer renderer-app @kind types */
type ReachFlight = { busy: boolean; next: (() => void) | null; signature: string };

export type { ReachFlight };
