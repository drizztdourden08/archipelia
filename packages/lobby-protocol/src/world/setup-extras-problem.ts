/* @layer protocol @kind logic */
import type { LobbySetup } from '../messages/setup.type';
import type { ArchipeliaWorld } from '../messages/world.type';

const setupExtrasProblem = ({ facts, data }: ArchipeliaWorld, setup: LobbySetup): string | null => {
  const missing = facts.find((fact) => !setup.facts.some((sent) => sent.name === fact.name));
  if (missing) return `The setup needs the fact ${missing.name} (${missing.label}).`;
  const unknown = setup.facts.find((sent) => !facts.some((fact) => fact.name === sent.name));
  if (unknown) return `The fact ${unknown.name} is not one of this game's facts.`;
  if (setup.data === undefined) return null;
  if (data === undefined) return 'This game takes no setup data.';
  return setup.data.size > data.maxBytes ? `The setup data is at most ${data.maxBytes} bytes.` : null;
};

export { setupExtrasProblem };
