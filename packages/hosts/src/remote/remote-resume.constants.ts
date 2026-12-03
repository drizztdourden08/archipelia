/* @layer core @kind config */

const ROOM_STATE = { kept: 'room=kept', gone: 'room=gone', noSeed: 'room=noseed' } as const;

const REMOTE_RESUME_TEXT = {
  folderGone: (dir: string) => `The room folder ${dir} is gone from the server. Its saved progress cannot resume. Run again makes a new seed.`,
  seedGone: (zip: string) => `The seed file ${zip} is gone from the server. The room cannot resume. Run again makes a new seed.`,
  unchecked: (detail: string) => `Could not check the room folder on the server: ${detail}`,
} as const;

export { REMOTE_RESUME_TEXT, ROOM_STATE };
