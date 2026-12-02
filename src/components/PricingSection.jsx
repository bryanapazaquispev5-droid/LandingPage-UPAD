"use client";

import React, { useState } from 'react';

// ─────────────────────────────────────────────────────────────────────
// Plan data
// ─────────────────────────────────────────────────────────────────────
const plans = [
  {
    id:          'free',
    name:        'Free',
    tagline:     'Prueba Gratuita Inicial',
    emoji:       '🌱',
    priceUsd:    '$0',
    pricePen:    'S/ 0',
    period:      '',
    priceNote:   'Acceso inicial sin costo',
    description: 'Ideal para probar la agenda visual por turnos y validar la rutina diaria en familia.',
    popular:     false,
    accentBg:    'bg-slate-50',
    accentBorder:'border-slate-200',
    checkColor:  'text-slate-500',
    features: [
      'Agenda visual por turnos (mañana, tarde y noche).',
      'Ejecución secuencial de actividades con pictogramas.',
      'Sincronización padre-hijo mediante código único.',
      'Guardado de progreso en caché para señal débil.',
    ],
    notIncluded: [
      'Historial y reportes para terapeutas/docentes',
      'Respaldo automático en la nube e imágenes ilimitadas',
      'Múltiples perfiles y cuidadores vinculados',
      'Asistencia orientativa con IA y alertas de zonas',
    ],
  },
  {
    id:          'premium',
    name:        'Premium',
    tagline:     'Experiencia Completa',
    emoji:       '⭐',
    priceUsd:    '$9.99',
    pricePen:    'S/ 33.50',
    period:      '/ mes',
    priceNote:   'Tarifa referencial (T.C. S/ 3.35) · En ajuste tras encuesta piloto',
    description: 'Pensado para familias que desean seguimiento emocional, respaldo en la nube, GPS y coordinación con especialistas.',
    popular:     true,
    accentBg:    'bg-blue-50',
    accentBorder:'border-blue-400',
    checkColor:  'text-blue-600',
    features: [
      'Todas las funciones del plan Free.',
      'Imágenes personalizadas ilimitadas y plantillas de rutinas.',
      'Registro emocional histórico y reportes exportables para terapeutas.',
      'Respaldo automático en la nube y múltiples cuidadores vinculados.',
      'Ubicación GPS bajo consentimiento y sugerencias orientativas con IA.',
    ],
    notIncluded: [],
  },
];

// ─────────────────────────────────────────────────────────────────────
// Feature row helper
// ─────────────────────────────────────────────────────────────────────
function FeatureRow({ text, included, checkColor }) {
  return (
    <li className="flex items-start gap-3">
      {included ? (
        <span className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-xs font-bold ${checkColor}`}>
          ✓
        </span>
      ) : (
        <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-xs text-slate-400">
          ✗
        </span>
      )}
      <span className={`min-w-0 break-words text-sm leading-relaxed ${included ? 'text-slate-700' : 'text-slate-400 line-through decoration-slate-300'}`}>
        {text}
      </span>
    </li>
  );
}

// ─────────────────────────────────────────────────────────────────────
// Main component
// ─────────────────────────────────────────────────────────────────────
export default function PricingSection() {
  const [currency, setCurrency] = useState('pen'); // 'pen' | 'usd'

  return (
    <section id="precios" className="bg-white py-16 sm:py-24 lg:py-32" aria-labelledby="pricing-title">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* ── Header ─────────────────────────────────────── */}
        <div className="mb-10 text-center sm:mb-14">
          <span className="inline-block rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700 border border-amber-200 mb-4">
            💰 Modelo Freemium y Precios
          </span>
          <h2 id="pricing-title" className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Empieza con una{' '}
            <span className="text-amber-500">prueba gratuita</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl px-2 text-base text-slate-600 sm:text-lg">
            El 100% de las familias encuestadas prefiere probar primero la versión gratuita antes de suscribirse. Disponible en Google Play Store y canal institucional B2B.
          </p>

          {/* Currency toggle */}
          <div className="mt-8 inline-flex max-w-full items-center gap-1 rounded-full bg-slate-100 p-1">
            <button
              onClick={() => setCurrency('pen')}
              aria-pressed={currency === 'pen'}
              className={`rounded-full px-3 py-2 text-sm font-medium text-black transition-all duration-200 sm:px-5 ${
                currency === 'pen' ? 'bg-white shadow-sm' : 'hover:bg-white/60'
              }`}
            >
              Soles (S/)
            </button>
            <button
              onClick={() => setCurrency('usd')}
              aria-pressed={currency === 'usd'}
              className={`rounded-full px-3 py-2 text-sm font-medium text-black transition-all duration-200 sm:px-5 ${
                currency === 'usd' ? 'bg-white shadow-sm' : 'hover:bg-white/60'
              }`}
            >
              Dólares (US$)
            </button>
          </div>
        </div>

        {/* ── Plan cards ─────────────────────────────────── */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={`pricing-card relative flex w-full min-w-0 flex-col rounded-3xl border-2 p-5 sm:p-8 ${plan.accentBg} ${plan.accentBorder}`}
              data-plan={plan.id}
              style={{ '--row-index': plan.id === 'premium' ? 1 : 0 }}
            >
              {/* Popular badge */}
              {plan.popular && (
                <span className="pricing-card__badge absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-blue-700 px-4 py-1.5 text-xs font-bold text-white sm:px-5">
                  <span aria-hidden="true">⭐</span> Más Popular
                </span>
              )}

              {/* Plan header */}
              <div className="mb-3 flex min-w-0 items-center gap-3">
                <span className="pricing-emoji shrink-0 text-3xl sm:text-4xl" aria-hidden="true">{plan.emoji}</span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">
                    {plan.tagline}
                  </p>
                  <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                    {plan.name}
                  </h3>
                </div>
              </div>

              {/* Price */}
              <div className="mb-2">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900 sm:text-5xl">
                    {currency === 'pen' ? plan.pricePen : plan.priceUsd}
                  </span>
                  {plan.period && (
                    <span className="text-slate-400 text-base font-medium">{plan.period}</span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {plan.priceNote}
                </p>
              </div>

              {/* Description */}
              <p className="text-sm text-slate-600 mb-6 border-t border-slate-200 pt-4">
                {plan.description}
              </p>

              {/* Features list */}
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <FeatureRow
                    key={f}
                    text={f}
                    included={true}
                    checkColor={plan.checkColor}
                  />
                ))}
                {plan.notIncluded.map((f) => (
                  <FeatureRow
                    key={f}
                    text={f}
                    included={false}
                    checkColor={plan.checkColor}
                  />
                ))}
              </ul>

              {plan.id === 'premium' && (
                <p className="mt-3 text-center text-xs text-slate-500">
                  En encuesta piloto (n = 52), el 69.2% sugirió S/ 10–20/mes · Precio sujeto a ajuste piloto.
                </p>
              )}
            </article>
          ))}
        </div>

        {/* ── Institutional & App availability note ──────── */}
        <div className="pricing-note mt-14 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 via-white to-purple-50 p-6 text-center">
          <p className="text-sm font-medium text-slate-700">
            🏫 <strong>Plan Institucional (B2B)</strong> disponible para colegios con programas de inclusión y centros terapéuticos (incluye capacitación a docentes y reportes).
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Aplicación móvil nativa Android (7.0+) distribuida vía Google Play Store · Medios de pago digitales (Yape, Plin, tarjeta).
          </p>
        </div>

      </div>
    </section>
  );
}
