/* @layer protocol @kind logic */
import type { StartedFile } from '../../messages/server.type';
import { sha256Hex } from '../sha256-hex';
import { JOIN_TEXT } from './join.constants';
import type { LinkMessage, LobbyLink } from './join.type';

const chunkBytes = (part: LinkMessage) => (part.type === 'file.chunk' ? Buffer.byteLength(part.data, 'base64') : 0);

const receiveFile = async (link: LobbyLink, file: StartedFile): Promise<Uint8Array | string> => {
  let received = 0;
  const accept = (part: LinkMessage) => {
    received += chunkBytes(part);
    return received <= file.size;
  };
  const parts = await link.stream({ type: 'file.get', fileId: file.fileId }, (message) => message.type === 'file.done' || message.type === 'error', accept)
    .catch(() => null);
  const last = parts?.at(-1);
  if (!parts || last?.type !== 'file.done') return JOIN_TEXT.sizeMismatch;
  const bytes = new Uint8Array(Buffer.concat(parts.flatMap((part) => (part.type === 'file.chunk' ? [Buffer.from(part.data, 'base64')] : []))));
  if (bytes.length !== file.size) return JOIN_TEXT.sizeMismatch;
  return sha256Hex(bytes) === last.sha256 ? bytes : JOIN_TEXT.badFile;
};

export { receiveFile };
