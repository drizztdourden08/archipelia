/* @layer renderer-app @kind component */
import { useCallback, useMemo } from 'react';
import { Composer, CommandInput, LogPanel } from '@drizztdourden08/tessera/composites';
import { Box, Stack } from '@drizztdourden08/tessera/primitives';
import { CONSOLE_KINDS, CONSOLE_ROW_LIMIT } from './CommandConsole.constants';
import { lastRows } from './behavior/last-rows';
import { useMultiline } from './behavior/useMultiline';
import type { CommandConsoleProps } from './CommandConsole.type';
import './CommandConsole.css';

const CommandConsole = (props: CommandConsoleProps) => {
  const { rows, onSubmit, history, commandSpecs, value = '', onValueChange, disabled, actions, label, placeholder, emptyLabel, limit = CONSOLE_ROW_LIMIT } = props;
  const shown = useMemo(() => lastRows(rows, limit), [rows, limit]);
  const { onKeyDownCapture, onPasteCapture } = useMultiline(value, onValueChange);
  const multiline = value.includes('\n');
  const sendMany = useCallback((text: string) => {
    if (onSubmit(text) !== false) onValueChange?.('');
  }, [onSubmit, onValueChange]);
  return (
    <Stack gap="sm" className="command-console">
      <LogPanel rows={shown} kinds={CONSOLE_KINDS} height="fill" toolbar={false} emptyLabel={emptyLabel} />
      <Box onPasteCapture={onPasteCapture} onKeyDownCapture={onKeyDownCapture}>
        {multiline ? (
          <Composer value={value} onChange={(next) => onValueChange?.(next)} onSubmit={sendMany} disabled={disabled} bar={actions} aria-label={label} placeholder={placeholder} />
        ) : (
          <CommandInput
            label={label}
            placeholder={placeholder}
            history={history}
            commandSpecs={commandSpecs}
            value={value}
            onValueChange={onValueChange}
            disabled={disabled}
            actions={actions}
            onSubmit={onSubmit}
          />
        )}
      </Box>
    </Stack>
  );
};

export { CommandConsole };
