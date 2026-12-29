/* @layer core @kind logic */
import { networkInterfaces } from 'node:os';

const listOwnAddresses = (): string[] =>
  Object.values(networkInterfaces()).flatMap((entries) => (entries ?? []).map(({ address }) => address.replace(/%.*$/, '')));

export { listOwnAddresses };
