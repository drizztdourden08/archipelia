/* @layer protocol @kind types */
import type {
  LOBBY_PLAYS,
  LOBBY_ROOMS,
  OPTION_KINDS,
  PLAY_CLIENT_MESSAGE_TYPES,
  PLAY_LOBBY_PHASES,
  PLAY_SERVER_MESSAGE_TYPES,
  PLAY_UPLOAD_KINDS,
  RACE_FORMS,
  RACE_REPORT_KINDS,
  RACER_STATES,
  REPORT_FIELD_KINDS,
  SELF_ROOM_PHASES,
  STANDINGS_VISIBILITY,
} from './play.constants';

type LobbyPlay = (typeof LOBBY_PLAYS)[number];
type LobbyRoom = (typeof LOBBY_ROOMS)[number];
type LobbyKind = { play: LobbyPlay; room: LobbyRoom };
type SelfRoomPhase = (typeof SELF_ROOM_PHASES)[number];
type PlayLobbyPhase = (typeof PLAY_LOBBY_PHASES)[number];
type PlayUploadKind = (typeof PLAY_UPLOAD_KINDS)[number];
type RaceReportKind = (typeof RACE_REPORT_KINDS)[number];
type RaceForm = (typeof RACE_FORMS)[number];
type RacerState = (typeof RACER_STATES)[number];
type StandingsVisibility = (typeof STANDINGS_VISIBILITY)[number];
type OptionKind = (typeof OPTION_KINDS)[number];
type ReportFieldKind = (typeof REPORT_FIELD_KINDS)[number];
type PlayClientMessageType = (typeof PLAY_CLIENT_MESSAGE_TYPES)[number];
type PlayServerMessageType = (typeof PLAY_SERVER_MESSAGE_TYPES)[number];

export type {
  LobbyKind,
  LobbyPlay,
  LobbyRoom,
  OptionKind,
  PlayClientMessageType,
  PlayLobbyPhase,
  PlayServerMessageType,
  PlayUploadKind,
  RaceForm,
  RaceReportKind,
  RacerState,
  ReportFieldKind,
  SelfRoomPhase,
  StandingsVisibility,
};
