/* @layer core @kind logic */
import { DEFAULT_ITEM_ART, GEM_ART, ITEM_ART, RUPEE_AMOUNT } from './item-art.constants';

const gemOf = (amount: number): string => GEM_ART.find(([least]) => amount >= least)?.[1] ?? DEFAULT_ITEM_ART;

const itemArtOf = (item: string): string => {
  const name = item.toLowerCase();
  const amount = RUPEE_AMOUNT.exec(name)?.[1];
  if (amount !== undefined) return gemOf(Number(amount));
  return ITEM_ART.find(([pattern]) => pattern.test(name))?.[1] ?? DEFAULT_ITEM_ART;
};

export { itemArtOf };
