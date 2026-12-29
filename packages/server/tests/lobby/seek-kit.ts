/* @layer tests @kind test */
import type { RoundState, SetupOption } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENTS_CAPABILITY, LIVE_CAPABILITY, PICTURE_CAPABILITY, PLAY_CAPABILITIES, RELAY_CAPABILITY } from '@drizztdourden08/archipelia-lobby-protocol';
import type { RaceClient } from '@drizztdourden08/archipelia-lobby-protocol/testing';
import { gameOpens } from './open-kit';
import { connect, helloOf } from './race-kit';
import { startService } from './security-kit';

type Player = { client: RaceClient; id: string };

type Claim = RoundState['claims'][number];

const CAPABILITIES = [...PLAY_CAPABILITIES.seek, LIVE_CAPABILITY, PICTURE_CAPABILITY, EVENTS_CAPABILITY, RELAY_CAPABILITY];

const dataOf = (text: string): string => Buffer.from(text, 'utf8').toString('base64');

const startSeek = async (names: string[], options: SetupOption[] = []) => {
  let ahead = 0;
  const base = Date.now();
  const kit = await startService({ now: () => base + ahead });
  await kit.service.access.set({ mode: 'anybody' });
  const host = connect(kit);
  const opening = gameOpens({ play: 'seek', room: 'self' });
  host.send({ ...opening, setup: { ...opening.setup, options } });
  const { lobby } = await host.next('lobby.open.reply');
  host.send(helloOf(lobby.joinToken, 'Host', { capabilities: CAPABILITIES, host: lobby.hostToken }));
  const players = new Map<string, Player>([['Host', { client: host, id: (await host.next('welcome')).member.id }]]);
  const strays: RaceClient[] = [];
  const join = (name: string): RaceClient => {
    const client = connect(kit);
    strays.push(client);
    client.send(helloOf(lobby.joinToken, name, { capabilities: CAPABILITIES }));
    return client;
  };
  const enter = async (name: string): Promise<Player> => {
    const client = join(name);
    const player = { client, id: (await client.next('welcome')).member.id };
    players.set(name, player);
    return player;
  };
  for (const name of names) await enter(name);
  const playerOf = (name: string): Player => {
    const player = players.get(name);
    if (!player) throw new Error(`no player named ${name}`);
    return player;
  };
  const stop = async () => {
    for (const client of new Set([...strays, host])) client.close();
    await kit.stop();
  };
  return { playerOf, join, enter, advance: (ms: number) => { ahead += ms; }, stop };
};

const stateUntil = async (client: RaceClient, wanted: (state: RoundState) => boolean): Promise<RoundState> => {
  for (;;) {
    const state = await client.next('round.state');
    if (wanted(state)) return state;
  }
};

const hasClaim = (wanted: Claim['state'], by: Partial<Pick<Claim, 'seeker' | 'hider'>> = {}) => ({ claims }: RoundState): boolean =>
  claims.some(({ state, seeker, hider }) => state === wanted && seeker === (by.seeker ?? seeker) && hider === (by.hider ?? hider));

const settled = async ({ client }: Player, seq: number): Promise<void> => {
  client.send({ type: 'time.ping', seq, sent: seq });
  await client.next('time.pong');
};

export { dataOf, hasClaim, settled, startSeek, stateUntil };
