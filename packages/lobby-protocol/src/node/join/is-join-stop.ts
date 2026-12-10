/* @layer protocol @kind logic */
import type { JoinStop } from './join.type';

const isJoinStop = (error: unknown): error is JoinStop => error instanceof Error && 'state' in error && 'forget' in error;

export { isJoinStop };
