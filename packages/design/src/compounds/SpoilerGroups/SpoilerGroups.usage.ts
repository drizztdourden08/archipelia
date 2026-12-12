/* @layer renderer-app @kind data */
import type { ComponentUsage } from '@drizztdourden08/tessera';

const usage = {
  job: 'Collapsible groups of spoiler placements with counts, each group opening to its rows, one tree row per placement, with an item mark, the location, the item and the receiver.',
  useWhen: [
    'The grouped lists of a spoiler tracker, one level of groups or two.',
  ],
  avoidWhen: [
    { case: 'A tree with no rows or counts.', use: 'GroupTree' },
  ],
  rules: [
    'Pass root as a group whose children are the first level; each group has counts (total, required, others, or available, locked, checked for a live tracker) and rows.',
    'Give a row a state to show where it stands in a live room, such as available or checked, as a coloured tag before the location.',
    'Pass expanded keys and onExpandedChange: groups start collapsed and only expanded groups render rows.',
    'Each row is its own tree row, so the tree stays virtual and a group of hundreds of rows scrolls. The detailed view adds the detail after the item on the same line.',
    'Give the component a parent with a height: the tree scrolls inside it.',
  ],
  a11y: [
    'The groups follow the GroupTree pattern. The item mark is an image with a label.',
  ],
  tree: {
    path: ['data', 'the grouped placements of a spoiler log'],
    rule: 'The expandable groups and rows of one spoiler log.',
  },
  example: `import { SpoilerGroups } from '@archipelia/design';

const SpoilerGroupsSample = () => (
  <SpoilerGroups
    root={{
      key: 'root',
      label: '',
      counts: [],
      rows: [],
      children: [{
        key: 'region:Deku Tree',
        label: 'Deku Tree',
        counts: [{ key: 'checked', value: 1, label: 'checked' }, { key: 'available', value: 2, label: 'available' }],
        rows: [{ id: '1:10', primary: 'Deku Tree Map Chest', secondary: 'Hookshot', state: { label: 'available', color: 'success' } }],
        children: [],
      }],
    }}
    view="compact"
    expanded={[]}
    onExpandedChange={() => undefined}
    label="Placements"
    emptyLabel="No placements"
  />
);
`,
  propsHash: '21b24aa51052a3a9',
} satisfies ComponentUsage;

export { usage };
