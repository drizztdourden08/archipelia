/* @layer protocol @kind types */
import type { LobbyBrowseRequest } from './browse.type';
import type { LobbyInfoRequest } from './hello.type';
import type { LobbyOpen, LobbyOpenReply, PlayHello, PlayUploadBegin } from './play-hello.type';
import type { BuildAnswer, BuildChallenge, IdentityProof } from './proof.type';
import type {
  LobbySetupMessage,
  PlayLobbyBrowseReply,
  PlayLobbyInfoReply,
  PlayLobbyProgress,
  PlayLobbyState,
  PlayWelcome,
} from './play-server.type';
import type {
  MemberRemove,
  RaceBegin,
  RaceCancel,
  RaceEnd,
  RaceLate,
  RaceReport,
  RaceResults,
  RaceStandings,
  RaceStart,
  TimePing,
  TimePong,
} from './race.type';
import type { LiveFrame, LiveSend, PictureSend, PictureShow } from './live.type';
import type { PlaceCommit, PlaceFound, PlaceReveal, PlaceSeal, RoundBegin, RoundEnd, RoundResults, RoundState, SeekAnswer, SeekFound } from './seek.type';
import type { EventAppend, EventEntry, EventTable, RelayMessage, RelaySend, TableKeeper, TableState } from './table.type';
import type { AdmissionMessage, ErrorMessage, LobbyFailed, LobbyStarted, RoomStatus } from './server.type';
import type {
  FileChunk,
  FileDone,
  FileGet,
  Leave,
  Ready,
  SlotsOk,
  SlotsSet,
  UploadChunk,
  UploadDone,
  UploadReady,
} from './upload.type';

type PlayClientMessage =
  | LobbyInfoRequest
  | LobbyBrowseRequest
  | LobbyOpen
  | PlayHello
  | Ready
  | Leave
  | SlotsSet
  | PlayUploadBegin
  | UploadChunk
  | FileGet
  | RaceReport
  | RaceBegin
  | RaceCancel
  | RaceEnd
  | RaceLate
  | MemberRemove
  | TimePing
  | IdentityProof
  | BuildAnswer
  | RoundBegin
  | RoundEnd
  | PlaceCommit
  | PlaceReveal
  | SeekFound
  | SeekAnswer
  | PictureSend
  | LiveSend
  | PlaceSeal
  | EventAppend
  | TableKeeper
  | RelaySend;

type PlayServerMessage =
  | PlayLobbyInfoReply
  | PlayLobbyBrowseReply
  | LobbyOpenReply
  | PlayWelcome
  | ErrorMessage
  | AdmissionMessage
  | PlayLobbyState
  | PlayLobbyProgress
  | LobbyStarted
  | LobbyFailed
  | RoomStatus
  | SlotsOk
  | UploadReady
  | UploadDone
  | FileChunk
  | FileDone
  | LobbySetupMessage
  | RaceStart
  | RaceStandings
  | RaceResults
  | TimePong
  | BuildChallenge
  | RoundState
  | RoundResults
  | PictureShow
  | LiveFrame
  | PlaceFound
  | EventEntry
  | EventTable
  | TableState
  | RelayMessage;

type PlayMessage = PlayClientMessage | PlayServerMessage;

export type { PlayClientMessage, PlayMessage, PlayServerMessage };
