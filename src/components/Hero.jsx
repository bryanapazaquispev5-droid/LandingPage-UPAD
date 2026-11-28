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
              🎒 Innovación educativa para niños con TEA
            </span>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 min-[360px]:text-4xl sm:text-5xl lg:text-6xl leading-tight">
              Transforma un celular en el{' '}
              <span className="text-upad-blue">andamiaje cognitivo</span>{' '}
              de tu hijo
            </h1>

            <p className="mt-6 text-xl leading-8 text-slate-600">
              Una app móvil de apoyo visual que organiza rutinas con pictogramas
              y conecta el hogar con el aula en tiempo real.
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
                className="rounded-full border-2 border-blue-600 bg-white px-8 py-4 text-lg font-medium text-black hover:bg-blue-600 hover:border-blue-600 transition-all duration-300"
              >
                Explorar la app
              </a>
            </div>

            <ColumnChart
              className="mt-10 max-w-lg rounded-3xl border border-blue-100 bg-white/85 px-4 py-5 shadow-lg shadow-blue-900/5 backdrop-blur sm:px-5"
              title="Comunidad U-PAD · Personas interesadas en la app"
              ticks={[0, 50, 100, 150, 200]}
              bars={[
                { emoji: '👨‍👩‍👧', label: 'Familias interesadas', displayValue: '200+', value: 200, max: 200, color: '#2563eb' },
                { emoji: '🏫', label: 'Docentes registrados', displayValue: '80+', value: 80, max: 200, color: '#a78bfa' },
              ]}
            />
          </div>

          <HeroCarousel />
        </div>
      </div>
    </section>
  );
}
