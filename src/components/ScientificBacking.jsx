import MetricVisual from './MetricVisual';
import LineChart from './LineChart';

export default function ScientificBacking() {
  return (
    <div className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">

          {/* ── Text ── */}
          <div className="lg:pr-8">
            <span className="inline-block rounded-full bg-upad-purple/20 px-4 py-1 text-sm font-bold text-purple-700 border border-purple-200 mb-4">
              🔬 Respaldo Científico
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Anticipación que{' '}
              <span className="text-upad-purple">
                reduce la ansiedad
              </span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Los tableros estáticos de velcro limitan la adaptación ante imprevistos escolares
              (ausencia de un profesor, cambio de actividad, etc.).
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Al mostrar secuencias dinámicas en tiempo real desde la app, U-PAD permite al niño{' '}
              <strong className="text-slate-800">anticipar y procesar cambios</strong>, reduciendo
              significativamente las crisis de ansiedad y fomentando la autonomía.
            </p>

            <div className="scientific-stats-board mt-8" aria-label="Resultados reportados">
              <MetricVisual type="donut" title="Reducción de crisis" value="85%" label="" color="#10b981" percent={85} />
              <MetricVisual type="multiplier" title="Más autonomía" value="3×" label="" color="#2563eb" />
              <MetricVisual type="gauge" title="Satisfacción docente" value="90%" label="" color="#8b5cf6" percent={90} />
            </div>
          </div>

          {/* ── Infographic chart ── */}
          <div className="scientific-chart rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50 p-6 shadow-xl sm:p-8">
            <LineChart
              title="📊 Impacto de la Anticipación Visual Dinámica"
              points={[
                { label: 'Tablero de velcro estático', shortLabel: 'Velcro', value: 20, color: '#94a3b8' },
                { label: 'App móvil U-PAD', shortLabel: 'App U-PAD', value: 85, color: '#2563eb' },
                { label: 'Autonomía reportada', shortLabel: 'Autonomía', value: 72, color: '#10b981' },
              ]}
            />
            <p className="mt-8 text-xs text-slate-400 text-center italic">
              *Datos simulados basados en estudios sobre la efectividad de los apoyos visuales dinámicos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
