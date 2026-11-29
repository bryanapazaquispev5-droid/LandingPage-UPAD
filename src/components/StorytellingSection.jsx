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
                  En nuestra investigación con familias de niños con TEA (4 a 12 años) en Arequipa,
                  descubrimos que la mayoría organiza su día con herramientas generales como WhatsApp
                  o notas (80.8%) y agendas impresas (73.1%), mientras que el 94.2% nunca ha usado
                  una aplicación pensada para TEA.
                </p>
                <p>
                  Cuando padres o tutores están trabajando fuera de casa, su mayor dificultad es
                  lograr que el niño cumpla sus actividades (51.9%), saber cómo va su día y
                  coordinar con otros cuidadores como abuelos, docentes o terapeutas.
                </p>
                <p className="font-semibold text-slate-800">
                  Como el 75.0% de los niños ya usa celular o tablet con frecuencia, nos propusimos
                  reunir en una sola app lo que hoy está disperso en varias herramientas.
                </p>
                <p>
                  Así nació <strong className="text-upad-blue">U-PAD</strong>, desarrollada por{' '}
                  <strong>Quantic Inc.</strong>: una app móvil Android ligera y de baja estimulación
                  que guía al niño paso a paso y mantiene al tutor informado a distancia.
                </p>
              </div>

              <blockquote className="mt-8 border-l-4 border-upad-orange pl-5 italic text-slate-500">
                “El problema no es solo organizar la rutina, sino anticipar los cambios con apoyos
                visuales claros y simples.”
              </blockquote>
            </div>

            <div className="story-chart-board" aria-label="Datos de la encuesta a cuidadores de niños con TEA en Arequipa">
              <MetricVisual type="pie" title="📲 Mercado sin apps TEA" value="94.2%" label="nunca ha usado una app para TEA" color="#2563eb" percent={94} />
              <MetricVisual type="gauge" title="📱 Uso de celular o tablet" value="75.0%" label="niños lo usa siempre o casi siempre" color="#10b981" percent={75} />
              <MetricVisual type="pie" title="⏰ Reto sin el tutor" value="51.9%" label="dificultad para cumplir actividades" color="#f97316" percent={52} />
              <MetricVisual type="gauge" title="⭐ Interés en U-PAD" value="96.2%" label="marcó interés 4 o 5 sobre 5" color="#ec4899" percent={96} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
