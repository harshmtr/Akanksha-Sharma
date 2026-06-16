import { useState, useEffect } from "react";

const PASSCODE = "17062026";

interface SplashScreenProps {
  onEnter: () => void;
}

export function SplashScreen({ onEnter }: SplashScreenProps) {
  const [input, setInput] = useState("");
  const [shake, setShake] = useState(false);
  const [success, setSuccess] = useState(false);
  const [leaving, setLeaving] = useState(false);

  const press = (digit: string) => {
    if (input.length >= PASSCODE.length) return;
    setInput((prev) => prev + digit);
  };

  const del = () => setInput((prev) => prev.slice(0, -1));

  useEffect(() => {
    if (input.length === PASSCODE.length) {
      if (input === PASSCODE) {
        setSuccess(true);
        setTimeout(() => {
          setLeaving(true);
          setTimeout(onEnter, 700);
        }, 600);
      } else {
        setShake(true);
        setTimeout(() => {
          setShake(false);
          setInput("");
        }, 600);
      }
    }
  }, [input, onEnter]);

  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"];

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-4"
      style={{
        background:
          "radial-gradient(ellipse 90% 70% at 50% 40%, oklch(0.20 0.14 250 / 0.98) 0%, oklch(0.06 0.04 250) 100%)",
        opacity: leaving ? 0 : 1,
        transition: "opacity 0.7s ease",
        pointerEvents: leaving ? "none" : "auto",
      }}
    >
      {/* Floating particles */}
      {["top-8 left-10", "top-16 right-14", "bottom-20 left-16", "bottom-8 right-12"].map((pos, i) => (
        <span
          key={i}
          className={`pointer-events-none absolute ${pos} text-2xl opacity-30`}
          style={{ animation: `pulse-glow ${1.8 + i * 0.3}s ease-in-out infinite` }}
        >
          💖
        </span>
      ))}

      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <p className="mb-2 text-xs uppercase tracking-[0.4em] text-primary/70">
            ✦ Private Surprise ✦
          </p>
          <h1
            className="font-script text-neon"
            style={{ fontSize: "clamp(2.5rem, 10vw, 4.5rem)", textShadow: "var(--glow-neon)" }}
          >
            Enter Passcode
          </h1>
          <p className="mt-2 text-xs text-muted-foreground">
            Hint: it's a special date 🗓️
          </p>
        </div>

        {/* Code dots */}
        <div
          className="mb-8 flex justify-center gap-3"
          style={{ animation: shake ? "shake 0.5s ease" : undefined }}
        >
          {Array.from({ length: PASSCODE.length }).map((_, i) => {
            const filled = i < input.length;
            const correct = success;
            return (
              <div
                key={i}
                className="flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold transition-all duration-200"
                style={{
                  border: correct
                    ? "2px solid oklch(0.7 0.22 150)"
                    : filled
                    ? "2px solid var(--neon)"
                    : "2px solid oklch(0.5 0.18 220 / 0.4)",
                  background: correct
                    ? "oklch(0.7 0.22 150 / 0.15)"
                    : filled
                    ? "oklch(0.85 0.2 210 / 0.15)"
                    : "oklch(0.15 0.08 250 / 0.5)",
                  boxShadow: filled && !correct ? "0 0 8px oklch(0.85 0.22 210 / 0.5)" : correct ? "0 0 8px oklch(0.7 0.22 150 / 0.6)" : undefined,
                  color: correct ? "oklch(0.7 0.22 150)" : "var(--neon)",
                }}
              >
                {filled ? (correct ? "✓" : "●") : ""}
              </div>
            );
          })}
        </div>

        {/* Keypad */}
        <div className="grid grid-cols-3 gap-3">
          {keys.map((k) => {
            const isSpecial = k === "*" || k === "#";
            return (
              <button
                key={k}
                onClick={() => !isSpecial && press(k)}
                disabled={isSpecial || success}
                className="group relative flex h-14 items-center justify-center rounded-2xl text-xl font-semibold transition-all duration-150 active:scale-95 disabled:opacity-30"
                style={{
                  background: isSpecial
                    ? "transparent"
                    : "oklch(0.2 0.1 240 / 0.7)",
                  border: isSpecial ? "none" : "1px solid oklch(0.5 0.18 220 / 0.35)",
                  color: "var(--neon)",
                  backdropFilter: "blur(8px)",
                  boxShadow: isSpecial ? undefined : "inset 0 1px 0 oklch(0.85 0.2 210 / 0.1)",
                }}
                onMouseEnter={(e) => {
                  if (!isSpecial) {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      "0 0 12px oklch(0.85 0.22 210 / 0.4), inset 0 1px 0 oklch(0.85 0.2 210 / 0.15)";
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.28 0.14 230 / 0.8)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSpecial) {
                    (e.currentTarget as HTMLButtonElement).style.boxShadow =
                      "inset 0 1px 0 oklch(0.85 0.2 210 / 0.1)";
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "oklch(0.2 0.1 240 / 0.7)";
                  }
                }}
              >
                {k}
              </button>
            );
          })}
        </div>

        {/* Delete button */}
        <button
          onClick={del}
          disabled={input.length === 0 || success}
          className="mt-4 w-full rounded-2xl py-3 text-sm uppercase tracking-widest text-muted-foreground transition hover:text-primary disabled:opacity-30"
        >
          ⌫ Delete
        </button>
      </div>

      {/* Shake keyframes */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%       { transform: translateX(-8px); }
          40%       { transform: translateX(8px); }
          60%       { transform: translateX(-6px); }
          80%       { transform: translateX(6px); }
        }
      `}</style>
    </div>
  );
}
