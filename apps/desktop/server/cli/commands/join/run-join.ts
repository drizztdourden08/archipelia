/* @layer server @kind logic */
import { joinAddress } from '@drizztdourden08/archipelia-lobby-protocol';
import { clientInfo, isJoinStop, joinLobby } from '@drizztdourden08/archipelia-lobby-protocol/node';
import { EXIT } from '../../cli.constants';
import type { CommandContext } from '../../cli.type';
import { buildJoinSpec } from './build-join-spec';
import { connectTrusted } from './connect-trusted';
import { createKnownHosts } from './create-known-hosts';
import { createResumeTokens } from './create-resume-tokens';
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
  const tokens = createResumeTokens(context);
  const key = `${args.address}/${args.code}`;
  const attempt = async (open: typeof transport, token: string | undefined) => joinLobby({
    transport: open,
    spec: token === undefined ? spec : { ...spec, token },
    uploads,
    client: clientInfo(CLIENT_NAME, CLIENT_VERSION),
    onEvent: (event) => {
      report(event);
      if (event.event === 'welcome') void tokens.save(key, event.token).catch(() => undefined);
    },
    signal: stop.signal,
  });
  try {
    const outcome = await attempt(transport, await tokens.find(key)).catch(async (error: unknown) => {
      if (!isJoinStop(error) || !error.forget) throw error;
      await tokens.forget(key);
      return attempt(await connectTrusted(address.target, { hosts: createKnownHosts(context), trust: args.trust, ask, report }), undefined);
    });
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
