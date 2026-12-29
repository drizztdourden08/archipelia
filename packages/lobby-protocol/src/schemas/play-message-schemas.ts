/* @layer protocol @kind data */
import { CLIENT_SCHEMAS, SERVER_SCHEMAS } from './message-schemas';
import { LOBBY_OPEN_SCHEMA, PLAY_HELLO_SCHEMA, PLAY_UPLOAD_BEGIN_SCHEMA } from './play-hello-schemas';
import { LOBBY_OPEN_REPLY_SCHEMA, LOBBY_SETUP_SCHEMA, PLAY_LOBBY_STATE_SCHEMA } from './play-lobby-schemas';
import {
  PLAY_ERROR_SCHEMA,
  PLAY_LOBBY_BROWSE_REPLY_SCHEMA,
  PLAY_LOBBY_INFO_REPLY_SCHEMA,
  PLAY_LOBBY_PROGRESS_SCHEMA,
  PLAY_WELCOME_SCHEMA,
} from './play-server-schemas';
import {
  MEMBER_REMOVE_SCHEMA,
  RACE_BEGIN_SCHEMA,
  RACE_CANCEL_SCHEMA,
  RACE_END_SCHEMA,
  RACE_LATE_SCHEMA,
  RACE_REPORT_SCHEMA,
  TIME_PING_SCHEMA,
} from './race-client-schemas';
import { BUILD_ANSWER_SCHEMA, BUILD_CHALLENGE_SCHEMA, IDENTITY_PROOF_SCHEMA } from './proof-schemas';
import { RACE_RESULTS_SCHEMA, RACE_STANDINGS_SCHEMA, RACE_START_SCHEMA, TIME_PONG_SCHEMA } from './race-server-schemas';

const PLAY_CLIENT_SCHEMAS = {
  ...CLIENT_SCHEMAS,
  hello: PLAY_HELLO_SCHEMA,
  'upload.begin': PLAY_UPLOAD_BEGIN_SCHEMA,
  'lobby.open': LOBBY_OPEN_SCHEMA,
  'race.report': RACE_REPORT_SCHEMA,
  'race.begin': RACE_BEGIN_SCHEMA,
  'race.cancel': RACE_CANCEL_SCHEMA,
  'race.end': RACE_END_SCHEMA,
  'race.late': RACE_LATE_SCHEMA,
  'member.remove': MEMBER_REMOVE_SCHEMA,
  'time.ping': TIME_PING_SCHEMA,
  'identity.proof': IDENTITY_PROOF_SCHEMA,
  'build.answer': BUILD_ANSWER_SCHEMA,
};

const PLAY_SERVER_SCHEMAS = {
  ...SERVER_SCHEMAS,
  'lobby.info.reply': PLAY_LOBBY_INFO_REPLY_SCHEMA,
  'lobby.browse.reply': PLAY_LOBBY_BROWSE_REPLY_SCHEMA,
  welcome: PLAY_WELCOME_SCHEMA,
  error: PLAY_ERROR_SCHEMA,
  'lobby.state': PLAY_LOBBY_STATE_SCHEMA,
  'lobby.progress': PLAY_LOBBY_PROGRESS_SCHEMA,
  'lobby.open.reply': LOBBY_OPEN_REPLY_SCHEMA,
  'lobby.setup': LOBBY_SETUP_SCHEMA,
  'race.start': RACE_START_SCHEMA,
  'race.standings': RACE_STANDINGS_SCHEMA,
  'race.results': RACE_RESULTS_SCHEMA,
  'time.pong': TIME_PONG_SCHEMA,
  'build.challenge': BUILD_CHALLENGE_SCHEMA,
};

export { PLAY_CLIENT_SCHEMAS, PLAY_SERVER_SCHEMAS };
