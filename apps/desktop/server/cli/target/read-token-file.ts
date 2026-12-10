/* @layer server @kind logic */
import { readFile } from 'node:fs/promises';
import { NO_SERVER, START_HINT } from './target.constants';

const readTokenFile = async (path: string): Promise<string> => {
  try {
    return (await readFile(path, 'utf8')).trim();
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOENT') throw Object.assign(new Error(`The admin token file ${path} does not exist, so the server never ran here. ${START_HINT}`), { code: NO_SERVER });
    if (code === 'EACCES' || code === 'EPERM') {
      throw new Error(`The admin token file ${path} is not readable by this user. Run as the service user, or with sudo.`);
    }
    throw error;
  }
};

export { readTokenFile };
