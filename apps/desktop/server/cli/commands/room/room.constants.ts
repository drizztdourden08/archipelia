/* @layer server @kind config */
const ROOM_TIMEOUT_MS = 30 * 60 * 1000;

const NOT_READY_MARK = 'not ready: ';

const NOT_READY_HINT = [
  'See every slot with: archipelia-server players list <lobby>',
  'Approve a player with: archipelia-server players approve <lobby> <member>',
  'Allow a world with: archipelia-server worlds allow <lobby> <game>',
  'Remove a player with: archipelia-server players kick <lobby> <member>, or a host slot with: archipelia-server players remove <lobby> <slot>',
].join('\n');

export { NOT_READY_HINT, NOT_READY_MARK, ROOM_TIMEOUT_MS };
