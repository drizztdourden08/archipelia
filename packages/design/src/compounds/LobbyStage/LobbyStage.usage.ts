/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The framed stage of a session tab, the same frame from the lobby to the running room: a slim header with the session name, a status line and the actions, the seats or the player rows in its body, and a side panel down the full height with what you copy and the configuration.',
  useWhen: [
    'The lobby phase of a session tab, around the LobbySeatGrid.',
    'The running room of the same tab, around its player rows, so Run moves the contents on and keeps the frame in place.',
  ],
  avoidWhen: [
    { case: 'A plain page header.', use: 'ContentHeader' },
  ],
  rules: [
    'Pass the session name as title and the phase as chips, a single status chip. Pass the player count, the uptime and similar facts as meta, each an icon with a short text; they read as plain text on one line that never wraps. In the lobby the actions are Close lobby and Run, Run last and primary; while running the action is Stop.',
    'Pass codes for the side panel, each with its section: the session code in the lobby, then Connect with the room address first, then Host, IP and Port, then Seed. Each value shows in a code box with an icon only Copy button named by copyLabel. A code may carry an icon, such as the place of the host.',
    'Put a short reason that keeps Run off in note.',
    'Put the progress, the problems and the notices first in the body, under the header, then the seats or the player rows.',
    'Pass config with the facts of the setup, one per row, such as Hint cost 5 or Release Auto, and games with the allowed games. Pass the Edit action in the lobby, and locked with a short sentence while running.',
    'The side panel is a fixed width and runs the full height of the stage, beside the header and the body.',
  ],
  a11y: [
    'The stage is a region named by title, and the title is a level 2 heading.',
    'The facts of the configuration are a description list.',
  ],
  tree: {
    path: ['layout', 'the stage of a session lobby'],
    rule: 'The frame of one lobby with its header, seats and setup.',
  },
  example: `import { LobbyStage } from '@archipelia/design';

const LobbyStageSample = ({ onEdit }: { onEdit: () => void }) => (
  <LobbyStage
    title="Sunday run"
    meta={[{ icon: 'users', text: '4 players' }]}
    codes={[{ section: 'Lobby code', label: 'Lobby code', value: 'K7QF-22', copyLabel: 'Copy session code' }]}
    config={{ label: 'Config', facts: [{ label: 'Hint cost', value: '5' }], editLabel: 'Edit', onEdit }}
  >
    {null}
  </LobbyStage>
);
`,
  propsHash: 'f3ab9d876b9fb0b3',
} satisfies ComponentUsage;

export { usage };
