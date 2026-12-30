/* @layer tests @kind helper */
import type { ReachPorts } from '../../src/start/reach/reach.type';
import { createFakeNetwork } from '../network/fake-network';
import { createFakeUpnp } from '../network/fake-router';

const fakeReachPorts = (): ReachPorts => {
  const net = createFakeNetwork({});
  return { network: net.ports, mapping: { openUdp: net.ports.openUdp, interfaces: net.ports.interfaces, createUpnp: createFakeUpnp().create, retryDelaysMs: [2, 2] }, lookup: null };
};

export { fakeReachPorts };
