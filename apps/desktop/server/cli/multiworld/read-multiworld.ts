/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { parse } from 'yaml';
import type { Multiworld } from './multiworld.type';
import { parseMultiworld } from './parse-multiworld';

const readMultiworld = async (path: string): Promise<Multiworld> => {
  const full = resolve(path);
  const text = await readFile(full, 'utf8').catch(() => {
    throw new Error(`There is no file ${path}.`);
  });
  let raw: unknown;
  try {
    raw = parse(text);
  } catch (error) {
    throw new Error(`${path} is not valid YAML or JSON: ${(error as Error).message}`, { cause: error });
  }
  return parseMultiworld(raw, dirname(full));
};

export { readMultiworld };
