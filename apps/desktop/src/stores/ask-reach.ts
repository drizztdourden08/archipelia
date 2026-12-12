/* @layer renderer-app @kind logic */
import type { TrackerSlotIds } from '@archipelia/model';
import { appApi } from '../ipc/app-api';
import type { ReachFlight } from './ask-reach.type';

const flights = new Map<string, ReachFlight>();

const signatureOf = (checked: readonly TrackerSlotIds[]): string => checked.map(({ slot, ids }) => `${slot}:${ids.length}`).join(',');

const askReach = (sessionId: string, checked: readonly TrackerSlotIds[], deliver: (reach: TrackerSlotIds[]) => void): void => {
  const flight = flights.get(sessionId) ?? { busy: false, next: null, signature: '' };
  flights.set(sessionId, flight);
  const signature = signatureOf(checked);
  if (flight.signature === signature) return;
  flight.signature = signature;
  const ask = () => {
    flight.busy = true;
    void appApi().sessionsTrackerReach(sessionId, [...checked])
      .then((reach) => { if (reach) deliver(reach); }, () => { flight.signature = ''; })
      .finally(() => {
        const { next } = flight;
        flight.busy = false;
        flight.next = null;
        next?.();
      });
  };
  if (flight.busy) flight.next = ask;
  else ask();
};

export { askReach };
