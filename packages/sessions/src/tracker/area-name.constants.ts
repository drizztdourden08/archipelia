/* @layer core @kind config */
const OOT_GAME = 'Ocarina of Time';

const AREA_NAMES: ReadonlyMap<string, string> = new Map([
  ['KF', 'Kokiri Forest'],
  ['LW', 'Lost Woods'],
  ['SFM', 'Sacred Forest Meadow'],
  ['HF', 'Hyrule Field'],
  ['LH', 'Lake Hylia'],
  ['GV', 'Gerudo Valley'],
  ['GF', 'Gerudo Fortress'],
  ['Wasteland', 'Haunted Wasteland'],
  ['Colossus', 'Desert Colossus'],
  ['Market', 'Market'],
  ['ToT', 'Temple of Time'],
  ['HC', 'Hyrule Castle'],
  ['OGC', 'Ganons Castle Outside'],
  ['Kak', 'Kakariko Village'],
  ['Graveyard', 'Graveyard'],
  ['DMT', 'Death Mountain Trail'],
  ['DMC', 'Death Mountain Crater'],
  ['GC', 'Goron City'],
  ['ZR', 'Zoras River'],
  ['ZD', 'Zoras Domain'],
  ['ZF', 'Zoras Fountain'],
  ['LLR', 'Lon Lon Ranch'],
  ['Song', 'Songs'],
  ['Sheik', 'Sheik'],
  ['Hideout', 'Gerudo Hideout'],
  ['Queen', 'Deku Tree'],
  ['King', 'Dodongos Cavern'],
  ['Barinade', 'Jabu Jabus Belly'],
  ['Phantom', 'Forest Temple'],
  ['Volvagia', 'Fire Temple'],
  ['Morpha', 'Water Temple'],
  ['Bongo', 'Shadow Temple'],
  ['Twinrova', 'Spirit Temple'],
]);

const SHORT_CODE = /^(?:[A-Z]{2,3}|Kak|ToT)$/;

const PLACE_SEPARATOR = /^[\s:-]+/;

export { AREA_NAMES, OOT_GAME, PLACE_SEPARATOR, SHORT_CODE };
