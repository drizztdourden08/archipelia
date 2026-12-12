/* @layer renderer-app @kind types */
type CommandSubmitDeps = {
  send: (line: string) => Promise<boolean>;
  clear: () => void;
  confirm: (line: string) => Promise<boolean>;
  startBatch: (lines: readonly string[]) => boolean;
};

export type { CommandSubmitDeps };
