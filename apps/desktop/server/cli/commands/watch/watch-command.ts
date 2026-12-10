/* @layer server @kind logic */
import { EXIT } from '../../cli.constants';
import type { CommandSpec } from '../../cli.type';
import { untilInterrupt } from '../room/until-interrupt';
import { withLobby } from '../room/with-lobby';
import { watchLobby } from './watch-lobby';

const watchCommand: CommandSpec = {
  group: '',
  name: 'watch',
  usage: 'watch <lobby>',
  summary: 'print one line per change of the lobby until Ctrl+C or it closes',
  flags: [],
  run: (context) => withLobby(context, 'watch <lobby>', async (client, lobby) => {
    let close: () => void = () => undefined;
    const closed = new Promise<void>((resolve) => {
      close = resolve;
    });
    const off = await watchLobby(client, lobby, context, close);
    await untilInterrupt(closed);
    off();
    return EXIT.ok;
  }),
};

export { watchCommand };
