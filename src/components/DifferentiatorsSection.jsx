import React from 'react';
import LoopCarousel from './LoopCarousel';
import PlayfulBackground from './PlayfulBackground';

const items = [
  {
    emoji: '⚡', title: 'Tiempo Real',
    desc: 'Los pictogramas se actualizan al instante desde el celular del tutor, sin demoras.',
    color: 'from-upad-blue to-upad-light', bg: 'bg-blue-50 border-blue-100',
  },
  {
    emoji: '📱', title: 'Apoyo desde el celular',
    desc: 'U-PAD funciona en un smartphone Android y no requiere hardware especial.',
    color: 'from-upad-green to-emerald-400', bg: 'bg-green-50 border-green-100',
  },
  {
    emoji: '🔄', title: 'Sincronización Hogar-Aula',
    desc: 'Padres y docentes están siempre en la misma página. Un cambio, todos informados.',
    color: 'from-upad-purple to-violet-400', bg: 'bg-purple-50 border-purple-100',
  },
  {
    emoji: '🧩', title: 'Rutinas visuales',
    desc: 'Crea y gestiona rutinas diarias con pictogramas desde tu celular.',
    color: 'from-upad-orange to-amber-400', bg: 'bg-orange-50 border-orange-100',
  },
  {
    emoji: '🤝', title: 'Conecta a la familia y al docente',
    desc: 'Comparte el acceso para que las personas que acompañan al niño puedan coordinarse.',
    color: 'from-upad-pink to-rose-400', bg: 'bg-pink-50 border-pink-100',
  },
  {
    emoji: '🧠', title: 'Basado en Ciencia',
    desc: 'Diseñado siguiendo principios de apoyo visual y comunicación aumentativa (PECS, TEACCH).',
    color: 'from-upad-yellow to-amber-300', bg: 'bg-yellow-50 border-yellow-100',
  },
];

const comparisons = [
  { feature: 'Actualización en tiempo real', upad: true, velcro: false },
  { feature: 'Uso de hardware existente', upad: true, velcro: false },
  { feature: 'Conexión hogar-aula', upad: true, velcro: false },
  { feature: 'Diseño no estigmatizante', upad: true, velcro: false },
  { feature: 'Sin costo de impresión', upad: true, velcro: false },
];

function ComparisonMark({ included }) {
  return included ? (
    <span className="comparison-mark comparison-mark--yes" aria-label="Sí">✓</span>
  ) : (
    <span className="comparison-mark comparison-mark--no" aria-label="No">×</span>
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
            Una app de apoyo visual para niños con TEA que conecta el hogar y el aula.
          </p>
        </div>

        <LoopCarousel items={items} variant="benefits" />

        <div className="mx-auto mt-20 max-w-4xl sm:mt-24">
          <div className="mb-6 text-center">
            <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-xl" aria-hidden="true">📊</span>
            <h3 className="text-xl font-extrabold text-slate-800 sm:text-2xl">U-PAD vs. Tablero de Velcro</h3>
            <p className="mt-2 text-sm text-slate-500">Las diferencias, de un vistazo</p>
          </div>

          <div className="comparison-shell">
            <div className="overflow-x-auto">
              <table className="comparison-table w-full text-sm" aria-label="Comparación entre U-PAD y el tablero de velcro">
                <thead>
                  <tr>
                    <th scope="col" className="text-left">Característica</th>
                    <th scope="col" className="text-center"><span className="inline-flex items-center gap-2 text-upad-blue">U-PAD <span aria-hidden="true">📱</span></span></th>
                    <th scope="col" className="text-center text-slate-400">Velcro <span aria-hidden="true">🗂️</span></th>
                  </tr>
                </thead>
                <tbody>
                  {comparisons.map((row, index) => (
                    <tr key={row.feature} className="comparison-row" style={{ '--row-index': index }}>
                      <th scope="row" className="text-left font-medium text-slate-600">{row.feature}</th>
                      <td className="text-center"><ComparisonMark included={row.upad} /></td>
                      <td className="text-center"><ComparisonMark included={row.velcro} /></td>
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
