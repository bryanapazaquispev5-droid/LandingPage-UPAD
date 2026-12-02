import React from 'react';

const social = [
  {
    name: 'Instagram (@upad.tec)',
    href: 'https://www.instagram.com/upad.tec/',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'Facebook (U-PAD)',
    href: 'https://www.facebook.com/profile.php?id=61596945846244',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: 'TikTok (@upad_tec)',
    href: 'https://www.tiktok.com/@upad_tec',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z" />
      </svg>
    ),
  },
  {
    name: 'YouTube (@UPAD-TEC)',
    href: 'https://www.youtube.com/@UPAD-TEC',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const footerLinks = [
  { label: 'Historia', href: '#historia' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'La app', href: '#app' },
  { label: 'Precios', href: '#precios' },
  { label: 'Equipo', href: '#equipo' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">

          {/* Brand column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-upad-blue to-upad-light text-white font-extrabold text-lg" aria-hidden="true">
                U
              </span>
              <span className="font-extrabold text-xl text-white">
                U-PAD
              </span>
            </div>
            <p className="text-sm leading-6">
              Autonomía para ellos, tranquilidad para ti. Aplicación móvil Android de apoyo visual
              para niños con TEA (4 a 12 años).
            </p>
            {/* Social icons */}
            <div className="mt-4 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="rounded-full p-2 text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <span aria-hidden="true">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Links column */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">Navegación</h2>
            <ul className="space-y-2 text-sm">
              {footerLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* App download column */}
          <div>
            <h2 className="text-sm font-semibold text-white mb-4">La aplicación</h2>
            <div className="inline-flex items-center gap-3 bg-white/10 border border-white/20 rounded-2xl px-4 py-3">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.18 23.76A1 1 0 014 24a.87.87 0 00.45-.13l10.12-5.75-2.88-2.89zM.31 1.47A1.1 1.1 0 000 2.26v19.48a1.1 1.1 0 00.31.79l.1.1L11 12.12v-.25L.41 1.37zM20.46 10.4l-2.88-1.63-3.23 3.24 3.23 3.24 2.91-1.65a1.32 1.32 0 000-2.29zM4.45.13L14.57 5.88 11.69 8.76 1 3z"/>
              </svg>
              <div>
                <p className="text-xs text-slate-400">Próximamente en Google Play</p>
                <p className="text-sm font-bold text-white">App Android 7.0+ · U-PAD</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8 text-center text-xs">
          <p>Hecho con <span className="text-upad-pink">❤️</span> para la comunidad TEA &nbsp;·&nbsp; &copy; {new Date().getFullYear()} U-PAD · Quantic Inc. · Arequipa, Perú</p>
        </div>
      </div>
    </footer>
  );
}
