/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import type { NetworkInterfaceInfoIPv4 } from 'node:os';
import { lanInterfacesOf } from '../../src/network/ports/lan-interfaces-of';

const nic = (address: string, mac: string, extra: Partial<NetworkInterfaceInfoIPv4> = {}): NetworkInterfaceInfoIPv4 => ({
  address, netmask: '255.255.255.0', family: 'IPv4', mac, internal: false, cidr: `${address}/24`, ...extra,
});

describe('K1 the LAN address pick', { tags: ['critical'] }, () => {
  test('skips the VirtualBox host-only adapter and picks the real LAN adapter', () => {
    const found = lanInterfacesOf({
      'VirtualBox Host-Only Network': [nic('192.168.56.1', '0a:00:27:00:00:0c')],
      Ethernet: [nic('192.168.2.41', 'aa:bb:cc:dd:ee:ff')],
    });
    expect(found.map((entry) => entry.address)).toEqual(['192.168.2.41']);
  });

  test('skips Hyper-V, WSL, Docker, loopback and link-local', () => {
    const found = lanInterfacesOf({
      'vEthernet (WSL)': [nic('172.20.0.1', '00:15:5d:00:00:01')],
      docker0: [nic('172.17.0.1', '02:42:00:00:00:01')],
      lo: [nic('127.0.0.1', '00:00:00:00:00:00', { internal: true })],
      Wifi: [nic('169.254.3.4', 'aa:bb:cc:00:00:01'), nic('10.0.0.8', 'aa:bb:cc:00:00:01')],
    });
    expect(found.map((entry) => entry.address)).toEqual(['10.0.0.8']);
  });

  test('falls back to a virtual adapter when it is the only one', () => {
    const found = lanInterfacesOf({ 'VMware Network Adapter VMnet1': [nic('192.168.10.1', '00:50:56:c0:00:01')] });
    expect(found.map((entry) => entry.address)).toEqual(['192.168.10.1']);
  });
});
