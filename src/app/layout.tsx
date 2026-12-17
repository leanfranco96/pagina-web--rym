import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Toaster } from '@/components/ui/toaster';
import { ErrorListener } from '@/components/error-listener';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'RyM - Empresa de Transporte',
  description: 'Compañía de transporte de pasajeros en Formosa conectando comunidades con servicios regulares, viajes especiales, paquetería y auxilio mecánico.',
  openGraph: {
    title: 'RyM - Empresa de Transporte',
    description: 'Compañía de transporte de pasajeros en Formosa conectando comunidades con servicios regulares, viajes especiales, paquetería y auxilio mecánico.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="!scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&family=Space+Grotesk:wght@300..700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("font-body bg-background text-foreground antialiased min-h-screen flex flex-col")}>
        <ErrorListener />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
