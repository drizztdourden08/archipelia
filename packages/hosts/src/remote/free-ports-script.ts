/* @layer core @kind logic */
import { PORT_CHECK } from './host-probe.constants';
import { shellQuote } from './shell-quote';

const freePortsScript = (python: string, ports: number[]) =>
  `for p in ${ports.join(' ')}; do [ "$(${shellQuote(python)} -c ${shellQuote(PORT_CHECK)} "$p")" = free ] && echo "free=$p"; done; exit 0`;

export { freePortsScript };
