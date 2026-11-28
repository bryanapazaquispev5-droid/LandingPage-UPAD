import React from 'react';

const appFeatures = [
  { emoji: '🧩', title: 'Rutinas con pictogramas', description: 'Organiza las actividades del día en secuencias visuales desde tu celular.', color: 'from-upad-blue to-upad-light', accent: 'border-blue-100 bg-blue-50' },
  { emoji: '⚡', title: 'Cambios en tiempo real', description: 'Actualiza una rutina cuando cambie el horario y comparte la información al instante.', color: 'from-upad-green to-emerald-400', accent: 'border-green-100 bg-green-50' },
  { emoji: '🏠', title: 'Hogar y aula conectados', description: 'Comparte el acceso con familiares y docentes para acompañar al niño en equipo.', color: 'from-upad-purple to-violet-400', accent: 'border-purple-100 bg-purple-50' },
  { emoji: '📱', title: 'Desde tu smartphone', description: 'U-PAD aprovecha un celular Android existente, sin hardware especial.', color: 'from-upad-orange to-amber-400', accent: 'border-orange-100 bg-orange-50' },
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
      </div>
    </section>
  );
}
