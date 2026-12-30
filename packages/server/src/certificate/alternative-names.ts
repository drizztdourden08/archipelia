/* @layer core @kind logic */
import * as x509 from '@peculiar/x509';
import type { SubjectNames } from './certificate.type';

const alternativeNames = ({ dns, ips }: SubjectNames): x509.SubjectAlternativeNameExtension[] => {
  const names = [
    ...dns.map((value) => ({ type: 'dns' as const, value })),
    ...ips.map((value) => ({ type: 'ip' as const, value })),
  ];
  return names.length > 0 ? [new x509.SubjectAlternativeNameExtension(names)] : [];
};

export { alternativeNames };
