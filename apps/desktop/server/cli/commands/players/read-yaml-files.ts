/* @layer server @kind logic */
import { readdir, readFile, stat } from 'node:fs/promises';
import { basename, join } from 'node:path';
import { YAML_FILE } from './players.constants';
import type { YamlFile } from './players.type';

const readYamlFiles = async (path: string): Promise<YamlFile[]> => {
  const info = await stat(path).catch(() => undefined);
  if (!info) throw new Error(`${path} does not exist.`);
  const paths = info.isDirectory()
    ? (await readdir(path)).filter((entry) => YAML_FILE.test(entry)).sort().map((entry) => join(path, entry))
    : [path];
  if (paths.length === 0) throw new Error(`${path} holds no .yaml or .yml file.`);
  return Promise.all(paths.map(async (file) => ({ name: basename(file), text: await readFile(file, 'utf8') })));
};

export { readYamlFiles };
