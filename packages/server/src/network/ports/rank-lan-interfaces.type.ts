/* @layer core @kind types */
import type { NetworkInterfaceInfo } from 'node:os';
import type { LanInterface } from './network-ports.type';

type NamedInterfaces = Record<string, NetworkInterfaceInfo[] | undefined>;

type Ranked = LanInterface & { virtual: boolean };

export type { NamedInterfaces, Ranked };
