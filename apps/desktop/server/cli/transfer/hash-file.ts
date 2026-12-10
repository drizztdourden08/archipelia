/* @layer server @kind logic */
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';

const hashFile = async (path: string): Promise<string> => {
  const hash = createHash('sha256');
  for await (const part of createReadStream(path)) hash.update(part as Buffer);
  return hash.digest('hex');
};

export { hashFile };
