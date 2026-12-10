/* @layer server @kind logic */
import { worldAccessCommand } from './world-access-command';

const worldsDenyCommand = worldAccessCommand(false);

export { worldsDenyCommand };
