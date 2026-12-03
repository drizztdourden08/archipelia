/* @layer core @kind logic */
import type { RemoteLayout } from './remote-layout.type';
import type { SshSession } from './remote.type';
import { keptRoomScript } from './kept-room-script';
import { REMOTE_RESUME_TEXT, ROOM_STATE } from './remote-resume.constants';

const missingSentence = (state: string, layout: RemoteLayout, detail: string) => {
  if (state === ROOM_STATE.gone) return REMOTE_RESUME_TEXT.folderGone(layout.dir);
  if (state === ROOM_STATE.noSeed) return REMOTE_RESUME_TEXT.seedGone(layout.zip);
  return REMOTE_RESUME_TEXT.unchecked(detail);
};

const assertRoomKept = async (ssh: SshSession, layout: RemoteLayout, log: (line: string) => void) => {
  const { code, stdout, stderr } = await ssh.exec(keptRoomScript(layout));
  const state = stdout.trim();
  if (state === ROOM_STATE.kept) return;
  const sentence = missingSentence(state, layout, (stderr || `exit ${code}`).trim());
  log(sentence);
  throw new Error(sentence);
};

export { assertRoomKept };
