/* @layer electron-main @kind logic */
import { parseServerUrl } from '@drizztdourden08/archipelia-lobby-protocol';
import { connectAdmin } from '@drizztdourden08/archipelia-lobby-protocol/node';
import type { AdminLobby } from '@archipelia/model';
import { isRecord } from '@archipelia/model';
import type { ServerInfo } from '../../../src/lobbies/lobbies.type';
import { serverUrlProblem } from '../../../src/lobbies/server-url-problem';
import type { AdminChannel, RemoteOptions } from '../lobbies.type';

const openRemoteChannel = async ({ url, token, certSha256 }: RemoteOptions): Promise<{ channel: AdminChannel; info: ServerInfo }> => {
  if (!parseServerUrl(url)) throw new Error(serverUrlProblem(url) ?? 'The address is not valid.');
  const client = await connectAdmin({ url, token, ...(certSha256 === undefined ? {} : { pin: certSha256 }) });
  const channel: AdminChannel = {
    call: (type, params) => client.call(type, params),
    watch: (listener) =>
      client.on('lobby.detail', (message) => {
        if (isRecord(message.lobby)) listener(message.lobby as AdminLobby);
      }),
    close: client.close,
    alive: client.alive,
  };
  return { channel, info: client.welcome.server as ServerInfo };
};

export { openRemoteChannel };
