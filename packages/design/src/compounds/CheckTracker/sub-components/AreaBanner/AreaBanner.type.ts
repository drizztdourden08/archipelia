/* @layer renderer-app @kind types */
import type { CheckSection } from '../../CheckTracker.type';

type AreaBannerProps = { section: CheckSection; folded: boolean; onToggle: () => void };

export type { AreaBannerProps };
