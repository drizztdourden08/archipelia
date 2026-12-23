/* @layer renderer-app @kind logic */
import { nav } from '@drizztdourden08/brock-react';
import type { AppReviewTour } from '@drizztdourden08/brock-react';
import { ROUTE } from '../hooks/app-navigation.constants';
import { SELECTOR } from './review-dom.constants';
import { waitNamed } from './wait-named';

const clearFilters = async (tour: AppReviewTour, layer: HTMLElement): Promise<void> => {
  const clear = tour.find(SELECTOR.filtersClear, layer) ?? tour.find(SELECTOR.filterRemove, layer);
  if (clear === null) return;
  tour.click(clear);
  await tour.waitFor(() => (tour.find(SELECTOR.filterRemove, layer) ? null : true));
};

const resetGamesView = async (tour: AppReviewTour): Promise<void> => {
  nav.open(ROUTE.allGames);
  const layer = (await tour.waitFor(() => tour.find(SELECTOR.layer))) ?? undefined;
  const search = layer ? await waitNamed(tour, SELECTOR.field, 'Search worlds', layer) : null;
  if (!layer || !(search instanceof HTMLInputElement)) return;
  if (search.value !== '') tour.typeText(search, '');
  await clearFilters(tour, layer);
  await tour.waitFor(() => (search.value === '' ? true : null));
};

export { resetGamesView };
