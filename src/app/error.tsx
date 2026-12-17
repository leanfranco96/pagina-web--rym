'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to console.error
    console.error('Application error caught by ErrorBoundary:', error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-4 text-center">
      <h2 className="text-2xl font-bold tracking-tight mb-2">Algo salió mal</h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        Ocurrió un error inesperado al procesar la solicitud.
      </p>
      <Button onClick={() => reset()}>Reintentar</Button>
    </div>
  );
}
