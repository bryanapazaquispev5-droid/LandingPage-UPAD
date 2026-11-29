import React from 'react';
import Image from 'next/image';

const appFeatures = [
  { emoji: '🧩', title: 'Agenda visual por turnos', description: 'Secuencias para mañana, tarde y noche mostrando una actividad a la vez con pictogramas.', color: 'from-upad-blue to-upad-light', accent: 'border-blue-100 bg-blue-50' },
  { emoji: '😊', title: 'Registro emocional', description: 'Al terminar cada tarea, el niño puede expresar cómo se sintió (función opcional).', color: 'from-upad-green to-emerald-400', accent: 'border-green-100 bg-green-50' },
  { emoji: '📍', title: 'Ubicación GPS y bloqueo', description: 'Control parental para evitar distracciones y GPS integrado bajo consentimiento del tutor.', color: 'from-upad-purple to-violet-400', accent: 'border-purple-100 bg-purple-50' },
  { emoji: '📱', title: 'Android ligero y offline', description: 'Compatible desde Android 7.0+ en gama media/baja, con caché para usar con señal débil.', color: 'from-upad-orange to-amber-400', accent: 'border-orange-100 bg-orange-50' },
];

export default function Features() {
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="app-features-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mb-4 inline-block rounded-full border border-pink-200 bg-upad-pink/20 px-4 py-1 text-sm font-bold text-pink-700">📲 Funciones de la app</span>
          <h2 id="app-features-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Apoyos visuales para el <span className="text-upad-pink">día a día</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">Rutinas dinámicas y coordinación entre las personas que acompañan al niño.</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {appFeatures.map((feature, index) => (
            <article key={feature.title} className={`app-feature-card rounded-3xl border p-6 ${feature.accent}`} style={{ '--row-index': index }}>
              <span className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-3xl shadow-md`} aria-hidden="true">{feature.emoji}</span>
              <h3 className="text-lg font-extrabold text-slate-900">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-8 rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50/70 via-white to-emerald-50/60 p-6 shadow-sm sm:p-8 lg:grid-cols-2">
          <div>
            <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-700">
              📱 Experiencia en el hogar y a distancia
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-slate-900">
              Seguimiento tranquilo mientras el niño sigue su rutina
            </h3>
            <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
              Mientras el niño avanza en su dispositivo con una interfaz minimalista de una tarea a
              la vez, padres, madres o cuidadores (como abuelos o tutores) reciben el progreso en su
              celular sin llamadas constantes.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border-2 border-white shadow-lg">
            <Image
              src="/app-dual-sync.jpg"
              alt="Madre consultando el avance de la rutina en su celular mientras su hijo usa la tablet con U-PAD"
              width={1024}
              height={1024}
              sizes="(max-width: 1024px) 100vw, 32rem"
              className="h-64 w-full object-cover sm:h-72"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
