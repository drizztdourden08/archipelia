/* @layer testing @kind logic */
import type { PlayHello } from '../../messages/play-hello.type';
import type { RaceClient } from './race.type';
import { createKeyPair } from './create-key-pair';

const joinWithKey = async (client: RaceClient, helloWith: (identity: NonNullable<PlayHello['identity']>) => PlayHello) => {
  const key = createKeyPair();
  client.send(helloWith({ alg: 'ed25519', publicKey: key.x }));
  const welcome = await client.next('welcome');
  return { key, welcome, nonce: welcome.identity?.nonce ?? '' };
};

export { joinWithKey };
