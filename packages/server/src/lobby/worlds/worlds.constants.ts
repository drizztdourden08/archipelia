/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';

const NO_WORLD: Failure = {
  code: 'setup-refused',
  field: 'setup',
  message: 'A race on an Archipelago room needs the Archipelia world of this game installed on the server.',
};

const APWORLD_MANIFEST = 'archipelago.json';

const APWORLD_OPTIONS = 'data/options.json';

export { APWORLD_MANIFEST, APWORLD_OPTIONS, NO_WORLD };
