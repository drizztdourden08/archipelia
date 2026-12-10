/* @layer server @kind logic */
import { setPath } from './set-path';
import { settingReaders } from './setting-readers';

const keyOf = (raw: string): string => (raw.split('.').pop() ?? raw).replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());

const parseLobbySet = (pairs: readonly string[]): Record<string, unknown> => {
  if (pairs.length === 0) throw new Error(`Give at least one key=value. The keys are ${Object.keys(settingReaders).join(', ')}.`);
  const entries = pairs.flatMap((pair) => {
    const at = pair.indexOf('=');
    if (at < 1) throw new Error(`"${pair}" is not key=value.`);
    const key = keyOf(pair.slice(0, at).trim());
    const read = Object.hasOwn(settingReaders, key) ? settingReaders[key] : undefined;
    if (!read) throw new Error(`"${pair.slice(0, at)}" is not a lobby option. The keys are ${Object.keys(settingReaders).join(', ')}.`);
    return read(key, pair.slice(at + 1).trim());
  });
  return entries.reduce(setPath, {});
};

export { parseLobbySet };
