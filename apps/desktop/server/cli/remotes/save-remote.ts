/* @layer server @kind logic */
import { chmod, mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { normalizePin, parseServerUrl } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CliContext } from '../cli.type';
import { OWNER_ONLY, REMOTE_NAME } from './remotes.constants';
import type { RemoteInput } from './remotes.type';
import { readRemotes } from './read-remotes';
import { remotesDir } from './remotes-dir';
import { writeRemotes } from './write-remotes';

const saveRemote = async (context: Pick<CliContext, 'env'>, name: string, input: RemoteInput): Promise<string> => {
  if (!REMOTE_NAME.test(name)) throw new Error('A remote name uses letters, digits, dots, dashes and underscores.');
  if (!parseServerUrl(input.url)) throw new Error('The address is not valid. Use wss://host:port.');
  const pin = normalizePin(input.pin);
  if (!/^[0-9a-f]{64}$/.test(pin)) throw new Error('The pin is the SHA-256 fingerprint of the server certificate: 64 hex digits.');
  const token = (await readFile(input.tokenFile, 'utf8')).trim();
  if (token === '') throw new Error(`The token file ${input.tokenFile} is empty.`);
  const dir = remotesDir(context);
  await mkdir(dir, { recursive: true });
  const tokenFile = join(dir, `${name}.token`);
  await writeFile(tokenFile, `${token}\n`, { mode: OWNER_ONLY });
  await chmod(tokenFile, OWNER_ONLY);
  await writeRemotes(context, { ...(await readRemotes(context)), [name]: { url: input.url.trim(), pin, tokenFile } });
  return tokenFile;
};

export { saveRemote };
