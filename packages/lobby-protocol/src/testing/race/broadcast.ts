/* @layer testing @kind logic */
import type { PlayServerMessage } from '../../messages/play-message.type';
import type { RaceLobby } from './race.type';
import { sendPlay } from './send-play';

const broadcast = (lobby: RaceLobby, message: PlayServerMessage): void => {
  for (const member of lobby.members) {
    if (member.state !== 'removed') sendPlay(member.transport, 's2c', message);
  }
};

export { broadcast };
