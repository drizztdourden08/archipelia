/* @layer protocol @kind logic */
import type { OptionChoice, OptionDefinition, RangeOption, SetOption, TextOption } from '../messages/world.type';
import { SETUP_DATA_MAX_BYTES } from '../protocol/play.constants';
import { isRecord } from '../validate/is-record';

const offers = (choices: readonly OptionChoice[], value: unknown): boolean => choices.some((choice) => choice.value === value);

const rangeProblem = ({ min, max, step = 1 }: RangeOption, value: unknown): string | null => {
  if (typeof value !== 'number' || !Number.isInteger(value)) return 'must be a whole number';
  if (value < min || value > max) return `must be from ${min} to ${max}`;
  return (value - min) % step === 0 ? null : `must be ${min} plus a multiple of ${step}`;
};

const setProblem = ({ choices }: SetOption, value: unknown): string | null => {
  if (!Array.isArray(value)) return 'must be a list';
  const entries: readonly unknown[] = value;
  const stray = entries.find((entry) => !offers(choices, entry));
  if (stray !== undefined) return `holds a value it does not offer: ${String(stray)}`;
  return new Set(entries).size === entries.length ? null : 'names a value twice';
};

const textProblem = ({ maxLength }: TextOption, value: unknown): string | null =>
  typeof value === 'string' && value.length <= maxLength ? null : `must be a text of at most ${maxLength} characters`;

const dictProblem = (value: unknown): string | null => {
  if (!isRecord(value)) return 'must be an object';
  return new TextEncoder().encode(JSON.stringify(value)).length <= SETUP_DATA_MAX_BYTES ? null : `must be at most ${SETUP_DATA_MAX_BYTES} bytes as JSON`;
};

const optionValueProblem = (option: OptionDefinition, value: unknown): string | null => {
  switch (option.kind) {
    case 'toggle':
      return typeof value === 'boolean' ? null : 'must be true or false';
    case 'choice':
      return offers(option.choices, value) ? null : `must be one of ${option.choices.map((choice) => choice.value).join(', ')}`;
    case 'range':
      return rangeProblem(option, value);
    case 'text':
      return textProblem(option, value);
    case 'set':
      return setProblem(option, value);
    case 'dict':
      return dictProblem(value);
  }
};

export { optionValueProblem };
