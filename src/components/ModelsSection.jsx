import React from 'react';

const appViews = [
  { icon: '🧩', step: '01', title: 'Organiza rutinas', description: 'Crea el perfil del niño y añade su rutina diaria con pictogramas.', color: 'from-upad-blue to-upad-light', tone: 'bg-blue-50 text-blue-700' },
  { icon: '🔄', step: '02', title: 'Actualiza al instante', description: 'Ajusta la secuencia cuando cambie el horario o surja un imprevisto.', color: 'from-upad-green to-emerald-400', tone: 'bg-green-50 text-green-700' },
  { icon: '🤝', step: '03', title: 'Comparte el acceso', description: 'Mantén a familiares y docentes en la misma página desde la app.', color: 'from-upad-purple to-violet-400', tone: 'bg-purple-50 text-purple-700' },
];

export default function ModelsSection() {
  return (
    <section id="app" className="overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="app-overview-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="mb-4 inline-block rounded-full border border-purple-200 bg-upad-purple/20 px-4 py-1 text-sm font-bold text-purple-700">📲 La app U-PAD</span>
          <h2 id="app-overview-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Una rutina visual <span className="text-upad-purple">siempre a mano</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            Organiza pictogramas y comparte cambios entre el hogar y el aula desde tu smartphone.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-12 lg:mt-16 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute inset-4 rounded-full bg-gradient-to-br from-upad-yellow/30 to-upad-pink/25 blur-3xl" aria-hidden="true" />
            <div className="relative rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 shadow-xl shadow-blue-900/5 sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">U-PAD</p>
                  <h3 className="mt-1 text-xl font-extrabold text-slate-900">Mi rutina</h3>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-upad-blue to-upad-light text-xl text-white shadow-md" aria-hidden="true">📅</span>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { icon: '🌅', text: 'Comenzar el día', state: 'Ahora', color: 'border-blue-200 bg-white' },
                  { icon: '📚', text: 'Actividad escolar', state: 'Siguiente', color: 'border-slate-100 bg-white/80' },
                  { icon: '🍎', text: 'Pausa', state: 'Después', color: 'border-slate-100 bg-white/80' },
                ].map((item, index) => (
                  <div key={item.text} className={`app-overview-row flex items-center gap-2 rounded-2xl border p-2 shadow-sm sm:gap-3 sm:p-3 ${item.color}`} style={{ '--row-index': index }}>
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl sm:h-12 sm:w-12 sm:text-2xl" aria-hidden="true">{item.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="break-words text-sm font-bold text-slate-800">{item.text}</p>
                      <p className="mt-1 text-[10px] text-slate-400">Pictograma de rutina</p>
                    </div>
                    <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${index === 0 ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>{item.state}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-2xl bg-white p-3 text-xs font-semibold text-slate-600 shadow-sm">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700" aria-hidden="true">✓</span>
                Rutina compartida con el docente
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {appViews.map((view, index) => (
              <article key={view.step} className="app-view-card rounded-3xl border border-slate-100 bg-white p-6 shadow-sm" style={{ '--row-index': index }}>
                <div className="flex items-center justify-between">
                  <span className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${view.color} text-2xl text-white shadow-md`} aria-hidden="true">{view.icon}</span>
                  <span className="text-sm font-extrabold tracking-widest text-slate-300">{view.step}</span>
                </div>
                <h3 className="mt-7 text-lg font-extrabold text-slate-900">{view.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{view.description}</p>
                <span className={`mt-5 inline-flex rounded-full px-3 py-1 text-xs font-bold ${view.tone}`}>U-PAD móvil</span>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
