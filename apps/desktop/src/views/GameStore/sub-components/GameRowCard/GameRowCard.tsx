/* @layer renderer-app @kind component */
import { Box, useInView } from '@drizztdourden08/tessera/primitives';
import { GameCard } from '@archipelia/design';
import { useRef } from 'react';
import { cardPropsOf } from '../../behavior/card-props';
import { artOf } from '../../behavior/art-of';
import { useEnrichment } from '../../behavior/useEnrichment';
import { SEEN_DWELL_MS } from '../../GameStore.constants';
import type { GameRowCardProps } from './GameRowCard.type';

const GameRowCard = ({ row, handlers }: GameRowCardProps) => {
  const holder = useRef<HTMLElement>(null);
  const seen = useInView(holder, { dwell: SEEN_DWELL_MS, once: true });
  const { apworld, source } = row.entry;
  const found = useEnrichment({ apworld, source }, seen);

  return (
    <Box ref={holder} className="game-store__anchor">
      <GameCard {...cardPropsOf(row, handlers)} {...artOf(found)} />
    </Box>
  );
};

export { GameRowCard };
