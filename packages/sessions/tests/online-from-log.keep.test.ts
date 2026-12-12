/* @layer tests @kind test */
import { expect, test } from 'vitest';
import { clientCountsFromLog, duplicateClientsWarning, onlineFromLog, presenceOf, withPresence } from '../src/live-room';

const LOG = [
  'Notice (all): Link (Team #1) tracking Ship of Harkinian has joined. Client(0.6.7), [\'Tracker\', \'NoText\'].',
  'Notice (all): Link (Team #1) playing Ship of Harkinian has joined. Client(0.6.7), [].',
  'Notice (all): Lunais (Team #1) playing Timespinner has joined. Client(0.6.7), [].',
  'Notice (all): Lunais (Team #1) has left the game. Client(0.6.7), [].',
  'Notice (all): Link (Team #1) has left the game. Client(0.6.7), [\'Tracker\', \'NoText\'].',
];

test('K1 only game clients count as online; a tracker joining or leaving changes nothing', { tags: ['critical'] }, () => {
  expect(onlineFromLog(LOG)).toEqual({ Link: true, Lunais: false });
});

test('K1 presence overrides the stored status except a goal', { tags: ['critical'] }, () => {
  expect(withPresence('connected', false)).toBe('offline');
  expect(withPresence('unknown', true)).toBe('connected');
  expect(withPresence('playing', true)).toBe('playing');
  expect(withPresence('goal', false)).toBe('goal');
  expect(withPresence('ready', undefined)).toBe('ready');
});

test('K1 a slot only our tracker joined reads offline with a server log and unknown without one', { tags: ['critical'] }, () => {
  const trackerOnly = [LOG[0] ?? ''];
  expect(presenceOf(trackerOnly, ['Link', 'Lunais'])).toEqual({ Link: false, Lunais: false });
  expect(presenceOf([], ['Link'])).toEqual({});
  expect(withPresence('connected', undefined)).toBe('unknown');
});

test('K1 two game clients on one slot are counted and warned about by slot name', { tags: ['critical'] }, () => {
  const twice = [
    'Notice (all): Link (Team #1) playing Ship of Harkinian has joined. Client(0.6.7), [].',
    'Notice (all): Link (Team #1) playing Ship of Harkinian has joined. Client(0.6.7), [].',
  ];
  expect(clientCountsFromLog(twice)).toEqual({ Link: 2 });
  expect(duplicateClientsWarning('Link', 2)).toContain('slot Link');
  expect(duplicateClientsWarning('Link', 1)).toBeUndefined();
  expect(duplicateClientsWarning('Link', undefined)).toBeUndefined();
});

test('K1 tracker and text-only clients never count toward the duplicate slot warning', { tags: ['critical'] }, () => {
  const mixed = [
    'Notice (all): Link (Team #1) playing Ship of Harkinian has joined. Client(0.6.7), [].',
    'Notice (all): Link (Team #1) tracking Ship of Harkinian has joined. Client(0.6.7), [\'Tracker\'].',
    'Notice (all): Link (Team #1) viewing Ship of Harkinian has joined. Client(0.6.7), [\'TextOnly\'].',
    'Notice (all): Link (Team #1) has left the game. Client(0.6.7), [\'Tracker\'].',
  ];
  expect(clientCountsFromLog(mixed)).toEqual({ Link: 1 });
});
