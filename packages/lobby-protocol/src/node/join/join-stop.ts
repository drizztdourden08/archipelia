/* @layer protocol @kind logic */
import type { JoinStop, JoinStopState } from './join.type';

const joinStop = (state: JoinStopState, message: string, forget = false): JoinStop => Object.assign(new Error(message), { state, forget });

export { joinStop };
