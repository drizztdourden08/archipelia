/* @layer core @kind logic */
import type { AdminHandler } from '../admin.type';
import { adminParams } from '../admin-params';
import { adminView } from '../admin-view';
import { addSlots } from './host-slot/add-slots';
import { readNewSlots } from './host-slot/read-new-slots';
import { removeSlot } from './host-slot/remove-slot';

const hostSlotCalls: Record<string, AdminHandler> = {
  'host.slot.add': async ({ service, sandbox, tools }, request) => {
    const params = adminParams(request);
    const lobby = await addSlots(service, await tools.installed(), {
      lobbyId: params.text('lobbyId'), displayName: params.maybeText('displayName'), added: readNewSlots(params.list('slots')),
    });
    return adminView(sandbox, lobby);
  },
  'host.slot.remove': async ({ service, sandbox }, request) => {
    const params = adminParams(request);
    return adminView(sandbox, await removeSlot(service, params.text('lobbyId'), params.text('name')));
  },
};

export { hostSlotCalls };
