/* @layer tests @kind test */
import type { RoundState } from '@drizztdourden08/archipelia-lobby-protocol';
import { LIVE_CAPABILITY, PICTURE_CAPABILITY, PLAY_CAPABILITIES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { gameOpens } from './open-kit';
import { connect, helloOf } from './race-kit';
import { startService } from './security-kit';

type Player = { client: RaceClient; id: string };

const CAPABILITIES = [...PLAY_CAPABILITIES.seek, LIVE_CAPABILITY, PICTURE_CAPABILITY];

const dataOf = (text: string): string => Buffer.from(text, 'utf8').toString('base64');

const startSeek = async (names: string[]) => {
  let ahead = 0;
  const base = Date.now();
  const kit = await startService({ now: () => base + ahead });
  await kit.service.access.set({ mode: 'anybody' });
  const host = connect(kit);
  host.send(gameOpens({ play: 'seek', room: 'self' }));
  const { lobby } = await host.next('lobby.open.reply');
  host.send(helloOf(lobby.joinToken, 'Host', { capabilities: CAPABILITIES, host: lobby.hostToken }));
  const players = new Map<string, Player>([['Host', { client: host, id: (await host.next('welcome')).member.id }]]);
  for (const name of names) {
    const client = connect(kit);
    client.send(helloOf(lobby.joinToken, name, { capabilities: CAPABILITIES }));
    players.set(name, { client, id: (await client.next('welcome')).member.id });
  }
  const playerOf = (name: string): Player => {
    const player = players.get(name);
    if (!player) throw new Error(`no player named ${name}`);
    return player;
  };
  const stop = async () => {
    for (const { client } of players.values()) client.close();
    await kit.stop();
  };
  return { playerOf, advance: (ms: number) => { ahead += ms; }, stop };
};

const stateUntil = async (client: RaceClient, wanted: (state: RoundState) => boolean): Promise<RoundState> => {
  for (;;) {
    const state = await client.next('round.state');
    if (wanted(state)) return state;
  }
};

const settled = async ({ client }: Player, seq: number): Promise<void> => {
  client.send({ type: 'time.ping', seq, sent: seq });
  await client.next('time.pong');
};

export { dataOf, settled, startSeek, stateUntil };
