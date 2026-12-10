/* @layer server @kind logic */
import { normalizeLobbyCode, parseInvite } from '@drizztdourden08/archipelia-lobby-protocol';
import type { CommandContext } from '../../cli.type';
import { APWORLD_FLAG, TEXT } from './join.constants';
import type { JoinArgs } from './join.type';

type Target = { address: string; code: string; rest: string[] };

const targetOf = (words: readonly string[]): Target | string => {
  const [first = '', ...after] = words;
  const invite = parseInvite(first);
  if (invite) return { ...invite, rest: after };
  const [written = '', ...rest] = after;
  const code = normalizeLobbyCode(written);
  return code ? { address: first, code, rest } : TEXT.noTarget;
};

const apworldsOf = (args: readonly string[]): string[] => {
  const found: string[] = [];
  args.forEach((arg, index) => {
    if (arg === APWORLD_FLAG) found.push(args[index + 1] ?? '');
    else if (arg.startsWith(`${APWORLD_FLAG}=`)) found.push(arg.slice(APWORLD_FLAG.length + 1));
  });
  return found.filter((path) => path !== '');
};

const valueOf = (flags: Record<string, string>, name: string): string | undefined => (flags[name] ? flags[name] : undefined);

const parseJoinArgs = (context: Pick<CommandContext, 'words' | 'flags' | 'args'>): JoinArgs | string => {
  const target = targetOf(context.words);
  if (typeof target === 'string') return target;
  const [yamlPath, ...extra] = target.rest;
  if (!yamlPath) return TEXT.noYaml;
  if (extra.length > 0) return TEXT.tooMany;
  const name = valueOf(context.flags, 'name');
  const trust = valueOf(context.flags, 'trust');
  return {
    address: target.address,
    code: target.code,
    yamlPath,
    apworlds: apworldsOf(context.args),
    ...(name ? { name } : {}),
    out: valueOf(context.flags, 'out') ?? '.',
    ...(trust ? { trust } : {}),
    overwrite: 'yes' in context.flags,
  };
};

export { parseJoinArgs };
