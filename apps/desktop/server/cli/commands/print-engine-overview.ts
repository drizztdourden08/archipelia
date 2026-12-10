/* @layer server @kind logic */
import type { CliContext } from '../cli.type';
import { OFFERED_SHOWN } from './engine.constants';
import type { EngineOverview } from './engine.type';

const printEngineOverview = ({ out }: Pick<CliContext, 'out'>, overview: EngineOverview): void => {
  if (overview.installed.length === 0) out('No engine is installed.');
  for (const engine of overview.installed) {
    const mark = engine.id === overview.active?.id ? '*' : ' ';
    out(`${mark} ${engine.id}  Archipelago ${engine.ap}  Python ${engine.python}  ${engine.state}`);
  }
  const offered = overview.feed.releases.slice(0, OFFERED_SHOWN).map((release) => release.version);
  out(`Offered (${overview.feed.state}): ${offered.length > 0 ? offered.join(', ') : 'none'}`);
};

export { printEngineOverview };
