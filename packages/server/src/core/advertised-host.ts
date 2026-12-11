/* @layer core @kind logic */
import type { CoreNetwork } from './core-ports.type';

const advertisedHost = (network: CoreNetwork): (() => string) => {
  const { publicHost } = network;
  return publicHost ? () => publicHost : network.lanHost;
};

export { advertisedHost };
