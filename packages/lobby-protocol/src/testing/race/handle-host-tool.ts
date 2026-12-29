/* @layer testing @kind logic */
import type { MemberRemove, RaceBegin, RaceCancel, RaceEnd } from '../../messages/race.type';
import type { HostTool, RaceLink, RaceLobby } from './race.type';
import { broadcast } from './broadcast';
import { broadcastState } from './broadcast-state';
import { finishRace } from './finish-race';
import { sendFailure } from './send-failure';
import { sendPlay } from './send-play';

const phaseRefused = (link: RaceLink, tool: HostTool, lobby: RaceLobby): void =>
  sendFailure(link, { code: 'race-phase', message: `${tool.type} does not fit the ${lobby.phase} phase.` }, tool.seq);

const begin = (link: RaceLink, lobby: RaceLobby, tool: RaceBegin): void => {
  if (lobby.phase !== 'open') return phaseRefused(link, tool, lobby);
  lobby.phase = 'countdown';
  lobby.visibility = tool.visibility;
  lobby.startAt = link.world.now() + tool.countdownMs;
  broadcastState(lobby);
  broadcast(lobby, { type: 'race.start', at: lobby.startAt, countdownMs: tool.countdownMs, visibility: tool.visibility });
  lobby.timer = setTimeout(() => {
    if (lobby.phase !== 'countdown') return;
    lobby.phase = 'running';
    broadcastState(lobby);
  }, tool.countdownMs);
};

const cancel = (link: RaceLink, lobby: RaceLobby, tool: RaceCancel): void => {
  if (lobby.phase !== 'countdown') return phaseRefused(link, tool, lobby);
  clearTimeout(lobby.timer);
  lobby.phase = 'open';
  delete lobby.startAt;
  broadcastState(lobby);
};

const end = (link: RaceLink, lobby: RaceLobby, tool: RaceEnd): void => {
  if (lobby.phase !== 'running' && lobby.phase !== 'countdown') return phaseRefused(link, tool, lobby);
  finishRace(lobby, link.world.now());
};

const remove = (lobby: RaceLobby, tool: MemberRemove): void => {
  const member = lobby.members.find((candidate) => candidate.id === tool.member);
  if (member === undefined || member.state === 'removed') return;
  sendPlay(member.transport, 's2c', { type: 'admission', state: 'removed', ...(tool.reason ? { reason: tool.reason } : {}) });
  member.state = 'removed';
  broadcastState(lobby);
};

const handleHostTool = (link: RaceLink, lobby: RaceLobby, tool: HostTool): void => {
  if (link.member?.host !== true) {
    sendFailure(link, { code: 'not-host', message: `Only the host may send ${tool.type}.` }, tool.seq);
    return;
  }
  switch (tool.type) {
    case 'race.begin':
      return begin(link, lobby, tool);
    case 'race.cancel':
      return cancel(link, lobby, tool);
    case 'race.end':
      return end(link, lobby, tool);
    case 'race.late':
      lobby.lateJoin = tool.allow;
      return broadcastState(lobby);
    case 'member.remove':
      return remove(lobby, tool);
  }
};

export { handleHostTool };
