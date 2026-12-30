/* @layer core @kind logic */
import { HOME_PATH, ROOM_PATH } from './home.constants';

const isHomeRoute = (path: string): boolean => path === HOME_PATH || ROOM_PATH.test(path);

export { isHomeRoute };
