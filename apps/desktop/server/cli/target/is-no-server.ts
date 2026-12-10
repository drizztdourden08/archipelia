/* @layer server @kind logic */
import { NO_SERVER } from './target.constants';

const isNoServer = (error: unknown): boolean => (error as { code?: string } | null)?.code === NO_SERVER;

export { isNoServer };
