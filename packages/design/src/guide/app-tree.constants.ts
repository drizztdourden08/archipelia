/* @layer renderer-app @kind constants */
import type { AppTree } from '@drizztdourden08/tessera';

const APP_TREE = [
  {
    at: ['a full screen view'],
    answers: {
      'a page of the multiworld app': {
        question: 'Which page?',
        answers: {
          'the home banner': null,
          'the room that is hosting': null,
          'the sessions that are open, as tabs': null,
          'the saved sessions': null,
          'a session being set up': null,
          'a session that started, with its lobby and players': null,
          'the games to install': null,
          'the presets of every game': null,
          'one preset being edited': null,
          'the saved servers': null,
          'the lobby servers you use': null,
          'joining a session of another host': null,
          'the players who connected to a session': null,
          'the engine': null,
          'the runs that were made from sessions': null,
        },
      },
    },
  },
  {
    at: ['a value the user sets'],
    answers: {
      'a game option': {
        question: 'How much of the option?',
        answers: { 'its control alone': null, 'every option of a game, in tabs': null },
      },
      'how a session is generated and hosted': null,
    },
  },
  {
    at: ['data'],
    answers: {
      'a game in the store': null,
      'a player of a live room': null,
      'a hint in a live room': null,
      'the live checks of a room as picture cards': null,
      'a saved session': null,
      'a seat of a session lobby': null,
      'the seats of a session lobby': null,
      'a spoiler log with its placements': null,
      'the grouped placements of a spoiler log': null,
      'the spoiler of one run, covered until asked for': null,
    },
  },
  { at: ['layout'], answers: { 'the stage of a session lobby': null } },
  { at: ['something over the page'], answers: { 'a way to pick where a missing package comes from': null } },
] as const satisfies AppTree;

export { APP_TREE };
