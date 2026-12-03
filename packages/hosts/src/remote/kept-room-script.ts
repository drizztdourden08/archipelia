/* @layer core @kind logic */
import type { RemoteLayout } from './remote-layout.type';
import { shellQuote } from './shell-quote';
import { ROOM_STATE } from './remote-resume.constants';

const keptRoomScript = ({ dir, zip }: RemoteLayout) =>
  `if [ ! -d ${shellQuote(dir)} ]; then echo ${ROOM_STATE.gone}; elif [ ! -f ${shellQuote(zip)} ]; then echo ${ROOM_STATE.noSeed}; else echo ${ROOM_STATE.kept}; fi`;

export { keptRoomScript };
