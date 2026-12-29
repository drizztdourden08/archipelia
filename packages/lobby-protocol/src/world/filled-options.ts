/* @layer protocol @kind logic */
import type { SetupOption } from '../messages/setup.type';
import type { OptionDefinition } from '../messages/world.type';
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

const filledOptions = (declared: readonly OptionDefinition[] | undefined, sent: readonly SetupOption[], fill: boolean): OptionsFill => {
  const problem = sentProblem(declared, sent);
  if (problem) return { ok: false, problem };
  if (!fill || declared === undefined) return { ok: true, options: [...sent] };
  const options = declared.map(({ name, default: value }) => sent.find((option) => option.name === name) ?? { name, value });
  return { ok: true, options };
};

export { filledOptions };
