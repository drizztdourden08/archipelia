/* @layer renderer-app @kind logic */
import type { FactsPanelFact } from '@drizztdourden08/tessera/composites';
import type { SpoilerLog, SpoilerSection, SpoilerSetting } from '@archipelia/sessions/spoiler';

const factsOf = (settings: readonly SpoilerSetting[]): FactsPanelFact[] => settings.map(({ key, value }) => ({ label: key, value: value || 'none' }));

const lineFactOf = (line: string): FactsPanelFact => {
  const at = line.indexOf(': ');
  return at > 0 ? { label: line.slice(0, at).trim(), value: line.slice(at + 2).trim() } : { label: line.trim(), value: '' };
};

const sectionGroupOf = ({ title, lines }: SpoilerSection, index: number) => ({
  key: `section:${index}`,
  title,
  facts: lines.filter((line) => line.trim() !== '').map(lineFactOf),
});

const settingsGroupsOf = (log: SpoilerLog): { key: string; title: string; facts: FactsPanelFact[] }[] => [
  {
    key: 'world',
    title: 'Generation',
    facts: [{ label: 'Version', value: log.version }, { label: 'Seed', value: log.seed, mono: true, copyable: true }, ...factsOf(log.settings)],
  },
  ...log.players.map((player) => ({
    key: `player:${player.slot}`,
    title: `Slot ${player.slot}: ${player.name}`,
    facts: [{ label: 'Game', value: player.game }, ...factsOf(player.options)],
  })),
  ...log.sections.map(sectionGroupOf).filter(({ facts }) => facts.length > 0),
];

export { settingsGroupsOf };
