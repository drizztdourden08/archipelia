/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';

const NO_WORLD: Failure = {
  code: 'setup-refused',
  field: 'setup',
  message: 'A race on an Archipelago room needs the Archipelia world of this game installed on the server.',
};

export { NO_WORLD };
