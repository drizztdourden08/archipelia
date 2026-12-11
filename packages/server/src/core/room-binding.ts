/* @layer core @kind logic */
import { hostBinding } from '@archipelia/hosts';
import type { HostBinding } from '@archipelia/hosts';
import type { NetworkMode } from '../network';
import type { CoreNetwork } from './core-ports.type';

const advertisedHost = (network: CoreNetwork): (() => string) => {
  const { publicHost } = network;
  return publicHost ? () => publicHost : network.lanHost;
};

const roomBinding = (mode: NetworkMode, network: CoreNetwork): HostBinding => hostBinding(network.automation || mode === 'off', advertisedHost(network));

export { advertisedHost, roomBinding };
