/* @layer core @kind logic */
import { HOST_NAME, PORT_SUFFIX } from './listener.constants';

const reachedHost = (header: string | undefined): string | undefined => {
  const name = header?.trim().toLowerCase().replace(PORT_SUFFIX, '');
  return name && HOST_NAME.test(name) ? name : undefined;
};

export { reachedHost };
