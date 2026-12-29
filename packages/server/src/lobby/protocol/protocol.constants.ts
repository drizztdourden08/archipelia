/* @layer core @kind config */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';

const NO_ENGINE: Failure = { code: 'refused', message: 'This server has no Archipelago engine installed.' };

export { NO_ENGINE };
