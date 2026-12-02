const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.RENDER_EXTERNAL_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : '') ||
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : '') ||
  'https://upad-landing.onrender.com';

export const SITE_URL = rawSiteUrl.replace(/\/+$/, '');
export const SITE_NAME = 'U-PAD';
export const SITE_TITLE = 'U-PAD | Autonomía para ellos, tranquilidad para ti';
export const SITE_DESCRIPTION =
  'App móvil Android de Quantic Inc. que organiza la rutina diaria de niños con TEA con pictogramas paso a paso, registro emocional, sincronización tutor-hijo y GPS con consentimiento.';
export const OG_DESCRIPTION =
  'App móvil Android para niños con TEA (4 a 12 años): agendas visuales por turnos, registro emocional, soporte offline y sincronización con el tutor.';
export const OG_IMAGE_ALT =
  'U-PAD — App móvil Android de apoyo visual, rutinas por turnos y sincronización tutor-hijo para niños con TEA';
