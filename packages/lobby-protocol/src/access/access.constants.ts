/* @layer protocol @kind config */
import type { AccessSettings } from './access.type';

const ACCESS_MODES = ['closed', 'local', 'anybody', 'password'] as const;

const DEFAULT_ACCESS_SETTINGS: AccessSettings = { mode: 'local', allow: [], deny: [] };

const LOOPBACK_RANGES = ['127.0.0.0/8', '::1'] as const;

const IPV4_PART = /^\d{1,3}$/;
const HEX_GROUP = /^[0-9a-f]{1,4}$/i;
const PREFIX_DIGITS = /^\d{1,3}$/;
const IPV6_GROUPS = 8;
const V4_MAPPED_HEAD = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0xff, 0xff];

export { ACCESS_MODES, DEFAULT_ACCESS_SETTINGS, HEX_GROUP, IPV4_PART, IPV6_GROUPS, LOOPBACK_RANGES, PREFIX_DIGITS, V4_MAPPED_HEAD };
