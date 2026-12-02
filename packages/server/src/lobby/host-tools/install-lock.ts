/* @layer core @kind logic */
const inflight = new Map<string, Promise<unknown>>();

const withInstallLock = <T,>(key: string, job: () => Promise<T>): Promise<T> => {
  const prior = inflight.get(key);
  const run = (async () => {
    if (prior) await prior.catch(() => undefined);
    return job();
  })();
  inflight.set(key, run);
  const release = () => {
    if (inflight.get(key) === run) inflight.delete(key);
  };
  run.then(release, release);
  return run;
};

export { withInstallLock };
