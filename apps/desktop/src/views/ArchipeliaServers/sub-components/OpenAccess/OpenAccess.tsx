/* @layer renderer-app @kind component */
import { SettingsSection } from '@drizztdourden08/tessera/composites';
import { Stack } from '@drizztdourden08/tessera/primitives';
import { ErrorCallout } from '@archipelia/design';
import { ACCESS_TEXT } from '../../ArchipeliaServers.constants';
import type { OpenAccessProps } from '../../ArchipeliaServers.type';
import { openAccessRows } from '../../behavior/open-access-rows';
import { useOpenAccess } from '../../behavior/useOpenAccess';

const OpenAccess = ({ serverId }: OpenAccessProps) => {
  const model = useOpenAccess(serverId);
  return (
    <Stack>
      {model.error && <ErrorCallout message={model.error} />}
      {model.mode && <SettingsSection id="open-access" title={ACCESS_TEXT.section} rows={openAccessRows(model)} />}
    </Stack>
  );
};

export { OpenAccess };
