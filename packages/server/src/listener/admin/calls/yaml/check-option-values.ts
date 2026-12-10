/* @layer core @kind logic */
import { validateOptions } from '@drizztdourden08/archipelia-client-kit';
import type { OptionSchema } from '@drizztdourden08/archipelia-client-kit';
import type { GameSchema } from '@archipelia/model';
import { isRecord } from '@archipelia/model';
import { normalValue } from './normal-value';
import { WEIGHTED_KINDS } from './yaml.constants';

const checkOne = (schema: OptionSchema, key: string, value: unknown): string[] => {
  const checked = validateOptions({ schema, values: { [key]: value }, allowRoll: true });
  return checked.ok ? [] : checked.issues.map((issue) => issue.message);
};

const checkOptionValues = (schema: OptionSchema, game: GameSchema, options: Record<string, unknown>): string[] =>
  Object.entries(options).flatMap(([key, value]) => {
    const def = game.options.find((candidate) => candidate.key === key);
    if (!def) return checkOne(schema, key, value);
    if (!isRecord(value) || !def.weightable || !WEIGHTED_KINDS.includes(def.kind)) return checkOne(schema, key, normalValue(def, value));
    return Object.keys(value).flatMap((weighted) => checkOne(schema, key, normalValue(def, weighted)));
  });

export { checkOptionValues };
