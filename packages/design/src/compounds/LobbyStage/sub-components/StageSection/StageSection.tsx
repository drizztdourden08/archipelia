/* @layer renderer-app @kind component */
import { Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { StageSectionProps } from './StageSection.type';

const StageSection = ({ title, children }: StageSectionProps) => (
  <Stack as="section" className="lobby-stage__section" gap="sm" aria-label={title}>
    <Text as="h3" variant="overline" tone="dim">{title}</Text>
    {children}
  </Stack>
);

export { StageSection };
