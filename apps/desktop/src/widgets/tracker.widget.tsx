/* @layer renderer-app @kind component */
import type { WidgetMeta } from '@drizztdourden08/brock-react';
import { NoSession, TrackerWidget } from '../views/SessionDashboard';
import { useSessionView } from '../hooks/useSessionView';

const meta: WidgetMeta = {
  label: 'Tracker',
  order: 9,
  icon: 'list-checks',
  context: 'session',
  defaultOpen: false,
  defaultVisibility: 'context-only',
  fill: true,
  padding: 'none',
  popOut: true,
  defaultSide: 'right',
  defaultDockedSize: 420,
  defaultFloatingSize: { width: 560, height: 420 },
};

const Tracker = () => {
  const { session, lines } = useSessionView();
  return session ? <TrackerWidget session={session} lines={lines} /> : <NoSession />;
};

export default Tracker;
export { meta };
