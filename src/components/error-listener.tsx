'use client';

import { useEffect } from 'react';

/**
 * Global client-side error listener that captures uncaught errors
 * and unhandled promise rejections to ensure they are logged with console.error.
 */
export function ErrorListener() {
  useEffect(() => {
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      console.error('Unhandled Promise Rejection:', event.reason);
    };

    const handleWindowError = (event: ErrorEvent) => {
      console.error('Uncaught Window Error:', event.error || event.message);
    };

    window.addEventListener('unhandledrejection', handleUnhandledRejection);
    window.addEventListener('error', handleWindowError, true);

    return () => {
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      window.removeEventListener('error', handleWindowError, true);
    };
  }, []);

  return null;
}
