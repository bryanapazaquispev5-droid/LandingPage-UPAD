'use client';

import { useEffect, useRef } from 'react';

const HERO_BALLS = [
  'size-16 bg-upad-yellow opacity-60 blur-sm',
  'size-10 bg-upad-pink opacity-60 blur-sm',
  'size-12 bg-upad-green opacity-50 blur-sm',
  'size-8 bg-upad-orange opacity-50',
  'size-14 bg-upad-purple opacity-40 blur-sm',
  'size-6 bg-upad-blue opacity-30',
  'size-7 bg-upad-yellow opacity-50',
  'size-11 bg-upad-pink opacity-40 blur-sm',
  'size-8 bg-upad-green opacity-40 blur-sm',
  'size-5 bg-upad-purple opacity-50',
  'size-12 bg-upad-light opacity-30 blur-sm',
  'size-10 bg-upad-orange opacity-40 blur-sm',
];

const SECTION_BALLS = [
  'size-14 bg-upad-yellow opacity-40 blur-sm',
  'size-10 bg-upad-pink opacity-40 blur-sm',
  'size-12 bg-upad-green opacity-40 blur-sm',
  'size-7 bg-upad-orange opacity-40',
  'size-12 bg-upad-purple opacity-50 blur-sm',
  'size-6 bg-upad-blue opacity-30',
  'size-7 bg-upad-yellow opacity-40',
  'size-6 bg-upad-pink opacity-50',
  'size-8 bg-upad-green opacity-30',
  'size-10 bg-upad-orange opacity-40 blur-sm',
  'size-5 bg-upad-purple opacity-50',
  'size-11 bg-upad-light opacity-30 blur-sm',
  'size-8 bg-upad-yellow opacity-40 blur-sm',
  'size-4 bg-upad-blue opacity-30',
];

const PAGE_BALLS = [
  'size-32 bg-upad-yellow',
  'size-20 bg-upad-pink',
  'size-24 bg-upad-green',
  'size-16 bg-upad-orange',
  'size-28 bg-upad-purple',
  'size-14 bg-upad-blue',
  'size-[4.5rem] bg-upad-yellow',
  'size-10 bg-upad-pink',
];

const BALLS_BY_VARIANT = { hero: HERO_BALLS, section: SECTION_BALLS, page: PAGE_BALLS };
const FADE_SECONDS = 1.15;

function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function getSpawnRows(count) {
  // Spread the first set of balls vertically while letting every color spawn anywhere.
  const rows = Array.from({ length: count }, (_, index) => index);
  for (let index = rows.length - 1; index > 0; index -= 1) {
    const other = Math.floor(randomBetween(0, index + 1));
    [rows[index], rows[other]] = [rows[other], rows[index]];
  }
  return rows;
}

function getBounds(element, width, height) {
  return {
    maxX: Math.max(0, width - element.offsetWidth),
    maxY: Math.max(0, height - element.offsetHeight),
  };
}

function startFlight({ maxX, maxY }, yFraction = Math.random()) {
  return {
    x: randomBetween(0, maxX),
    y: yFraction * maxY,
    heading: randomBetween(0, Math.PI * 2),
    speed: randomBetween(17, 30),
    turnRate: randomBetween(-.48, .48),
    nextTurnRate: randomBetween(-.48, .48),
    timeToTurn: randomBetween(1.8, 4.7),
    age: 0,
    timeToRespawn: randomBetween(20, 42),
  };
}

function getEdgePressure(position, limit) {
  if (limit <= 0) return 0;
  const buffer = Math.min(72, limit / 4);
  return Math.max(0, 1 - position / buffer) - Math.max(0, 1 - (limit - position) / buffer);
}

function updatePosition(ball, seconds) {
  ball.age += seconds;
  ball.timeToRespawn -= seconds;
  if (ball.timeToRespawn <= 0) Object.assign(ball, startFlight(ball));

  ball.timeToTurn -= seconds;
  if (ball.timeToTurn <= 0) {
    ball.nextTurnRate = randomBetween(-.48, .48);
    ball.timeToTurn = randomBetween(1.8, 4.7);
  }

  ball.turnRate += (ball.nextTurnRate - ball.turnRate) * seconds * 1.8;
  const edgeX = getEdgePressure(ball.x, ball.maxX);
  const edgeY = getEdgePressure(ball.y, ball.maxY);
  const edgeTurn = edgeY * Math.cos(ball.heading) - edgeX * Math.sin(ball.heading);
  ball.heading += (ball.turnRate + edgeTurn * 1.7) * seconds;

  const distance = ball.speed * seconds;
  ball.x += Math.cos(ball.heading) * distance;
  ball.y += Math.sin(ball.heading) * distance;

  // The soft turn handles most edges. Reflect any remaining overshoot.
  if (ball.x < 0 || ball.x > ball.maxX) {
    ball.x = Math.max(0, Math.min(ball.maxX, ball.x));
    ball.heading = Math.PI - ball.heading;
  }
  if (ball.y < 0 || ball.y > ball.maxY) {
    ball.y = Math.max(0, Math.min(ball.maxY, ball.y));
    ball.heading = -ball.heading;
  }
}

function renderBall(ball) {
  const opacity = Math.min(1, ball.age / FADE_SECONDS, ball.timeToRespawn / FADE_SECONDS);
  ball.element.style.transform = `translate3d(${ball.x.toFixed(2)}px, ${ball.y.toFixed(2)}px, 0)`;
  ball.element.style.opacity = String(ball.opacity * opacity);
}

export default function PlayfulBackground({ variant = 'page' }) {
  const layerRef = useRef(null);
  const isPage = variant === 'page';
  const balls = BALLS_BY_VARIANT[variant];

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const width = layer.clientWidth;
    const height = layer.clientHeight;
    const spawnRows = getSpawnRows(layer.children.length);
    const particles = Array.from(layer.children, (element, index) => {
      const bounds = getBounds(element, width, height);
      return {
        element,
        opacity: Number(getComputedStyle(element).opacity),
        ...bounds,
        ...startFlight(bounds, (spawnRows[index] + Math.random()) / spawnRows.length),
      };
    });

    for (const ball of particles) {
      renderBall(ball);
      ball.element.style.visibility = 'visible';
    }

    let isVisible = !('IntersectionObserver' in window);
    let frameId = null;
    let previousTime = null;

    function animate(time) {
      const elapsed = previousTime === null ? 0 : Math.min(.05, (time - previousTime) / 1000);
      previousTime = time;
      const seconds = elapsed * (motion.matches ? .8 : 1);

      for (const ball of particles) {
        updatePosition(ball, seconds);
        renderBall(ball);
      }
      frameId = window.requestAnimationFrame(animate);
    }

    function syncPlayback() {
      if (isVisible && !document.hidden) {
        if (frameId === null) frameId = window.requestAnimationFrame(animate);
      } else {
        if (frameId !== null) window.cancelAnimationFrame(frameId);
        frameId = null;
        previousTime = null;
      }
    }

    const visibility =
      'IntersectionObserver' in window
        ? new IntersectionObserver(([entry]) => {
            isVisible = entry.isIntersecting;
            syncPlayback();
          })
        : null;
    visibility?.observe(layer);

    const resize =
      'ResizeObserver' in window
        ? new ResizeObserver(() => {
            const nextWidth = layer.clientWidth;
            const nextHeight = layer.clientHeight;
            for (const ball of particles) {
              const nextBounds = getBounds(ball.element, nextWidth, nextHeight);
              ball.x = ball.maxX ? (ball.x / ball.maxX) * nextBounds.maxX : 0;
              ball.y = ball.maxY ? (ball.y / ball.maxY) * nextBounds.maxY : 0;
              Object.assign(ball, nextBounds);
              renderBall(ball);
            }
          })
        : null;
    resize?.observe(layer);

    document.addEventListener('visibilitychange', syncPlayback);
    syncPlayback();

    return () => {
      visibility?.disconnect();
      resize?.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      for (const { element } of particles) {
        element.style.removeProperty('transform');
        element.style.removeProperty('opacity');
        element.style.removeProperty('visibility');
      }
    };
  }, [variant]);

  return (
    <div ref={layerRef} className={`pointer-events-none inset-0 overflow-hidden ${isPage ? 'fixed -z-10' : 'absolute'}`} aria-hidden="true">
      {balls.map((ball) => (
        <span key={ball} className={`invisible absolute left-0 top-0 rounded-full ${ball} ${isPage ? 'opacity-20 blur-md' : ''}`} />
      ))}
    </div>
  );
}
