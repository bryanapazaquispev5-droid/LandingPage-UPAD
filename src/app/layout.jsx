import { Nunito } from 'next/font/google';
import {
  OG_DESCRIPTION,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '../lib/site';
import './globals.css';

const nunito = Nunito({ subsets: ['latin'], display: 'swap', variable: '--font-nunito' });

/** @type {import("next").Metadata} */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s | U-PAD',
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'U-PAD',
    'TEA',
    'autismo',
    'rutinas visuales',
    'pictogramas',
    'agenda visual',
    'registro emocional',
    'app Android TEA',
    'Quantic Inc.',
    'Arequipa',
  ],
  authors: [{ name: 'Quantic Inc.' }],
  creator: 'Quantic Inc.',
  publisher: 'Quantic Inc.',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    url: '/',
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: OG_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: OG_DESCRIPTION,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className={nunito.className}>{children}</body>
    </html>
  );
}
