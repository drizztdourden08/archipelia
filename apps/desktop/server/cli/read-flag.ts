/* @layer server @kind logic */
import type { FlagRead } from './cli.type';
const readFlag = (argv: readonly string[], index: number, valueFlags: readonly string[]): FlagRead => {
  const [name = '', inline] = (argv[index] ?? '').slice(2).split(/=(.*)/s);
  if (inline !== undefined) return { name, value: inline, used: 1 };
  const next = argv[index + 1];
  const takesNext = valueFlags.includes(name) && next !== undefined && !next.startsWith('--');
  return takesNext ? { name, value: next, used: 2 } : { name, value: '', used: 1 };
};

export { readFlag };
