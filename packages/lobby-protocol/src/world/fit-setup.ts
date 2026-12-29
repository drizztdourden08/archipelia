/* @layer protocol @kind logic */
import type { LobbySetup } from '../messages/setup.type';
import type { ArchipeliaWorld } from '../messages/world.type';
import type { LobbyKind } from '../protocol/play.type';
import { filledOptions } from './filled-options';
import { raceFormPick } from './race-form-pick';
import { setupExtrasProblem } from './setup-extras-problem';
import type { SetupFit } from './world.type';

const refused = (message: string): SetupFit => ({ ok: false, failure: { code: 'setup-refused', message, field: 'setup' } });

const offerOf = ({ plays }: ArchipeliaWorld, { play, room }: LobbyKind) => plays.find((offer) => offer.play === play && offer.rooms.includes(room));

const fitSetup = (world: ArchipeliaWorld, kind: LobbyKind, setup: LobbySetup): SetupFit => {
  if (setup.game.id !== world.game.id) return refused(`The setup is for ${setup.game.id}, the world for ${world.game.id}.`);
  if (setup.play !== kind.play) return refused(`The setup is for a ${setup.play}, the lobby is a ${kind.play}.`);
  const offer = offerOf(world, kind);
  if (!offer) return refused(`${world.game.name} has no ${kind.play} on a ${kind.room} room.`);
  const extras = setupExtrasProblem(world, setup);
  if (extras) return refused(extras);
  const fromDeclaration = world.apworld === undefined;
  const options = filledOptions(fromDeclaration ? (offer.options ?? []) : offer.options, setup.options, fromDeclaration);
  if (!options.ok) return refused(options.problem);
  const picked = raceFormPick(offer, kind, setup.form);
  if (!picked.ok) return refused(picked.problem);
  return { ok: true, setup: { ...setup, options: options.options, ...(picked.form ? { form: picked.form } : {}) } };
};

export { fitSetup };
