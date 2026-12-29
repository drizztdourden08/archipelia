/* @layer core @kind logic */
import type { Failure } from '@drizztdourden08/archipelia-lobby-protocol';
import type { Lobby } from '@archipelia/model';

const phaseRefused = ({ phase }: Lobby, what: string): Failure => ({ code: 'race-phase', message: `${what} does not fit the ${phase} phase.` });

export { phaseRefused };
