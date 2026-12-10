/* @layer core @kind logic */
import type { Document } from 'yaml';
import type { InstalledGame } from '@archipelia/model';
import { isRecord } from '@archipelia/model';
import { checkOptionValues } from './check-option-values';
import { schemaOfGame } from './schema-of-game';
import type { DocumentCheck, Identity } from './yaml.type';

const identityOf = (value: unknown): Identity | string => {
  if (!isRecord(value)) return 'is not a player file (a mapping with name and game)';
  if (typeof value.name !== 'string' || value.name.trim() === '') return 'has no name';
  if (isRecord(value.game)) return `gives the game of ${value.name} as a weighted list. Name one game`;
  if (typeof value.game !== 'string' || value.game === '') return `has no game for ${value.name}`;
  const block: unknown = value[value.game];
  return { name: value.name, game: value.game, options: isRecord(block) ? block : {} };
};

const checkDocument = (document: Document.Parsed, text: string, installed: InstalledGame[]): DocumentCheck => {
  const [error] = document.errors;
  if (error) return { issues: [`cannot be read: ${error.message}`] };
  const identity = identityOf(document.toJS());
  if (typeof identity === 'string') return { issues: [identity] };
  const { name, game, options } = identity;
  const world = installed.find((entry) => entry.game === game);
  if (!world) return { name, issues: [`${name} is for ${game}, which is not installed`] };
  const issues = checkOptionValues(schemaOfGame(world.schema), world.schema, options);
  return { name, issues, slot: { name, game, yaml: text } };
};

export { checkDocument };
