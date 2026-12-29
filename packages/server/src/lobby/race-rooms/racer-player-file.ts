/* @layer core @kind logic */
import type { ArchipelagoPart } from '@drizztdourden08/archipelia-lobby-protocol';
import type { LobbySetupRecord } from '@archipelia/model';

const racerPlayerFile = ({ game, seedOption }: ArchipelagoPart, { options }: LobbySetupRecord, slot: string): string => {
  const gameOptions = Object.fromEntries(options.filter((option) => option.name !== seedOption).map((option) => [option.name, option.value]));
  return `${JSON.stringify({ name: slot, game, [game]: gameOptions }, null, 2)}\n`;
};

export { racerPlayerFile };
