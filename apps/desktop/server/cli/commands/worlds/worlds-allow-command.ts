/* @layer server @kind logic */
import { worldAccessCommand } from './world-access-command';

const worldsAllowCommand = worldAccessCommand(true);

export { worldsAllowCommand };
