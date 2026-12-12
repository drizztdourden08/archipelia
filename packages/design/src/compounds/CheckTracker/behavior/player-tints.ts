/* @layer renderer-app @kind logic */
import { createContext } from 'react';

const PlayerTints = createContext<readonly string[]>([]);

export { PlayerTints };
