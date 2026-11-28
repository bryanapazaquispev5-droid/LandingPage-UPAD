import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({ subsets: ['latin'], display: 'swap', variable: '--font-nunito' });

export const metadata = {
  title: 'U-PAD | Andamiaje cognitivo para niños con TEA',
  description:
    'Conoce U-PAD, una app móvil de apoyo visual que organiza rutinas con pictogramas y conecta el hogar con el aula.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'U-PAD',
    title: 'U-PAD | Andamiaje cognitivo para niños con TEA',
    description:
      'Una app móvil para apoyar rutinas visuales y conectar el hogar con el aula.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={nunito.className}>{children}</body>
    </html>
  );
}
