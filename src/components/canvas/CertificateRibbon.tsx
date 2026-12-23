'use client';

import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Achievement } from '@/lib/achievements';
import { useReducedMotion } from '@/lib/useReducedMotion';
import HackerNumbersBg from '@/components/canvas/HackerNumbersBg';

interface Props {
  items: Achievement[];
  onSelect: (item: Achievement) => void;
}

const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const out = (t: number) => 1 - (1 - t) ** 3;
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

const CARD_W = 2.1;
const CARD_H = 1.32;
const GAP = 0.08;
const STEP = CARD_W + GAP;
const NX = 24;
const NY = 3;
const FOV = 35;
const GZ = 8;
const SAMPLES = 1400;
const PH0 = -1.5;
const PH1 = Math.PI * 2 + 1.35;
const RIB_A = 0.08;
const RIB_B = 0.72;

// Logical canvas layout coordinates for crisp overlay typography
const BASE_W = 1280;
const BASE_H = Math.round(BASE_W * (CARD_H / CARD_W)); // 805

// Extra shader margin around the card SDF so the soft cyan outer glow renders outside the border
const GLOW_MARGIN = 0.055;

const VERTEX_SHADER = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const FRAGMENT_SHADER = `
uniform sampler2D rawMap;
uniform sampler2D overlayMap;
uniform vec2 cover;
uniform float aspect, radius, hovered, ready, margin;
varying vec2 vUv;

void main() {
  // Remap UV from [0,1] (with outer glow margin) to card space [0,1]
  vec2 cUv = (vUv - margin) / (1.0 - 2.0 * margin);
  vec2 q = (abs(cUv - 0.5) - 0.5) * vec2(aspect, 1.0) + radius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - radius;
  float px = max(fwidth(d), 0.001);

  // Outer cyan glow (visible smoothly on hover outside the card edge)
  float outerMask = smoothstep(-px, px, d);
  float glowFalloff = exp(-max(d, 0.0) * 26.0);
  float glowAlpha = glowFalloff * 0.58 * hovered * outerMask;
  vec3 glowColor = vec3(0.133, 0.827, 0.933);

  // Card body mask
  float cardMask = 1.0 - smoothstep(-px, px, d);

  if (cardMask < 0.01 && glowAlpha < 0.005) discard;

  // Back-face UV flip so images remain readable while sweeping through the ribbon
  vec2 imgUv = cUv;
  if (!gl_FrontFacing) imgUv.x = 1.0 - imgUv.x;

  // Slight smooth zoom on hover without clipping important content
  float zoom = 1.0 + hovered * 0.055;
  vec2 sampledUv = ((imgUv - 0.5) / zoom) * cover + 0.5;
  vec3 baseBg = vec3(0.067, 0.071, 0.094);
  vec3 rawColor = mix(baseBg, texture2D(rawMap, clamp(sampledUv, 0.0, 1.0)).rgb, ready);

  // Subtle brightness boost when hovering to reveal full original certificate
  rawColor *= mix(0.94, 1.04, hovered);

  // Overlay canvas (subtle gradient + pure white title + date + colorful category pill + year)
  // Smoothly fades to 0 on hover so the original certificate image is completely unobstructed
  vec4 ov = texture2D(overlayMap, clamp(imgUv, 0.0, 1.0));
  float ovAlpha = ov.a * (1.0 - hovered);
  vec3 cardColor = mix(rawColor, ov.rgb, ovAlpha);

  // Thin crisp cyan border at rest -> glowing bright cyan border on hover
  float borderWidth = mix(0.0085, 0.016, hovered);
  float borderEdge = smoothstep(-borderWidth - px, -borderWidth + px * 0.5, d) * cardMask;
  vec3 borderCol = mix(vec3(0.133, 0.827, 0.933), vec3(0.404, 0.910, 0.976), hovered);
  float borderAlpha = mix(0.42, 1.0, hovered);
  cardColor = mix(cardColor, borderCol, borderEdge * borderAlpha);

  // Composite card body and outer glow cleanly
  float outAlpha = max(cardMask, glowAlpha);
  vec3 outColor = mix(glowColor, cardColor, cardMask);
  gl_FragColor = vec4(outColor, outAlpha);
}
`;

interface GridRect {
  x: number;
  y: number;
  w: number;
  h: number;
  vw: number;
  vh: number;
  c: number;
  r: number;
}

interface CardObj {
  i: number;
  item: Achievement;
  rawTex: THREE.Texture;
  overlayTex: THREE.CanvasTexture;
  geo: THREE.PlaneGeometry;
  mat: THREE.ShaderMaterial;
  mesh: THREE.Mesh;
  rect: GridRect | null;
  hoverVal: number;
}

    type BadgeKind = 'Winner' | 'Achievement' | 'Internship' | 'Certification' | 'Participation';

    function resolveBadge(item: Achievement): {
      kind: BadgeKind;
      label: string;
      bg: string;
      border: string;
      text: string;
    } {
      const titleLower = item.title.toLowerCase();

      if (titleLower.includes('winner')) {
        return {
          kind: 'Winner',
          label: 'WINNER',
          bg: '#22C55E', // Green
          border: '#86EFAC',
          text: '#052E16',
        };
      }
        if (titleLower.includes('internship')) {
          return {
            kind: 'Internship',
            label: 'INTERNSHIP',
            bg: '#3B82F6', // Blue
            border: '#93C5FD',
            text: '#FFFFFF',
          };
        }
        if (item.category === 'Achievement') {
          return {
            kind: 'Achievement',
            label: 'ACHIEVEMENT',
            bg: '#FACC15', // Golden yellow
            border: '#FEF08A',
            text: '#1C1300',
          };
        }
        if (item.category === 'Completion') {
          return {
            kind: 'Certification',
            label: 'CERTIFICATION',
            bg: '#9333EA', // Purple
            border: '#D8B4FE',
            text: '#FFFFFF',
          };
        }
        return {
          kind: 'Participation',
          label: 'PARTICIPATION',
          bg: '#06B6D4', // Cyan
          border: '#A5F3FC',
          text: '#083344',
        };
      }

      function drawRoundedRect(
        ctx: CanvasRenderingContext2D,
        x: number,
        y: number,
        w: number,
        h: number,
        r: number,
      ) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(x + w, y, x + w, y + h, r);
        ctx.arcTo(x + w, y + h, x, y + h, r);
        ctx.arcTo(x, y + h, x, y, r);
        ctx.arcTo(x, y, x + w, y, r);
        ctx.closePath();
      }

      function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number): string[] {
        const words = text.split(/\s+/);
        const lines: string[] = [];
        let current = '';

          for (let idx = 0; idx < words.length; idx++) {
            const word = words[idx];
            const test = current ? `${current} ${word}` : word;
            if (ctx.measureText(test).width > maxWidth && current) {
              lines.push(current);
              if (lines.length === maxLines - 1) {
                let rest = words.slice(idx).join(' ');
                while (ctx.measureText(rest).width > maxWidth && rest.length > 3) {
                  rest = `${rest.slice(0, -4).trimEnd()}...`;
                }
                lines.push(rest);
                return lines;
              }
              current = word;
            } else {
              current = test;
            }
          }
          if (current) lines.push(current);
          return lines.slice(0, maxLines);
        }

          function paintOverlay(ctx: CanvasRenderingContext2D, item: Achievement) {
            ctx.clearRect(0, 0, BASE_W, BASE_H);

            // Subtle top scrim so top-left label & top-right year stay crisp even on bright white certificates
            const topGrad = ctx.createLinearGradient(0, 0, 0, 185);
            topGrad.addColorStop(0, 'rgba(9, 9, 11, 0.56)');
            topGrad.addColorStop(1, 'rgba(9, 9, 11, 0)');
            ctx.fillStyle = topGrad;
            ctx.fillRect(0, 0, BASE_W, 185);

            // Subtle bottom gradient strictly behind the title & date (keeps certificate image clearly visible)
            const botGrad = ctx.createLinearGradient(0, BASE_H * 0.48, 0, BASE_H);
            botGrad.addColorStop(0, 'rgba(9, 9, 11, 0)');
            botGrad.addColorStop(0.55, 'rgba(9, 9, 11, 0.68)');
            botGrad.addColorStop(1, 'rgba(9, 9, 11, 0.92)');
            ctx.fillStyle = botGrad;
            ctx.fillRect(0, BASE_H * 0.48, BASE_W, BASE_H * 0.52);

            // Colorful category pill at top-left
            const badge = resolveBadge(item);
            ctx.font = '800 32px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
            ctx.textBaseline = 'middle';
            const padX = 32;
            const pillH = 68;
            const pillW = ctx.measureText(badge.label).width + padX * 2;
            drawRoundedRect(ctx, 36, 36, pillW, pillH, 34);
            ctx.fillStyle = badge.bg;
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = badge.border;
            ctx.stroke();
            ctx.fillStyle = badge.text;
            ctx.fillText(badge.label, 36 + padX, 36 + pillH / 2 + 1);

            // Clearly visible white year pill at top-right
            ctx.font = '700 34px ui-monospace, SFMono-Regular, Menlo, monospace';
            const yrPadX = 28;
            const yrW = ctx.measureText(item.year).width + yrPadX * 2;
            drawRoundedRect(ctx, BASE_W - 36 - yrW, 36, yrW, pillH, 34);
            ctx.fillStyle = 'rgba(9, 9, 11, 0.78)';
            ctx.fill();
            ctx.lineWidth = 3;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
            ctx.stroke();
            ctx.fillStyle = '#FFFFFF';
            ctx.fillText(item.year, BASE_W - 36 - yrW + yrPadX, 36 + pillH / 2 + 1);

            // Pure white title & date/issuer at bottom-left
            const maxTextW = BASE_W - 76;
            ctx.font = '800 66px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
            ctx.textBaseline = 'top';
            const titleLines = wrapLines(ctx, item.title, maxTextW, 2);
            const lineH = 74;
            const titleBlockH = titleLines.length * lineH;

            const metaBottomY = BASE_H - 38;
            const metaY = metaBottomY - 38;
            const titleStartY = metaY - 18 - titleBlockH;

            // Soft text shadow for extra contrast without darkening the whole certificate
            ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
            ctx.shadowBlur = 14;
            ctx.shadowOffsetY = 3;

            // Small cyan accent marker above title
            ctx.fillStyle = '#22D3EE';
            ctx.fillRect(38, titleStartY - 22, 68, 6);

            ctx.fillStyle = '#FFFFFF';
            let ty = titleStartY;
            for (const line of titleLines) {
              ctx.fillText(line, 38, ty);
              ty += lineH;
            }

            ctx.font = '600 34px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
            ctx.fillStyle = '#FFFFFF';
            const metaStr = `${item.issuer} · ${item.date}`;
            const trimmedMeta = wrapLines(ctx, metaStr, maxTextW, 1)[0] ?? item.date;
            ctx.fillText(trimmedMeta, 38, metaY);

            ctx.shadowColor = 'transparent';
            ctx.shadowBlur = 0;
            ctx.shadowOffsetY = 0;
          }

          export default function CertificateRibbon({ items, onSelect }: Props) {
            const trackRef = useRef<HTMLDivElement>(null);
            const stageRef = useRef<HTMLDivElement>(null);
            const canvasRef = useRef<HTMLCanvasElement>(null);
            const l1Ref = useRef<HTMLDivElement>(null);
            const l2Ref = useRef<HTMLDivElement>(null);
            const capRef = useRef<HTMLDivElement>(null);
            const glowRef = useRef<HTMLDivElement>(null);
            const crossRef = useRef<HTMLDivElement>(null);
            const ruleRef = useRef<HTMLDivElement>(null);
            const countRef = useRef<HTMLSpanElement>(null);
            const onSelectRef = useRef(onSelect);
            onSelectRef.current = onSelect;
            const reduced = useReducedMotion();

            useEffect(() => {
              if (reduced) return;
              const track = trackRef.current;
              const stage = stageRef.current;
              const canvas = canvasRef.current;
              if (!track || !stage || !canvas) return;

              let renderer: THREE.WebGLRenderer;
              try {
                renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
              } catch {
                return;
              }

              renderer.setClearColor(0x000000, 0);
              renderer.outputColorSpace = THREE.SRGBColorSpace;

              const scene = new THREE.Scene();
              const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);
              const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

              // Build curved 3D ribbon path (preserved exactly)
              const pts: THREE.Vector3[] = [];
              for (let i = 0; i <= 180; i++) {
                const t = i / 180;
                const ph = mix(PH0, PH1, t);
                const cs = Math.cos(ph);
                const u = 2 * t - 1;
                const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
                const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
                pts.push(
                  new THREE.Vector3(
                    edge * Math.sin(ph) * depth * 0.561,
                    0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63,
                    -depth,
                  ),
                );
              }
              const path = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
              path.arcLengthDivisions = 1800;
              const pathLen = path.getLength();
              const pathP: THREE.Vector3[] = [];
              const pathT: THREE.Vector3[] = [];
              for (let i = 0; i <= SAMPLES; i++) {
                const u = i / SAMPLES;
                pathP.push(path.getPointAt(u));
                pathT.push(path.getTangentAt(u));
              }

              const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
                const f = clamp(s / pathLen) * SAMPLES;
                const i = Math.min(SAMPLES - 1, Math.floor(f));
                const k = f - i;
                op.lerpVectors(pathP[i], pathP[i + 1], k);
                ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
              };

              // 1x1 fallback texture so sampler2D is always bound before image loads
              const fallbackTex = new THREE.DataTexture(new Uint8Array([17, 18, 24, 255]), 1, 1, THREE.RGBAFormat);
              fallbackTex.needsUpdate = true;

              const loader = new THREE.TextureLoader();
              let destroyed = false;

              // Build dual-texture cards:
              //   rawTex     -> full-brightness original certificate image
              //   overlayTex -> transparent RGBA layer with colorful category pill, white year, subtle gradient, white title/date
              const cards: CardObj[] = items.map((item, i) => {
                const overlayCanvas = document.createElement('canvas');
                overlayCanvas.width = BASE_W;
                overlayCanvas.height = BASE_H;
                const octx = overlayCanvas.getContext('2d');
                if (octx) paintOverlay(octx, item);

                const overlayTex = new THREE.CanvasTexture(overlayCanvas);
                overlayTex.colorSpace = THREE.SRGBColorSpace;
                overlayTex.minFilter = THREE.LinearMipmapLinearFilter;
                overlayTex.magFilter = THREE.LinearFilter;
                overlayTex.generateMipmaps = true;
                overlayTex.anisotropy = maxAniso;

                const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
                const mat = new THREE.ShaderMaterial({
                  vertexShader: VERTEX_SHADER,
                  fragmentShader: FRAGMENT_SHADER,
                  transparent: true,
                  side: THREE.DoubleSide,
                  uniforms: {
                    rawMap: { value: fallbackTex },
                    overlayMap: { value: overlayTex },
                    cover: { value: new THREE.Vector2(1, 1) },
                    aspect: { value: CARD_W / CARD_H },
                    radius: { value: 0.028 },
                    hovered: { value: 0 },
                    ready: { value: 0 },
                    margin: { value: GLOW_MARGIN },
                  },
                });

                const rawTex = loader.load(item.image, (loaded) => {
                  if (destroyed) {
                    loaded.dispose();
                    return;
                  }
                  loaded.colorSpace = THREE.SRGBColorSpace;
                  loaded.minFilter = THREE.LinearMipmapLinearFilter;
                  loaded.magFilter = THREE.LinearFilter;
                  loaded.generateMipmaps = true;
                  loaded.anisotropy = maxAniso;
                  const img = loaded.image as HTMLImageElement | undefined;
                  if (img && img.width && img.height) {
                    const ia = img.width / img.height;
                    const ca = CARD_W / CARD_H;
                    mat.uniforms.cover.value.set(ia > ca ? ca / ia : 1, ia > ca ? 1 : ia / ca);
                  }
                  mat.uniforms.rawMap.value = loaded;
                  mat.uniforms.ready.value = 1;
                });

                const mesh = new THREE.Mesh(geo, mat);
                mesh.frustumCulled = false;
                scene.add(mesh);
                return { i, item, rawTex, overlayTex, geo, mat, mesh, rect: null, hoverVal: 0 };
              });

              let W = 1;
              let H = 1;
              let asp = 1;
              let cols = 4;
              let rows = Math.ceil(items.length / 4);
              let tanH = 0.3153;

              const resize = () => {
                W = stage.clientWidth || window.innerWidth;
                H = stage.clientHeight || window.innerHeight;
                asp = W / H;
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                renderer.setSize(W, H, false);
                camera.aspect = asp;
                camera.fov = asp < 16 / 9 ? (Math.atan(0.561 / asp) * 360) / Math.PI : FOV;
                camera.updateProjectionMatrix();
                tanH = Math.tan((camera.fov * Math.PI) / 360);

                  // Responsive grid: 4 columns desktop, 2 tablet, 1 mobile
                  if (W < 640) {
                    cols = 1;
                  } else if (W < 1024) {
                    cols = 2;
                  } else {
                    cols = 4;
                  }
                  rows = Math.ceil(items.length / cols);
                };
                resize();

                  // Compute exact grid cell rectangle + vertical scroll pan for tablet/mobile so ALL cards stay large & visible
                  const computeLayout = (pp: number) => {
                    const vh = 2 * GZ * tanH;
                    const vw = vh * asp;
                    const gw = vw * (cols === 4 ? 0.94 : cols === 2 ? 0.92 : 0.9);
                    const gap = gw * (cols === 4 ? 0.014 : cols === 2 ? 0.025 : 0.04);
                    const cwByWidth = (gw - gap * (cols - 1)) / cols;
                    const chByWidth = cwByWidth / (CARD_W / CARD_H);

                    // On desktop (4 columns), fit all 20 certificates crisply in one full viewport
                    // On tablet/mobile (2 or 1 columns), preserve comfortable card size and smoothly pan rows during final scroll phase
                    let cw = cwByWidth;
                    let ch = chByWidth;
                    let vGap = gap * 1.15;
                    let panY = 0;

                    if (cols === 4) {
                      const maxGh = vh * 0.91;
                      const rawGh = chByWidth * rows + vGap * (rows - 1);
                      const scaleFit = rawGh > maxGh ? maxGh / rawGh : 1;
                      cw *= scaleFit;
                      ch *= scaleFit;
                      vGap *= scaleFit;
                    } else {
                      const gh = ch * rows + vGap * (rows - 1);
                      const maxVisibleH = vh * 0.86;
                      const overflow = Math.max(0, gh - maxVisibleH);
                      const panProgress = span(pp, 0.78, 1.0);
                      panY = panProgress * overflow;
                    }

                    const gh = ch * rows + vGap * (rows - 1);
                    const totalGw = cw * cols + gap * (cols - 1);
                    return { vw, vh, cw, ch, gap, vGap, gh, totalGw, panY };
                  };

                  const grid = (i: number, pp: number): GridRect => {
                    const lay = computeLayout(pp);
                    const c = i % cols;
                    const r = Math.floor(i / cols);
                    const startY = cols === 4 ? lay.gh / 2 - lay.ch / 2 : lay.vh * 0.42 - lay.ch / 2 + lay.panY;
                    return {
                      x: -lay.totalGw / 2 + lay.cw / 2 + c * (lay.cw + lay.gap),
                      y: startY - r * (lay.ch + lay.vGap),
                      w: lay.cw,
                      h: lay.ch,
                      vw: lay.vw,
                      vh: lay.vh,
                      c,
                      r,
                    };
                  };

                  const op = new THREE.Vector3();
                  const ot = new THREE.Vector3();
                  const up = new THREE.Vector3();
                  const Y = new THREE.Vector3(0, 1, 0);
                  const vp = new THREE.Vector3();
                  const meshPadScale = 1 / (1 - 2 * GLOW_MARGIN);

                  const poseRibbon = (c: CardObj, head: number) => {
                    const pos = c.geo.attributes.position as THREE.BufferAttribute;
                    const centre = head - c.i * STEP;
                    const w = CARD_W * meshPadScale;
                    const h = CARD_H * meshPadScale;
                    for (let iy = 0; iy <= NY; iy++) {
                      for (let ix = 0; ix <= NX; ix++) {
                        const k = iy * (NX + 1) + ix;
                        const lu = ix / NX - 0.5;
                        const lv = 0.5 - iy / NY;
                        at(centre + lu * w, op, ot);
                        up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
                        vp.copy(op).addScaledVector(up, lv * h);
                        pos.setXYZ(k, vp.x, vp.y, vp.z);
                      }
                    }
                    pos.needsUpdate = true;
                  };

                    const poseGrid = (c: CardObj, pp: number, q: number, hov: number) => {
                      const g = grid(c.i, pp);
                      const pos = c.geo.attributes.position as THREE.BufferAttribute;
                      const dx = cols === 1 ? 0 : (g.c - (cols - 1) / 2) * 0.9;
                      const dy = g.r < rows / 2 ? 1 : -1;
                      const ox = dx * g.vw * 0.52 * (1 - q);
                      const oy = dy * g.vh * 0.45 * (1 - q);
                      const tilt = cols === 1 ? 0 : (1 - q) * 0.18 * (g.c - (cols - 1) / 2) * dy;
                      const cs = Math.cos(tilt);
                      const sn = Math.sin(tilt);
                      const scaleHov = (1 + hov * 0.065) * meshPadScale;
                      const zLift = hov * 0.72;
                      for (let iy = 0; iy <= NY; iy++) {
                        for (let ix = 0; ix <= NX; ix++) {
                          const k = iy * (NX + 1) + ix;
                          const x = (ix / NX - 0.5) * g.w * scaleHov;
                          const y = (0.5 - iy / NY) * g.h * scaleHov;
                          pos.setXYZ(
                            k,
                            g.x + ox + x * cs - y * sn,
                            g.y + oy + x * sn + y * cs,
                            -GZ + zLift - (1 - q) * 0.55 * Math.sin((ix / NX) * Math.PI),
                          );
                        }
                      }
                      pos.needsUpdate = true;
                      c.rect = g;
                    };

                    let target = 0;
                    let p = 0;
                    let inView = false;
                    let hoveredCard: CardObj | null = null;
                    let rafId = 0;
                    let lastTime = performance.now();
                    const totalLen = pathLen + cards.length * STEP;

                    const readScroll = () => {
                      const rect = track.getBoundingClientRect();
                      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
                      target = clamp(-rect.top / scrollable, 0, 1);
                    };

                      const renderFrame = (dtSec: number) => {
                        const pp = p;
                        const rise = 1 - out(span(pp, 0, 0.08));
                        const run = mix(-48, 76, span(pp, 0, 0.44));

                        if (l1Ref.current) {
                          l1Ref.current.style.transform = `translate3d(${run}vw, ${rise * 26}vh, 0)`;
                        }
                        if (l2Ref.current) {
                          l2Ref.current.style.transform = `translate3d(${-run}vw, ${rise * 26}vh, 0)`;
                        }
                        if (capRef.current) {
                          capRef.current.style.opacity = String(1 - span(pp, 0.34, 0.42));
                          capRef.current.style.transform = `translate(-50%, calc(-50% + ${rise * 26}vh))`;
                        }
                        const intro = 1 - span(pp, 0, 0.07);
                        if (glowRef.current) glowRef.current.style.opacity = String(intro);
                        if (crossRef.current) crossRef.current.style.opacity = String(intro);
                        if (ruleRef.current) {
                          ruleRef.current.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
                        }

                        const pr = span(pp, RIB_A, RIB_B);
                        const head = mix(0, totalLen, pr);
                        const hovEase = 1 - Math.exp(-dtSec * 11.5); // ~300ms smooth transition
                        let activeIdx = 0;

                        for (const c of cards) {
                          const s = head - c.i * STEP;
                          const end = pathLen - CARD_W;
                          if (s > CARD_W && s < end) activeIdx = Math.max(activeIdx, c.i + 1);

                            const isRibbon = s < end;
                            const targetHov = !isRibbon && hoveredCard === c && pp > 0.74 ? 1 : 0;
                            c.hoverVal += (targetHov - c.hoverVal) * hovEase;
                            if (Math.abs(targetHov - c.hoverVal) < 0.002) c.hoverVal = targetHov;
                            c.mat.uniforms.hovered.value = c.hoverVal;
                            c.mesh.renderOrder = c.hoverVal > 0.02 ? Math.round(10 + c.hoverVal * 20) : 0;

                            if (isRibbon) {
                              c.mesh.visible = s > CARD_W;
                              c.rect = null;
                              if (c.mesh.visible) poseRibbon(c, head);
                            } else {
                              // Ensure ALL cards fly out and settle naturally in their grid slot
                              const exitT = mix(RIB_A, RIB_B, (end + c.i * STEP) / totalLen);
                              const startT = Math.min(exitT, cols === 4 ? 0.84 : 0.7);
                              const q = out(span(pp, startT, Math.min(0.96, startT + 0.12)));
                              c.mesh.visible = q > 0.001;
                              if (c.mesh.visible) poseGrid(c, pp, q, c.hoverVal);
                            }
                          }

                          if (countRef.current) {
                              if (pp >= 0.86) {
                                countRef.current.textContent = `${items.length} / ${items.length} Shown`;
                              } else if (activeIdx > 0) {
                                countRef.current.textContent = `${String(activeIdx).padStart(2, '0')} / ${items.length}`;
                              } else {
                                countRef.current.textContent = `${items.length} Certificates`;
                              }
                            }

                            renderer.render(scene, camera);
                          };

                          const hitTest = (clientX: number, clientY: number): CardObj | null => {
                            if (p < 0.74) return null;
                            const rect = stage.getBoundingClientRect();
                            const nx = (clientX - rect.left) / W - 0.5;
                            const ny = 0.5 - (clientY - rect.top) / H;
                            for (const c of cards) {
                              const g = c.rect;
                              if (!g || !c.mesh.visible) continue;
                              const x = nx * g.vw;
                              const y = ny * g.vh;
                              if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) {
                                return c;
                              }
                            }
                            return null;
                          };

                          const onPointerMove = (e: PointerEvent) => {
                            const hit = hitTest(e.clientX, e.clientY);
                            hoveredCard = hit;
                            stage.style.cursor = hit ? 'pointer' : '';
                          };

                          const onPointerLeave = () => {
                            hoveredCard = null;
                            stage.style.cursor = '';
                          };

                          const onClick = (e: MouseEvent) => {
                            const hit = hoveredCard ?? hitTest(e.clientX, e.clientY);
                            if (hit) onSelectRef.current(hit.item);
                          };

                            const loop = (now: number) => {
                              if (destroyed) return;
                              rafId = requestAnimationFrame(loop);
                              const dtSec = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
                              lastTime = now;
                              if (!inView) return;
                              readScroll();
                              p += (target - p) * 0.095;
                              if (Math.abs(target - p) < 0.00005) p = target;
                              renderFrame(dtSec);
                            };

                            const io = new IntersectionObserver(
                              ([entry]) => {
                                inView = entry.isIntersecting;
                                if (inView) {
                                  lastTime = performance.now();
                                  readScroll();
                                  renderFrame(0.016);
                                }
                              },
                              { threshold: 0 },
                            );
                            io.observe(track);

                            window.addEventListener('resize', resize);
                            stage.addEventListener('pointermove', onPointerMove);
                            stage.addEventListener('pointerleave', onPointerLeave);
                            stage.addEventListener('click', onClick);
                            readScroll();
                            p = target;
                            renderFrame(0.016);
                            rafId = requestAnimationFrame(loop);

                            return () => {
                              destroyed = true;
                              cancelAnimationFrame(rafId);
                              io.disconnect();
                              window.removeEventListener('resize', resize);
                              stage.removeEventListener('pointermove', onPointerMove);
                              stage.removeEventListener('pointerleave', onPointerLeave);
                              stage.removeEventListener('click', onClick);
                              cards.forEach((c) => {
                                c.geo.dispose();
                                c.mat.dispose();
                                c.rawTex.dispose();
                                c.overlayTex.dispose();
                              });
                              fallbackTex.dispose();
                              renderer.dispose();
                            };
                          }, [items, reduced]);

            if (reduced) return null;

            return (
                <div ref={trackRef} className="relative w-full h-[760vh] md:h-[680vh] bg-ink select-none">
                  <div
                    ref={stageRef}
                    className="sticky top-0 h-screen h-[100svh] overflow-hidden bg-ink"
                  >
                    <h2 aria-label="Awards and certificates" className="sr-only">
                      Awards and certificates
                    </h2>

                    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                      <div
                        ref={l1Ref}
                        className="absolute left-0 right-0 top-[calc(50%-0.98em)] text-center whitespace-nowrap font-display font-medium text-light text-[clamp(40px,7vw,132px)] leading-none tracking-[-0.055em] will-change-transform"
                      >
                        <span className="inline-block mr-[14vw]">AWARDS &amp;</span>
                      </div>
                      <div
                        ref={l2Ref}
                        className="absolute left-0 right-0 top-[calc(50%+0.03em)] text-center whitespace-nowrap serif-accent text-accent text-[clamp(40px,7vw,132px)] leading-none tracking-[-0.04em] will-change-transform"
                      >
                        <span className="inline-block ml-[14vw]">CERTIFICATES</span>
                      </div>
                    </div>

                    <div
                      ref={capRef}
                      className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[20em] text-center font-mono text-[10px] sm:text-xs font-medium uppercase tracking-[0.16em] leading-relaxed text-light/85"
                    >
                      Scroll to sweep through all {items.length} awards &amp; certificates.
                    </div>

                    <div
                      ref={glowRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-[42%] bg-gradient-to-b from-accent/[0.09] via-indigo/[0.04] to-transparent"
                    />

                    <div
                      ref={crossRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-6 right-6 md:left-12 md:right-12 top-[37.5%] h-px bg-white/15"
                    >
                      <i className="not-italic absolute left-1/2 -top-[0.62em] -ml-[0.3em] px-1.5 bg-ink font-mono text-xs text-accent">
                        +
                      </i>
                    </div>

                    <div
                      ref={ruleRef}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-[3.5vw] right-[3.5vw] top-1/2 h-px bg-accent/25 origin-left"
                      style={{ transform: 'scaleX(0)' }}
                    />

                    <HackerNumbersBg />

                    <canvas ref={canvasRef} className="relative z-10 block w-full h-full" />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-6 right-6 md:left-12 md:right-12 bottom-4 flex items-center justify-between font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-warm-light"
                    >
                      <span>Hover to Reveal · Click to Inspect</span>
                      <span ref={countRef} className="text-accent tabular-nums">
                        {items.length} Certificates
                      </span>
                    </div>
                  </div>
                </div>
                );
}
