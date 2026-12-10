/* @layer server @kind logic */
import type { SettingEntry } from './lobby-set.type';

const setPath = (target: Record<string, unknown>, { path, value }: SettingEntry): Record<string, unknown> => {
  const last = path[path.length - 1] ?? '';
  const holder = path.slice(0, -1).reduce<Record<string, unknown>>((node, step) => {
    const next = (node[step] ?? {}) as Record<string, unknown>;
    node[step] = next;
    return next;
  }, target);
  holder[last] = value;
  return target;
};

export { setPath };
