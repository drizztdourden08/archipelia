/* @layer core @kind logic */

const createRoundTimers = () => {
  const timers = new Map<string, NodeJS.Timeout[]>();

  const replace = (lobbyId: string, delays: number[], task: () => void): void => {
    for (const timer of timers.get(lobbyId) ?? []) clearTimeout(timer);
    timers.set(lobbyId, delays.map((delay) => setTimeout(task, delay).unref()));
  };

  return { replace };
};

export { createRoundTimers };
