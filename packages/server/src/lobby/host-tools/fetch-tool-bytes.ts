/* @layer core @kind logic */
import type { FetchBytes } from './host-tools.type';

const fetchToolBytes: FetchBytes = async (url) => {
  const response = await fetch(url, { redirect: 'follow' });
  if (!response.ok) throw new Error(`the download answered ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
};

export { fetchToolBytes };
