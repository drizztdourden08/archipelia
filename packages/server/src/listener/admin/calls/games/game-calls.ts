/* @layer core @kind logic */
import type { AdminHandler } from '../../admin.type';
import { adminParams } from '../../admin-params';
import { entrySummary } from './entry-summary';
import { gameMatches } from './game-matches';
import { gameSummary } from './game-summary';
import { installedGameOf } from './installed-game-of';
import { officialEntriesOf } from './official-entries-of';

const gameCalls: Record<string, AdminHandler> = {
  'game.list': async ({ tools }) => (await tools.installed()).map(gameSummary),
  'game.search': async (deps, request) => {
    const text = adminParams(request).maybeText('text') ?? '';
    const view = await deps.tools.catalog.read(request.refresh === true);
    const entries = [...(await officialEntriesOf(deps)), ...view.entries];
    return { apVersion: view.apVersion, fetchedAt: view.fetchedAt, entries: entries.filter((entry) => gameMatches(entry, text)).map(entrySummary) };
  },
  'game.show': async (deps, request) => {
    const { apworld, game, version, schema } = await installedGameOf(deps, adminParams(request).text('game'));
    return { apworld, game, version, groups: schema.groups, options: schema.options, presets: Object.keys(schema.presets) };
  },
  'game.packages': async ({ tools }, request) => {
    const params = adminParams(request);
    const tag = params.maybeText('tag');
    return tools.catalog.packages({ kind: 'index', apworld: params.text('apworld'), version: params.maybeText('version') ?? '', ...(tag ? { tag } : {}) });
  },
  'game.remove': async ({ tools }, request) => {
    const apworld = adminParams(request).text('apworld');
    await tools.catalog.remove(apworld);
    return { apworld };
  },
};

export { gameCalls };
