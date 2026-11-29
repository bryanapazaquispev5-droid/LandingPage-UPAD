import { Nunito } from 'next/font/google';
import './globals.css';

const nunito = Nunito({ subsets: ['latin'], display: 'swap', variable: '--font-nunito' });

export const metadata = {
  title: 'U-PAD | Autonomía para ellos, tranquilidad para ti',
  description:
    'Aplicación móvil Android de Quantic Inc. que organiza la rutina diaria de niños con TEA con pictogramas paso a paso, registro emocional, sincronización tutor-hijo y ubicación GPS con consentimiento.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'U-PAD',
    title: 'U-PAD | Autonomía para ellos, tranquilidad para ti',
    description:
      'App móvil Android para niños con TEA (4 a 12 años): agendas visuales por turnos, registro emocional, soporte offline y sincronización con el tutor.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={nunito.className}>{children}</body>
    </html>
  );
}
