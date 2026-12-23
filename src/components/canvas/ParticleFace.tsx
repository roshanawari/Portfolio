'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

interface Props {
  photoSrc?: string;
  photoAlt?: string;
  className?: string;
}

function mountRobot(host: HTMLDivElement): () => void {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  host.appendChild(canvas);

  const gl = canvas.getContext('webgl', { antialias: false, alpha: true });
  if (!gl) {
    canvas.remove();
    return () => {};
  }

  const R = Math.random;

  // Each particle: position(3), normal(3), scatter(3), seed(3) + kind(1)
  function put(out: number[], p: number[], n: number[], kind: number) {
    out.push(
      p[0],
      p[1],
      p[2],
      n[0],
      n[1],
      n[2],
      (R() - 0.5) * 7,
      (R() - 0.5) * 6,
      (R() - 0.5) * 4,
      R(),
      R(),
      R(),
      kind,
    );
  }

  function buildRobotData(): number[] {
    const d: number[] = [];

    function box(
      count: number,
      c: [number, number, number],
      r: [number, number, number],
      pow: number,
      kind: number,
      skip?: (w: [number, number, number]) => boolean,
    ) {
      for (let i = 0; i < count; i++) {
        const y = 1 - (2 * (i + 0.5)) / count;
        const q = Math.sqrt(Math.max(0, 1 - y * y));
        const a = i * 2.399963;
        const v: [number, number, number] = [Math.cos(a) * q, y, Math.sin(a) * q];
        const k = Math.pow(
          v.reduce((s, x, j) => s + Math.pow(Math.abs(x / r[j]), pow), 0),
          -1 / pow,
        );
        const p = v.map((x, j) => x * k);
        const n = p.map(
          (x, j) => Math.sign(x) * (Math.pow(Math.abs(x / r[j]), pow - 1) / r[j]),
        );
        const l = Math.hypot(n[0], n[1], n[2]) || 1;
        const w: [number, number, number] = [p[0] + c[0], p[1] + c[1], p[2] + c[2]];
        put(
          d,
          w,
          [n[0] / l, n[1] / l, n[2] / l],
          skip && skip(w) ? 1 : kind,
        );
      }
    }

    const inVisor = ([x, y, z]: [number, number, number]) =>
      z > 0.3 && Math.pow(x / 0.76, 4) + Math.pow((y - 0.34) / 0.3, 4) < 1;

    box(5200, [0, 0.22, 0], [1, 0.86, 0.74], 4, 0, inVisor);

    // Visor rim
    for (let i = 0; i < 520; i++) {
      const a = (i / 520) * 6.283;
      const c = Math.cos(a);
      const s = Math.sin(a);
      put(
        d,
        [0.78 * Math.sign(c) * Math.sqrt(Math.abs(c)), 0.34 + 0.31 * Math.sign(s) * Math.sqrt(Math.abs(s)), 0.78],
        [0, 0, 1],
        0,
      );
    }

    // Eyes & ears
    for (const side of [-1, 1]) {
      for (let i = 0; i < 260; i++) {
        const a = R() * 6.283;
        const q = Math.sqrt(R());
        put(d, [side * 0.34 + Math.cos(a) * q * 0.17, 0.34 + Math.sin(a) * q * 0.13, 0.8], [0, 0, 1], 3);
      }
      for (let i = 0; i < 330; i++) {
        const a = R() * 6.283;
        const q = i < 220 ? 0.27 : 0.13;
        put(d, [side * (1.08 + (i < 220 ? 0 : 0.07)), 0.22 + Math.sin(a) * q, Math.cos(a) * q], [side, 0, 0], 0);
      }
    }

    // Mouth bars
    for (let b = 0; b < 9; b++) {
      for (let i = 0; i < 34; i++) {
        put(d, [-0.36 + b * 0.09 + (R() - 0.5) * 0.025, -0.24 + (R() - 0.5) * 0.16, 0.78], [0, 0, 1], 5);
      }
    }

    // Antenna stem & light
    for (let i = 0; i < 90; i++) {
      put(d, [(R() - 0.5) * 0.04, 1.08 + R() * 0.32, (R() - 0.5) * 0.04], [0, 0, 1], 0);
    }
    box(220, [0, 1.5, 0], [0.11, 0.11, 0.11], 2, 3);

    // Neck
    for (let i = 0; i < 600; i++) {
      const a = R() * 6.283;
      const y = -0.66 - R() * 0.34;
      put(d, [Math.cos(a) * 0.36, y, Math.sin(a) * 0.3], [Math.cos(a), 0, Math.sin(a)], 0);
    }

    // Shoulders
    box(2600, [0, -1.36, 0], [1.28, 0.38, 0.55], 3, 0);

    // Ambient dust
    for (let i = 0; i < 140; i++) {
      put(d, [(R() - 0.5) * 7, (R() - 0.5) * 6, (R() - 0.5) * 3], [0, 0, 1], 2);
    }

    return d;
  }

  const VS = `
attribute vec3 aPos, aNor, aScat;
attribute vec4 aSeed;
uniform float uT, uScatter, uYaw, uScale, uDpr;
uniform vec2 uCenter, uRes, uMouse, uLook;
varying vec3 vCol;
varying float vRot, vAlpha;
void main() {
  float kind = floor(aSeed.w + 0.5);
  float eye = step(2.5, kind) * step(kind, 3.5);
  float dust = step(1.5, kind) * step(kind, 2.5);
  float mouth = step(4.5, kind);
  vec3 p = aPos;
  if (eye > 0.5 && p.y < 1.0) {
    float blink = 1.0 - 0.9 * smoothstep(0.96, 1.0, sin(uT * 1.6));
    p.y = 0.34 + (p.y - 0.34) * blink;
    p.xy += uLook * vec2(0.09, 0.06);
  }
  if (mouth > 0.5) {
    p.y = -0.24 + (p.y + 0.24) * (0.35 + 0.65 * abs(sin(uT * 3.0 + floor(p.x * 11.0) * 1.7)));
  }
  float s = (1.0 - dust) * clamp(uScatter * 1.45 - aSeed.x * 0.45, 0.0, 1.0);
  s = s * s * (3.0 - 2.0 * s);
  float cy = cos(uYaw), sy = sin(uYaw);
  mat3 m = mat3(cy, 0.0, -sy, 0.0, 1.0, 0.0, sy, 0.0, cy);
  vec3 drift = vec3(sin(uT * 0.4 + aSeed.y * 30.0), cos(uT * 0.33 + aSeed.z * 30.0), sin(uT * 0.27 + aSeed.x * 30.0));
  p = mix(m * p + drift * 0.006, aScat + drift * 0.12, s);
  vec3 n = m * aNor;
  float persp = 4.5 / (4.5 - p.z * 0.5);
  vec2 px = uCenter + vec2(p.x, -p.y) * uScale * persp;
  vec2 d = px - uMouse;
  float dist = length(d);
  float hot = smoothstep(uScale * 0.45, 0.0, dist);
  px += d / (dist + 1.0) * hot * uScale * 0.06 * (0.4 + aSeed.y);
  gl_Position = vec4(px / uRes * 2.0 - 1.0, 0.0, 1.0);
  gl_Position.y *= -1.0;

  vec3 cyan = vec3(0.13, 0.83, 0.93);
  vec3 blue = vec3(0.23, 0.51, 0.96);
  float rim = pow(1.0 - abs(n.z), 1.5);
  vec3 col = mix(blue, cyan, smoothstep(-0.6, 0.5, aPos.y + aSeed.z - 0.5));
  if (aSeed.y > 0.82) col = vec3(0.85, 0.95, 1.0);
  float alpha = mix(0.04, 0.5, smoothstep(-0.5, 0.8, n.z)) + rim * 0.3;
  float size = 0.028 + 0.018 * aSeed.z;
  if (kind == 1.0) alpha = 0.06;
  if (eye > 0.5) { col = vec3(0.8, 1.0, 1.0); alpha = 0.95; }
  if (mouth > 0.5) { col = cyan; alpha = 0.85; }
  if (dust > 0.5) { alpha = 0.2; size *= 0.6; }
  alpha = mix(alpha, 0.2 + 0.4 * aSeed.z, s) + hot * 0.35;
  vCol = mix(col, vec3(1.0), hot * 0.7);
  vAlpha = alpha;
  vRot = aSeed.x * 6.283 + uT * (aSeed.y - 0.5) * 0.3 + s * uT + hot * uT * 2.0;
  gl_PointSize = max(2.0, size * uScale * persp * (1.0 + hot * 0.9) * uDpr);
}`;

  const FS = `
precision mediump float;
varying vec3 vCol;
varying float vRot, vAlpha;
void main() {
  vec2 q = (gl_PointCoord - 0.5) * 2.0;
  float c = cos(vRot), s = sin(vRot);
  q = mat2(c, -s, s, c) * q;
  float d = max(abs(q.x) * 0.866 + q.y * 0.5, -q.y) - 0.42;
  float a = (smoothstep(0.22, 0.04, abs(d)) + exp(-abs(d) * 6.0) * 0.1) * min(1.0, vAlpha);
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol * a, a);
}`;

  const compile = (type: number, code: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, code);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(s));
    }
    return s;
  };

  const prog = gl.createProgram();
  const vs = compile(gl.VERTEX_SHADER, VS);
  const fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!prog || !vs || !fs) {
    canvas.remove();
    return () => {};
  }

  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const attrs: Array<[string, number, number]> = [
    ['aPos', 3, 0],
    ['aNor', 3, 3],
    ['aScat', 3, 6],
    ['aSeed', 4, 9],
  ];
  attrs.forEach(([n, size, off]) => {
    const loc = gl.getAttribLocation(prog, n);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 52, off * 4);
  });

  const uT = gl.getUniformLocation(prog, 'uT');
  const uScatter = gl.getUniformLocation(prog, 'uScatter');
  const uYaw = gl.getUniformLocation(prog, 'uYaw');
  const uScale = gl.getUniformLocation(prog, 'uScale');
  const uDpr = gl.getUniformLocation(prog, 'uDpr');
  const uCenter = gl.getUniformLocation(prog, 'uCenter');
  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uMouse = gl.getUniformLocation(prog, 'uMouse');
  const uLook = gl.getUniformLocation(prog, 'uLook');

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const data = buildRobotData();
  const count = data.length / 13;
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let scatter = still ? 0 : 1;
  let W = 1;
  let H = 1;
  let DPR = 1;

  const ro = new ResizeObserver(() => {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = host.clientWidth || 1;
    H = host.clientHeight || 1;
    canvas.width = Math.max(1, Math.floor(W * DPR));
    canvas.height = Math.max(1, Math.floor(H * DPR));
    gl.viewport(0, 0, canvas.width, canvas.height);
  });
  ro.observe(host);

  const mouse = { x: -9999, y: -9999 };
  const look = { x: 0, y: 0 };
  const aim = { x: 0, y: 0 };

  const onMove = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
    aim.x = Math.max(-1, Math.min(1, (mouse.x - r.width / 2) / 600));
    aim.y = Math.max(-1, Math.min(1, (r.height / 2 - mouse.y) / 400));
  };
  window.addEventListener('pointermove', onMove);

  let raf = 0;
  let inView = false;

  const frame = (now: number) => {
    if (!inView) {
      raf = 0;
      return;
    }
    const r = host.getBoundingClientRect();
    const off = Math.abs(r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
    scatter += ((still ? 0 : Math.min(1, Math.max(0, (off - 0.25) * 2.2))) - scatter) * 0.05;
    look.x += (aim.x - look.x) * 0.08;
    look.y += (aim.y - look.y) * 0.08;
    const t = still ? 0 : now * 0.001;

    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform1f(uT, t);
    gl.uniform1f(uScatter, scatter);
    gl.uniform1f(uYaw, Math.sin(t * 0.5) * 0.22 + look.x * 0.45);
    gl.uniform1f(uScale, Math.min(W / 2.35, H / 3.05));
    gl.uniform1f(uDpr, DPR);
    gl.uniform2f(uCenter, W * 0.5, H * 0.5);
    gl.uniform2f(uRes, W, H);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform2f(uLook, look.x, look.y);
    gl.drawArrays(gl.POINTS, 0, count);

    if (!still) raf = requestAnimationFrame(frame);
  };

  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    cancelAnimationFrame(raf);
    if (inView) raf = requestAnimationFrame(frame);
  });
  io.observe(host);

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    window.removeEventListener('pointermove', onMove);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    canvas.remove();
  };
}

export default function ParticleFace({
  photoSrc = '/profile-nobg.png',
  photoAlt = 'Portrait photo',
  className = '',
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    return mountRobot(host);
  }, []);

  const toggle = () => setFlipped((prev) => !prev);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={flipped}
      aria-label={flipped ? 'Flip back to animated robot' : `Flip to reveal ${photoAlt}`}
      data-cursor="view"
      className={`group relative block w-full h-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${className}`}
      style={{ perspective: '1200px' }}
    >
      <div
        className="relative w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transformStyle: 'preserve-3d',
          transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
        }}
      >
        {/* Front Face: Borderless Floating Glowing Blue/Cyan Particle Robot */}
        <div
          className="absolute inset-0 bg-transparent"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <div ref={hostRef} className="absolute inset-0" />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-accent/40 bg-[#070b14]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent backdrop-blur-md transition-opacity duration-300 whitespace-nowrap"
          >
            Click to flip →
          </span>
        </div>

        {/* Back Face: Borderless Transparent-Background Photo */}
        <div
          className="absolute inset-0 bg-transparent"
          style={{
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <div
            className="relative w-full h-full overflow-hidden"
            style={{
              maskImage: 'linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 80%, transparent 100%)',
            }}
          >
            <Image
              src={photoSrc}
              alt={photoAlt}
              fill
              sizes="(max-width: 768px) 380px, 440px"
              className="object-contain object-bottom scale-[1.12] origin-bottom drop-shadow-[0_0_28px_rgba(34,211,238,0.22)]"
              priority
            />
          </div>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/25 bg-[#070b14]/75 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-light backdrop-blur-md whitespace-nowrap"
          >
            ← Back to robot
          </span>
        </div>
      </div>
    </button>
  );
}
