/* @layer core @kind logic */
import { GEN_SEED } from './tracker.constants';

const seedOfLog = (text: string | null): string | undefined => (text ? GEN_SEED.exec(text)?.[1] : undefined);

export { seedOfLog };
