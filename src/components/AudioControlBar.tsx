import { AudioLines, Play } from 'lucide-react';

interface AudioControlBarProps {
  visible: boolean;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export function AudioControlBar({
  visible,
  isPlaying,
  onTogglePlay,
}: AudioControlBarProps) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        aria-pressed={isPlaying}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D6A857]/65 bg-[#6A1B29] text-[#FAF5EA] shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6A1B29]"
      >
        {isPlaying ? (
          <AudioLines className="h-5 w-5 text-[#FAF5EA]" aria-hidden="true" />
        ) : (
          <Play className="h-5 w-5 translate-x-0.5 text-[#FAF5EA]" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
