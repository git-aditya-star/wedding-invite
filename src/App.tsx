import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import Snap from 'lenis/snap';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { weddingConfig } from './config/wedding';
import { PalaceDoorReveal } from './components/PalaceDoorReveal';
import { HeroScene } from './components/HeroScene';
import { FamiliesScene } from './components/FamiliesScene';
import { EventScene } from './components/EventScene';
import { FamilyFooter } from './components/FamilyFooter';
import { AudioControlBar } from './components/AudioControlBar';
import { audioEngine } from './utils/audioEngine';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load Three.js petal overlay ONLY after the opening doors are tapped
const PetalCanvas = lazy(() => import('./components/PetalCanvas'));

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Prevent background scrolling while the opening palace doors are closed
  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.overflow = isOpened ? '' : 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [isOpened]);

  // Sync Lenis smooth scroll + page-by-page snapping with GSAP ScrollTrigger
  useEffect(() => {
    if (!isOpened) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isCoarsePointer =
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: coarse)').matches;

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: !isCoarsePointer,
      touchMultiplier: 1.3,
    });

    lenis.on('scroll', ScrollTrigger.update);

    // On desktop mouse/trackpad, snap one full page per scroll gesture;
    // on touch phones, native CSS scroll-snap-type: y mandatory handles crisp native snapping.
    let snap: Snap | null = null;
    if (!isCoarsePointer) {
      snap = new Snap(lenis, {
        type: 'lock',
        debounce: 45,
        duration: 0.78,
      });
      const pages = Array.from(
        document.querySelectorAll<HTMLElement>('[data-snap-page]'),
      );
      if (pages.length > 0) {
        snap.addElements(pages, { align: 'start' });
      }
    }

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      snap?.destroy();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isOpened]);

  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    audioEngine.start(weddingConfig.music.defaultTrackId);
    setIsPlaying(true);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.start(weddingConfig.music.defaultTrackId);
      setIsPlaying(true);
    }
  };

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIsOpened(false);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF5EA] text-[#2E1D20]">
      {/* Opening 3D Close-Up Palace Doors */}
      <PalaceDoorReveal isOpen={isOpened} onOpen={handleOpenInvitation} />

      {/* Three.js drifting rose & jasmine petals reacting to scroll momentum */}
      {isOpened && (
        <Suspense fallback={null}>
          <PetalCanvas />
        </Suspense>
      )}

      {/* Main Scrollable Watercolor Invitation */}
      <main className="relative z-10">
        <HeroScene />
        <FamiliesScene />

        <div id="events">
          {weddingConfig.events.map((event, index) => (
            <EventScene key={event.id} event={event} index={index} />
          ))}
        </div>
      </main>

      <FamilyFooter onReplayDoors={handleReplayDoors} />

      <AudioControlBar
        visible={isOpened}
        isPlaying={isPlaying}
        onTogglePlay={handleTogglePlay}
      />
    </div>
  );
}
