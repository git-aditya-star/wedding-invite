import { useEffect, useState } from 'react';
import { weddingConfig } from '../config/wedding';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownStrip() {
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    computeRemaining(weddingConfig.countdownTargetIso),
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setRemaining(computeRemaining(weddingConfig.countdownTargetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (remaining.isPast) {
    return (
      <div className="border-y border-[#C69749]/45 py-4 text-center">
        <p className="font-display text-sm tracking-[0.14em] text-[#6A1B29]">
          Celebrating in Udaipur
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: String(remaining.days).padStart(2, '0') },
    { label: 'Hrs', value: String(remaining.hours).padStart(2, '0') },
    { label: 'Min', value: String(remaining.minutes).padStart(2, '0') },
    { label: 'Sec', value: String(remaining.seconds).padStart(2, '0') },
  ];

  return (
    <div
      aria-label="Countdown to the wedding ceremony"
      className="grid grid-cols-4 divide-x divide-[#C69749]/35 border-y border-[#C69749]/45 bg-[#FAF6F0]/70 py-4"
    >
      {units.map((unit) => (
        <div key={unit.label} className="px-2 text-center">
          <p className="font-display text-2xl font-semibold tracking-tight tabular-nums text-[#6A1B29] sm:text-3xl">
            {unit.value}
          </p>
          <p className="mt-1 text-[10px] tracking-[0.14em] text-[#5C474B] uppercase sm:text-[11px]">
            {unit.label}
          </p>
        </div>
      ))}
    </div>
  );
}
