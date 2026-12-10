/* @layer server @kind logic */
import type { AdminWorld } from '@archipelia/model';

const consentText = ({ trust, consent }: AdminWorld): string => {
  if (trust.level === 'verified') return '-';
  if (!consent) return 'waiting';
  return consent.allowed ? 'allowed' : 'refused';
};

export { consentText };
