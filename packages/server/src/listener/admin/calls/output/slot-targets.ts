/* @layer core @kind logic */
import type { DataFiles, Lobby } from '@archipelia/model';
import { zipEntries, zipEntryBytes } from '@archipelia/model/zip';
import { SLOT_PREFIX } from './output.constants';
import type { OutputTarget } from './output.type';

const slotTargets = (files: DataFiles, lobby: Lobby): OutputTarget[] => {
  const room = lobby.room;
  if (!room) return [];
  return room.files.map((file) => ({
    name: `${SLOT_PREFIX}${file.slot}/${file.name}`, kind: 'slot', slot: file.slot, size: file.size,
    bytes: async () => {
      const zip = await files.readBytes(`${lobby.sessionId}/output/${room.zip}`);
      const entry = zip ? zipEntries(zip).find((candidate) => candidate.name === file.entry) : undefined;
      return zip && entry ? zipEntryBytes(zip, entry) : null;
    },
  }));
};

export { slotTargets };
