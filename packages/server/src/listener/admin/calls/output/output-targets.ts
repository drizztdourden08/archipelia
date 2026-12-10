/* @layer core @kind logic */
import type { DataFiles, Lobby } from '@archipelia/model';
import { GENERATE_LOG, PLAIN_NAME, SAVE_FILE, SERVER_LOG, SPOILER_FILE } from './output.constants';
import type { OutputKind, OutputTarget } from './output.type';
import { slotTargets } from './slot-targets';

const fileTarget = (files: DataFiles, path: string, name: string, kind: OutputKind): OutputTarget => ({ name, kind, bytes: () => files.readBytes(path) });

const outputTargets = async (files: DataFiles, lobby: Lobby): Promise<OutputTarget[]> => {
  if (!lobby.sessionId || !lobby.room) throw new Error('the lobby has not generated yet');
  const dir = `${lobby.sessionId}/output`;
  const beside = (await files.list(dir)).filter((entry) => !entry.isDirectory && PLAIN_NAME.test(entry.name)).map((entry) => entry.name);
  const named = (pattern: RegExp, kind: OutputKind) => beside.filter((name) => pattern.test(name)).map((name) => fileTarget(files, `${dir}/${name}`, name, kind));
  return [
    ...(PLAIN_NAME.test(lobby.room.zip) ? [fileTarget(files, `${dir}/${lobby.room.zip}`, lobby.room.zip, 'zip')] : []),
    ...named(SPOILER_FILE, 'spoiler'),
    fileTarget(files, `${lobby.sessionId}/${GENERATE_LOG}`, GENERATE_LOG, 'generate-log'),
    fileTarget(files, `${lobby.sessionId}/${SERVER_LOG}`, SERVER_LOG, 'server-log'),
    ...named(SAVE_FILE, 'save'),
    ...slotTargets(files, lobby),
  ];
};

export { outputTargets };
