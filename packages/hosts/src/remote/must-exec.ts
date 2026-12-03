/* @layer core @kind logic */
import type { SshSession } from './remote.type';

const mustExec = async (ssh: SshSession, script: string, what: string) => {
  const { code, stdout, stderr } = await ssh.exec(script);
  if (code !== 0) throw new Error(`${what} failed (exit ${code}): ${(stderr || stdout).trim()}`);
  return stdout;
};

export { mustExec };
