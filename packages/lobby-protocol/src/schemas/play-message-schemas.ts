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
import { LIVE_FRAME_SCHEMA, LIVE_SEND_SCHEMA, PICTURE_SEND_SCHEMA, PICTURE_SHOW_SCHEMA } from './live-schemas';
import {
  PLACE_COMMIT_SCHEMA,
  PLACE_REVEAL_SCHEMA,
  PLACE_SEAL_SCHEMA,
  ROUND_BEGIN_SCHEMA,
  ROUND_END_SCHEMA,
  SEEK_ANSWER_SCHEMA,
  SEEK_FOUND_SCHEMA,
} from './seek-client-schemas';
import { PLACE_FOUND_SCHEMA, ROUND_RESULTS_SCHEMA, ROUND_STATE_SCHEMA } from './seek-server-schemas';
import {
  EVENT_APPEND_SCHEMA,
  EVENT_ENTRY_SCHEMA,
  EVENT_TABLE_SCHEMA,
  RELAY_MESSAGE_SCHEMA,
  RELAY_SEND_SCHEMA,
  TABLE_KEEPER_SCHEMA,
  TABLE_STATE_SCHEMA,
} from './table-schemas';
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
  'round.begin': ROUND_BEGIN_SCHEMA,
  'round.end': ROUND_END_SCHEMA,
  'place.commit': PLACE_COMMIT_SCHEMA,
  'place.reveal': PLACE_REVEAL_SCHEMA,
  'seek.found': SEEK_FOUND_SCHEMA,
  'seek.answer': SEEK_ANSWER_SCHEMA,
  'picture.send': PICTURE_SEND_SCHEMA,
  'live.send': LIVE_SEND_SCHEMA,
  'place.seal': PLACE_SEAL_SCHEMA,
  'event.append': EVENT_APPEND_SCHEMA,
  'table.keeper': TABLE_KEEPER_SCHEMA,
  'relay.send': RELAY_SEND_SCHEMA,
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
  'round.state': ROUND_STATE_SCHEMA,
  'round.results': ROUND_RESULTS_SCHEMA,
  'picture.show': PICTURE_SHOW_SCHEMA,
  'live.frame': LIVE_FRAME_SCHEMA,
  'place.found': PLACE_FOUND_SCHEMA,
  'event.entry': EVENT_ENTRY_SCHEMA,
  'event.table': EVENT_TABLE_SCHEMA,
  'table.state': TABLE_STATE_SCHEMA,
  'relay.message': RELAY_MESSAGE_SCHEMA,
};

export { PLAY_CLIENT_SCHEMAS, PLAY_SERVER_SCHEMAS };
