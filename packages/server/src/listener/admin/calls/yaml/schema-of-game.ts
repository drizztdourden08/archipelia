/* @layer core @kind logic */
import type { OptionRow, OptionSchema, OptionType } from '@drizztdourden08/archipelia-client-kit';
import type { GameSchema, OptionDef } from '@archipelia/model';
import { namedDefault } from './named-default';
import { ROW_TYPES } from './yaml.constants';

const detailsOf = (def: OptionDef, type: OptionType): Partial<OptionRow> => {
  if (type === 'choice') return { choices: (def.choices ?? []).map((choice, id) => ({ value: choice.value, id })), numeric: typeof def.default === 'number' };
  if (type === 'range') return { range: def.range ?? { min: Number.MIN_SAFE_INTEGER, max: Number.MAX_SAFE_INTEGER } };
  if ((type === 'set' || type === 'list') && def.validKeys) return { names: def.validKeys };
  return {};
};

const rowOf = (def: OptionDef): OptionRow => {
  const type = ROW_TYPES[def.kind];
  return { key: def.key, type, displayName: def.displayName, default: namedDefault(def), ...detailsOf(def, type) };
};

const schemaOfGame = (schema: GameSchema): OptionSchema => schema.options.map(rowOf);

export { schemaOfGame };
