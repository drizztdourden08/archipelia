/* @layer server @kind logic */
import { parseAllDocuments } from 'yaml';
import { readYamlFiles } from '../players/read-yaml-files';
import type { YamlFile } from '../players/players.type';

const syntaxIssues = (files: readonly YamlFile[]): string[] =>
  files.flatMap((file) => parseAllDocuments(file.text).flatMap((document, index) =>
    document.errors.map((error) => `${file.name}, player file ${index + 1}: ${error.message}`)));

const readPlayerFiles = async (paths: readonly string[]): Promise<{ files: YamlFile[]; issues: string[] }> => {
  const files = (await Promise.all(paths.map(async (path, index) => {
    try {
      return await readYamlFiles(path);
    } catch (error) {
      throw new Error(`players[${index}]: ${(error as Error).message}`, { cause: error });
    }
  }))).flat();
  return { files, issues: syntaxIssues(files) };
};

export { readPlayerFiles };
