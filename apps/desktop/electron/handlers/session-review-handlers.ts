/* @layer electron-main @kind logic */
import type { HandlerGroup } from '@drizztdourden08/brock-electron/main';
import { APP_CHANNELS } from '../../src/ipc/contract.constants';
import { REVIEW_FLAG } from '../lobbies/review/review.constants';
import { createReviewRoom } from '../sessions/review/create-review-room';

const sessionReviewHandlers: HandlerGroup = {
  id: 'archipelia-session-review',
  register: (ctx) => {
    if (!ctx.flags.hasFlag(REVIEW_FLAG)) return;
    const { roomSecret, runs } = ctx.services;
    const room = createReviewRoom(async (runName) => {
      const run = (await runs.newest()).find((entry) => entry.snapshot.name === runName && entry.status === 'hosting');
      const ref = run?.snapshot.server.passwordRef;
      return ref ? (await roomSecret(ref)) ?? undefined : undefined;
    });
    ctx.handle(APP_CHANNELS.sessionsReviewJoin, (_event, request) => room.join(request));
    ctx.handle(APP_CHANNELS.sessionsReviewLeave, () => room.leave());
  },
};

export { sessionReviewHandlers };
