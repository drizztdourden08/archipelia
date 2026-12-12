/* @layer renderer-app @kind component */
import { Icon, Inline, Text } from '@drizztdourden08/tessera/primitives';
import type { StageMetaProps } from './StageMeta.type';

const StageMeta = ({ icon, text }: StageMetaProps) => (
  <Inline className="lobby-stage__meta-item" gap="2xs" align="center">
    <Icon name={icon} />
    <Text as="span" variant="caption" tone="dim">{text}</Text>
  </Inline>
);

export { StageMeta };
