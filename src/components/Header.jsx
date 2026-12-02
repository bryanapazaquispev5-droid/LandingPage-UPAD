"use client";

import { useEffect, useRef, useState } from 'react';

const navLinks = [
  { href: '#historia', label: 'Historia' },
  { href: '#beneficios', label: 'Beneficios' },
  { href: '#app', label: 'La app' },
  { href: '#precios', label: 'Precios' },
  { href: '#equipo', label: 'Equipo' },
];

const SCROLL_KEYS = new Set(['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' ']);

function animateScrollTo(top, onFinish) {
  const start = window.scrollY;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  const end = Math.max(0, Math.min(top, maxScroll));
  const distance = end - start;
  const durationMs = Math.min(820, 360 + Math.abs(distance) * .12);
  const startedAt = performance.now();
  let frameId;

  function step(now) {
    const progress = Math.max(0, Math.min(1, (now - startedAt) / durationMs));
    const eased = progress * progress * (3 - 2 * progress);
    window.scrollTo({ top: start + distance * eased, behavior: 'instant' });

    if (progress < 1) frameId = window.requestAnimationFrame(step);
    else onFinish();
  }

  frameId = window.requestAnimationFrame(step);
  return () => {
    window.cancelAnimationFrame(frameId);
    onFinish();
  };
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const cancelNavigation = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    const stopNavigation = () => cancelNavigation.current?.();
    const onScrollKey = (event) => {
      if (SCROLL_KEYS.has(event.key)) stopNavigation();
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('wheel', stopNavigation, { passive: true });
    window.addEventListener('touchstart', stopNavigation, { passive: true });
    window.addEventListener('keydown', onScrollKey);
    return () => {
      stopNavigation();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('wheel', stopNavigation);
      window.removeEventListener('touchstart', stopNavigation);
      window.removeEventListener('keydown', onScrollKey);
    };
  }, []);

  const handleNav = (href) => {
    const target = href ? document.getElementById(href.slice(1)) : null;
    if (href && !target) return;

    setMenuOpen(false);
    cancelNavigation.current?.();
    const scrollPadding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const top = target ? window.scrollY + target.getBoundingClientRect().top - scrollPadding : 0;
    cancelNavigation.current = animateScrollTo(top, () => { cancelNavigation.current = null; });
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Navegación principal">
        <div className="flex h-16 items-center justify-between">
          <button
            onClick={() => handleNav()}
            className="flex items-center gap-2 focus:outline-none"
            aria-label="U-PAD, volver al inicio"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-upad-blue to-upad-light shadow-sm text-white font-extrabold text-lg" aria-hidden="true">
              U
            </span>
            <span className="font-extrabold text-xl tracking-tight">
              <span className="text-upad-blue">U</span>
              <span className="text-slate-700">-PAD</span>
            </span>
          </button>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNav(link.href);
                }}
                className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 hover:text-upad-blue hover:bg-blue-50 transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden flex flex-col justify-center items-center w-11 h-11 rounded-xl hover:bg-slate-100 transition-colors gap-1.5"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span className={`block w-6 h-0.5 bg-slate-700 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-slate-700 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-slate-700 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>

        <div
          id="mobile-navigation"
          inert={!menuOpen}
          className={`absolute inset-x-0 top-full bg-white px-4 md:hidden transition-[max-height] duration-300 ${menuOpen ? 'max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-md' : 'max-h-0 overflow-hidden'}`}
        >
          <div className="flex flex-col gap-1 border-t border-slate-100 py-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => {
                  event.preventDefault();
                  handleNav(link.href);
                }}
                className="text-left rounded-xl px-4 py-3 text-sm font-semibold text-slate-600 hover:text-upad-blue hover:bg-blue-50 transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
