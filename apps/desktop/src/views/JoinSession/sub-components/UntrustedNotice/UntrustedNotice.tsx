/* @layer renderer-app @kind component */
import { CopyValue } from '@drizztdourden08/tessera/composites';
import { Button, ButtonRow, Callout, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { formatPin } from '../../../../lobbies/format-pin';
import { TEXT } from '../../JoinSession.constants';
import type { UntrustedNoticeProps } from '../../JoinSession.type';

const UntrustedNotice = ({ certificate, busy, onTrust, onCancel }: UntrustedNoticeProps) => {
  const actions = (
    <ButtonRow>
      <Button size="sm" variant="secondary" disabled={busy} onClick={onCancel}>{TEXT.cancelTrust}</Button>
      <Button size="sm" variant="primary" loading={busy} onClick={onTrust}>{TEXT.trust}</Button>
    </ButtonRow>
  );
  return (
    <Callout tone="warning" action={actions}>
      <Stack gap="xs">
        <Text>{TEXT.untrusted}</Text>
        <CopyValue value={formatPin(certificate.sha256)} label="certificate fingerprint" mono />
      </Stack>
    </Callout>
  );
};

export { UntrustedNotice };
