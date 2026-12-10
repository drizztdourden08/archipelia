/* @layer server @kind logic */
const onInterrupt = (stop: AbortController): (() => void) => {
  const abort = () => stop.abort();
  process.on('SIGINT', abort);
  process.on('SIGTERM', abort);
  return () => {
    process.off('SIGINT', abort);
    process.off('SIGTERM', abort);
  };
};

export { onInterrupt };
