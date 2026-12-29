/* @layer protocol @kind data */
import { PLAY_LOBBY_PHASES, PLAY_UPLOAD_KINDS } from '../protocol/play.constants';
import { PLAY_ERROR_CODE_LIST } from '../protocol/play-error-rules.constants';
import { PROOF_DEFS } from './proof-defs';
import { RACE_DEFS } from './race-defs';
import { SCHEMA_DEFS } from './schema-defs';
import { SEEK_DEFS } from './seek-defs';
import { SETUP_DEFS } from './setup-defs';
import { TABLE_DEFS } from './table-defs';

const PLAY_SCHEMA_DEFS = {
  ...SCHEMA_DEFS,
  ...SETUP_DEFS,
  ...RACE_DEFS,
  ...PROOF_DEFS,
  ...SEEK_DEFS,
  ...TABLE_DEFS,
  lobbyPhase: { enum: PLAY_LOBBY_PHASES },
  uploadKind: { enum: PLAY_UPLOAD_KINDS },
  errorCode: { enum: PLAY_ERROR_CODE_LIST },
};

export { PLAY_SCHEMA_DEFS };
