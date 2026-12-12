/* @layer renderer-app @kind logic */
import type { LobbyStageCode } from '@archipelia/design';
import { NETWORK_CODE_TEXT } from './stage.constants';
import type { NetworkPlace } from './stage.type';

const { section } = NETWORK_CODE_TEXT;

const networkCodes = ({ host, ip, port, lan }: NetworkPlace, room: string | null): LobbyStageCode[] => [
  ...(room ? [{ section, label: NETWORK_CODE_TEXT.room, value: room, copyLabel: NETWORK_CODE_TEXT.roomCopy }] : []),
  ...(host ? [{ section, label: NETWORK_CODE_TEXT.host, value: host, copyLabel: NETWORK_CODE_TEXT.hostCopy, icon: lan ? 'wifi' as const : 'monitor' as const }] : []),
  ...(ip ? [{ section, label: NETWORK_CODE_TEXT.ip, value: ip, copyLabel: NETWORK_CODE_TEXT.ipCopy }] : []),
  ...(port === undefined ? [] : [{ section, label: NETWORK_CODE_TEXT.port, value: String(port), copyLabel: NETWORK_CODE_TEXT.portCopy }]),
];

export { networkCodes };
