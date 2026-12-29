/* @layer testing @kind logic */
import type { RaceClient } from './race.type';

const waitForPhase = async (client: RaceClient, wanted: string): Promise<void> => {
  for (;;) if ((await client.next('lobby.state')).phase === wanted) return;
};

export { waitForPhase };
