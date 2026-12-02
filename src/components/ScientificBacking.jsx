import MetricVisual from './MetricVisual';
import LineChart from './LineChart';

export default function ScientificBacking() {
  return (
    <section id="respaldo" className="overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="scientific-backing-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-12 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 items-center">

          {/* ── Text ── */}
          <div className="lg:pr-8">
            <span className="inline-block rounded-full bg-upad-purple/20 px-4 py-1 text-sm font-bold text-purple-700 border border-purple-200 mb-4">
              🔬 Investigación de Mercado
            </span>
            <h2 id="scientific-backing-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Validado con familias y{' '}
              <span className="text-upad-purple">
                especialistas en Arequipa
              </span>
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              En noviembre de 2026 encuestamos a 52 padres y cuidadores de niños con TEA (de 4 a 12
              años), complementado con 2 entrevistas a especialistas y 1 focus group.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              U-PAD no promete resultados clínicos ni reemplaza la terapia: ofrece{' '}
              <strong className="text-slate-800">apoyos visuales claros, sincronización y privacidad</strong>{' '}
              alineada a la Ley N.° 29733 mientras avanzamos hacia pruebas piloto reales.
            </p>

            <div className="scientific-stats-board mt-8" aria-label="Resultados de la encuesta en Arequipa">
              <MetricVisual type="donut" title="Prueba gratuita" value="98.1%" label="da mayor confianza" color="#10b981" percent={98} />
              <MetricVisual type="multiplier" title="Interés promedio" value="4.52/5" label="aceptación en encuesta" color="#2563eb" />
              <MetricVisual type="gauge" title="Aval de terapeuta" value="76.9%" label="factor clave de confianza" color="#8b5cf6" percent={77} />
            </div>
          </div>

          {/* ── Infographic chart ── */}
          <div className="scientific-chart rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-50 to-blue-50 p-6 shadow-xl sm:p-8">
            <LineChart
              title="📊 Funciones más valoradas en la encuesta (n = 52)"
              points={[
                { label: 'Sugerencias con IA', shortLabel: 'IA', value: 83, color: '#2563eb' },
                { label: 'Registro emocional', shortLabel: 'Emociones', value: 64, color: '#8b5cf6' },
                { label: 'Ubicación GPS', shortLabel: 'GPS', value: 60, color: '#10b981' },
                { label: 'Reporte terapeuta', shortLabel: 'Reporte', value: 25, color: '#f97316' },
              ]}
            />
            <p className="mt-8 text-xs text-slate-400 text-center italic">
              *Datos reales de encuesta virtual aplicada del 2 al 4 de noviembre de 2026 en Arequipa (n = 52 cuidadores de niños con TEA de 4 a 12 años, de 101 respuestas totales).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
