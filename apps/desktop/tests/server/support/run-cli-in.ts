/* @layer tests @kind test */
import { runCli } from '../../../server/cli/run-cli';
import { parseCommand } from '../../../server/cli/parse-command';

const runCliIn = async (dataDir: string, words: string[], env: Record<string, string | undefined> = {}) => {
  const out: string[] = [];
  const err: string[] = [];
  const code = await runCli(parseCommand(words), { dataDir, args: words, env, out: (line) => out.push(line), err: (line) => err.push(line) });
  return { code, out, err };
};

export { runCliIn };
