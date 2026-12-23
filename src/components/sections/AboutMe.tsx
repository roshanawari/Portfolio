'use client';

import { useRef } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import ScrollWordReveal from '@/components/ui/ScrollWordReveal';
import AnimatedHeading from '@/components/ui/AnimateHeading';
import ParticleFace from '@/components/canvas/ParticleFace';
import HackerNumbersBg from '@/components/canvas/HackerNumbersBg';
import HorizontalPathTimeline from '@/components/sections/HorizontalPathTimeline';
import { aboutData } from '@/data/about';
import { educationData } from '@/data/education';

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.about-image-wrapper',
          { x: -60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1.2,
            ease: 'power3.out',
            force3D: true,
            scrollTrigger: {
              trigger: '.about-image-wrapper',
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef },
  );

  return (
    <div className="bg-cream">
      <section
        ref={sectionRef}
        id="about"
        className="relative min-h-screen bg-ink text-light pt-24 md:pt-32 rounded-t-4xl overflow-x-clip"
      >
        <HackerNumbersBg />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
            <div className="mb-8 md:mb-12">
              <AnimatedHeading
                words={aboutData.headingWords}
                className="text-[clamp(2.5rem,7vw,6.5rem)] mb-4"
              />
              <ScrollWordReveal
                text={aboutData.description}
                offset={['start 0.95', 'end 0.7']}
                className="text-base sm:text-lg md:text-xl text-gray-soft font-sans leading-relaxed"
              />
            </div>

                  <div className="grid grid-cols-12 gap-8 md:gap-12 pb-16 md:pb-24 items-center">
                    <div className="col-span-12 md:col-span-5 flex items-center justify-center md:justify-start">
                      <div className="about-image-wrapper relative group w-full max-w-[380px] md:max-w-[440px] aspect-[1/1.02]">
                        <ParticleFace
                          photoSrc={aboutData.portraitImage}
                          photoAlt={aboutData.portraitAlt}
                        />
                      </div>
                    </div>

                      <div className="col-span-12 md:col-span-7 flex flex-col justify-center">
                        <div className="space-y-6">
                          {aboutData.paragraphs.map((p, i) => (
                            <ScrollWordReveal
                              key={i}
                              text={p}
                              offset={['start 0.92', 'end 0.65']}
                              className="text-base sm:text-lg md:text-lg leading-relaxed font-sans"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Full-width scroll-driven horizontal animated timeline */}
                  <div className="relative z-10">
                    <HorizontalPathTimeline milestones={educationData.milestones} />
                  </div>
                </section>
              </div>
              );
};

              export default About;
