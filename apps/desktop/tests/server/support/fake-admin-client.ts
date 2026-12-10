/* @layer tests @kind test */
import type { AdminClient, AdminHandler } from '@drizztdourden08/archipelia-lobby-protocol/node';

const fakeAdminClient = (call: AdminClient['call'], on: (type: string, handler: AdminHandler) => () => void = () => () => undefined): AdminClient => ({
  welcome: { type: 'welcome' }, alive: () => true, close: () => undefined, call, on,
});

export { fakeAdminClient };
