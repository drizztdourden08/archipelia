/* @layer server @kind logic */
import { writeFile } from 'node:fs/promises';

const saveYamlFile = async (path: string, yaml: string, overwrite: boolean): Promise<void> => {
  try {
    await writeFile(path, yaml, { encoding: 'utf8', flag: overwrite ? 'w' : 'wx' });
  } catch (error) {
    const { code, message } = error as NodeJS.ErrnoException;
    throw new Error(code === 'EEXIST' ? `${path} already exists. Add --yes to overwrite it.` : message, { cause: error });
  }
};

export { saveYamlFile };
