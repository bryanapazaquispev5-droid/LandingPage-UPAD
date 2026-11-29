import HeroCarousel from './HeroCarousel';
import ColumnChart from './ColumnChart';
import PlayfulBackground from './PlayfulBackground';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-blue-50 via-sky-50 to-indigo-100">
      <PlayfulBackground variant="hero" />

      <div className="relative z-10 mx-auto max-w-7xl w-full px-4 py-16 sm:px-6 sm:py-28 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-upad-yellow/30 px-4 py-1.5 text-sm font-bold text-amber-700 mb-6 border border-amber-300">
              📱 App móvil Android para niños con TEA (4 a 12 años)
            </span>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 min-[360px]:text-4xl sm:text-5xl lg:text-6xl leading-tight">
              <span className="text-upad-blue">Autonomía</span> para ellos,{' '}
              <span className="text-upad-blue">tranquilidad</span> para ti
            </h1>

            <p className="mt-6 text-xl leading-8 text-slate-600">
              Aplicación móvil Android (7.0+) que convierte la rutina diaria en pasos visuales con
              pictogramas, permite registrar emociones, sincroniza el avance con el tutor en tiempo
              real e integra ubicación GPS con consentimiento.
            </p>

            <div className="mt-10 flex flex-col flex-wrap gap-4 text-center sm:flex-row">
              <a
                href="#beneficios"
                className="rounded-full bg-blue-600 px-8 py-4 text-lg font-medium text-white shadow-lg hover:bg-blue-700 hover:shadow-xl hover:scale-105 transition-all duration-300 animate-bounce-gentle"
              >
                Conoce los beneficios
              </a>
              <a
                href="#app"
                className="rounded-full border-2 border-blue-600 bg-white px-8 py-4 text-lg font-medium text-black hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
              >
                Explorar la app
              </a>
            </div>

            <ColumnChart
              className="mt-10 max-w-lg rounded-3xl border border-blue-100 bg-white/85 px-4 py-5 shadow-lg shadow-blue-900/5 backdrop-blur sm:px-5"
              title="Encuesta Arequipa (n = 52 cuidadores) · Valoración de U-PAD"
              ticks={[0, 25, 50, 75, 100]}
              bars={[
                { emoji: '💙', label: 'Interés alto en usarla', displayValue: '96.2%', value: 96, max: 100, color: '#2563eb' },
                { emoji: '🤖', label: 'Sugerencias con IA', displayValue: '82.7%', value: 83, max: 100, color: '#8b5cf6' },
                { emoji: '😊', label: 'Registro emocional', displayValue: '63.5%', value: 64, max: 100, color: '#10b981' },
                { emoji: '📍', label: 'Ubicación GPS', displayValue: '59.6%', value: 60, max: 100, color: '#f97316' },
              ]}
            />
          </div>

          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}
