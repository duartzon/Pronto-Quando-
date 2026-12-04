/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Pronto Quando? | A História Real e os Gastos do Viaduto da BR-040 em Valparaíso',
  description:
    'Entenda de forma simples e com documentos oficiais quanto custou, quanto já foi pago, por que parou e o que falta para entregar o viaduto da BR-040 em Valparaíso de Goiás.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${ibmPlexMono.variable} scroll-smooth`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Agrave+Pro:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-gb-bg text-gb-textPrimary font-sans antialiased selection:bg-gb-purple/20 selection:text-gb-navy">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
