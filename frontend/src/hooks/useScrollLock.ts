import { useEffect } from 'react';

// Module-level counter ensures scroll lock survives overlapping modals.
// Lock is applied when count goes 0→1; released when count goes 1→0.
let lockCount = 0;

export function useScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    if (lockCount === 0) {
      document.body.style.overflow = 'hidden';
    }
    lockCount++;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        document.body.style.overflow = '';
      }
    };
  }, [isLocked]);
}