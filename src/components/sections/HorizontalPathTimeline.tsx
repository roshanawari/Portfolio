'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useReducedMotion } from '@/lib/useReducedMotion';

import { educationData } from '@/data/education';
import type { TimelineMilestone } from '@/data/education';
export type { TimelineMilestone };

interface Props {
  milestones: TimelineMilestone[];
}

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / Math.max(0.0001, edge1 - edge0));
  return t * t * (3 - 2 * t);
};

// Lightweight ambient particle positions (deterministic for hydration safety)
const PARTICLES = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: ((i * 19 + 7) % 94) + 3,
  top: ((i * 31 + 11) % 86) + 7,
  size: (i % 3) + 1.5,
  opacity: 0.14 + ((i % 4) * 0.06),
  duration: 7 + (i % 5) * 1.8,
  delay: (i % 6) * -1.1,
}));

export default function HorizontalPathTimeline({ milestones }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const gridBgRef = useRef<HTMLDivElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const activeLineRef = useRef<SVGPathElement>(null);
  const trailLineRef = useRef<SVGPathElement>(null);
  const leadDotRef = useRef<SVGGElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const connectorRefs = useRef<(HTMLDivElement | null)[]>([]);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [mobileIndex, setMobileIndex] = useState(0);
  const activeIdxRef = useRef(0);
  const mobileScrollRef = useRef<HTMLDivElement>(null);

  const count = milestones.length;

  // Threshold along [0,1] where the glowing path reaches each milestone node
  const nodeFractions = useMemo(
    () => milestones.map((_, i) => (count <= 1 ? 0.5 : 0.1 + (i / (count - 1)) * 0.8)),
    [milestones, count],
  );

  // Navigate smoothly to a specific milestone by scrolling the outer track
  const jumpToMilestone = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track || count === 0) return;
      const clampedIdx = clamp(index, 0, count - 1);
      const frac = nodeFractions[clampedIdx];
      const rect = track.getBoundingClientRect();
      const trackTop = rect.top + window.scrollY;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const targetY = trackTop + frac * scrollable;

      if (window.__lenis) {
        window.__lenis.scrollTo(targetY, { duration: 0.9 });
      } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
      }
    },
    [count, nodeFractions],
  );

  // Desktop / tablet scroll-driven horizontal timeline engine
  useEffect(() => {
    const track = trackRef.current;
    const content = contentRef.current;
    const activeLine = activeLineRef.current;
    const trailLine = trailLineRef.current;
    const leadDot = leadDotRef.current;
    if (!track || !content || !activeLine || !trailLine || !leadDot) return;

    const svgWidth = 1000;
    const pathLen = activeLine.getTotalLength() || svgWidth;
    activeLine.style.strokeDasharray = `${pathLen}`;
    trailLine.style.strokeDasharray = `120 ${pathLen}`;

    let currentP = reduced ? 1 : 0;
    let targetP = reduced ? 1 : 0;
    let inView = false;
    let rafId = 0;
    let maxTranslate = 0;

    const measure = () => {
      const vw = track.clientWidth || window.innerWidth;
      maxTranslate = Math.max(0, content.scrollWidth - vw);
    };

    const readScroll = () => {
      if (reduced) {
        targetP = 1;
        return;
      }
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      targetP = clamp(-rect.top / scrollable, 0, 1);
    };

    const applyFrame = (p: number) => {
      // Smooth horizontal camera pan
      const tx = -p * maxTranslate;
      content.style.transform = `translate3d(${tx}px, 0, 0)`;

      // Subtle parallax grid movement
      if (gridBgRef.current) {
        gridBgRef.current.style.transform = `translate3d(${tx * 0.22}px, 0, 0)`;
      }

      // Draw glowing cyan path + traveling light trail + leading point
      const drawLen = p * pathLen;
      activeLine.style.strokeDashoffset = `${pathLen - drawLen}`;
      trailLine.style.strokeDashoffset = `${pathLen - drawLen + 10}`;

      const pt = activeLine.getPointAtLength(drawLen);
      leadDot.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);

      // Ambient cyan spotlight tracking the active horizontal position
      if (ambientGlowRef.current) {
        const pct = 18 + p * 64;
        ambientGlowRef.current.style.left = `${pct}%`;
      }

      // Bottom progress bar
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${clamp(p, 0.02, 1)})`;
      }

      // Determine active milestone & progressively reveal/reverse cards + connectors + nodes
      let latestActive = 0;
      for (let i = 0; i < count; i++) {
        const nodeFrac = nodeFractions[i];
        const reveal = reduced ? 1 : smoothstep(nodeFrac - 0.1, nodeFrac + 0.03, p);
        const isReached = p >= nodeFrac - 0.02;
        if (isReached) latestActive = i;

        const isAbove = i % 2 === 0;
        const slideOffset = (1 - reveal) * (isAbove ? -34 : 34);
        const scaleVal = 0.94 + reveal * 0.06;

        const card = cardRefs.current[i];
        if (card) {
          card.style.opacity = String(reduced ? 1 : reveal);
          card.style.transform = `translate3d(0, ${reduced ? 0 : slideOffset}px, 0) scale(${reduced ? 1 : scaleVal})`;
          card.style.setProperty('--reveal', String(reduced ? 1 : reveal));
        }

        const conn = connectorRefs.current[i];
        if (conn) {
          conn.style.transform = `scaleY(${reduced ? 1 : reveal})`;
          conn.style.opacity = String(reduced ? 1 : 0.25 + reveal * 0.75);
        }

        const node = nodeRefs.current[i];
        if (node) {
          node.dataset.reached = isReached ? 'true' : 'false';
          node.style.transform = `scale(${isReached ? 1 : 0.72})`;
        }
      }

      if (latestActive !== activeIdxRef.current) {
        activeIdxRef.current = latestActive;
        setActiveIndex(latestActive);
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = () => {
      if (!inView && !reduced) {
        rafId = 0;
        return;
      }
      readScroll();
      currentP += (targetP - currentP) * 0.09;
      if (Math.abs(targetP - currentP) < 0.0004) currentP = targetP;
      applyFrame(currentP);
      if (!reduced) rafId = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          measure();
          readScroll();
          applyFrame(currentP);
          if (!rafId && !reduced) rafId = requestAnimationFrame(loop);
        } else {
          stop();
        }
      },
      { threshold: 0 },
    );
    io.observe(track);

    const onResize = () => {
      measure();
      readScroll();
      applyFrame(currentP);
    };
    window.addEventListener('resize', onResize);

    measure();
    readScroll();
    currentP = targetP;
    applyFrame(currentP);

    return () => {
      stop();
      io.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [count, nodeFractions, reduced]);

  // Track active mobile card on touch swipe
  const onMobileScroll = () => {
    const el = mobileScrollRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.82 + 16;
    const idx = clamp(Math.round(el.scrollLeft / Math.max(1, cardWidth)), 0, count - 1);
    setMobileIndex(idx);
  };

  return (
    <div id={educationData.sectionId} className="relative border-t border-white/10">
      <style>{`
        @keyframes pathParticleFloat {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(6px, -14px, 0); }
        }
        @keyframes pathNodePulse {
          0% { transform: scale(1); opacity: 0.7; }
          100% { transform: scale(2.4); opacity: 0; }
        }
        @keyframes pathConnectorGlow {
          0% { background-position: 0% 0%; }
          100% { background-position: 0% 200%; }
        }
        .path-particle {
          animation: pathParticleFloat var(--dur, 8s) ease-in-out var(--delay, 0s) infinite;
        }
        .path-node-pulse {
          animation: pathNodePulse 1.8s ease-out infinite;
        }
        .path-connector-active {
          background-size: 100% 200%;
          animation: pathConnectorGlow 1.1s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .path-particle, .path-node-pulse, .path-connector-active {
            animation: none !important;
          }
        }
      `}</style>

      {/* ==================== DESKTOP / TABLET SCROLL-DRIVEN HORIZONTAL TIMELINE ==================== */}
      <div
        ref={trackRef}
        className={`hidden md:block relative w-full ${reduced ? 'h-auto py-16' : 'h-[340vh]'}`}
      >
        <div
          className={`${
            reduced ? 'relative' : 'sticky top-0 h-screen h-[100svh]'
          } overflow-hidden flex flex-col justify-between py-10 lg:py-12`}
        >
          {/* Faint moving grid background with parallax */}
          <div
            ref={gridBgRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-[25%] inset-y-0 opacity-[0.14]"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(34,211,238,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.12) 1px, transparent 1px)',
              backgroundSize: '84px 84px',
              maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 0%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 0%, transparent 100%)',
            }}
          />

          {/* Soft ambient cyan spotlight following active point */}
          <div
            ref={ambientGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[340px] rounded-full blur-[110px] transition-[left] duration-300 ease-out"
            style={{
              left: '18%',
              background:
                'radial-gradient(circle, rgba(34,211,238,0.18) 0%, rgba(99,102,241,0.08) 50%, transparent 78%)',
            }}
          />

          {/* Minimal floating particles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {PARTICLES.map((pt) => (
              <span
                key={pt.id}
                className="path-particle absolute rounded-full bg-accent"
                style={
                  {
                    left: `${pt.left}%`,
                    top: `${pt.top}%`,
                    width: `${pt.size}px`,
                    height: `${pt.size}px`,
                    opacity: pt.opacity,
                    '--dur': `${pt.duration}s`,
                    '--delay': `${pt.delay}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          {/* Section Heading (visible at the start & anchored neatly) */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8 lg:px-16 flex items-end justify-between gap-6">
            <h3 className="font-display text-[clamp(2.4rem,5.2vw,4.75rem)] font-semibold tracking-[-0.045em] leading-[0.95] text-light">
              {educationData.headingLead}{' '}
              <span className="serif-accent normal-case tracking-[-0.04em] text-accent">
                {educationData.headingAccent}
              </span>{' '}
              {educationData.headingTail}
            </h3>
            <p className="hidden lg:block font-mono text-[11px] uppercase tracking-[0.22em] text-warm-light pb-2">
              {educationData.desktopHint}
            </p>
          </div>

          {/* Horizontal Timeline Stage */}
          <div className="relative z-10 flex-1 flex items-center overflow-hidden my-2">
            <div
              ref={contentRef}
              className="relative flex items-center h-[520px] lg:h-[560px] pl-[10vw] pr-[14vw] will-change-transform"
              style={{ width: `${Math.max(120, count * 36 + 32)}vw` }}
            >
              {/* Central Animated Glowing SVG Path */}
              <svg
                aria-hidden="true"
                viewBox="0 0 1000 40"
                preserveAspectRatio="none"
                className="pointer-events-none absolute left-0 right-0 top-1/2 -translate-y-1/2 w-full h-10 overflow-visible"
              >
                <defs>
                  <linearGradient id="pathCyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#6366F1" stopOpacity="0.85" />
                    <stop offset="65%" stopColor="#22D3EE" stopOpacity="1" />
                    <stop offset="100%" stopColor="#67E8F9" stopOpacity="1" />
                  </linearGradient>
                  <filter id="pathNeonGlow" x="-10%" y="-80%" width="120%" height="260%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Muted remaining base line */}
                <path
                  d="M0 20 L1000 20"
                  fill="none"
                  stroke="rgba(244, 244, 245, 0.14)"
                  strokeWidth="2"
                />

                {/* Completed glowing cyan path */}
                <path
                  ref={activeLineRef}
                  d="M0 20 L1000 20"
                  fill="none"
                  stroke="url(#pathCyanGrad)"
                  strokeWidth="2.5"
                  filter="url(#pathNeonGlow)"
                />

                {/* Subtle bright light trail behind leading point */}
                <path
                  ref={trailLineRef}
                  d="M0 20 L1000 20"
                  fill="none"
                  stroke="#67E8F9"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.55"
                  filter="url(#pathNeonGlow)"
                />

                {/* Glowing cyan leading point */}
                <g ref={leadDotRef} transform="translate(0, 20)">
                  <circle r="11" fill="rgba(34, 211, 238, 0.22)" />
                  <circle r="5.5" fill="#67E8F9" filter="url(#pathNeonGlow)" />
                  <circle r="2.6" fill="#FFFFFF" />
                </g>
              </svg>

              {/* Milestones alternating above & below */}
              <div className="relative flex w-full justify-between items-center h-full">
                {milestones.map((item, idx) => {
                  const isAbove = idx % 2 === 0;
                  const isActive = activeIndex === idx;
                  const isHovered = hoveredIndex === idx;

                  return (
                    <div
                      key={`${item.title}-${idx}`}
                      className="relative flex flex-col items-center justify-center flex-1 h-full px-4"
                    >
                      {/* Central Animated Node */}
                      <div
                        ref={(el) => {
                          nodeRefs.current[idx] = el;
                        }}
                        data-reached="false"
                        className="relative z-20 flex items-center justify-center transition-transform duration-300"
                      >
                        {(isActive || isHovered) && (
                          <span
                            aria-hidden="true"
                            className="path-node-pulse absolute w-6 h-6 rounded-full border border-accent/70"
                          />
                        )}
                        <span
                          className={`relative flex items-center justify-center rounded-full border-2 transition-all duration-300 ${
                            isActive || isHovered
                              ? 'w-6 h-6 border-accent bg-ink shadow-[0_0_20px_rgba(34,211,238,0.85)]'
                              : idx < activeIndex
                                ? 'w-4 h-4 border-accent bg-accent/25 shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                                : 'w-4 h-4 border-white/25 bg-ink'
                          }`}
                        >
                          <span
                            className={`rounded-full transition-all duration-300 ${
                              isActive || isHovered
                                ? 'w-2.5 h-2.5 bg-white shadow-[0_0_10px_#22D3EE]'
                                : idx < activeIndex
                                  ? 'w-2 h-2 bg-accent'
                                  : 'w-1.5 h-1.5 bg-white/30'
                            }`}
                          />
                        </span>
                      </div>

                      {/* Thin Animated Vertical Connector */}
                      <div
                        ref={(el) => {
                          connectorRefs.current[idx] = el;
                        }}
                        aria-hidden="true"
                        className={`absolute left-1/2 -translate-x-1/2 w-[1.5px] h-10 lg:h-12 transition-all duration-300 ${
                          isAbove
                            ? 'bottom-[calc(50%+10px)] origin-bottom'
                            : 'top-[calc(50%+10px)] origin-top'
                        } ${
                          isHovered || isActive
                            ? 'path-connector-active bg-gradient-to-b from-white via-accent to-indigo shadow-[0_0_10px_rgba(34,211,238,0.7)]'
                            : 'bg-gradient-to-b from-accent/70 to-accent/20'
                        }`}
                      />

                      {/* Interactive Milestone Card */}
                      <article
                        ref={(el) => {
                          cardRefs.current[idx] = el;
                        }}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        onFocus={() => setHoveredIndex(idx)}
                        onBlur={() => setHoveredIndex(null)}
                        tabIndex={0}
                        className={`group absolute left-1/2 -translate-x-1/2 w-[310px] lg:w-[370px] rounded-3xl border bg-surface-card/90 backdrop-blur-md p-6 lg:p-7 transition-[border-color,box-shadow,background-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-accent cursor-default ${
                          isAbove ? 'bottom-[calc(50%+54px)] lg:bottom-[calc(50%+62px)]' : 'top-[calc(50%+54px)] lg:top-[calc(50%+62px)]'
                        } ${
                          isHovered
                            ? 'border-accent shadow-[0_0_30px_-4px_rgba(34,211,238,0.42),0_20px_50px_-24px_rgba(0,0,0,0.9)] bg-surface-float/95 z-30'
                            : isActive
                              ? 'border-accent/55 shadow-[0_0_24px_-8px_rgba(34,211,238,0.32),0_20px_44px_-24px_rgba(0,0,0,0.85)] z-20'
                              : 'border-white/10 shadow-[0_20px_44px_-26px_rgba(0,0,0,0.85)] z-10'
                        }`}
                        style={{ willChange: 'transform, opacity' }}
                      >
                        {/* Subtle internal gradient highlight on hover */}
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 ${
                            isHovered ? 'opacity-100' : 'opacity-0'
                          }`}
                          style={{
                            background:
                              'radial-gradient(circle at 20% 0%, rgba(34,211,238,0.14), transparent 62%)',
                          }}
                        />

                        <div className="relative flex flex-col gap-3">
                          {/* Category + Date row */}
                          <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.2em]">
                            <span className="text-accent font-semibold">{item.type}</span>
                            <span className="text-accent/85 tabular-nums whitespace-nowrap">{item.year}</span>
                          </div>

                          {/* Title */}
                          <h4 className="font-display text-lg lg:text-[1.35rem] font-bold tracking-[-0.025em] leading-[1.18] text-white transition-transform duration-300 group-hover:translate-x-0.5">
                            {item.title}
                          </h4>

                          {/* Divider */}
                          <div
                            className={`h-px w-full transition-colors duration-300 ${
                              isHovered || isActive ? 'bg-accent/45' : 'bg-white/10'
                            }`}
                          />

                          {/* Organization & Stat */}
                          <p className="font-mono text-xs leading-relaxed text-gray-soft">
                            {item.organization}
                          </p>
                          {item.stat && (
                            <p className="font-sans text-sm leading-relaxed text-light/85">
                              {item.stat}
                            </p>
                          )}
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Timeline Progress Indicator with Clickable Navigation */}
          <div className="relative z-10 max-w-7xl w-full mx-auto px-8 lg:px-16 flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <div className="font-mono text-xs uppercase tracking-[0.22em] text-light shrink-0 tabular-nums">
              <span className="text-accent font-semibold">
                {String(activeIndex + 1).padStart(2, '0')}
              </span>
              <span className="text-warm-light mx-1.5">/</span>
              <span className="text-warm-light">{String(count).padStart(2, '0')}</span>
            </div>

            {/* Completed vs Remaining Bar */}
            <div className="relative flex-1 h-[2px] w-full bg-white/15 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gradient-to-r from-indigo via-accent to-[#67E8F9] origin-left rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                style={{ transform: 'scaleX(0.05)' }}
              />
            </div>

            {/* Clickable Milestone Dots */}
            <div role="group" aria-label="Jump to milestone" className="flex items-center gap-2.5 shrink-0">
              {milestones.map((m, i) => {
                const isCurrent = i === activeIndex;
                return (
                  <button
                    key={m.title}
                    type="button"
                    aria-label={`Jump to ${m.title}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    onClick={() => jumpToMilestone(i)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isCurrent
                        ? 'w-7 bg-accent shadow-[0_0_12px_rgba(34,211,238,0.85)]'
                        : i < activeIndex
                          ? 'w-2.5 bg-accent/55 hover:bg-accent'
                          : 'w-2.5 bg-white/25 hover:bg-white/55'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE TOUCH-FRIENDLY HORIZONTAL SWIPE TIMELINE ==================== */}
      <div className="md:hidden py-16 px-5 relative overflow-hidden">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h3 className="font-display text-[clamp(2.2rem,10vw,3.4rem)] font-semibold tracking-[-0.045em] leading-[0.95] text-light">
            {educationData.headingLead}{' '}
            <span className="serif-accent text-accent">{educationData.headingAccent}</span>{' '}
            {educationData.headingTail}
          </h3>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent shrink-0 pb-1">
            {educationData.mobileHint}
          </span>
        </div>

        {/* Continuous horizontal cyan glow track above cards */}
        <div className="relative h-px w-full bg-white/15 mb-6">
          <div
            className="h-full bg-gradient-to-r from-indigo to-accent transition-all duration-300 shadow-[0_0_10px_rgba(34,211,238,0.8)]"
            style={{ width: `${((mobileIndex + 1) / Math.max(1, count)) * 100}%` }}
          />
        </div>

        <div
          ref={mobileScrollRef}
          onScroll={onMobileScroll}
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-5 px-5"
          style={{ scrollbarWidth: 'none' }}
        >
          {milestones.map((item, idx) => (
            <article
              key={`${item.title}-mob-${idx}`}
              className={`snap-center shrink-0 w-[82vw] rounded-3xl border bg-surface-card/90 p-6 flex flex-col gap-3 transition-colors duration-300 ${
                idx === mobileIndex
                  ? 'border-accent/60 shadow-[0_0_24px_-8px_rgba(34,211,238,0.4)]'
                  : 'border-white/10'
              }`}
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-accent font-semibold">{item.type}</span>
                <span className="text-accent/85">{item.year}</span>
              </div>
              <h4 className="font-display text-xl font-bold tracking-[-0.025em] leading-[1.15] text-white">
                {item.title}
              </h4>
              <div className="h-px w-full bg-white/10" />
              <p className="font-mono text-xs leading-relaxed text-gray-soft">{item.organization}</p>
              {item.stat && (
                <p className="font-sans text-sm leading-relaxed text-light/85">{item.stat}</p>
              )}
            </article>
          ))}
        </div>

        {/* Mobile progress dots */}
        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-warm-light tabular-nums">
            <span className="text-accent font-semibold">
              {String(mobileIndex + 1).padStart(2, '0')}
            </span>{' '}
            / {String(count).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-2">
            {milestones.map((m, i) => (
              <span
                key={`${m.title}-dot`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === mobileIndex ? 'w-6 bg-accent' : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
