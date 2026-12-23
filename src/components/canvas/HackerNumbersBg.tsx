'use client';

import React, { useEffect, useRef } from 'react';

const DIGITS = '0123456789ABCDEF01';

interface Stream {
  xFrac: number;
  y: number;
  speed: number;
  len: number;
  chars: string[];
  hasLine: boolean;
  alpha: number;
  isIndigo: boolean;
}

interface HLine {
  yFrac: number;
  widthFrac: number;
  alpha: number;
  pulsePhase: number;
  hasText: boolean;
  label: string;
}

interface DotBlock {
  xFrac: number;
  yFrac: number;
  cols: number;
  rows: number;
  alpha: number;
}

interface Props {
  className?: string;
  side?: 'right' | 'left';
}

export default function HackerNumbersBg({ className = '', side = 'right' }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let streams: Stream[] = [];
    let hLines: HLine[] = [];
    let dotBlocks: DotBlock[] = [];
    let rafId = 0;
    let lastDraw = 0;
    let inView = false;
    let docHidden = document.hidden;

    const randomChar = () => DIGITS[Math.floor(Math.random() * DIGITS.length)];

    const buildScene = () => {
      const rect = parent.getBoundingClientRect();
      const nextW = Math.max(1, Math.floor(rect.width));
      const nextH = Math.max(1, Math.floor(rect.height));
      if (nextW === width && nextH === height) return;

      const dpr = window.innerWidth < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      width = nextW;
      height = nextH;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Vertical glowing streams & data columns concentrated on one side
      const streamCount = width < 640 ? 20 : 40;
      streams = Array.from({ length: streamCount }, (_, i) => {
        const len = 12 + Math.floor(Math.random() * 22);
        return {
          xFrac: 0.08 + (i / streamCount) * 0.9 + (Math.random() - 0.5) * 0.03,
          y: Math.random() * height,
          speed: 0.7 + Math.random() * 1.8,
          len,
          chars: Array.from({ length: len }, randomChar),
          hasLine: Math.random() < 0.55,
          alpha: 0.26 + Math.random() * 0.34,
          isIndigo: Math.random() < 0.28,
        };
      });

      // Crisp horizontal HUD laser lines across the band
      const hCount = Math.max(5, Math.min(16, Math.floor(height / 115)));
      hLines = Array.from({ length: hCount }, (_, i) => ({
        yFrac: 0.06 + (i / Math.max(1, hCount - 1)) * 0.88 + (Math.random() - 0.5) * 0.03,
        widthFrac: 0.45 + Math.random() * 0.55,
        alpha: 0.16 + Math.random() * 0.26,
        pulsePhase: Math.random() * Math.PI * 2,
        hasText: Math.random() < 0.58,
        label: `0x${Math.floor(Math.random() * 0xffff)
          .toString(16)
          .toUpperCase()
          .padStart(4, '0')} · ${String(Math.floor(Math.random() * 999)).padStart(3, '0')}`,
      }));

      // Micro dot-matrix telemetry blocks (like the subtle grids in the reference)
      const blockCount = width < 640 ? 3 : 6;
      dotBlocks = Array.from({ length: blockCount }, (_, i) => ({
        xFrac: 0.24 + Math.random() * 0.64,
        yFrac: 0.08 + (i / blockCount) * 0.78 + Math.random() * 0.06,
        cols: 10 + Math.floor(Math.random() * 6),
        rows: 6 + Math.floor(Math.random() * 6),
        alpha: 0.16 + Math.random() * 0.16,
      }));
    };

    const draw = (now: number) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      const lineX = (f: number) => (side === 'right' ? width * f : width * (1 - f));

      // 1. Subtle micro dot-matrix blocks
      for (const b of dotBlocks) {
        const bx = lineX(b.xFrac);
        const by = height * b.yFrac;
        const step = 10;
        for (let r = 0; r < b.rows; r++) {
          for (let c = 0; c < b.cols; c++) {
            const flicker = reduced
              ? 1
              : 0.55 + 0.45 * Math.sin(t * 2 + r * 0.8 + c * 0.6 + bx);
            ctx.fillStyle = `rgba(34, 211, 238, ${(b.alpha * flicker).toFixed(3)})`;
            ctx.fillRect(bx + c * step, by + r * step, 2.5, 2.5);
          }
        }
      }

      // 2. Thin glowing horizontal cyber lines & micro hex readouts
      ctx.font = '700 13px var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.textBaseline = 'bottom';
      ctx.textAlign = side === 'right' ? 'right' : 'left';

      for (const hl of hLines) {
        const y = height * hl.yFrac;
        const pulse = reduced ? 1 : 0.65 + 0.35 * Math.sin(t * 1.4 + hl.pulsePhase);
        const a = hl.alpha * pulse;
        const startX = side === 'right' ? width : 0;
        const endX = side === 'right' ? width * (1 - hl.widthFrac) : width * hl.widthFrac;

        const grad = ctx.createLinearGradient(startX, y, endX, y);
        grad.addColorStop(0, `rgba(34, 211, 238, ${(a * 1.45).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(99, 102, 241, ${(a * 0.85).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(34, 211, 238, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = hl.hasText ? 2 : 1.3;
        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(endX, y);
        ctx.stroke();

        if (hl.hasText) {
          ctx.fillStyle = `rgba(103, 232, 249, ${(a * 1.35).toFixed(3)})`;
          ctx.fillText(hl.label, side === 'right' ? width - 14 : 14, y - 6);
        }
      }

      // 3. Vertical glowing number streams & thin guide rails
      const fontSize = width < 640 ? 15 : 19;
      const charStep = fontSize + 5;
      ctx.font = `600 ${fontSize}px var(--font-geist-mono), ui-monospace, SFMono-Regular, Menlo, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const s of streams) {
        const x = lineX(s.xFrac);

        if (!reduced) {
          s.y += s.speed;
          if (s.y - s.len * charStep > height) {
            s.y = -charStep * 2;
          }
          if (Math.random() < 0.14) {
            const idx = Math.floor(Math.random() * s.chars.length);
            s.chars[idx] = randomChar();
          }
        }

        // Thin vertical laser rail behind select columns
        if (s.hasLine) {
          const lGrad = ctx.createLinearGradient(x, s.y - s.len * charStep * 1.6, x, s.y + 18);
          lGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
          lGrad.addColorStop(
            0.7,
            s.isIndigo
              ? `rgba(129, 140, 248, ${(s.alpha * 0.65).toFixed(3)})`
              : `rgba(34, 211, 238, ${(s.alpha * 0.7).toFixed(3)})`,
          );
          lGrad.addColorStop(1, 'rgba(103, 232, 249, 0)');
          ctx.strokeStyle = lGrad;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(x, s.y - s.len * charStep * 1.6);
          ctx.lineTo(x, s.y + 18);
          ctx.stroke();
        }

        // Draw crisp monospace digits with bright glowing head
        for (let k = 0; k < s.len; k++) {
          const cy = s.y - k * charStep;
          if (cy < -20 || cy > height + 20) continue;
          const fade = 1 - k / s.len;
          if (k === 0) {
            ctx.fillStyle = `rgba(224, 247, 255, ${(Math.min(0.65, s.alpha * 1.7)).toFixed(3)})`;
          } else if (k === 1) {
            ctx.fillStyle = `rgba(103, 232, 249, ${(s.alpha * fade * 1.4).toFixed(3)})`;
          } else if (s.isIndigo) {
            ctx.fillStyle = `rgba(129, 140, 248, ${(s.alpha * fade).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(34, 211, 238, ${(s.alpha * fade).toFixed(3)})`;
          }
          ctx.fillText(s.chars[k], x, cy);
        }
      }
    };

    const stop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const loop = (now: number) => {
      if (!inView || docHidden) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(loop);
      if (now - lastDraw < 40) return;
      lastDraw = now;
      draw(now);
    };

    const start = () => {
      if (!reduced && inView && !docHidden && !rafId) {
        lastDraw = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          buildScene();
          draw(performance.now());
          start();
        } else {
          stop();
        }
      },
      { threshold: 0 },
    );
    io.observe(parent);

    const ro = new ResizeObserver(() => {
      buildScene();
      draw(performance.now());
    });
    ro.observe(parent);

    const onVisibility = () => {
      docHidden = document.hidden;
      if (docHidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    buildScene();
    draw(performance.now());

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [side]);

  const posClass = side === 'right' ? 'right-0' : 'left-0';
  const maskDir = side === 'right' ? 'to left' : 'to right';

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute top-0 bottom-0 ${posClass} z-0 w-[75vw] sm:w-[62vw] lg:w-[54vw] max-w-[920px] h-full ${className}`}
      style={{
        maskImage: `linear-gradient(${maskDir}, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.78) 60%, rgba(0,0,0,0) 100%)`,
        WebkitMaskImage: `linear-gradient(${maskDir}, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.78) 60%, rgba(0,0,0,0) 100%)`,
      }}
    />
  );
}
