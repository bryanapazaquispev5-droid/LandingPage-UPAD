import React from 'react';
import Image from 'next/image';

const appViews = [
  { icon: '🧒', step: '01', title: 'Vista minimalista del niño', description: 'Muestra una actividad a la vez con pictogramas suaves y bloqueo parental para evitar distracciones.', color: 'from-upad-blue to-upad-light', tone: 'bg-blue-50 text-blue-700' },
  { icon: '👨‍👩‍👧', step: '02', title: 'Panel del tutor y modo oscuro', description: 'Crea rutinas por turnos (mañana, tarde, noche), recibe notificaciones y revisa el historial emocional.', color: 'from-upad-green to-emerald-400', tone: 'bg-green-50 text-green-700' },
  { icon: '🔒', step: '03', title: 'Datos protegidos (Ley N.° 29733)', description: 'Consentimientos separados para GPS, emociones e IA. Datos cifrados, sin publicidad ni venta a terceros.', color: 'from-upad-purple to-violet-400', tone: 'bg-purple-50 text-purple-700' },
];

export default function ModelsSection() {
  return (
    <section id="app" className="overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="app-overview-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-purple-200 bg-upad-purple/20 px-4 py-1 text-sm font-bold text-purple-700">📲 Experiencia Dual U-PAD</span>
          <h2 id="app-overview-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Dos vistas pensadas para <span className="text-upad-purple">niño y tutor</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Paleta de baja estimulación para el niño y control completo a distancia para padres, cuidadores y terapeutas autorizados.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:mt-16 lg:grid-cols-2">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-upad-yellow/30 to-upad-pink/25 blur-3xl" aria-hidden="true" />
            <Image
              src="/app-showcase.jpg"
              alt="Vista dual de la aplicación móvil U-PAD: modo niño y panel del tutor"
              width={1024}
              height={1024}
              sizes="(max-width: 1024px) 100vw, 36rem"
              className="relative w-full rounded-3xl border-4 border-white shadow-2xl object-cover"
            />
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-slate-100 bg-slate-50 shadow-sm">
              <Image
                src="/app-child-routine.jpg"
                alt="Niño utilizando una tablet con la rutina visual de pictogramas en U-PAD"
                width={1024}
                height={1024}
                sizes="(max-width: 1024px) 100vw, 34rem"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {appViews.map((view, index) => (
                <article key={view.step} className="app-view-card rounded-3xl border border-slate-100 bg-white p-5 shadow-sm" style={{ '--row-index': index }}>
                  <div className="flex items-center justify-between">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${view.color} text-xl text-white shadow-md`} aria-hidden="true">{view.icon}</span>
                    <span className="text-sm font-extrabold tracking-widest text-slate-300">{view.step}</span>
                  </div>
                  <h3 className="mt-5 text-base font-extrabold text-slate-900">{view.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600">{view.description}</p>
                  <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-[11px] font-bold ${view.tone}`}>U-PAD Android</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
