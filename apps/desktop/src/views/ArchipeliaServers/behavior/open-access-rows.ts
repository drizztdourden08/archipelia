/* @layer renderer-app @kind logic */
import type { SettingsSectionRow } from '@drizztdourden08/tessera/composites';
import { ACCESS_OPTIONS, ACCESS_TEXT } from '../ArchipeliaServers.constants';
import type { useOpenAccess } from './useOpenAccess';

const passwordRow = ({ passwordSet, password, setPassword, savePassword, busy }: ReturnType<typeof useOpenAccess>): SettingsSectionRow => ({
  id: 'password',
  title: ACCESS_TEXT.password.title,
  description: passwordSet ? ACCESS_TEXT.password.set : ACCESS_TEXT.password.unset,
  disabled: busy,
  input: { kind: 'password', value: password, onChange: setPassword },
  actions: [{ id: 'save', label: ACCESS_TEXT.password.save, onSelect: savePassword, disabled: busy || !password }],
});

const openAccessRows = (model: ReturnType<typeof useOpenAccess>): SettingsSectionRow[] => {
  const { mode, busy, pick } = model;
  if (!mode) return [];
  const choice: SettingsSectionRow = { id: 'open-access', ...ACCESS_TEXT.mode, disabled: busy, input: { kind: 'select', value: mode, options: ACCESS_OPTIONS, onChange: pick } };
  return mode === 'password' ? [choice, passwordRow(model)] : [choice];
};

export { openAccessRows };
