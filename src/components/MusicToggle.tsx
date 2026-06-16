import { useEffect, useRef, useState } from "react";
import dooronUrl from "@/assets/audio/dooron-dooron.mp3?url";

const TRACK_URL = dooronUrl;

interface MusicToggleProps {
  autoStart?: boolean;
}

export function MusicToggle({ autoStart = false }: MusicToggleProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const a = new Audio(TRACK_URL);
    a.loop = true;
    a.volume = 0.5;
    audioRef.current = a;

    if (autoStart) {
      a.play().then(() => setPlaying(true)).catch(() => {});
    }

    return () => {
      a.pause();
      audioRef.current = null;
    };
  }, [autoStart]);

  const toggle = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) {
      a.pause();
      setPlaying(false);
    } else {
      try {
        await a.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <button
      onClick={toggle}
      aria-label={playing ? "Pause music" : "Play music"}
      className="fixed right-4 top-4 z-40 grid h-11 w-11 place-items-center rounded-full border border-primary/60 bg-card/70 text-primary backdrop-blur transition hover:bg-primary/20"
      style={{
        boxShadow: playing ? "var(--glow-soft)" : undefined,
      }}
    >
      {playing ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M7 5v14l12-7z" />
        </svg>
      )}
    </button>
  );
}
