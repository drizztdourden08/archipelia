/* @layer core @kind logic */
import { isRecord } from '@archipelia/model';
import { HOST_TOOL_URL, SHA256_HEX } from './parse-host-tools.constants';
import type { HostToolAsset } from './registry.type';

const parseHostToolAsset = (value: unknown): HostToolAsset | null => {
  if (!isRecord(value)) return null;
  const { url, size, sha256 } = value;
  if (typeof url !== 'string' || !HOST_TOOL_URL.test(url)) return null;
  if (typeof size !== 'number' || !Number.isInteger(size) || size < 1) return null;
  if (typeof sha256 !== 'string' || !SHA256_HEX.test(sha256)) return null;
  return { url, size, sha256 };
};

export { parseHostToolAsset };
