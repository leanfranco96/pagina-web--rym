'use client';

import { useEffect } from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to console.error
    console.error('Critical root error caught by GlobalError:', error);
  }, [error]);

  return (
    <html lang="es">
      <body className="flex min-h-screen flex-col items-center justify-center p-4 text-center font-sans">
        <h2 className="text-2xl font-bold tracking-tight mb-2">Error crítico del sistema</h2>
        <p className="text-gray-500 mb-6 max-w-md">
          Ha ocurrido un error inesperado en la aplicación.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-md bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700 transition-colors"
        >
          Reintentar
        </button>
      </body>
    </html>
  );
}
