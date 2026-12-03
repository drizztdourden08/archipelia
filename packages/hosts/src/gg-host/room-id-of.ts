/* @layer core @kind logic */
import type { Endpoint } from '@archipelia/model';
import { GG_RESUME_TEXT, ROOM_PATH } from './gg-resume.constants';

const roomIdOf = (previous: Endpoint | undefined) => {
  const room = previous?.roomUrl?.match(ROOM_PATH)?.[1];
  if (!room) throw new Error(GG_RESUME_TEXT.noRoom);
  return room;
};

export { roomIdOf };
