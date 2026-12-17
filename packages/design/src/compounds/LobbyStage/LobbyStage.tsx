/* @layer renderer-app @kind component */
import { Box, Flex, Stack, Title } from '@drizztdourden08/tessera/primitives';
import type { LobbyStageProps } from './LobbyStage.type';
import { StageMeta } from './sub-components/StageMeta';
import { StageSide } from './sub-components/StageSide';
import './LobbyStage.css';

const LobbyStage = ({ title, chips, meta = [], actions, codes = [], note, config, children }: LobbyStageProps) => (
  <Box as="section" className="lobby-stage" aria-label={title}>
    <Box className="lobby-stage__frame">
      <Stack className="lobby-stage__main">
        <Stack as="header" className="lobby-stage__head" gap="xs">
          <Flex className="lobby-stage__line" gap="sm" align="center">
            <Title level={2} className="lobby-stage__title">{title}</Title>
            <Flex className="lobby-stage__actions" gap="sm" align="center">{actions}</Flex>
          </Flex>
          <Flex className="lobby-stage__meta" gap="md" align="center">
            {chips}
            {meta.map((item) => <StageMeta key={item.icon} {...item} />)}
          </Flex>
          {note && <Box className="lobby-stage__note">{note}</Box>}
        </Stack>
        <Stack className="lobby-stage__body" gap="md">{children}</Stack>
      </Stack>
      <StageSide codes={codes} config={config} />
    </Box>
  </Box>
);

export { LobbyStage };
