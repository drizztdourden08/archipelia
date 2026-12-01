/* @layer core @kind logic */
import { isOffline } from './is-offline';
import { offlineFetch } from './offline-fetch';

const onlineFetch = (env: NodeJS.ProcessEnv = process.env): typeof fetch =>
  isOffline(env) ? offlineFetch : (input, init) => fetch(input, init);

export { onlineFetch };
