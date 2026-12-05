/* @layer renderer-app @kind component */
import { GameDetails } from '@archipelia/design';
import { artOf } from '../../behavior/art-of';
import { busyOf } from '../../behavior/busy-of';
import { busyText } from '../../behavior/busy-text';
import { cardPropsOf } from '../../behavior/card-props';
import { failureOf } from '../../behavior/failure-of';
import { needOf } from '../../behavior/need-of';
import { needProps } from '../../behavior/need-props';
import { textOf } from '../../behavior/text-of';
import { useEnrichment } from '../../behavior/useEnrichment';
import { useVersionPick } from '../../behavior/useVersionPick';
import type { GameDetailsDialogProps } from './GameDetailsDialog.type';

const GameDetailsDialog = ({ row, handlers, onClose }: GameDetailsDialogProps) => {
  const { apworld, source, displayName } = row.entry;
  const found = useEnrichment({ apworld, source }, true);

  const { view, pick, choose } = useVersionPick(row);
  const busy = busyOf(row, handlers);
  const need = needOf(row, handlers);
  const error = need ? undefined : failureOf(row, handlers);
  return (
    <GameDetails
      {...cardPropsOf(row, handlers, pick)}
      {...artOf(found)}
      {...textOf(found)}
      {...needProps(need)}
      {...(view ? { versions: { ...view, onChange: choose } } : {})}
      {...(busy ? { busy: busyText(busy, displayName) } : {})}
      {...(error ? { error } : {})}
      loading={found === undefined}
      onLink={handlers.openHome}
      onClose={onClose}
    />
  );
};

export { GameDetailsDialog };
