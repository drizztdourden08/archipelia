/* @layer protocol @kind logic */
import type { ArchipeliaWorld } from '../messages/world.type';
import type { SchemaProblem } from '../validate/validate.type';
import { duplicatesOf } from './duplicates-of';
import { offerProblems } from './offer-problems';

const archipelagoProblems = ({ plays, archipelago }: ArchipeliaWorld): SchemaProblem[] => {
  const needed = plays.some((offer) => offer.rooms.includes('archipelago'));
  return needed && archipelago === undefined ? [{ path: '/archipelago', message: 'a play on an archipelago room needs the archipelago part' }] : [];
};

const apworldProblems = ({ plays, apworld }: ArchipeliaWorld): SchemaProblem[] =>
  plays.flatMap((offer, index) => (apworld !== undefined && offer.options !== undefined
    ? [{ path: `/plays/${index}/options`, message: 'a world that names its apworld lists no options' }]
    : []));

const worldProblems = (world: ArchipeliaWorld): SchemaProblem[] => [
  ...duplicatesOf(world.plays.map((offer) => offer.play)).map((play) => ({ path: '/plays', message: `the play ${play} is declared twice` })),
  ...duplicatesOf(world.facts.map((fact) => fact.name)).map((name) => ({ path: '/facts', message: `the fact ${name} is declared twice` })),
  ...world.plays.flatMap(offerProblems),
  ...archipelagoProblems(world),
  ...apworldProblems(world),
];

export { worldProblems };
