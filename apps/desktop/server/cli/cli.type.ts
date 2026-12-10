/* @layer server @kind types */
type ParsedCommand = { name: string; words: string[]; flags: Record<string, string> };

type FlagRead = { name: string; value: string; used: number };

type CliContext = {
  dataDir: string;
  args: readonly string[];
  env: Readonly<Record<string, string | undefined>>;
  out: (line: string) => void;
  err: (line: string) => void;
  raw?: (text: string) => void;
};

type FlagSpec = { name: string; summary: string; value?: string; inline?: boolean };

type CommandInfo = { group: string; name: string; usage: string; summary: string; flags: readonly FlagSpec[] };

type CommandContext = CliContext & { words: string[]; flags: Record<string, string>; json: boolean; catalog: readonly CommandInfo[] };

type CommandSpec = CommandInfo & { run: (context: CommandContext) => Promise<number> };

export type { CliContext, CommandContext, CommandInfo, CommandSpec, FlagRead, FlagSpec, ParsedCommand };
