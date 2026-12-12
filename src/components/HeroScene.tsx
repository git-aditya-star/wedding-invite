import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/wedding';

gsap.registerPlugin(ScrollTrigger);

export function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.0, yPercent: 0 },
          {
            scale: 1.07,
            yPercent: -4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { y: 0, opacity: 1 },
          {
            y: -26,
            opacity: 0.75,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { invocation, couple, assets } = weddingConfig;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] items-center justify-center overflow-hidden bg-[#FAF5EA] text-[#2E1D20]"
    >
      {/* Seamless Half-Concave Arch Watercolor Scene */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[460px] will-change-transform"
      >
        <img
          src={assets.heroWatercolor.src540}
          srcSet={`${assets.heroWatercolor.src540} 540w, ${assets.heroWatercolor.src900} 900w`}
          sizes="(max-width: 460px) 100vw, 460px"
          alt={assets.heroWatercolor.alt}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center md:watercolor-feather"
        />
      </div>

      {/* Centered Editorial Text Floating inside the Open Half-Concave Cream Sky */}
      <div
        ref={textRef}
        className="relative z-10 mx-auto flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] w-full max-w-[440px] flex-col items-center justify-between px-10 pt-[clamp(112px,17dvh,152px)] pb-6 text-center will-change-transform"
      >
        <div className="my-auto pb-[clamp(150px,22dvh,205px)]">
          <p className="text-[11px] font-medium tracking-[0.22em] text-[#6A1B29] uppercase sm:text-xs">
            {invocation.mantraTitle}
          </p>

          <p className="mx-auto mt-3.5 max-w-[250px] text-sm leading-relaxed text-[#473337] sm:max-w-[290px] sm:text-base">
            {couple.invitationLead}
          </p>

          <h1 className="mt-4 font-script text-[clamp(3rem,12vw,4.75rem)] leading-[1.03] text-[#6A1B29]">
            <span className="block">{couple.firstName1}</span>
            <span className="my-0.5 block text-2xl text-[#B88B3A] sm:text-3xl">&amp;</span>
            <span className="block">{couple.firstName2}</span>
          </h1>

          <p className="mt-4 text-xs tracking-[0.16em] text-[#5C474B] uppercase">
            {couple.dateSummary}
            <span aria-hidden="true" className="mx-2 text-[#B88B3A]">
              ·
            </span>
            {couple.city}
          </p>
        </div>

        {/* Scroll Down Anchor Sitting Cleanly in the Open Courtyard Passage at Bottom Center */}
        <a
          href="#families"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('families')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-lg bg-[#FAF5EA]/75 px-4 py-1 text-[11px] font-medium tracking-[0.2em] text-[#4A111B] uppercase backdrop-blur-[1px] transition-colors hover:text-[#6A1B29] focus-visible:outline-2 focus-visible:outline-[#6A1B29]"
        >
          <span>Scroll Down</span>
          <ChevronDown className="h-4 w-4 text-[#6A1B29]" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
