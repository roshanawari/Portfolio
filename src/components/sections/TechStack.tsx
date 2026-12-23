'use client';

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { hasFinePointer } from '@/lib/pointer';
import { useReducedMotion } from '@/lib/useReducedMotion';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import HackerNumbersBg from '@/components/canvas/HackerNumbersBg';

import { skillsData, type StackCategory } from '@/data/skills';

const BENTO_SPAN: Record<string, string> = {
  'ai-ml': 'md:col-span-12 lg:col-span-7',
  'genai-nlp-cv': 'md:col-span-6 lg:col-span-5',
  'data-science': 'md:col-span-6 lg:col-span-5',
  databases: 'md:col-span-12 lg:col-span-7',
  web: 'md:col-span-6 lg:col-span-6',
  tools: 'md:col-span-6 lg:col-span-6',
};

const FILTER_OPTIONS = skillsData.filterOptions;
export const STACK_SECTIONS: StackCategory[] = skillsData.sections;

const AMBIENT_DOTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: ((i * 23 + 9) % 92) + 4,
  top: ((i * 37 + 13) % 86) + 7,
  size: (i % 3) + 2,
  delay: (i % 5) * -1.3,
  dur: 6 + (i % 4) * 2,
}));

function CategoryAnimatedIcon({ id }: { id: string }) {
  switch (id) {
    case 'ai-ml':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d="M6 7l6 5-6 5M12 12l6-5M12 12l6 5" strokeOpacity="0.55" />
          <circle cx="6" cy="7" r="2" className="ts-nn-pulse fill-accent/40" />
          <circle cx="6" cy="17" r="2" className="ts-nn-pulse fill-accent/40" style={{ animationDelay: '0.4s' }} />
          <circle cx="12" cy="12" r="2.4" className="ts-nn-pulse fill-accent" style={{ animationDelay: '0.2s' }} />
          <circle cx="18" cy="7" r="2" className="ts-nn-pulse fill-[#A855F7]/60" style={{ animationDelay: '0.6s' }} />
          <circle cx="18" cy="17" r="2" className="ts-nn-pulse fill-accent/50" style={{ animationDelay: '0.8s' }} />
        </svg>
      );
    case 'genai-nlp-cv':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path
            d="M12 3l1.9 5.3L19 10.2l-5.1 1.9L12 17.5l-1.9-5.4L5 10.2l5.1-1.9L12 3z"
            className="ts-sparkle origin-center"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <circle cx="18.5" cy="18" r="1.4" className="ts-sparkle-dot fill-[#A855F7]" />
          <circle cx="5.5" cy="4.5" r="1.2" className="ts-sparkle-dot fill-accent" style={{ animationDelay: '0.5s' }} />
        </svg>
      );
    case 'data-science':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" className="ts-bar origin-bottom" style={{ animationDelay: '0s' }} />
          <rect x="10.25" y="7" width="3.5" height="13" rx="1" className="ts-bar origin-bottom fill-[#A855F7]" style={{ animationDelay: '0.2s' }} />
          <rect x="16.5" y="10" width="3.5" height="10" rx="1" className="ts-bar origin-bottom" style={{ animationDelay: '0.4s' }} />
          <path d="M3 20.5h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case 'databases':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" />
          <path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6" />
          <path d="M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8" />
          <circle cx="12" cy="9.2" r="1.1" className="ts-data-flow fill-accent stroke-none" />
        </svg>
      );
    case 'web':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M8 8l-4 4 4 4" className="ts-bracket-l" />
          <path d="M16 8l4 4-4 4" className="ts-bracket-r" />
          <path d="M13.5 6l-3 12" opacity="0.65" stroke="#A855F7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 7l5 5-5 5" />
          <line x1="12" y1="17" x2="19" y2="17" className="ts-cursor-blink" />
        </svg>
      );
  }
}

interface CategoryCardProps {
  stack: StackCategory;
  side: 'left' | 'right';
  spanClass: string;
  reduced: boolean;
}

function CategoryCard({ stack, side, spanClass, reduced }: CategoryCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !hasFinePointer()) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 7;
    const ry = (px - 0.5) * 7;
    el.style.transform = `perspective(1000px) translateY(-5px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    setSpot({ x: px * 100, y: py * 100, active: true });
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (el) {
      el.style.transform = '';
    }
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      data-side={side}
      className={`ts-side-card-wrap ${spanClass}`}
      style={{ willChange: 'transform, opacity' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="ts-card group relative h-full overflow-hidden rounded-[1.75rem] md:rounded-[2rem] border border-surface-border hover:border-accent/55 bg-surface-card/90 backdrop-blur-sm p-5 sm:p-7 md:p-8 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.85)] hover:shadow-[0_0_32px_-8px_rgba(34,211,238,0.32),0_28px_68px_-28px_rgba(0,0,0,0.9)] transition-[transform,border-color,box-shadow] duration-300 ease-out"
      >
        {/* Soft cursor-following radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(380px circle at ${spot.x}% ${spot.y}%, rgba(34,211,238,0.14), rgba(168,85,247,0.06) 40%, transparent 72%)`,
          }}
        />

        {/* Diagonal light sweep across card on hover */}
        <div
          aria-hidden="true"
          className="ts-card-sweep pointer-events-none absolute inset-y-0 -left-full w-2/3 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-[-18deg] opacity-0 group-hover:opacity-100"
        />

        {/* Soft corner ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
        />

        {/* Header: Icon + Cyan Heading + Tool count */}
        <div className="relative mb-5 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/10 text-accent transition-all duration-300 group-hover:border-accent/80 group-hover:bg-accent/20 group-hover:shadow-[0_0_18px_rgba(34,211,238,0.45)]">
              <CategoryAnimatedIcon id={stack.id} />
            </span>
            <h3 className="text-xl sm:text-2xl font-semibold text-accent tracking-[-0.03em] font-display leading-tight transition-colors duration-300 group-hover:text-accent-light">
              {stack.title}
            </h3>
          </div>
          <span className="font-mono text-[11px] text-warm-light tracking-widest whitespace-nowrap pt-1.5">
            {String(stack.skills.length).padStart(2, '0')}
          </span>
        </div>

        {/* Clean Rounded Skill Chips (NO percentages, NO progress bars) */}
        <div className="relative flex flex-wrap gap-2.5">
          {stack.skills.map((skill) => (
            <span
              key={skill}
              className="tech-chip inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-surface/75 px-3.5 py-2 text-[13.5px] font-medium text-white/95 transition-all duration-300 hover:border-accent/60 hover:bg-surface-float hover:text-accent hover:shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)] hover:-translate-y-0.5 cursor-default"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent/70 transition-colors duration-300"
              />
              <span>{skill}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const TechStack = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [pillStyle, setPillStyle] = useState({ left: 0, top: 0, width: 0, height: 0, ready: false });
  const reduced = useReducedMotion();

  const headingWords = skillsData.headingWords;
  const descriptionText = skillsData.description;

  const visibleSections =
    activeFilter === 'all'
      ? STACK_SECTIONS
      : STACK_SECTIONS.filter((sec) => sec.id === activeFilter);

  // Measure and slide active cyan filter pill indicator
  useEffect(() => {
    const updatePill = () => {
      const idx = FILTER_OPTIONS.findIndex((o) => o.id === activeFilter);
      const btn = buttonRefs.current[idx];
      if (!btn) return;
      setPillStyle({
        left: btn.offsetLeft,
        top: btn.offsetTop,
        width: btn.offsetWidth,
        height: btn.offsetHeight,
        ready: true,
      });
    };
    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeFilter]);

  // Cinematic alternating LEFT / RIGHT scroll-synchronized side-entry animation (reversible!)
  useGSAP(
    () => {
      const section = containerRef.current;
      if (!section) return;

      const wraps = gsap.utils.toArray<HTMLElement>('.ts-side-card-wrap');
      if (!wraps.length) return;

      if (reduced) {
        gsap.set(wraps, { clearProps: 'transform,opacity' });
        return;
      }

      const isMobile = window.innerWidth < 768;
      const offsetX = isMobile ? 34 : 96;

      wraps.forEach((wrap, idx) => {
        const fromLeft = wrap.dataset.side === 'left';
        const dir = fromLeft ? -1 : 1;

        if (activeFilter !== 'all') {
          // Smooth crisp side-slide transition when filtering
          gsap.fromTo(
            wrap,
            { x: dir * (isMobile ? 28 : 56), opacity: 0, rotateY: -dir * 6, transformPerspective: 1000 },
            { x: 0, opacity: 1, rotateY: 0, duration: 0.55, ease: 'power3.out', clearProps: 'transform' },
          );
          return;
        }

        // Scroll-triggered & reversible alternating side entry synchronized with scroll progress
        gsap.fromTo(
          wrap,
          {
            x: dir * offsetX,
            y: 18,
            opacity: 0,
            rotateY: -dir * (isMobile ? 4 : 9),
            transformPerspective: 1100,
          },
          {
            x: 0,
            y: 0,
            opacity: 1,
            rotateY: 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: wrap,
              start: 'top 95%',
              end: `top ${isMobile ? 74 : 68}%`,
              scrub: 0.7,
            },
            delay: (idx % 2) * 0.05,
          },
        );
      });

      const id = requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => cancelAnimationFrame(id);
    },
    { scope: containerRef, dependencies: [activeFilter, reduced] },
  );

  // Gentle grid parallax on scroll
  useEffect(() => {
    if (reduced) return;
    const section = containerRef.current;
    if (!section) return;
    const grid = section.querySelector<HTMLElement>('.ts-bg-grid');
    if (!grid) return;

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      animation: gsap.to(grid, { yPercent: -10, ease: 'none' }),
    });
    return () => trigger.kill();
  }, [reduced]);

  return (
    <section
      ref={containerRef}
      id="tech-stack"
      className="relative bg-ink text-light pt-12 pb-20 md:pt-32 md:pb-24 overflow-x-clip"
    >
      <style>{`
        @keyframes tsNnPulse {
          0%, 100% { opacity: 0.55; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.18); }
        }
        @keyframes tsSparkle {
          0%, 100% { transform: scale(1) rotate(0deg); }
          50% { transform: scale(1.14) rotate(12deg); }
        }
        @keyframes tsSparkleDot {
          0%, 100% { opacity: 0.25; transform: scale(0.7); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes tsBar {
          0%, 100% { transform: scaleY(0.65); }
          50% { transform: scaleY(1.08); }
        }
        @keyframes tsDataFlow {
          0% { transform: translateY(-3px); opacity: 0; }
          40% { opacity: 1; }
          100% { transform: translateY(7px); opacity: 0; }
        }
        @keyframes tsBracketL {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(-1.5px); }
        }
        @keyframes tsBracketR {
          0%, 100% { transform: translateX(0); }
          50% { transform: translateX(1.5px); }
        }
        @keyframes tsCursorBlink {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0.1; }
        }
        @keyframes tsScanLine {
          0% { transform: translateY(-100%); opacity: 0; }
          15%, 85% { opacity: 0.28; }
          100% { transform: translateY(1000%); opacity: 0; }
        }
        @keyframes tsFloatDot {
          0%, 100% { transform: translate3d(0, 0, 0); opacity: 0.2; }
          50% { transform: translate3d(5px, -16px, 0); opacity: 0.7; }
        }
        @keyframes tsSweep {
          0% { transform: translateX(0); }
          100% { transform: translateX(320%); }
        }
        .ts-nn-pulse { animation: tsNnPulse 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .ts-sparkle { animation: tsSparkle 2.8s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .ts-sparkle-dot { animation: tsSparkleDot 2s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
        .ts-bar { animation: tsBar 1.8s ease-in-out infinite; transform-box: fill-box; transform-origin: bottom; }
        .ts-data-flow { animation: tsDataFlow 2s ease-in-out infinite; }
        .ts-bracket-l { animation: tsBracketL 2.4s ease-in-out infinite; }
        .ts-bracket-r { animation: tsBracketR 2.4s ease-in-out infinite; }
        .ts-cursor-blink { animation: tsCursorBlink 1.1s steps(1, end) infinite; }
        .ts-scan-line { animation: tsScanLine 9s linear infinite; }
        .ts-float-dot { animation: tsFloatDot var(--dur, 7s) ease-in-out var(--delay, 0s) infinite; }
        .group:hover .ts-card-sweep { animation: tsSweep 0.9s ease-out forwards; }
        @media (prefers-reduced-motion: reduce) {
          .ts-nn-pulse, .ts-sparkle, .ts-sparkle-dot, .ts-bar, .ts-data-flow,
          .ts-bracket-l, .ts-bracket-r, .ts-cursor-blink, .ts-scan-line,
          .ts-float-dot, .ts-card-sweep {
            animation: none !important;
          }
        }
      `}</style>

      {/* Moving subtle grid background + parallax */}
      <div
        aria-hidden="true"
        className="ts-bg-grid pointer-events-none absolute -inset-y-[12%] inset-x-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(34,211,238,0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.14) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, #000 0%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 80% at 50% 45%, #000 0%, transparent 100%)',
        }}
      />

      {/* Subtle digital scanning beam */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ts-scan-line h-24 w-full bg-gradient-to-b from-transparent via-accent/[0.06] to-transparent" />
      </div>

      {/* Minimal glowing floating data points */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {AMBIENT_DOTS.map((d) => (
          <span
            key={d.id}
            className="ts-float-dot absolute rounded-full bg-accent shadow-[0_0_8px_#22D3EE]"
            style={
              {
                left: `${d.left}%`,
                top: `${d.top}%`,
                width: `${d.size}px`,
                height: `${d.size}px`,
                '--dur': `${d.dur}s`,
                '--delay': `${d.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Right-side cyber telemetry strip (behind cards) */}
      <HackerNumbersBg />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="mb-10 md:mb-14">
          <AnimatedHeading
            words={headingWords}
            className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
          />
          <ScrollWordReveal
            text={descriptionText}
            offset={['start 0.95', 'end 0.7']}
            className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
          />
        </div>

        {/* Dynamic Category Filter with Sliding Cyan Pill Indicator */}
        <div
          role="group"
          aria-label="Filter technologies by category"
          className="relative mb-12 flex flex-wrap gap-2 sm:gap-2.5 items-center"
        >
          {pillStyle.ready && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 rounded-full bg-accent shadow-[0_0_20px_rgba(34,211,238,0.5)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translate3d(${pillStyle.left}px, ${pillStyle.top}px, 0)`,
                width: `${pillStyle.width}px`,
                height: `${pillStyle.height}px`,
              }}
            />
          )}
          {FILTER_OPTIONS.map((option, idx) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                ref={(el) => {
                  buttonRefs.current[idx] = el;
                }}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(option.id)}
                className={`relative z-10 whitespace-nowrap text-xs sm:text-[13px] font-mono tracking-wider px-3.5 py-2 rounded-full border transition-colors duration-300 cursor-pointer ${isActive
                  ? 'text-on-accent border-transparent font-semibold'
                  : 'bg-elevated-dark/65 text-gray-soft border-white/10 hover:border-accent/45 hover:text-light'
                  }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>

        {/* Bento Skill Category Grid — alternating Left/Right scroll entry */}
        <div key={activeFilter} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-5">
          {visibleSections.map((stack, index) => (
            <CategoryCard
              key={stack.id}
              stack={stack}
              side={index % 2 === 0 ? 'left' : 'right'}
              spanClass={
                activeFilter === 'all' ? BENTO_SPAN[stack.id] ?? 'md:col-span-6' : 'md:col-span-12'
              }
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
