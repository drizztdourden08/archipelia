/* @layer renderer-app @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useKeyedGuard } from '@drizztdourden08/brock-react';
import { ACCESS_MODES } from '@drizztdourden08/archipelia-lobby-protocol';
import type { AccessMode } from '@drizztdourden08/archipelia-lobby-protocol';
import { failWith } from '../../../hooks/fail-with';
import { appApi } from '../../../ipc/app-api';
import type { LobbyAccess, LobbyAccessPatch } from '../../../lobbies/lobbies.type';
import { FAILURE } from '../ArchipeliaServers.constants';

const useOpenAccess = (serverId: string) => {
  const [access, setAccess] = useState<LobbyAccess | null>(null);
  const [picked, setPicked] = useState<AccessMode | null>(null);
  const [password, setPassword] = useState('');
  const { guard, isBusy, errorOf } = useKeyedGuard();

  useEffect(() => {
    void guard('read', failWith(FAILURE.accessRead, async () => { setAccess(await appApi().lobbyAccessGet(serverId)); }));
  }, [guard, serverId]);

  const apply = useCallback((patch: LobbyAccessPatch) => {
    void guard('save', failWith(FAILURE.accessSave, async () => {
      setAccess(await appApi().lobbyAccessSet(serverId, patch));
      setPicked(null);
      setPassword('');
    }));
  }, [guard, serverId]);

  const pick = useCallback((value: string) => {
    const mode = ACCESS_MODES.find((known) => known === value);
    if (!mode) return;
    if (mode === 'password' && !access?.passwordSet) setPicked(mode);
    else apply({ mode });
  }, [access, apply]);

  return {
    mode: picked ?? access?.mode,
    passwordSet: access?.passwordSet === true,
    password,
    setPassword,
    pick,
    savePassword: () => apply({ mode: 'password', password }),
    busy: isBusy('save'),
    error: errorOf('read') ?? errorOf('save'),
  };
};

export { useOpenAccess };
