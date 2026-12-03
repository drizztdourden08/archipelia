/* @layer core @kind logic */
import type { RequirementsInstall } from './install-requirements.type';
import { INSTALL_LOG, INSTALL_TIMEOUT_MS, UNKNOWN_VERSION } from './install-requirements.constants';
import { installScript } from './install-script';
import { mustExec } from './must-exec';
import { shellQuote } from './shell-quote';

const finished = async (done: Promise<number | null>) => {
  let timer: NodeJS.Timeout | undefined;
  const late = new Promise<null>((resolve) => { timer = setTimeout(() => resolve(null), INSTALL_TIMEOUT_MS); });
  try {
    return await Promise.race([done, late]);
  } finally {
    clearTimeout(timer);
  }
};

const installRequirements = async ({ ssh, layout, python, version, push }: RequirementsInstall) => {
  const wanted = version || UNKNOWN_VERSION;
  const { stdout } = await ssh.exec(`cat ${shellQuote(layout.requirementsMarker)} 2>/dev/null`);
  if (stdout.trim() === wanted) {
    push(INSTALL_LOG.skipped(wanted));
    return;
  }
  push(INSTALL_LOG.started(wanted));
  const handle = await ssh.stream(installScript(layout, python), push);
  const code = await finished(handle.done);
  handle.close();
  if (code !== 0) {
    push(INSTALL_LOG.failed);
    throw new Error(INSTALL_LOG.failed);
  }
  await mustExec(ssh, `mkdir -p ${shellQuote(`${layout.apPath}/archipelia`)} && printf '%s' ${shellQuote(wanted)} > ${shellQuote(layout.requirementsMarker)}`, 'recording the installed requirements');
  push(INSTALL_LOG.done);
};

export { installRequirements };
