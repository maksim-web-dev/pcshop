/**
 * useScrollLock — prevents body scroll while a modal overlay is open.
 *
 * When isLocked becomes true: sets document.body.style.overflow = 'hidden'
 * When isLocked becomes false: restores document.body.style.overflow = ''
 * Cleanup on unmount: always restores overflow to avoid stuck lock
 */

import { useEffect } from 'react';

export function useScrollLock(isLocked: boolean): void {
  useEffect(() => {
    if (!isLocked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLocked]);
}