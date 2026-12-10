/* @layer server @kind logic */
import type { CliContext } from '../cli.type';
import { readRemotes } from '../remotes/read-remotes';
import { readTokenFile } from './read-token-file';
import type { AdminTarget } from './target.type';

const remoteTarget = async (context: Pick<CliContext, 'env'>, name: string): Promise<AdminTarget> => {
  const remote = (await readRemotes(context))[name];
  if (!remote) throw new Error(`No remote is saved as "${name}". Add it with: archipelia-server remote add ${name} <wss-url> --pin <sha256> --token-file <path>`);
  return { url: remote.url, pin: remote.pin, token: await readTokenFile(remote.tokenFile), label: `remote "${name}" (${remote.url})`, local: false };
};

export { remoteTarget };
