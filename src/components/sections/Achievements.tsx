'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { X } from 'lucide-react';
import { achievements, type Achievement } from '@/lib/achievements';
import { useReducedMotion } from '@/lib/useReducedMotion';
import CertificateRibbon from '@/components/canvas/CertificateRibbon';

export default function Achievements() {
  const [selected, setSelected] = useState<Achievement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  return (
    <section
      id="achievements"
      className="bg-ink text-light rounded-b-4xl overflow-x-clip border-t border-white/[0.06]"
    >
      <CertificateRibbon items={achievements} onSelect={setSelected} />

      {reduced && (
        <div className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 py-20">
          <h2 className="font-display text-[clamp(2.25rem,6vw,5rem)] font-semibold tracking-[-0.04em] mb-10">
            Awards &amp; <span className="serif-accent text-accent">certificates</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className="text-left rounded-2xl border border-surface-border bg-surface-card overflow-hidden cursor-pointer hover:border-accent/45 transition-colors"
              >
                <div className="relative aspect-[16/10] w-full bg-surface-mid">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-accent mb-1">
                    {item.category} · {item.year}
                  </p>
                  <h3 className="font-display text-sm font-semibold text-light leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-mono text-[11px] text-warm-light mt-1 truncate">
                    {item.issuer}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[9985] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl border border-white/10 bg-surface-card p-5 sm:p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close certificate preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-surface/90 text-light hover:border-accent hover:text-accent transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-surface-mid mb-6">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-3 font-mono text-xs text-warm-light">
              <span className="text-accent uppercase tracking-widest">{selected.category}</span>
              <span>·</span>
              <span>{selected.issuer}</span>
              <span>·</span>
              <span>{selected.date}</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-light mb-3">
              {selected.title}
            </h3>
            <p className="font-sans text-base leading-relaxed text-gray-soft">
              {selected.description}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
