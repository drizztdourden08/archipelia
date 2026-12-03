/* @layer core @kind logic */
import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import type { GgClient } from '../archipelago-gg/client.type';
import { assertUploadSize } from './upload-limit';
import { passwordCommand } from './room-password';

const openRoom = async (client: GgClient, seedFile: string, password?: string) => {
  const zip = await readFile(seedFile);
  assertUploadSize(zip.byteLength);
  const setPassword = password ? passwordCommand(password) : undefined;
  await client.adoptOwner();
  const seed = await client.upload(zip, basename(seedFile));
  const opened = await client.newRoom(seed);
  if (setPassword) await client.command(opened, setPassword).catch(async (error: unknown) => {
    await client.command(opened, '/exit').catch(() => undefined);
    throw error;
  });
  return opened;
};

export { openRoom };
