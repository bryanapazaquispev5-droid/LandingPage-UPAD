import React from 'react';
import MetricVisual from './MetricVisual';

export default function StorytellingSection() {
  return (
    <section id="historia" className="overflow-hidden bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-none">
          <span className="mb-6 inline-block rounded-full border border-orange-200 bg-upad-orange/20 px-4 py-1 text-sm font-bold text-orange-700">
            💛 Nuestra Historia
          </span>

          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div className="animate-fade-in">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                Nació de una <span className="text-upad-orange">necesidad real</span>
              </h2>

              <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
                <p>
                  Todo comenzó cuando un miembro de nuestro equipo observó cómo un niño con TEA
                  enfrentaba cada mañana la misma batalla: la incertidumbre de lo que vendría después
                  en su jornada escolar.
                </p>
                <p>
                  Los tableros de velcro, aunque útiles, no podían actualizarse en tiempo real
                  cuando el horario cambiaba. Cada imprevisto generaba una crisis que el niño,
                  su familia y su maestra debían superar juntos, una y otra vez.
                </p>
                <p className="font-semibold text-slate-800">
                  Entonces nos preguntamos: ¿y si la tecnología que ya llevamos en el bolsillo
                  pudiera ser el puente entre el hogar y el aula?
                </p>
                <p>
                  Así nació <strong className="text-upad-blue">U-PAD</strong>: una app móvil que
                  convierte un smartphone en un apoyo visual dinámico, discreto y siempre actualizado.
                </p>
              </div>

              <blockquote className="mt-8 border-l-4 border-upad-orange pl-5 italic text-slate-500">
                “La anticipación no es un lujo para los niños con TEA — es una necesidad fundamental
                para su autonomía y bienestar.”
              </blockquote>
            </div>

            <div className="story-chart-board" aria-label="Gráficas de datos sobre TEA, ansiedad y apoyos visuales">
              <MetricVisual type="dots" title="🧒 Frecuencia de diagnóstico TEA" value="1 de 36" label="niños tiene diagnóstico TEA" color="#2563eb" />
              <MetricVisual type="pie" title="😰 Ansiedad por imprevistos" value="70%" label="reporta ansiedad por imprevistos" color="#f97316" percent={70} />
              <MetricVisual type="multiplier" title="🗂️ Efectividad de apoyos dinámicos" value="3×" label="más efectivos los apoyos dinámicos" color="#10b981" />
              <MetricVisual type="gauge" title="🏫 Herramientas digitales docentes" value="85%" label="de docentes no tiene herramientas digitales" color="#ec4899" percent={85} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
