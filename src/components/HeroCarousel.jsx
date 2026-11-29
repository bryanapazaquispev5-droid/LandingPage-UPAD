import styles from './HeroCarousel.module.css';

export default function HeroCarousel() {
  return (
    <div className={`${styles.preview} mx-auto w-full py-5 sm:py-8`} role="group" aria-label="Vista ilustrativa de la aplicación móvil U-PAD">
      <div className={`${styles.layout} relative isolate`}>
        <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center" aria-hidden="true">
          <div className="h-80 w-80 max-w-full rounded-full bg-gradient-to-br from-upad-yellow/40 to-upad-pink/25 blur-3xl" />
        </div>
        <PhonePreview />
        <PreviewCard className={styles.routines} title="Rutinas por turnos" icon="🧩">
          Una tarea a la vez
        </PreviewCard>
        <PreviewCard className={styles.sync} title="Sincronización" icon="🔄">
          Niño ↔ tutor
        </PreviewCard>
      </div>
    </div>
  );
}

function PreviewCard({ className, title, icon, children }) {
  return (
    <div className={`${styles.card} ${className} rounded-2xl border border-white bg-white/90 px-3 py-2.5 shadow-lg backdrop-blur`}>
      <p className="flex items-start gap-1 text-xs font-bold text-slate-800"><span aria-hidden="true">{icon}</span>{title}</p>
      <p className="mt-1 text-[10px] text-slate-500">{children}</p>
    </div>
  );
}

function PhonePreview() {
  return (
    <div className={`${styles.device} app-phone-float relative w-full rounded-[2.5rem] border-[8px] border-slate-900 bg-slate-900 p-2 shadow-2xl shadow-blue-900/20`}>
      <div className="overflow-hidden rounded-[1.9rem] bg-slate-50">
        <div className="flex items-center justify-between bg-gradient-to-r from-upad-blue to-upad-light px-5 pb-8 pt-7 text-white">
          <div>
            <p className="text-xs font-semibold text-white/75">U-PAD</p>
            <h2 className="mt-1 text-lg font-extrabold">Rutina visual</h2>
          </div>
          <span className="rounded-xl bg-white/20 px-3 py-2 text-xl" aria-hidden="true">📅</span>
        </div>

        <div className="-mt-4 space-y-3 rounded-t-3xl bg-slate-50 px-4 pb-5 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-1 rounded-2xl bg-white p-3 shadow-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mi día</p>
              <p className="mt-1 text-sm font-extrabold text-slate-800">Actividades</p>
            </div>
            <span className="rounded-full bg-green-100 px-2.5 py-1 text-[10px] font-bold text-green-700">Actualizado</span>
          </div>

          {[
            { icon: '🌅', title: 'Despertar', state: 'Completado', tone: 'bg-emerald-100 text-emerald-700' },
            { icon: '🪥', title: 'Cepillar dientes', state: 'Ahora', tone: 'bg-blue-100 text-blue-700' },
            { icon: '🏫', title: 'Ir al colegio', state: 'Siguiente', tone: 'bg-purple-100 text-purple-700' },
          ].map((activity, index) => (
            <div key={activity.title} className={`flex items-center gap-2 rounded-2xl border bg-white p-2 shadow-sm sm:p-3 ${index === 1 ? 'border-blue-200' : 'border-slate-100'}`}>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl" aria-hidden="true">{activity.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="break-words text-xs font-bold text-slate-800">{activity.title}</p>
                <p className="mt-1 text-[10px] text-slate-400">Turno mañana · Pictograma</p>
              </div>
              <span className={`rounded-full px-2 py-1 text-[9px] font-bold ${activity.tone}`}>{activity.state}</span>
            </div>
          ))}

          <div className="rounded-2xl bg-blue-50 p-3 text-center">
            <p className="text-[10px] font-semibold text-upad-blue">Tutor conectado · Caché offline activo</p>
            <div className="mx-auto mt-2 h-1.5 w-3/4 overflow-hidden rounded-full bg-blue-100" aria-hidden="true">
              <span className="app-preview-progress block h-full w-3/4 rounded-full bg-gradient-to-r from-upad-blue to-upad-light" />
            </div>
          </div>
        </div>
        <div className="mx-auto mb-2 h-1 w-16 rounded-full bg-slate-900" />
      </div>
    </div>
  );
}
