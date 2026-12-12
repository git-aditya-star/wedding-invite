import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from '../config/wedding';
import { CountdownStrip } from './CountdownStrip';

gsap.registerPlugin(ScrollTrigger);

export function FamiliesScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const coupleRef = useRef<HTMLDivElement>(null);
  const [coupleError, setCoupleError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: 3, scale: 1.02 },
          {
            yPercent: -3,
            scale: 1.0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        );
      }

      if (copyRef.current) {
        gsap.fromTo(
          copyRef.current,
          { opacity: 0.3, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: copyRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }

      if (coupleRef.current) {
        gsap.fromTo(
          coupleRef.current,
          { scale: 0.94, opacity: 0.4 },
          {
            scale: 1.0,
            opacity: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: coupleRef.current,
              start: 'top 85%',
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { couple, assets } = weddingConfig;

  return (
    <>
      {/* Seamless Watercolor Section 2: The Families */}
      <section
        ref={sectionRef}
        id="families"
        data-snap-page
        className="snap-page relative flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] items-center justify-center overflow-hidden bg-[#FAF5EA] text-[#2E1D20]"
      >
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 mx-auto max-w-[460px] will-change-transform"
        >
          <img
            src={assets.familiesWatercolor.src540}
            srcSet={`${assets.familiesWatercolor.src540} 540w, ${assets.familiesWatercolor.src900} 900w`}
            sizes="(max-width: 460px) 100vw, 460px"
            alt={assets.familiesWatercolor.alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center md:watercolor-feather"
          />
        </div>

        <div
          ref={copyRef}
          className="relative z-10 mx-auto flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] w-full max-w-[440px] flex-col items-center justify-between px-6 pt-8 pb-20 text-center will-change-transform"
        >
          {/* Frosted Glass Title Plate cleanly clear of top florals and pavilion */}
          <div className="rounded-xl border border-[#B88B3A]/45 bg-[#FAF5EA]/38 px-6 py-2 shadow-[0_8px_24px_rgba(46,29,32,0.08)] ring-1 ring-inset ring-white/45 backdrop-blur-md">
            <h2 className="text-base font-medium tracking-[0.22em] text-[#6A1B29] uppercase sm:text-lg">
              The Families
            </h2>
          </div>

          {/* Translucent Frosted Glass Arched Card letting the watercolor show through */}
          <div className="mt-44 w-full max-w-[360px] rounded-t-[140px] rounded-b-2xl border border-[#B88B3A]/45 bg-[#FAF5EA]/32 px-6 pt-10 pb-8 shadow-[0_16px_40px_rgba(46,29,32,0.10)] ring-1 ring-inset ring-white/50 backdrop-blur-md sm:mt-52">
            <div className="space-y-1.5">
              <p className="font-script text-3xl text-[#6A1B29] sm:text-4xl">
                {couple.groomLine}
              </p>
              <p className="text-xs font-medium leading-snug text-[#2E1D20] sm:text-sm">
                {couple.groomParents}
              </p>
            </div>

            <div className="my-5 flex items-center justify-center gap-3">
              <span aria-hidden="true" className="h-px w-12 bg-[#B88B3A]/60" />
              <span className="font-script text-2xl text-[#B88B3A]">&amp;</span>
              <span aria-hidden="true" className="h-px w-12 bg-[#B88B3A]/60" />
            </div>

            <div className="space-y-1.5">
              <p className="font-script text-3xl text-[#6A1B29] sm:text-4xl">
                {couple.brideLine}
              </p>
              <p className="text-xs font-medium leading-snug text-[#2E1D20] sm:text-sm">
                {couple.brideParents}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seamless Editorial Vignette: Illustrated Couple + Countdown */}
      <section
        id="save-the-dates"
        data-snap-page
        className="snap-page relative flex min-h-[100dvh] flex-col items-center justify-center bg-[#FAF5EA] px-6 py-10 text-center text-[#2E1D20] sm:py-14"
      >
        <div
          ref={coupleRef}
          className="mx-auto max-w-[460px] will-change-transform"
        >
          <p className="text-xs tracking-[0.2em] text-[#6A1B29] uppercase">
            Save the Dates
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#473337] sm:text-base">
            {couple.invitationBody}
          </p>

          <div className="my-6">
            <CountdownStrip />
          </div>

          {!coupleError && (
            <div className="relative mx-auto aspect-[9/14] w-full max-w-[min(64vw,265px)] overflow-hidden rounded-t-[135px] rounded-b-xl border border-[#B88B3A]/45 bg-[#F4EAD8] shadow-[0_14px_38px_rgba(46,29,32,0.12)]">
              <img
                src={assets.couplePortrait.src540}
                srcSet={`${assets.couplePortrait.src540} 540w, ${assets.couplePortrait.src900} 900w`}
                sizes="(max-width: 640px) 64vw, 265px"
                alt={assets.couplePortrait.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setCoupleError(true)}
                className="h-full w-full object-cover object-top"
              />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
