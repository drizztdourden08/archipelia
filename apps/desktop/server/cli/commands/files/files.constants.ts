/* @layer server @kind config */
const FILE_KINDS: Readonly<Record<string, string>> = {
  zip: 'zip',
  spoiler: 'spoiler',
  log: 'generate-log',
  'server-log': 'server-log',
  save: 'save',
  slot: 'slot',
};

export { FILE_KINDS };
