/* @layer server @kind logic */
import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { TEXT, YAML_FILE } from './join.constants';
import type { YamlEntry } from './join.type';
import { readYaml } from './read-yaml';

const pathsOf = async (path: string): Promise<string[]> => {
  if (!(await stat(path)).isDirectory()) return [path];
  const names = (await readdir(path)).filter((name) => YAML_FILE.test(name)).sort();
  if (names.length === 0) throw new Error(TEXT.noYamlInFolder);
  return names.map((name) => join(path, name));
};

const readYamls = async (path: string): Promise<YamlEntry[]> => {
  const entries: YamlEntry[] = [];
  for (const file of await pathsOf(path)) entries.push(await readYaml(file));
  const names = entries.map((entry) => entry.name);
  const twice = names.find((name, index) => names.indexOf(name) !== index);
  if (twice) throw new Error(`Two files name the player ${twice}. Each player needs its own name.`);
  return entries;
};

export { readYamls };
