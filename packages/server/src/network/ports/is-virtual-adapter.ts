/* @layer core @kind logic */
import { VIRTUAL_MAC_PREFIXES, VIRTUAL_NAME } from './virtual-adapter.constants';

const isVirtualAdapter = (name: string, mac: string): boolean =>
  VIRTUAL_NAME.test(name) || VIRTUAL_MAC_PREFIXES.some((prefix) => mac.toLowerCase().startsWith(prefix));

export { isVirtualAdapter };
