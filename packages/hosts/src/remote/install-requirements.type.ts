/* @layer core @kind types */
import type { RemoteLayout } from './remote-layout.type';
import type { SshSession } from './remote.type';

type RequirementsInstall = { ssh: SshSession; layout: RemoteLayout; python: string; version: string; push: (line: string) => void };

export type { RequirementsInstall };
