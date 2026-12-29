/* @layer protocol @kind logic */
import type { PlayOffer } from '../messages/world.type';
import { lobbyKindFailure } from '../lobby/lobby-kind-failure';
import type { SchemaProblem } from '../validate/validate.type';
import { duplicatesOf } from './duplicates-of';
import { optionValueProblem } from './option-value-problem';

const optionProblems = ({ options = [] }: PlayOffer, path: string): SchemaProblem[] => [
  ...duplicatesOf(options.map((option) => option.name)).map((name) => ({ path: `${path}/options`, message: `the option ${name} is declared twice` })),
  ...options.flatMap((option, index) => {
    const problem = optionValueProblem(option, option.default);
    return problem ? [{ path: `${path}/options/${index}/default`, message: `the default ${problem}` }] : [];
  }),
];

const reportProblems = ({ reports }: PlayOffer, path: string): SchemaProblem[] =>
  duplicatesOf(reports.map((report) => report.index)).map((index) => ({ path: `${path}/reports`, message: `the report index ${index} is used twice` }));

const formProblems = ({ play, rooms, forms }: PlayOffer, path: string): SchemaProblem[] => {
  const racesOnArchipelago = play === 'race' && rooms.includes('archipelago');
  if (racesOnArchipelago && forms === undefined) return [{ path: `${path}/forms`, message: 'a race on an archipelago room names its forms' }];
  if (!racesOnArchipelago && forms !== undefined) return [{ path: `${path}/forms`, message: 'only a race on an archipelago room has forms' }];
  return duplicatesOf(forms ?? []).map((form) => ({ path: `${path}/forms`, message: `the form ${form} is named twice` }));
};

const roomProblems = ({ play, rooms }: PlayOffer, path: string): SchemaProblem[] => [
  ...duplicatesOf(rooms).map((room) => ({ path: `${path}/rooms`, message: `the room ${room} is named twice` })),
  ...rooms.flatMap((room) => {
    const failure = lobbyKindFailure({ play, room });
    return failure ? [{ path: `${path}/rooms`, message: failure.message }] : [];
  }),
];

const offerProblems = (offer: PlayOffer, index: number): SchemaProblem[] => {
  const path = `/plays/${index}`;
  return [...roomProblems(offer, path), ...optionProblems(offer, path), ...reportProblems(offer, path), ...formProblems(offer, path)];
};

export { offerProblems };
