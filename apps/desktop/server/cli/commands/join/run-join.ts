/* @layer server @kind logic */
import { joinAddress } from '@drizztdourden08/archipelia-lobby-protocol';
import { clientInfo, joinLobby } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import { buildJoinSpec } from './build-join-spec';
import { connectTrusted } from './connect-trusted';
import { createKnownHosts } from './create-known-hosts';
import { createReporter } from './create-reporter';
import { createTrustPrompt } from './create-trust-prompt';
import { CLIENT_NAME, CLIENT_VERSION, INTERRUPTED, TEXT } from './join.constants';
import type { JoinArgs } from './join.type';
import { onInterrupt } from './on-interrupt';
import { readWorlds } from './read-worlds';
import { readYamls } from './read-yamls';
import { saveFiles } from './save-files';

const runJoin = async (context: CommandContext, args: JoinArgs): Promise<number> => {
  const report = createReporter(context);
  const yamls = await readYamls(args.yamlPath);
  const worlds = await readWorlds(args.apworlds, yamls);
  const address = joinAddress(args.address);
  if (!('target' in address)) throw new Error(address.problem);
  const { spec, uploads } = buildJoinSpec(args, yamls, worlds);
  const ask = createTrustPrompt(Boolean(process.stdin.isTTY) && !context.json);
  const transport = await connectTrusted(address.target, { hosts: createKnownHosts(context), trust: args.trust, ask, report });
  const stop = new AbortController();
  const release = onInterrupt(stop);
  try {
    const outcome = await joinLobby({ transport, spec, uploads, client: clientInfo(CLIENT_NAME, CLIENT_VERSION), onEvent: report, signal: stop.signal });
    const { room } = outcome.started;
    report({ event: 'room', address: room.address, password: room.password ?? null });
    for (const saved of await saveFiles(outcome.files, args.out, args.overwrite)) report({ event: 'saved', ...saved });
    return EXIT.ok;
  } catch (error) {
    if (!stop.signal.aborted) throw error;
    context.err(TEXT.left);
    return INTERRUPTED;
  } finally {
    release();
  }
};

export { runJoin };
