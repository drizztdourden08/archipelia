/* @layer protocol @kind logic */
import type { PlayOffer } from '../messages/world.type';
import type { LobbyKind, RaceForm } from '../protocol/play.type';
import { DEFAULT_RACE_FORM } from '../protocol/world.constants';
import type { FormPick } from './world.type';

const raceFormPick = ({ forms = [] }: PlayOffer, { play, room }: LobbyKind, wanted: RaceForm | undefined): FormPick => {
  if (play !== 'race' || room !== 'archipelago') {
    return wanted === undefined ? { ok: true } : { ok: false, problem: 'Only a race on an archipelago room has a form.' };
  }
  const form = wanted ?? forms[0] ?? DEFAULT_RACE_FORM;
  return forms.includes(form) ? { ok: true, form } : { ok: false, problem: `This race offers the forms ${forms.join(', ')}, not ${form}.` };
};

export { raceFormPick };
