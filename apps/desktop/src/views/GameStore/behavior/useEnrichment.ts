/* @layer renderer-app @kind hook */
import type { EnrichRequest, GameEnrichment } from '@archipelia/catalog';
import { useEffect } from 'react';
import { enrichKey } from '../../../stores/enrich-key';
import { useEnrichStore } from '../../../stores/useEnrichStore';

const useEnrichment = ({ apworld, source }: EnrichRequest, active: boolean): GameEnrichment | undefined => {
  const key = enrichKey({ apworld, source });
  const found = useEnrichStore((state) => state.found[key]);
  const asked = useEnrichStore((state) => Boolean(state.asked[key]));
  const ask = useEnrichStore((state) => state.ask);
  useEffect(() => {
    if (active && !asked) ask({ apworld, source });
  }, [active, asked, ask, apworld, source]);
  return found;
};

export { useEnrichment };
