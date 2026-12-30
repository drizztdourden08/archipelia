/* @layer core @kind logic */
import { inIpv4Range } from '../../network/address/in-ipv4-range';
import { HOME_IPV4_RANGES, HOME_IPV6, MAPPED_IPV4 } from './home.constants';

const isHomeAddress = (address: string): boolean => {
  const plain = address.replace(MAPPED_IPV4, '');
  return HOME_IPV6.test(plain) || HOME_IPV4_RANGES.some(([base, prefix]) => inIpv4Range(plain, base, prefix));
};

export { isHomeAddress };
