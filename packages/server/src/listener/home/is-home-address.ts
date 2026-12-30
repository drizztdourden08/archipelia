/* @layer core @kind logic */
import { inIpv4Range } from '../../network/address/in-ipv4-range';
import { HOME_IPV4_RANGES, HOME_V6_ADDRESS, MAPPED_V4_PREFIX } from './home.constants';

const isHomeAddress = (address: string): boolean => {
  const plain = address.replace(MAPPED_V4_PREFIX, '');
  return HOME_V6_ADDRESS.test(plain) || HOME_IPV4_RANGES.some(([base, prefix]) => inIpv4Range(plain, base, prefix));
};

export { isHomeAddress };
