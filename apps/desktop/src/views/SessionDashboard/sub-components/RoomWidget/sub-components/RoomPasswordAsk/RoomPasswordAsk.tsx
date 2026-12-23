/* @layer renderer-app @kind component */
import { useState } from 'react';
import { PasswordInput } from '@drizztdourden08/tessera/composites';
import { Button, Field, Stack } from '@drizztdourden08/tessera/primitives';
import type { RoomPasswordAskProps } from './RoomPasswordAsk.type';

const RoomPasswordAsk = ({ onGive }: RoomPasswordAskProps) => {
  const [password, setPassword] = useState('');
  const give = () => { if (password) onGive(password); };
  return (
    <Stack gap="sm">
      <Field label="Room password" hint="Kept in memory only, until the room stops.">
        <PasswordInput mode="current" value={password} onChange={setPassword} onKeyDown={(event) => { if (event.key === 'Enter') give(); }} />
      </Field>
      <Button size="sm" disabled={!password} onClick={give}>Connect</Button>
    </Stack>
  );
};

export { RoomPasswordAsk };
