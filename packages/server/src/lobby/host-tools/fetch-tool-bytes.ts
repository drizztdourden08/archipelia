/* @layer core @kind logic */
import { DOWNLOAD_TIMEOUT_MS } from './host-tools.constants';
import type { FetchBytes } from './host-tools.type';

const fetchToolBytes: FetchBytes = async (url) => {
  const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
  if (!response.ok) throw new Error(`the download answered ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
};

export { fetchToolBytes };
