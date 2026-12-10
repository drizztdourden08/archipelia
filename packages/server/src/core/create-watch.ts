/* @layer core @kind logic */
const createWatch = <T>() => {
  const listeners = new Set<(value: T) => void>();
  const notify = (value: T) => {
    for (const listener of listeners) listener(value);
  };
  const watch = (listener: (value: T) => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  return { notify, watch };
};

export { createWatch };
