/* @layer protocol @kind logic */
import type { ArchipeliaWorld } from '../messages/world.type';
import type { SchemaProblem } from '../validate/validate.type';
import { duplicatesOf } from './duplicates-of';
import { offerProblems } from './offer-problems';

const archipelagoProblems = ({ plays, archipelago }: ArchipeliaWorld): SchemaProblem[] => {
  const offers = plays.filter((offer) => offer.rooms.includes('archipelago'));
  if (offers.length > 0 && archipelago === undefined) return [{ path: '/archipelago', message: 'a play on an archipelago room needs the archipelago part' }];
  const seed = archipelago?.seedOption;
  if (seed === undefined) return [];
  const textEverywhere = offers.every((offer) => offer.options.find((option) => option.name === seed)?.kind === 'text');
  return textEverywhere ? [] : [{ path: '/archipelago/seedOption', message: `every archipelago play declares ${seed} as a text option` }];
};

const worldProblems = (world: ArchipeliaWorld): SchemaProblem[] => [
  ...duplicatesOf(world.plays.map((offer) => offer.play)).map((play) => ({ path: '/plays', message: `the play ${play} is declared twice` })),
  ...duplicatesOf(world.facts.map((fact) => fact.name)).map((name) => ({ path: '/facts', message: `the fact ${name} is declared twice` })),
  ...world.plays.flatMap(offerProblems),
  ...archipelagoProblems(world),
];

export { worldProblems };
