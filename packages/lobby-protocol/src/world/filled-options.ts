/* @layer protocol @kind logic */
import type { SetupOption } from '../messages/setup.type';
import type { OptionDefinition } from '../messages/world.type';
import { SETUP_OPTIONS_MAX } from '../protocol/play.constants';
import { duplicatesOf } from './duplicates-of';
import { optionValueProblem } from './option-value-problem';
import type { OptionsFill } from './world.type';

const sentProblem = (declaredOptions: readonly OptionDefinition[] | undefined, sent: readonly SetupOption[]): string | null => {
  const [twice] = duplicatesOf(sent.map((option) => option.name));
  if (twice !== undefined) return `The option ${twice} is sent twice.`;
  if (declaredOptions === undefined) return null;
  for (const option of sent) {
    const declared = declaredOptions.find((candidate) => candidate.name === option.name);
    if (!declared) return `The option ${option.name} is not one of this play's options.`;
    const problem = optionValueProblem(declared, option.value);
    if (problem) return `The option ${option.name} ${problem}.`;
  }
  return null;
};

const withDictDefaults = (declared: readonly OptionDefinition[], sent: readonly SetupOption[]): SetupOption[] => {
  const unsent = declared.filter(({ kind, name }) => kind === 'dict' && !sent.some((option) => option.name === name));
  return [...sent, ...unsent.map(({ name, default: value }) => ({ name, value }))].slice(0, SETUP_OPTIONS_MAX);
};

const filledOptions = (declared: readonly OptionDefinition[] | undefined, sent: readonly SetupOption[], fill: boolean): OptionsFill => {
  const problem = sentProblem(declared, sent);
  if (problem) return { ok: false, problem };
  if (declared === undefined) return { ok: true, options: [...sent] };
  if (!fill) return { ok: true, options: withDictDefaults(declared, sent) };
  const options = declared.map(({ name, default: value }) => sent.find((option) => option.name === name) ?? { name, value });
  return { ok: true, options };
};

export { filledOptions };
