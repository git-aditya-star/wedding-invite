import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CalendarPlus, Download, MapPin } from 'lucide-react';
import { weddingConfig, type WeddingEvent } from '../config/wedding';
import { buildGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

gsap.registerPlugin(ScrollTrigger);

interface EventSceneProps {
  event: WeddingEvent;
  index: number;
}

export function EventScene({ event }: EventSceneProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const archCardRef = useRef<HTMLDivElement>(null);
  const [calendarMenuOpen, setCalendarMenuOpen] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { yPercent: 3, scale: 1.03 },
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

      if (archCardRef.current) {
        gsap.fromTo(
          archCardRef.current,
          { opacity: 0.45, y: 24, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: archCardRef.current,
              start: 'top 82%',
              once: true,
            },
          },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const googleCalendarHref = buildGoogleCalendarUrl(
    event,
    weddingConfig.couple.displayHeading,
  );

  return (
    <section
      ref={sectionRef}
      id={event.id}
      data-snap-page
      className="snap-page relative flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] items-center justify-center overflow-hidden bg-[#FAF5EA] text-[#2E1D20]"
    >
      {/* Full-Bleed Watercolor Scene (Garlands/Lanterns at top, Clean Cream center, Lake/Mandap at bottom) */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mx-auto max-w-[460px] will-change-transform"
      >
        <img
          src={event.image.src540}
          srcSet={`${event.image.src540} 540w, ${event.image.src900} 900w`}
          sizes="(max-width: 460px) 100vw, 460px"
          alt={event.image.alt}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center md:watercolor-feather"
        />
      </div>

      {/* Centered Gold-Line Arched Ceremony Card Sitting Seamlessly in the Open Cream Center */}
      <div className="relative z-10 mx-auto flex min-h-[max(100dvh,calc(min(100vw,460px)*1.74))] w-full max-w-[440px] flex-col items-center justify-center px-7 py-36 sm:py-40">
        <div
          ref={archCardRef}
          className="w-full max-w-[330px] rounded-t-[165px] rounded-b-xl border border-[#B88B3A]/60 bg-[#FAF5EA]/88 px-6 pt-12 pb-8 text-center shadow-[0_12px_36px_rgba(46,29,32,0.08)] backdrop-blur-[2px] will-change-transform"
        >
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#B88B3A] uppercase">
            {event.chapterNumber} · Ceremony
          </p>

          {/* Editorial Split Date Lockup (e.g. 11 | DEC 2026) */}
          <div className="mt-3 flex items-center justify-center gap-3">
            <span className="text-4xl font-semibold tracking-tight tabular-nums text-[#6A1B29]">
              {event.dayNumber}
            </span>
            <span className="whitespace-pre-line text-left text-[11px] font-medium leading-tight tracking-[0.16em] text-[#5C474B] uppercase">
              {event.monthYear}
            </span>
          </div>

          <h2 className="mt-2 font-script text-5xl leading-tight text-[#6A1B29]">
            {event.title}
          </h2>

          <p className="mt-1 text-xs italic text-[#5C474B]">{event.subtitle}</p>

          <p className="mt-2.5 text-[11px] font-medium tracking-[0.16em] text-[#473337] uppercase tabular-nums">
            {event.dayTimeLine}
          </p>

          {event.muhuratNote && (
            <p className="mt-1 text-xs italic text-[#6A1B29]">{event.muhuratNote}</p>
          )}

          <div aria-hidden="true" className="mx-auto my-4 h-px w-16 bg-[#B88B3A]/45" />

          <p className="text-sm font-semibold text-[#2E1D20] sm:text-base">
            {event.venueName}
          </p>
          <p className="mt-0.5 text-xs text-[#5C474B] sm:text-sm">
            {event.venueAddress}
          </p>

          {/* Primary Brushed Gold Add to Calendar + Underlined Get Directions */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setCalendarMenuOpen((prev) => !prev)}
              aria-expanded={calendarMenuOpen}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#A57A35] via-[#B88B3A] to-[#C69749] px-5 py-2.5 text-xs font-medium tracking-[0.14em] text-[#FAF5EA] uppercase shadow-md transition-opacity hover:opacity-95 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
            >
              <CalendarPlus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Add to Calendar</span>
            </button>

            {calendarMenuOpen && (
              <div className="flex w-full flex-col gap-2 pt-1 sm:flex-row">
                <a
                  href={googleCalendarHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#B88B3A]/50 bg-[#FAF5EA] px-3 py-2 text-[11px] font-medium text-[#6A1B29] transition-colors hover:bg-[#F4EAD8] whitespace-nowrap"
                >
                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Google</span>
                </a>
                <button
                  type="button"
                  onClick={() =>
                    downloadIcsFile(event, weddingConfig.couple.displayHeading)
                  }
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#B88B3A]/50 bg-[#FAF5EA] px-3 py-2 text-[11px] font-medium text-[#6A1B29] transition-colors hover:bg-[#F4EAD8] whitespace-nowrap cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Apple / .ics</span>
                </button>
              </div>
            )}

            <a
              href={event.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium tracking-[0.14em] text-[#6A1B29] uppercase underline decoration-[#B88B3A]/70 underline-offset-4 transition-colors hover:text-[#4A111B] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#6A1B29]"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Get Directions</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
