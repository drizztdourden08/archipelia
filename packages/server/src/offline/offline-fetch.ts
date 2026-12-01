/* @layer core @kind logic */
import { OFFLINE_MESSAGE } from './offline.constants';

const offlineFetch = (): Promise<never> => Promise.reject(new Error(OFFLINE_MESSAGE));

export { offlineFetch };
