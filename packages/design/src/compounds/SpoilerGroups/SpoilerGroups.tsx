/* @layer renderer-app @kind component */
import { useCallback, useMemo } from 'react';
import { Box } from '@drizztdourden08/tessera/primitives';
import { GroupTree } from '@drizztdourden08/tessera/composites';
import type { TreeNode } from '@drizztdourden08/tessera/composites';
import type { SpoilerGroup, SpoilerGroupsProps, SpoilerRowData } from './SpoilerGroups.type';
import { GroupCounts } from './sub-components/GroupCounts';
import { SpoilerRowItem } from './sub-components/SpoilerRowItem';
import './SpoilerGroups.css';

const toTreeNode = (group: SpoilerGroup): TreeNode<SpoilerRowData> => ({
  key: group.key,
  label: group.label,
  meta: <GroupCounts counts={group.counts} />,
  children: group.children.map(toTreeNode),
  items: group.rows,
});

const rowKey = (row: SpoilerRowData) => row.id;

const SpoilerGroups = ({ root, view, expanded, onExpandedChange, label, emptyLabel }: SpoilerGroupsProps) => {
  const tree = useMemo(() => toTreeNode(root), [root]);
  const renderItem = useCallback((row: SpoilerRowData) => <SpoilerRowItem row={row} view={view} />, [view]);
  return (
    <Box className="spoiler-groups">
      <GroupTree
        root={tree}
        label={label}
        getItemKey={rowKey}
        renderItem={renderItem}
        showCounts={false}
        rowSize={view === 'detailed' ? 'tall' : 'normal'}
        emptyLabel={emptyLabel}
        expandedKeys={expanded}
        onExpandedChange={onExpandedChange}
      />
    </Box>
  );
};

export { SpoilerGroups };
