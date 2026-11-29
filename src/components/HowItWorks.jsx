import React from 'react';
import HalfRoulette from './HalfRoulette';

const steps = [
  {
    id: 1,
    emoji: '🔗',
    name: 'Vincula con código único',
    description: 'Descarga U-PAD en Android (7.0+), acepta el consentimiento del tutor (Ley N.° 29733) y conecta el celular del niño.',
    color: 'from-upad-blue to-upad-light',
    badge: 'bg-blue-100 text-blue-700',
  },
  {
    id: 2,
    emoji: '🧩',
    name: 'Arma rutinas por turnos',
    description: 'Organiza mañana, tarde y noche con pictogramas. El niño ve una actividad a la vez, incluso con señal débil gracias al caché.',
    color: 'from-upad-green to-emerald-400',
    badge: 'bg-green-100 text-green-700',
  },
  {
    id: 3,
    emoji: '📊',
    name: 'Sigue avance y emociones',
    description: 'Recibe notificaciones al completar la rutina, revisa el registro emocional opcional y activa el GPS solo cuando lo necesites.',
    color: 'from-upad-purple to-violet-400',
    badge: 'bg-purple-100 text-purple-700',
  },
];

export default function HowItWorks() {
  return (
    <section className="relative overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="how-it-works-title">
      <div className="absolute left-0 right-0 top-0 h-6 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1200 24" className="w-full fill-upad-bg" preserveAspectRatio="none">
          <path d="M0,24 C300,0 900,0 1200,24 L1200,0 L0,0 Z" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-amber-200 bg-upad-yellow/30 px-4 py-1 text-sm font-bold text-amber-700">
            🌟 Ecosistema Integrado
          </span>
          <h2 id="how-it-works-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            ¿Cómo funciona <span className="text-upad-blue">U-PAD?</span>
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-600">Tres pasos para organizar y compartir apoyos visuales desde la app.</p>
        </div>

        <HalfRoulette steps={steps} />
      </div>
    </section>
  );
}
