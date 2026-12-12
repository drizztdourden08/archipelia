/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'The live checks of a room as cards or compact rows, grouped in sections with a progress banner each, with status tiles, player chips, search, and a detail panel for the check picked.',
  useWhen: [
    'The tracker of a running room, where every check shows at once with its state.',
  ],
  avoidWhen: [
    { case: 'The placements of a spoiler log, shown as folders.', use: 'SpoilerGroups' },
    { case: 'The players of a room and how far each one is.', use: 'PlayerStatusRow' },
  ],
  rules: [
    'Pass filters as the big tiles with a count each, and filter as the key of the one that is on; pass players with the checks they can reach now, and player as their key, or an empty text for everyone.',
    'Pass sections already grouped and filtered: the counts of a section cover all its checks, while checks holds only the ones to show, and a section with none is left out.',
    'Nothing here depends on one game: a card shows the item, its type, the place, the players and the state, which every game gives.',
    'Every section is open until its key is in folded; a press on a banner calls onFoldedChange.',
    'No detail shows until a check is picked; a second press on it, the close button or Escape calls onSelectedChange with an empty text.',
    'The component is one layout that follows the width of its box: from 760 px it shows the detail beside the list, below that as a sheet at the bottom.',
    'A check that changes state while on screen flashes once in its new colour, except for people who ask for less motion.',
  ],
  a11y: [
    'The tiles and chips are toggle buttons, and each banner is a button that says whether its section is open.',
    'The state of a check is an icon with a text name and a colour, so it reads without the colour.',
    'The detail is a complementary region with a close button.',
  ],
  tree: {
    path: ['data', 'the live checks of a room as cards'],
    rule: 'The live tracker of a running room.',
  },
  example: `import { CheckTracker } from '@archipelia/design';

const CheckTrackerSample = () => (
  <CheckTracker
    filters={[{ key: 'all', label: 'All', count: 0, icon: 'list', tone: 'neutral' }]}
    filter="all"
    onFilterChange={() => undefined}
    players={[]}
    player=""
    onPlayerChange={() => undefined}
    query=""
    onQueryChange={() => undefined}
    groupOptions={[{ value: 'region', label: 'Area' }]}
    groupBy="region"
    onGroupByChange={() => undefined}
    view="cards"
    onViewChange={() => undefined}
    sections={[]}
    folded={[]}
    onFoldedChange={() => undefined}
    selected=""
    onSelectedChange={() => undefined}
    emptyLabel="No check is in this list."
  />
);
`,
  propsHash: '23d12b560ab8d7b3',
} satisfies ComponentUsage;

export { usage };
