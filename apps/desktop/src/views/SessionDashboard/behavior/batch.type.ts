/* @layer renderer-app @kind types */
type BatchProgress = { done: number; total: number; failed: number; declined: number; stopped: boolean; finished: boolean };

type BatchIo = {
  send: (line: string) => Promise<boolean>;
  confirm: (line: string) => Promise<boolean>;
  waitReply: (since: number) => Promise<void>;
};

type BatchDeps = {
  send: (line: string) => Promise<boolean>;
  confirm: (line: string) => Promise<boolean>;
  waitReply: (since: number) => Promise<void>;
  stopped: () => boolean;
  onProgress: (progress: BatchProgress) => void;
  now?: () => number;
};

export type { BatchDeps, BatchIo, BatchProgress };
