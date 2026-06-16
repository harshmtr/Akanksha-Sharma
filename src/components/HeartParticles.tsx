import { useMemo } from "react";

export function HeartParticles({ count = 30 }: { count?: number }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 8 + Math.random() * 18,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 12,
        opacity: 0.3 + Math.random() * 0.6,
      })),
    [count],
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute top-0"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            opacity: h.opacity,
            animation: `fall ${h.duration}s linear ${h.delay}s infinite`,
            color: "var(--neon)",
            textShadow: "0 0 8px var(--neon)",
          }}
        >
          ♥
        </span>
      ))}
    </div>
  );
}
