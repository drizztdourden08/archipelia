/* @layer server @kind logic */
const untilInterrupt = (also: Promise<void> = new Promise<void>(() => undefined)): Promise<void> =>
  new Promise<void>((resolve) => {
    const stop = () => {
      process.off('SIGINT', stop);
      process.off('SIGTERM', stop);
      resolve();
    };
    process.on('SIGINT', stop);
    process.on('SIGTERM', stop);
    void also.then(stop);
  });

export { untilInterrupt };
