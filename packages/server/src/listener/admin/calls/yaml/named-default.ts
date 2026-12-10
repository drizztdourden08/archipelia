/* @layer core @kind logic */
import type { OptionDef } from '@archipelia/model';

const namedDefault = (def: OptionDef): unknown => {
  const named = typeof def.default === 'string' ? def.namedValues?.[def.default] : undefined;
  return def.kind === 'named-range' && named !== undefined ? named : def.default;
};

export { namedDefault };
