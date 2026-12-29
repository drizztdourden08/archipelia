/* @layer renderer-app @kind component */
import { CopyValue } from '@drizztdourden08/tessera/composites';
import { Button, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { formatPin } from '../../../../lobbies/format-pin';
import type { RemotePanelProps } from '../../ArchipeliaServers.type';

const TestNotice = ({ entry, model, test }: RemotePanelProps) => {
  const pin = test?.certSha256;
  if (!test) return null;
  if (!pin) return test.ok ? null : <Callout tone="danger">{test.message}</Callout>;
  const trust = <Button size="sm" variant="primary" disabled={model.isBusy()} onClick={() => void model.trust(entry, pin)}>Trust this certificate</Button>;
  return (
    <Callout tone="warning" action={trust}>
      <Stack gap="xs">
        <Text>{test.message}</Text>
        <CopyValue value={formatPin(pin)} label="certificate fingerprint" mono />
      </Stack>
    </Callout>
  );
};

export { TestNotice };
