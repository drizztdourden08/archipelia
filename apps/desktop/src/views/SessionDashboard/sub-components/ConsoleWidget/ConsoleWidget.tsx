/* @layer renderer-app @kind component */
import { useCallback, useMemo } from 'react';
import { Button, ButtonRow, Stack, Text } from '@drizztdourden08/tessera/primitives';
import { DropdownMenu } from '@drizztdourden08/tessera/composites';
import { setPlayers } from '@archipelia/model';
import { CommandConsole } from '@archipelia/design';
import type { ConsoleWidgetProps } from './ConsoleWidget.type';
import { useConsole } from '../../behavior/useConsole';
import { playerCommandGroups } from '../../behavior/player-command-groups';
import { consoleSpecsOf } from '../../behavior/console-specs-of';
import { useCommandSubmit } from '../../behavior/useCommandSubmit';
import { useLiveRoom } from '../../behavior/useLiveRoom';
import { useWarningDialog } from '../../behavior/useWarningDialog';
import { useLineConfirm } from '../../behavior/useLineConfirm';
import { useReplyWait } from '../../behavior/useReplyWait';
import { useBatch } from '../../behavior/useBatch';
import { WarningDialog } from '../WarningDialog';
import { BatchStatus } from '../BatchStatus';

const ConsoleWidget = ({ session, lines, enabled }: ConsoleWidgetProps) => {
  const { confirmSend, draft, history, rows, send, setDraft } = useConsole(session.id, lines);
  const save = useCallback(() => { void send('/save'); }, [send]);
  const players = useCallback(() => { void send('/players'); }, [send]);
  const names = useMemo(() => setPlayers(session.snapshot.players).map((player) => player.name), [session.snapshot.players]);
  const { room } = useLiveRoom(session, lines);
  const specs = useMemo(() => consoleSpecsOf(names, room), [names, room]);
  const clearDraft = useCallback(() => setDraft(''), [setDraft]);
  const { answer, ask, pending } = useWarningDialog();
  const confirm = useLineConfirm(ask);
  const waitReply = useReplyWait(lines);
  const batch = useBatch({ send, confirm, waitReply });
  const submit = useCommandSubmit({ send, clear: clearDraft, confirm, startBatch: batch.start });
  const groups = useMemo(() => playerCommandGroups(names, confirmSend, !enabled), [names, confirmSend, enabled]);
  const quick = (
    <ButtonRow align="start" gap="xs">
      <Button size="sm" variant="secondary" disabled={!enabled} onClick={save}>Save</Button>
      <Button size="sm" variant="secondary" disabled={!enabled} onClick={players}>Players</Button>
      <DropdownMenu trigger={{ label: 'Player commands', icon: 'users' }} variant="secondary" size="sm" groups={groups} />
    </ButtonRow>
  );
  return (
    <Stack gap="sm" className="console-widget">
      <CommandConsole
        rows={rows}
        history={history}
        commandSpecs={specs}
        value={draft}
        onValueChange={setDraft}
        onSubmit={submit}
        disabled={!enabled}
        actions={quick}
        label="Server command"
        placeholder="/hint Johnny Moon Pearl"
        emptyLabel="Replies show here under each command."
      />
      <BatchStatus progress={batch.progress} onStop={batch.stop} onDismiss={batch.dismiss} />
      <WarningDialog pending={pending} onAnswer={answer} />
      {!enabled && <Text variant="caption">Commands need a hosting room.</Text>}
    </Stack>
  );
};

export { ConsoleWidget };
