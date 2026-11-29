import React from 'react';
import LoopCarousel from './LoopCarousel';
import PlayfulBackground from './PlayfulBackground';

const items = [
  {
    emoji: '🎯', title: 'Una tarea a la vez',
    desc: 'Ejecución secuencial por turnos (mañana, tarde, noche) para evitar la sobreestimulación.',
    color: 'from-upad-blue to-upad-light', bg: 'bg-blue-50 border-blue-100',
  },
  {
    emoji: '📱', title: 'Experiencia dual',
    desc: 'Vista minimalista y suave para el niño; panel completo con modo oscuro para el tutor.',
    color: 'from-upad-green to-emerald-400', bg: 'bg-green-50 border-green-100',
  },
  {
    emoji: '😊', title: 'Registro emocional',
    desc: 'Permite al niño indicar cómo se sintió al terminar una tarea, de forma simple y opcional.',
    color: 'from-upad-purple to-violet-400', bg: 'bg-purple-50 border-purple-100',
  },
  {
    emoji: '📍', title: 'GPS con consentimiento',
    desc: 'Ubicación integrada en la misma app, activa solo cuando el tutor la habilita.',
    color: 'from-upad-orange to-amber-400', bg: 'bg-orange-50 border-orange-100',
  },
  {
    emoji: '📶', title: 'Progreso en caché',
    desc: 'App ligera para Android 7.0+ que conserva la rutina visible aunque falle la señal.',
    color: 'from-upad-pink to-rose-400', bg: 'bg-pink-50 border-pink-100',
  },
  {
    emoji: '🔒', title: 'Privacidad Ley N.° 29733',
    desc: 'Consentimientos separados por función, datos cifrados, alias para el niño y sin publicidad.',
    color: 'from-upad-yellow to-amber-300', bg: 'bg-yellow-50 border-yellow-100',
  },
];

const comparisons = [
  { feature: 'Rutina visual con pictogramas', upad: 'Sí', choiceworks: 'Sí (tableros visuales)', habitica: 'No (gestor general)' },
  { feature: 'Pensada específicamente para TEA', upad: 'Sí', choiceworks: 'Por verificar', habitica: 'No' },
  { feature: 'Registro emocional', upad: 'Sí', choiceworks: 'Sí (emociones)', habitica: 'No' },
  { feature: 'Sincronización con el tutor en tiempo real', upad: 'Sí', choiceworks: 'Por verificar', habitica: 'Por verificar' },
  { feature: 'Ubicación GPS del niño', upad: 'Sí (opcional)', choiceworks: 'Por verificar', habitica: 'No aplica' },
  { feature: 'Sugerencias con IA', upad: 'Sí (orientativa)', choiceworks: 'Por verificar', habitica: 'Por verificar' },
];

function ComparisonCell({ value, highlight = false }) {
  const isYes = value.startsWith('Sí');
  const isNo = value.startsWith('No');
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
        isYes
          ? highlight
            ? 'bg-blue-100 text-blue-700'
            : 'bg-emerald-50 text-emerald-700'
          : isNo
            ? 'bg-rose-50 text-rose-600'
            : 'bg-slate-100 text-slate-500'
      }`}
    >
      {value}
    </span>
  );
}

export default function DifferentiatorsSection() {
  return (
    <section id="beneficios" className="relative isolate bg-upad-bg py-24 sm:py-32" aria-labelledby="benefits-title">
      <PlayfulBackground variant="section" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-12">
          <span className="mb-4 inline-block rounded-full border border-green-200 bg-upad-green/20 px-4 py-1 text-sm font-bold text-green-700">
            🏆 Diferenciadores
          </span>
          <h2 id="benefits-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            ¿Por qué <span className="text-upad-green">U-PAD es diferente?</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Integra en una sola app móvil Android funciones que hoy suelen encontrarse dispersas en distintas herramientas.
          </p>
        </div>

        <LoopCarousel items={items} variant="benefits" />

        <div className="mx-auto mt-20 max-w-4xl sm:mt-24">
          <div className="mb-6 text-center">
            <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-xl" aria-hidden="true">📊</span>
            <h3 className="text-xl font-extrabold text-slate-800 sm:text-2xl">Comparación de funciones de U-PAD</h3>
            <p className="mt-2 text-sm text-slate-500">Cuadro referencial frente a otras aplicaciones (solo se confirma lo verificado)</p>
          </div>

          <div className="comparison-shell">
            <div className="overflow-x-auto">
              <table className="comparison-table w-full text-sm" aria-label="Comparación de funciones entre U-PAD, Choiceworks y Habitica">
                <thead>
                  <tr>
                    <th scope="col" className="text-left">Función</th>
                    <th scope="col" className="text-center"><span className="inline-flex items-center gap-1.5 text-upad-blue">U-PAD <span aria-hidden="true">📱</span></span></th>
                    <th scope="col" className="text-center text-slate-500">Choiceworks</th>
                    <th scope="col" className="text-center text-slate-500">Habitica</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, index) => (
                    <tr key={row.feature} className="comparison-row" style={{ '--row-index': index }}>
                      <th scope="row" className="text-left font-medium text-slate-600">{row.feature}</th>
                      <td className="text-center"><ComparisonCell value={row.upad} highlight /></td>
                      <td className="text-center"><ComparisonCell value={row.choiceworks} /></td>
                      <td className="text-center"><ComparisonCell value={row.habitica} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
