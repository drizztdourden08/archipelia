/* @layer core @kind logic */
import { OFFLINE_ENV } from './offline.constants';

const isOffline = (env: NodeJS.ProcessEnv = process.env): boolean => env[OFFLINE_ENV] === '1';

export { isOffline };
