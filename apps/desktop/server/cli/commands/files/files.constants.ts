/* @layer server @kind config */
const FILE_KINDS: Readonly<Record<string, string>> = {
  zip: 'zip',
  spoiler: 'spoiler',
  log: 'generate-log',
  'server-log': 'server-log',
  save: 'save',
  slot: 'slot',
};

const FILES_GET_USAGE = 'files get <lobby> <zip|spoiler|log|save|slot> [slot name] [--out <path>] [--yes]';

export { FILE_KINDS, FILES_GET_USAGE };
