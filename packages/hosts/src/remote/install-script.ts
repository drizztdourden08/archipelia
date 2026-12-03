/* @layer core @kind logic */
import type { RemoteLayout } from './remote-layout.type';
import { shellJoin } from './shell-join';
import { shellQuote } from './shell-quote';

const installScript = (layout: RemoteLayout, python: string) =>
  `cd ${shellQuote(layout.apPath)} || exit 1\n${shellJoin([python, '-u', 'ModuleUpdate.py', '--yes'])} 2>&1`;

export { installScript };
