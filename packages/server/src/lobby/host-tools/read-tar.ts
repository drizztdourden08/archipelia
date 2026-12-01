/* @layer core @kind logic */
import { TAR_BLOCK } from './host-tools.constants';
import type { UnpackedFile } from './host-tools.type';

const decoder = new TextDecoder();

const textAt = (bytes: Uint8Array, from: number, length: number): string => {
  const field = bytes.subarray(from, from + length);
  const end = field.indexOf(0);
  return decoder.decode(end < 0 ? field : field.subarray(0, end));
};

const isEnd = (bytes: Uint8Array, at: number): boolean => at + TAR_BLOCK > bytes.length || bytes.subarray(at, at + TAR_BLOCK).every((byte) => byte === 0);

const readTar = (bytes: Uint8Array): UnpackedFile[] => {
  const files: UnpackedFile[] = [];
  let longName: string | undefined;
  let at = 0;
  while (!isEnd(bytes, at)) {
    const size = Number.parseInt(textAt(bytes, at + 124, 12).trim() || '0', 8);
    const type = textAt(bytes, at + 156, 1);
    const prefix = textAt(bytes, at + 345, 155);
    const header = textAt(bytes, at, 100);
    const body = at + TAR_BLOCK;
    if (!Number.isFinite(size) || body + size > bytes.length) throw new Error('the tar archive is damaged');
    if (type === 'L') longName = textAt(bytes, body, size);
    else if (type === '' || type === '0') {
      files.push({ name: longName ?? (prefix ? `${prefix}/${header}` : header), bytes: bytes.slice(body, body + size) });
      longName = undefined;
    }
    at = body + Math.ceil(size / TAR_BLOCK) * TAR_BLOCK;
  }
  return files;
};

export { readTar };
