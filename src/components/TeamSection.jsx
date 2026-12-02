import React from 'react';
import Image from 'next/image';
import PlayfulBackground from './PlayfulBackground';

const members = [
  {
    name:  'Angelo Vargas Jucharo',
    role:  'Desarrollo Android (Kotlin)',
    emoji: '👨‍💻',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    name:  'Bryan Apaza Quispe',
    role:  'Arquitectura Cloud & Sync',
    emoji: '⚙️',
    color: 'bg-green-100 text-green-700',
  },
  {
    name:  'Maria Mansilla Tovar',
    role:  'Diseño UI/UX & Accesibilidad',
    emoji: '🎨',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    name:  'Cesar Kana Huilcapacco',
    role:  'Investigación TEA & Validación',
    emoji: '🔬',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    name:  'Diego Aragon Murillo',
    role:  'QA, Pruebas & Marketing',
    emoji: '🧪',
    color: 'bg-teal-100 text-teal-700',
  },
];

export default function TeamSection() {
  return (
    <section id="equipo" className="relative isolate bg-upad-bg py-24 sm:py-32" aria-labelledby="team-title">
      <PlayfulBackground variant="section" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block rounded-full bg-upad-blue/10 px-4 py-1 text-sm font-bold text-upad-blue border border-blue-200 mb-4">
            👥 Nuestro Equipo
          </span>
          <h2 id="team-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Quantic Inc.:{' '}
            <span className="text-upad-blue">
              Desarrolladores de U-PAD
            </span>
          </h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Equipo de TECSUP (Arequipa) comprometido con el desarrollo de tecnología inclusiva
            para apoyar la autonomía y el bienestar de niños con TEA.
          </p>
        </div>

        {/* Team photo */}
        <div className="flex justify-center mb-16">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="w-80 h-40 rounded-full bg-gradient-to-br from-upad-blue/20 to-upad-purple/20 blur-3xl" />
            </div>
            <Image
              src="/team.png"
              alt="Ilustración del equipo Quantic Inc., desarrolladores de la aplicación móvil U-PAD en TECSUP Arequipa"
              width={1024}
              height={1024}
              sizes="(max-width: 639px) calc(100vw - 3rem), 32rem"
              className="relative w-full max-w-lg rounded-3xl shadow-2xl border-4 border-white object-cover"
            />
          </div>
        </div>

        {/* Member cards */}
        <div className="flex flex-wrap justify-center gap-4">
          {members.map((member) => (
            <article
              key={member.name}
              className="flex min-w-0 flex-col items-center basis-[calc((100%_-_1rem)/2)] rounded-3xl border border-slate-100 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:basis-[calc((100%_-_2rem)/3)] sm:p-5 lg:basis-[calc((100%_-_4rem)/5)]"
            >
              {/* Avatar circle */}
              <div
                className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4 shadow-sm ${member.color}`}
                aria-hidden="true"
              >
                {member.emoji}
              </div>

              {/* Name */}
              <h3 className="font-extrabold text-slate-900 text-sm leading-tight">
                {member.name}
              </h3>

              {/* Role */}
              {member.role && (
                <p className="text-xs text-slate-400 mt-1 leading-snug">
                  {member.role}
                </p>
              )}
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
