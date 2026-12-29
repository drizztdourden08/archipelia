/* @layer testing @kind logic */
import type { PlayClientMessage } from '../../messages/play-message.type';
import type { HostTool } from './race.type';
import { HOST_TOOL_TYPES } from './race.constants';

const isHostTool = (message: PlayClientMessage): message is HostTool =>
  HOST_TOOL_TYPES.some((type) => type === message.type);

export { isHostTool };
