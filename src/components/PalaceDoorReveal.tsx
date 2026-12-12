import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingConfig } from '../config/wedding';

interface PalaceDoorRevealProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function PalaceDoorReveal({ isOpen, onOpen }: PalaceDoorRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const courtyardWrapRef = useRef<HTMLDivElement>(null);
  const courtyardImgRef = useRef<HTMLImageElement>(null);
  const courtyardVideoRef = useRef<HTMLVideoElement>(null);
  const creamVeilRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const lightBloomRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHidden, setIsHidden] = useState(isOpen);

  const {
    openingDoors,
    courtyardEntry,
    courtyardVideoSrc,
    courtyardPoster,
  } = weddingConfig.assets;

  // Reset doors & courtyard stage cleanly when replayed
  useEffect(() => {
    if (!isOpen) {
      setIsHidden(false);
      setIsAnimating(false);
      if (containerRef.current) {
        gsap.set(containerRef.current, { opacity: 1 });
      }
      if (courtyardWrapRef.current) {
        gsap.set(courtyardWrapRef.current, { opacity: 1 });
      }
      if (courtyardImgRef.current) {
        gsap.set(courtyardImgRef.current, { scale: 1.0, yPercent: 0 });
      }
      if (courtyardVideoRef.current) {
        courtyardVideoRef.current.pause();
        courtyardVideoRef.current.currentTime = 0;
      }
      if (creamVeilRef.current) {
        gsap.set(creamVeilRef.current, { opacity: 0 });
      }
      if (leftDoorRef.current) {
        gsap.set(leftDoorRef.current, { rotateY: 0, opacity: 1 });
      }
      if (rightDoorRef.current) {
        gsap.set(rightDoorRef.current, { rotateY: 0, opacity: 1 });
      }
      if (ctaWrapRef.current) {
        gsap.set(ctaWrapRef.current, { opacity: 1, scale: 1 });
      }
      if (lightBloomRef.current) {
        gsap.set(lightBloomRef.current, { opacity: 0 });
      }
    }
  }, [isOpen]);

  const handleTriggerOpen = () => {
    if (isAnimating || isHidden) return;
    setIsAnimating(true);

    // Start music cleanly inside user click gesture
    onOpen();

    // If a walk-in MP4 video clip is configured, start muted inline playback inside the tap gesture
    if (courtyardVideoSrc && courtyardVideoRef.current) {
      courtyardVideoRef.current.currentTime = 0;
      void courtyardVideoRef.current.play().catch(() => {
        // Fallback smoothly to poster if autoplay is blocked
      });
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out',
        onComplete: () => setIsHidden(true),
      });
      return;
    }

    const holdSeconds = courtyardVideoSrc ? 2.05 : 1.75;

    const tl = gsap.timeline({
      onComplete: () => {
        if (courtyardVideoRef.current) {
          courtyardVideoRef.current.pause();
        }
        setIsHidden(true);
      },
    });

    // Act 1 -> 2: CTA fades, heavy doors swing open revealing the palace courtyard walk-in
    tl.to(
      ctaWrapRef.current,
      {
        opacity: 0,
        scale: 0.94,
        duration: 0.3,
        ease: 'power2.in',
      },
      0,
    )
      .to(
        lightBloomRef.current,
        {
          opacity: 0.65,
          duration: 0.65,
          ease: 'power2.out',
        },
        0.15,
      )
      .to(
        lightBloomRef.current,
        {
          opacity: 0,
          duration: 0.65,
          ease: 'power1.out',
        },
        0.8,
      )
      .to(
        leftDoorRef.current,
        {
          rotateY: -106,
          duration: 1.25,
          ease: 'power3.inOut',
        },
        0.14,
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 106,
          duration: 1.25,
          ease: 'power3.inOut',
        },
        0.14,
      )
      .to(
        [leftDoorRef.current, rightDoorRef.current],
        {
          opacity: 0,
          duration: 0.35,
          ease: 'power1.out',
        },
        1.05,
      );

    if (!courtyardVideoSrc && courtyardImgRef.current) {
      tl.fromTo(
        courtyardImgRef.current,
        { scale: 1.0, yPercent: 0 },
        {
          scale: 1.07,
          yPercent: -0.8,
          duration: 2.1,
          ease: 'power1.out',
        },
        0.2,
      );
    }

    // Act 2 -> 3: Dissolve smoothly through warm cream sunlight onto HeroScene
    tl.to(
      creamVeilRef.current,
      {
        opacity: 1,
        duration: 0.55,
        ease: 'power2.inOut',
      },
      holdSeconds,
    ).to(
      containerRef.current,
      {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out',
      },
      holdSeconds + 0.48,
    );
  };

  if (isHidden) return null;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Royal palace doors — tap Open Invitation to enter"
      className="fixed inset-0 z-50 overflow-hidden bg-[#FAF5EA] door-stage select-none"
    >
      {/* Palace Grounds Courtyard (plays real walk-in MP4 video with poster fallback) */}
      <div
        ref={courtyardWrapRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden bg-[#FAF5EA]"
      >
        {courtyardVideoSrc ? (
          <video
            ref={courtyardVideoRef}
            src={courtyardVideoSrc}
            poster={courtyardPoster || courtyardEntry.src540}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full max-w-[540px] object-cover object-center md:watercolor-feather"
          />
        ) : (
          <img
            ref={courtyardImgRef}
            src={courtyardEntry.src540}
            srcSet={`${courtyardEntry.src540} 540w, ${courtyardEntry.src900} 900w`}
            sizes="(max-width: 540px) 100vw, 540px"
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full max-w-[540px] object-cover object-center md:watercolor-feather will-change-transform"
          />
        )}
      </div>

      {/* Golden morning light spilling through as the doors unseal */}
      <div
        ref={lightBloomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,248,232,0.88)_0%,_rgba(244,225,186,0.45)_45%,_transparent_80%)]"
      />

      {/* Warm cotton-ivory sunlight veil for seamless dissolve onto Hero page */}
      <div
        ref={creamVeilRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#FAF5EA] opacity-0"
      />

      {/* Left Carved Teakwood & Brass Palace Door */}
      <div
        ref={leftDoorRef}
        onClick={handleTriggerOpen}
        style={{ transformOrigin: 'left center' }}
        className="door-leaf absolute inset-y-0 left-0 w-1/2 overflow-hidden cursor-pointer shadow-[16px_0_40px_rgba(0,0,0,0.65)]"
      >
        <img
          src={openingDoors.src540}
          srcSet={`${openingDoors.src540} 540w, ${openingDoors.src900} 900w`}
          sizes="(max-width: 768px) 100vw, 560px"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-[200%] max-w-none object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[3px] bg-gradient-to-b from-[#C69749]/45 via-[#E2BA74]/85 to-[#C69749]/45"
        />
      </div>

      {/* Right Carved Teakwood & Brass Palace Door */}
      <div
        ref={rightDoorRef}
        onClick={handleTriggerOpen}
        style={{ transformOrigin: 'right center' }}
        className="door-leaf absolute inset-y-0 right-0 w-1/2 overflow-hidden cursor-pointer shadow-[-16px_0_40px_rgba(0,0,0,0.65)]"
      >
        <img
          src={openingDoors.src540}
          srcSet={`${openingDoors.src540} 540w, ${openingDoors.src900} 900w`}
          sizes="(max-width: 768px) 100vw, 560px"
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-[200%] max-w-none -translate-x-1/2 object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[3px] bg-gradient-to-b from-[#C69749]/45 via-[#E2BA74]/85 to-[#C69749]/45"
        />
      </div>

      {/* Minimal Floating Invocation + Open Invitation Button directly on the Doors */}
      <div
        ref={ctaWrapRef}
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between px-6 py-10 sm:py-12"
      >
        <p className="rounded-md bg-[#1D120D]/65 px-4 py-1.5 text-[11px] font-medium tracking-[0.22em] text-[#E2BA74] uppercase backdrop-blur-xs">
          {weddingConfig.invocation.mantraTitle}
        </p>

        <div className="pointer-events-auto flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleTriggerOpen}
            disabled={isAnimating}
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#E2BA74]/85 bg-[#6A1B29]/95 px-9 py-3.5 text-sm font-semibold tracking-[0.16em] text-[#FAF6F0] uppercase shadow-[0_12px_35px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:bg-[#7D2232] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2BA74] cursor-pointer"
          >
            {isAnimating ? 'Entering Palace…' : 'Open Invitation'}
          </button>
          <p className="mt-3 rounded bg-[#1D120D]/60 px-3 py-1 text-xs text-[#FAF6F0]/90">
            Tap doors to enter with music
          </p>
        </div>
      </div>
    </div>
  );
}
