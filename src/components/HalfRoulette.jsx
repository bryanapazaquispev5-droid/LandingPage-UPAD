'use client';

import { useEffect, useRef, useState } from 'react';

const WHEEL_CENTER = 210;
const SPIN_DURATION_MS = 18000;
const TEXT_RADIUS = 94;
const ICON_RADIUS = 142;

function getPointOnWheel(angle, radius) {
  const radians = (angle * Math.PI) / 180;
  const round = (value) => Math.round(value * 100) / 100;

  return {
    x: round(WHEEL_CENTER + Math.cos(radians) * radius),
    y: round(WHEEL_CENTER + Math.sin(radians) * radius),
  };
}

function getReadableTextAngle(angle) {
  let readableAngle = ((angle - 180) % 180 + 180) % 180;
  if (readableAngle > 90) readableAngle -= 180;
  return readableAngle;
}

function getLabelOpacity(angle) {
  const normalizedAngle = ((angle % 360) + 360) % 360;
  const distanceToArcEdge = Math.min(normalizedAngle - 180, 360 - normalizedAngle);

  if (distanceToArcEdge <= 0) return 0;
  return Math.min(1, distanceToArcEdge / 16);
}

export default function HalfRoulette({ steps }) {
  const [active, setActive] = useState(0);
  const activeStepRef = useRef(0);
  const wheelRef = useRef(null);
  const segmentsRef = useRef(null);

  useEffect(() => {
    const wheel = wheelRef.current;
    let frameId;
    let isVisible = false;
    let elapsed = 0;
    let lastFrameTime = null;

    const spin = (time) => {
      if (!isVisible || document.hidden) return;
      if (lastFrameTime !== null) elapsed = (elapsed + time - lastFrameTime) % SPIN_DURATION_MS;
      lastFrameTime = time;

      const angle = 60 - (elapsed / SPIN_DURATION_MS) * 360;
      segmentsRef.current?.setAttribute('transform', `rotate(${angle} 210 210)`);
      const pointerOffset = (((270 - (180 + angle)) % 360) + 360) % 360;
      const pointerSector = Math.floor(pointerOffset / 60);
      const nextActiveStep = pointerSector % steps.length;

      if (activeStepRef.current !== nextActiveStep) {
        activeStepRef.current = nextActiveStep;
        setActive(nextActiveStep);
      }

      wheelRef.current?.querySelectorAll('[data-roulette-label]').forEach((label) => {
        const sectorIndex = Number(label.dataset.sectorIndex);
        const sectorCenter = 180 + sectorIndex * 60 + 30 + angle;
        const baseSectorCenter = 180 + sectorIndex * 60 + 30;
        const textPosition = getPointOnWheel(baseSectorCenter, TEXT_RADIUS);
        const iconPosition = getPointOnWheel(baseSectorCenter, ICON_RADIUS);
        const opacity = getLabelOpacity(sectorCenter);
        const localTextAngle = getReadableTextAngle(sectorCenter) - angle;

        label.setAttribute('opacity', String(opacity));
        label.setAttribute('visibility', opacity > 0 ? 'visible' : 'hidden');
        label.querySelector('[data-label-text]')?.setAttribute('transform', `translate(${textPosition.x} ${textPosition.y}) rotate(${localTextAngle})`);
        label.querySelector('[data-label-icon]')?.setAttribute('transform', `translate(${iconPosition.x} ${iconPosition.y}) rotate(${localTextAngle})`);
      });
      frameId = window.requestAnimationFrame(spin);
    };

    const syncActivity = () => {
      const shouldAnimate = isVisible && !document.hidden;

      if (shouldAnimate) {
        if (!frameId) {
          lastFrameTime = null;
          frameId = window.requestAnimationFrame(spin);
        }
        return;
      }

      window.cancelAnimationFrame(frameId);
      frameId = undefined;
      lastFrameTime = null;
    };

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          syncActivity();
        }, { rootMargin: '120px 0px', threshold: 0.01 });

    if (observer) observer.observe(wheel);
    else isVisible = true;
    document.addEventListener('visibilitychange', syncActivity);
    syncActivity();

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener('visibilitychange', syncActivity);
      observer?.disconnect();
    };
  }, [steps.length]);

  const segments = Array.from({ length: 6 }, (_, index) => {
    const start = 180 + index * 60;
    const end = start + 60;
    const point = (angle, radius) => {
      const radians = (angle * Math.PI) / 180;
      const round = (value) => Math.round(value * 100) / 100;
      return [round(210 + Math.cos(radians) * radius), round(210 + Math.sin(radians) * radius)];
    };
    const [x1, y1] = point(start, 180);
    const [x2, y2] = point(end, 180);
    const id = index % steps.length;
    const color = ['#eaf2ff', '#e8fbf5', '#f1ebff'][id];
    return { id, color, path: `M210 210 L${x1} ${y1} A180 180 0 0 1 ${x2} ${y2} Z` };
  });

  return (
    <div className="half-roulette" aria-label="Ruleta animada con los tres pasos de U-PAD">
      <svg ref={wheelRef} className="half-roulette__wheel" viewBox="0 0 420 240" role="img" aria-label="Ruleta semicircular giratoria de tres pasos">
        <defs>
          <filter id="wheel-shadow" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#1e3a8a" floodOpacity=".14" /></filter>
          <clipPath id="wheel-half"><rect x="0" y="0" width="420" height="210" /></clipPath>
          <clipPath id="wheel-label-safe-area"><rect x="0" y="0" width="420" height="210" /></clipPath>
        </defs>
        <g clipPath="url(#wheel-half)">
          <g ref={segmentsRef} className="half-roulette__segments" filter="url(#wheel-shadow)" transform="rotate(60 210 210)">
            {segments.map((segment, index) => {
              const baseSectorCenter = 180 + index * 60 + 30;
              const initialSectorCenter = baseSectorCenter + 60;
              const textPosition = getPointOnWheel(baseSectorCenter, TEXT_RADIUS);
              const iconPosition = getPointOnWheel(baseSectorCenter, ICON_RADIUS);
              const initialTextAngle = getReadableTextAngle(initialSectorCenter) - 60;
              const opacity = getLabelOpacity(initialSectorCenter);

              return (
                <g key={index}>
                  <path className="half-roulette__segment" style={{ '--segment-color': segment.color }} d={segment.path} />
                  <g data-roulette-label="" data-sector-index={index} opacity={opacity} visibility={opacity > 0 ? 'visible' : 'hidden'}>
                    <text data-label-icon="" className="half-roulette__icon" transform={`translate(${iconPosition.x} ${iconPosition.y}) rotate(${initialTextAngle})`} textAnchor="middle" dominantBaseline="central">{steps[segment.id].emoji}</text>
                    <text data-label-text="" className="half-roulette__step" transform={`translate(${textPosition.x} ${textPosition.y}) rotate(${initialTextAngle})`} textAnchor="middle" dominantBaseline="central">Paso {steps[segment.id].id}</text>
                  </g>
                </g>
              );
            })}
          </g>
        </g>
        <path className="half-roulette__pointer" d="M210 48 L199 24 L221 24 Z" />
        <circle className="half-roulette__hub" cx="210" cy="210" r="20" />
        <circle className="half-roulette__hub-dot" cx="210" cy="210" r="6" />
      </svg>
      <div className="half-roulette__detail" aria-live="polite" aria-atomic="true">
        <span className="half-roulette__detail-step">Paso {steps[active].id} de {steps.length}</span>
        <h3 key={`title-${active}`}>{steps[active].name}</h3>
        <p key={`description-${active}`}>{steps[active].description}</p>
      </div>
    </div>
  );
}
