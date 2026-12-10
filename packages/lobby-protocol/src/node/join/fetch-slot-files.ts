/* @layer protocol @kind logic */
import type { LobbyStarted, StartedFile } from '../../messages/server.type';
import { JOIN_TEXT, MAX_FILE_BYTES, MAX_JOIN_FILE_BYTES, ROOM_FILE_NAME } from './join.constants';
import type { JoinEvent, LobbyLink, ReceivedFile } from './join.type';
import { receiveFile } from './receive-file';

const fetchOne = async (link: LobbyLink, slot: string, file: StartedFile, room: number): Promise<ReceivedFile> => {
  const base = { slot, name: file.name, size: file.size };
  if (!ROOM_FILE_NAME.test(file.name)) return { ...base, refused: JOIN_TEXT.badKind };
  if (file.size > MAX_FILE_BYTES || file.size > room) return { ...base, refused: JOIN_TEXT.tooLarge };
  const bytes = await receiveFile(link, file);
  return typeof bytes === 'string' ? { ...base, refused: bytes } : { ...base, bytes };
};

const fetchSlotFiles = async (link: LobbyLink, started: LobbyStarted, slots: readonly string[], onEvent: (event: JoinEvent) => void): Promise<ReceivedFile[]> => {
  const received: ReceivedFile[] = [];
  let room = MAX_JOIN_FILE_BYTES;
  for (const slot of started.slots.filter((entry) => slots.includes(entry.name))) {
    for (const file of slot.files) {
      const result = await fetchOne(link, slot.name, file, room);
      if (result.bytes) room -= result.size;
      onEvent({ event: 'file', slot: slot.name, name: file.name, size: file.size, ...(result.refused ? { refused: result.refused } : {}) });
      received.push(result);
    }
  }
  return received;
};

export { fetchSlotFiles };
