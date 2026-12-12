/* @layer renderer-app @kind component */
import { CopyButton } from '@drizztdourden08/tessera/composites';
import { Flex, Icon, Stack, Text } from '@drizztdourden08/tessera/primitives';
import type { StageCodeProps } from './StageCode.type';

const StageCode = ({ label, value, copyLabel, icon, titled }: StageCodeProps) => (
  <Stack gap="2xs">
    {titled && <Text as="span" variant="caption" tone="dim">{label}</Text>}
    <Flex gap="xs" align="center">
      <Flex className="lobby-stage__code" gap="xs" align="center">
        {icon && <Icon name={icon} />}
        <Text as="span" mono>{value}</Text>
      </Flex>
      {copyLabel && <CopyButton text={value} label={copyLabel} variant="ghost" size="sm" />}
    </Flex>
  </Stack>
);

export { StageCode };
