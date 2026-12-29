/* @layer protocol @kind logic */
import type { ArchipeliaWorld, OptionDefinition } from '../messages/world.type';

const withApworldOptions = (world: ArchipeliaWorld, options: OptionDefinition[]): ArchipeliaWorld => ({
  ...world,
  plays: world.plays.map((offer) => (offer.play === 'race' ? { ...offer, options } : offer)),
});

export { withApworldOptions };
