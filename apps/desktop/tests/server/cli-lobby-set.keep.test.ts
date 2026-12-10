/* @layer tests @kind test */
import { describe, expect, test } from 'vitest';
import { parseLobbySet } from '../../server/cli/commands/lobby/parse-lobby-set';

describe('parseLobbySet', { tags: ['critical'] }, () => {
  test('nests generator, server and top-level options', () => {
    expect(parseLobbySet(['maxSlots=4', 'spoiler=3', 'race=yes', 'hintCost=20', 'release-mode=goal', 'seats=2'])).toEqual({
      openSeats: 2,
      options: { maxSlots: 4, generator: { spoiler: 3, race: true }, server: { hintCost: 20, releaseMode: 'goal' } },
    });
  });

  test('reads admission words, the games list and the room', () => {
    expect(parseLobbySet(['admission=approval', 'allowedGames=A Link to the Past, Hollow Knight', 'room=local:38281'])).toEqual({
      options: { admission: 'host-approval', allowedGames: ['A Link to the Past', 'Hollow Knight'], room: { kind: 'local', port: 38281 } },
    });
    expect(parseLobbySet(['admission=invite'])).toEqual({ options: { admission: 'open', listed: false } });
  });

  test.each([
    [['nothing'], /not key=value/],
    [['colour=red'], /not a lobby option/],
    [['maxSlots=0'], /maxSlots must be a whole number from 1 to 500/],
    [['listed=maybe'], /listed must be true or false/],
    [['releaseMode=sometimes'], /releaseMode must be one of/],
    [['admission=closed'], /admission must be one of open, approval, invite/],
    [['room=local:80'], /port must be a whole number/],
    [[], /at least one key=value/],
  ])('refuses %j in plain words', (pairs, message) => {
    expect(() => parseLobbySet(pairs)).toThrow(message);
  });
});
