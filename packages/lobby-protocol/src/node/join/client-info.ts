/* @layer protocol @kind logic */
import type { ClientInfo } from '../../messages/hello.type';
import { CLIENT_ARCH, CLIENT_HOMEPAGE, CLIENT_ID, CLIENT_OS } from './join.constants';

const clientInfo = (name: string, version: string, platform: string = process.platform, arch: string = process.arch): ClientInfo => ({
  id: CLIENT_ID, name, version, platform: { os: CLIENT_OS[platform] ?? 'other', arch: CLIENT_ARCH[arch] ?? 'other' }, homepage: CLIENT_HOMEPAGE,
});

export { clientInfo };
