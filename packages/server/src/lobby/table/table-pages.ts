/* @layer core @kind logic */
import type { EventRow, EventTable } from '@drizztdourden08/archipelia-lobby-protocol';
import { EVENT_PAGE_ENTRIES_MAX, EVENT_PAGE_MAX_BYTES } from '@drizztdourden08/archipelia-lobby-protocol';

const tablePages = (entries: readonly EventRow[]): EventTable[] => {
  const pages: EventRow[][] = [];
  let page: EventRow[] = [];
  let bytes = 0;
  for (const entry of entries) {
    const size = Buffer.byteLength(JSON.stringify(entry), 'utf8');
    if (page.length >= EVENT_PAGE_ENTRIES_MAX || (page.length > 0 && bytes + size > EVENT_PAGE_MAX_BYTES)) {
      pages.push(page);
      page = [];
      bytes = 0;
    }
    page.push(entry);
    bytes += size;
  }
  if (page.length > 0 || pages.length === 0) pages.push(page);
  return pages.map((rows, index) => ({ type: 'event.table', entries: rows, done: index === pages.length - 1 }));
};

export { tablePages };
