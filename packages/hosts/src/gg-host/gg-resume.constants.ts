/* @layer core @kind config */

const ROOM_PATH = /\/room\/([^/?#]+)/;

const GG_RESUME_TEXT = {
  noRoom: 'This run has no archipelago.gg room to wake. Run again makes a new one.',
  waking: 'archipelago.gg to wake the room',
  password: 'the room to confirm its password',
  unconfirmed: (timeoutMs: number) => `archipelago.gg did not confirm the room stopped within ${timeoutMs} ms`,
} as const;

export { GG_RESUME_TEXT, ROOM_PATH };
