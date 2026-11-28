'use client';

import { useEffect, useMemo, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

export default function LoopCarousel({ items, variant = 'steps' }) {
  const autoplay = useMemo(
    () => Autoplay({ delay: 4800, stopOnMouseEnter: false, stopOnFocusIn: false, stopOnInteraction: false, playOnInit: false }),
    [],
  );
  const [viewportRef, emblaApi] = useEmblaCarousel(
    { align: 'start', loop: true, slidesToScroll: 1, duration: 38 },
    [autoplay],
  );
  const [selectedIndex, setSelectedIndex] = useState(0);
  const isSteps = variant === 'steps';
  const carouselItems = [...items, ...items];

  useEffect(() => {
    if (!emblaApi) return undefined;

    const viewport = emblaApi.rootNode();
    let isVisible = false;

    const syncAutoplay = () => {
      const shouldPlay = isVisible && !document.hidden;
      if (shouldPlay && !autoplay.isPlaying()) autoplay.play();
      if (!shouldPlay && autoplay.isPlaying()) autoplay.stop();
    };

    const observer = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          syncAutoplay();
        }, { rootMargin: '120px 0px', threshold: 0.01 });

    if (observer) observer.observe(viewport);
    else isVisible = true;
    document.addEventListener('visibilitychange', syncAutoplay);
    syncAutoplay();

    const updateIndex = () => setSelectedIndex(emblaApi.selectedScrollSnap() % items.length);
    emblaApi.on('select', updateIndex);
    updateIndex();

    return () => {
      emblaApi.off('select', updateIndex);
      document.removeEventListener('visibilitychange', syncAutoplay);
      observer?.disconnect();
      autoplay.stop();
    };
  }, [autoplay, emblaApi, items.length]);

  return (
    <div className="mx-auto mt-10 max-w-6xl sm:mt-14">
      <div className="carousel-hint" aria-hidden="true">
        <span className="carousel-hint__arrow">⟵</span>
        <span>{isSteps ? 'Tres pasos, una app' : 'Tarjetas U-PAD'}</span>
        <span className="carousel-live carousel-live--on"><i /> Avance automático</span>
        <span className="carousel-hint__arrow">⟶</span>
      </div>

      <div
        className="carousel-viewport overflow-hidden py-4 select-none sm:px-1"
        ref={viewportRef}
        role="region"
        aria-roledescription="carrusel automático"
        aria-label={isSteps ? 'Tres pasos para usar U-PAD' : 'Tarjetas de ventajas de U-PAD'}
      >
        <div className="flex touch-pan-y select-none">
          {carouselItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className={`carousel-slide min-w-0 shrink-0 grow-0 basis-1/3 select-none px-1 sm:px-2.5 ${index % items.length === selectedIndex ? 'carousel-slide--active' : ''}`}
              aria-label={`${(index % items.length) + 1} de ${items.length}`}
              aria-hidden={index >= items.length}
            >
              {isSteps ? (
                <article className="step-carousel-card relative flex min-h-[260px] flex-col items-center overflow-hidden rounded-2xl border bg-white px-3 py-7 text-center shadow-lg sm:min-h-[320px] sm:rounded-3xl sm:px-6 sm:py-9">
                  <span className={`absolute top-2 rounded-full px-2 py-0.5 text-[9px] font-extrabold sm:top-3 sm:px-3 sm:py-1 sm:text-xs ${item.badge}`}>Paso {item.id}</span>
                  <span className="step-carousel-card__number" aria-hidden="true">0{item.id}</span>
                  <div className={`step-carousel-card__icon mb-3 mt-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br text-2xl shadow-lg sm:mb-5 sm:mt-2 sm:h-16 sm:w-16 sm:rounded-full sm:text-3xl ${item.color}`} aria-hidden="true">
                    {item.emoji}
                  </div>
                  <h3 className="step-carousel-card__title text-xs font-extrabold leading-tight text-slate-900 sm:text-lg">{item.name}</h3>
                  <p className="step-carousel-card__description mt-2 text-[10px] leading-[1.35] text-slate-600 sm:mt-3 sm:text-sm sm:leading-6">{item.description}</p>
                </article>
              ) : (
                <article className={`benefit-carousel-card h-full min-h-[235px] rounded-2xl border p-1.5 [hyphens:auto] [overflow-wrap:anywhere] shadow-sm min-[360px]:p-2 sm:min-h-[260px] sm:rounded-3xl sm:p-6 ${item.bg}`}>
                  <div className={`mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br text-xl shadow sm:mb-5 sm:h-12 sm:w-12 sm:text-2xl ${item.color}`} aria-hidden="true">
                    {item.emoji}
                  </div>
                  <h3 className="benefit-carousel-card__title mb-2 text-xs font-extrabold leading-tight text-slate-900 sm:text-base">{item.title}</h3>
                  <p className="benefit-carousel-card__description text-xs leading-snug text-slate-600 sm:text-sm sm:leading-6">{item.desc}</p>
                </article>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
