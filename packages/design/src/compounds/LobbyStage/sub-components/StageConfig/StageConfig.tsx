/* @layer renderer-app @kind component */
import { Box, Flex, Text } from '@drizztdourden08/tessera/primitives';
import type { StageConfigProps } from './StageConfig.type';
import { StageEdit } from '../StageEdit';
import { StageGames } from '../StageGames';
import { StageSection } from '../StageSection';

const StageConfig = ({ label, facts, games, editLabel, onEdit, locked }: StageConfigProps) => (
  <StageSection title={label}>
    <Flex as="dl" className="lobby-stage__facts" direction="column" gap="xs">
      {facts.map((fact) => (
        <Box key={fact.label} className="lobby-stage__fact">
          <Text as="dt" variant="caption" tone="dim">{fact.label}</Text>
          <Text as="dd" variant="caption" mono>{fact.value}</Text>
        </Box>
      ))}
      {games && <StageGames {...games} />}
    </Flex>
    <StageEdit editLabel={editLabel} onEdit={onEdit} locked={locked} />
  </StageSection>
);

export { StageConfig };
