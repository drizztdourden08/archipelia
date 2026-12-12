/* @layer renderer-app @kind types */
import type { ReactNode } from 'react';
import type { CheckItemProps } from '../../CheckTracker.type';

type CheckButtonProps = CheckItemProps & { className: string; children: ReactNode };

export type { CheckButtonProps };
