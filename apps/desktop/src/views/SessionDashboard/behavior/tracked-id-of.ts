/* @layer renderer-app @kind logic */
import type { Session } from '@archipelia/model';

const trackedIdOf = (session: Session | null): string => (session?.output ? session.id : '');

export { trackedIdOf };
