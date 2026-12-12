import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { weddingConfig } from '../config/wedding';

interface PalaceDoorRevealProps {
  isOpen: boolean;
  onOpen: () => void;
}

export function PalaceDoorReveal({ isOpen, onOpen }: PalaceDoorRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const lightBloomRef = useRef<HTMLDivElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isHidden, setIsHidden] = useState(isOpen);

  // Reset doors when replayed
  useEffect(() => {
    if (!isOpen) {
      setIsHidden(false);
      setIsAnimating(false);
      if (containerRef.current) {
        gsap.set(containerRef.current, { opacity: 1, scale: 1 });
      }
      if (leftDoorRef.current) {
        gsap.set(leftDoorRef.current, { rotateY: 0 });
      }
      if (rightDoorRef.current) {
        gsap.set(rightDoorRef.current, { rotateY: 0 });
      }
      if (ctaWrapRef.current) {
        gsap.set(ctaWrapRef.current, { opacity: 1, scale: 1, y: 0 });
      }
      if (lightBloomRef.current) {
        gsap.set(lightBloomRef.current, { opacity: 0, scaleX: 0.1 });
      }
    }
  }, [isOpen]);

  const handleTriggerOpen = () => {
    if (isAnimating || isHidden) return;
    setIsAnimating(true);

    // Start music cleanly inside user click gesture
    onOpen();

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

    const tl = gsap.timeline({
      onComplete: () => {
        setIsHidden(true);
      },
    });

    tl.to(
      ctaWrapRef.current,
      {
        opacity: 0,
        scale: 0.92,
        duration: 0.35,
        ease: 'power2.in',
      },
      0,
    )
      .to(
        lightBloomRef.current,
        {
          opacity: 1,
          scaleX: 1,
          duration: 1.15,
          ease: 'power2.out',
        },
        0.15,
      )
      .to(
        leftDoorRef.current,
        {
          rotateY: -104,
          duration: 1.45,
          ease: 'power3.inOut',
        },
        0.18,
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: 104,
          duration: 1.45,
          ease: 'power3.inOut',
        },
        0.18,
      )
      .to(
        containerRef.current,
        {
          scale: 1.12,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.inOut',
        },
        1.1,
      );
  };

  if (isHidden) return null;

  const { openingDoors } = weddingConfig.assets;

  return (
    <div
      ref={containerRef}
      role="dialog"
      aria-modal="true"
      aria-label="Royal palace doors — tap Open Invitation to enter"
      className="fixed inset-0 z-50 overflow-hidden bg-[#1D120D] door-stage select-none"
    >
      {/* Sunlit palace hall light spilling through as the doors part */}
      <div
        ref={lightBloomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 bg-[radial-gradient(ellipse_at_center,_rgba(250,246,240,0.98)_0%,_rgba(239,230,216,0.85)_42%,_rgba(29,18,13,0.4)_85%)]"
      />

      {/* Left Carved Teakwood & Brass Palace Door */}
      <div
        ref={leftDoorRef}
        onClick={handleTriggerOpen}
        style={{ transformOrigin: 'left center' }}
        className="door-leaf absolute inset-y-0 left-0 w-1/2 overflow-hidden cursor-pointer shadow-[16px_0_40px_rgba(0,0,0,0.75)]"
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
        {/* Carved inner brass seam edge */}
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
        className="door-leaf absolute inset-y-0 right-0 w-1/2 overflow-hidden cursor-pointer shadow-[-16px_0_40px_rgba(0,0,0,0.75)]"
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
        {/* Carved inner brass seam edge */}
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
        <p className="rounded-md bg-[#1D120D]/65 px-4 py-1.5 font-display text-[11px] tracking-[0.22em] text-[#E2BA74] backdrop-blur-xs">
          {weddingConfig.invocation.mantraTitle}
        </p>

        <div className="pointer-events-auto flex flex-col items-center text-center">
          <button
            type="button"
            onClick={handleTriggerOpen}
            disabled={isAnimating}
            className="inline-flex min-h-[52px] items-center justify-center rounded-lg border-2 border-[#E2BA74]/85 bg-[#6A1B29]/95 px-9 py-3.5 font-display text-sm font-semibold tracking-[0.16em] text-[#FAF6F0] shadow-[0_12px_35px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:bg-[#7D2232] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E2BA74] cursor-pointer"
          >
            {isAnimating ? 'Opening Doors…' : 'Open Invitation'}
          </button>
          <p className="mt-3 rounded bg-[#1D120D]/60 px-3 py-1 text-xs text-[#FAF6F0]/90">
            Tap doors to enter with music
          </p>
        </div>
      </div>
    </div>
  );
}
