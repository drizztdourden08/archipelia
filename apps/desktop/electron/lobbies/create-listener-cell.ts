/* @layer electron-main @kind logic */
import { DEFAULT_PORT } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbyEndpoint } from '@archipelia/server';
import type { LobbyServerOptions, LobbyServerState } from '../../src/lobbies/lobbies.type';
import { createRetryTimer } from './create-retry-timer';
import { LISTEN_HOST } from './lobbies.constants';
import type { LobbyServerDeps, ListenerCell } from './lobbies.type';

const createListenerCell = ({ listen, automation, log }: Pick<LobbyServerDeps, 'listen' | 'automation' | 'log'>): ListenerCell => {
  const retry = createRetryTimer();
  let endpoint: LobbyEndpoint | undefined;
  let failure: string | undefined;
  let tried = false;
  let round = 0;

  const attempt = async (options: LobbyServerOptions, mine: number): Promise<void> => {
    try {
      const opened = await listen({ mode: options.mode, publicAddressLookup: options.publicLookup, ...(automation ? { port: 0 } : {}) });
      if (mine !== round) {
        await opened.stop();
        return;
      }
      endpoint = opened;
      failure = undefined;
      log(`lobby server listening on ${opened.host}:${opened.port}`);
    } catch (error) {
      if (mine !== round) return;
      endpoint = undefined;
      failure = error instanceof Error ? error.message : String(error);
      const busy = (error as { code?: string }).code === 'EADDRINUSE';
      if (!busy) {
        log(`the lobby server did not start: ${failure}`);
        return;
      }
      const wait = retry.schedule(() => void attempt(options, mine));
      log(`lobby server could not listen on ${LISTEN_HOST}:${DEFAULT_PORT}: ${failure}; retrying in ${wait / 1000} s`);
    }
  };

  const open: ListenerCell['open'] = async (options) => {
    round += 1;
    retry.cancel();
    await attempt(options, round);
    tried = true;
  };

  const close = async () => {
    round += 1;
    retry.cancel();
    const running = endpoint;
    endpoint = undefined;
    await running?.stop();
  };

  const state = (): LobbyServerState => {
    if (endpoint) return 'listening';
    return tried ? 'failed' : 'starting';
  };

  return { open, close, state, endpoint: () => endpoint, failure: () => failure };
};

export { createListenerCell };
