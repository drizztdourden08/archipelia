/* @layer server @kind logic */
import type { AdminLobby } from '@archipelia/model';
import type { CommandSpec } from '../../cli.type';
import { emitResult } from '../../output/emit-result';
import { jobProgress } from '../../progress/job-progress';
import { addressOf } from './address-of';
import { ROOM_TIMEOUT_MS } from './room.constants';
import { withLobby } from './with-lobby';

const roomVerbRun = (verb: 'stop' | 'resume'): CommandSpec['run'] => (context) =>
  withLobby(context, `room ${verb} <lobby>`, async (client, lobby) => {
    const progress = jobProgress(client, context);
    let view: AdminLobby | null;
    try {
      view = (await client.call(`room.${verb}`, { lobbyId: lobby.id }, { timeoutMs: ROOM_TIMEOUT_MS })) as AdminLobby | null;
    } finally {
      progress.stop();
    }
    const address = addressOf(view);
    const resumed = `The room of ${lobby.name} is up${address ? `. Players connect to ${address}` : '.'}`;
    return emitResult(context, view, () => context.out(verb === 'stop' ? `The room of ${lobby.name} is stopped.` : resumed));
  });

export { roomVerbRun };
