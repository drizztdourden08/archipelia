/* @layer core @kind logic */
import { clientEventOf } from './client-event-of';

const clientCountsFromLog = (lines: readonly string[]): Record<string, number> => {
  const clients = new Map<string, number>();
  lines.forEach((line) => {
    const event = clientEventOf(line);
    if (event) clients.set(event.name, Math.max(0, (clients.get(event.name) ?? 0) + event.delta));
  });
  return Object.fromEntries(clients);
};

export { clientCountsFromLog };
