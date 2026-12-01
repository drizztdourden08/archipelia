/* @layer core @kind logic */
import { parseHostTools } from './parse-host-tools';
import type { Parsed } from './parsed.type';
import type { RegistryGame } from './registry.type';

const withHostTools = (base: RegistryGame, raw: unknown): Parsed<RegistryGame> => {
  if (raw === undefined) return { value: base };
  const hostTools = parseHostTools(raw);
  if (!hostTools) return { problem: `game ${base.game} hostTools need id, version, option, exe and a sized, hashed https asset per platform` };
  return { value: { ...base, hostTools } };
};

export { withHostTools };
