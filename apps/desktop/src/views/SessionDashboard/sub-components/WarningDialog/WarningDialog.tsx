/* @layer renderer-app @kind component */
import { useEffect, useState } from 'react';
import { Checkbox } from '@drizztdourden08/tessera/primitives';
import { Dialog } from '@drizztdourden08/tessera/composites';
import { canSkipWarning } from '../../behavior/skipped-warnings';
import type { WarningDialogProps } from './WarningDialog.type';

const WarningDialog = ({ pending, onAnswer }: WarningDialogProps) => {
  const [dontAsk, setDontAsk] = useState(false);
  useEffect(() => setDontAsk(false), [pending]);
  const command = pending?.command;
  return (
    <Dialog
      open={pending !== null}
      title={command?.label ?? ''}
      message={command && pending ? `${command.description} Command: ${pending.line.trim()}` : ''}
      confirmLabel="Send"
      variant="danger"
      onConfirm={() => onAnswer(true, dontAsk)}
      onCancel={() => onAnswer(false, false)}
    >
      {command && canSkipWarning(command.id) && (
        <Checkbox checked={dontAsk} onChange={setDontAsk} label="Don't ask again until the app restarts" />
      )}
    </Dialog>
  );
};

export { WarningDialog };
