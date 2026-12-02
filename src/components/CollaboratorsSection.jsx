import React from 'react';

const collaborators = [
  {
    name: 'TECSUP — Arequipa',
    description: 'Instituto Superior Tecnológico que respalda el desarrollo del proyecto U-PAD en Diseño y Desarrollo de Software.',
    emoji: '🏛️',
    color: 'bg-blue-50 border-blue-200',
    text: 'text-blue-800',
  },
  {
    name: 'Centros de Terapia Infantil',
    description: 'Aliados clave para demostraciones BTL, validación clínica de pictogramas y reportes de seguimiento.',
    emoji: '🧩',
    color: 'bg-emerald-50 border-emerald-200',
    text: 'text-emerald-800',
  },
  {
    name: 'Colegios con Inclusión',
    description: 'Instituciones educativas que integran U-PAD en el aula mediante el plan institucional B2B.',
    emoji: '🏫',
    color: 'bg-purple-50 border-purple-200',
    text: 'text-purple-800',
  },
];

export default function CollaboratorsSection() {
  return (
    <section id="colaboradores" className="bg-white py-16 sm:py-20" aria-labelledby="collaborators-title">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">

        <div className="rounded-3xl bg-gradient-to-br from-upad-blue/5 to-upad-purple/5 border border-slate-100 p-10 text-center shadow-sm">

          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3">
            En compañía y tutoría de
          </p>
          <h2 id="collaborators-title" className="text-2xl font-extrabold text-slate-800 mb-8">
            Nuestros Colaboradores <span aria-hidden="true">🤝</span>
          </h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 max-w-4xl mx-auto">
            {collaborators.map((c) => (
              <article
                key={c.name}
                className={`rounded-2xl border-2 p-6 ${c.color} hover:-translate-y-1 hover:shadow-md transition-all duration-300`}
              >
                <span className="text-5xl block mb-3" aria-hidden="true">{c.emoji}</span>
                <h3 className={`text-xl font-extrabold mb-2 ${c.text}`}>{c.name}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{c.description}</p>
              </article>
            ))}
          </div>

          <p className="mt-8 text-xs text-slate-400">
            ¿Quieres ser colaborador u obtener más información?{' '}
            <a href="mailto:hola@upad.app" className="text-upad-blue font-semibold hover:underline">
              Contáctanos
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
