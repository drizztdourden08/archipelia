/* @layer renderer-app @kind config */
import { defineLayoutPreset } from '@drizztdourden08/brock-react';

export default defineLayoutPreset({
  revision: 6,
  onRevision: 'apply',
  rows: [
    ['main', { column: [['players', 'room'], ['tracker'], ['hints', 'spoiler']], sizes: [0.24, 0.52, 0.24] }],
    { cells: [['server-log', 'generation-log', 'console']], under: 'main' },
  ],
  sizes: [1, 0.3],
  widths: [[0.7, 0.3]],
});
