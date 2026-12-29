/* @layer protocol @kind logic */
import type { SetupOption } from '../messages/setup.type';
import type { PlayOffer } from '../messages/world.type';
import { duplicatesOf } from './duplicates-of';
import { optionValueProblem } from './option-value-problem';
import type { OptionsFill } from './world.type';

const sentProblem = ({ options }: PlayOffer, sent: readonly SetupOption[]): string | null => {
  const [twice] = duplicatesOf(sent.map((option) => option.name));
  if (twice !== undefined) return `The option ${twice} is sent twice.`;
  for (const option of sent) {
    const declared = options.find((candidate) => candidate.name === option.name);
    if (!declared) return `The option ${option.name} is not one of this play's options.`;
    const problem = optionValueProblem(declared, option.value);
    if (problem) return `The option ${option.name} ${problem}.`;
  }
  return null;
};

const filledOptions = (offer: PlayOffer, sent: readonly SetupOption[]): OptionsFill => {
  const problem = sentProblem(offer, sent);
  if (problem) return { ok: false, problem };
  const options = offer.options.map((declared) => sent.find((option) => option.name === declared.name) ?? { name: declared.name, value: declared.default });
  return { ok: true, options };
};

export { filledOptions };
