import { useState } from "react";
import m1url from "@/assets/memories/m1.jpg?url";
import m2url from "@/assets/memories/m2.jpg?url";
import m3url from "@/assets/memories/m3.jpg?url";
import m4url from "@/assets/memories/m4.jpg?url";
import m5url from "@/assets/memories/m5.jpg?url";
import m6url from "@/assets/memories/m6.jpg?url";

const m1 = { url: m1url };
const m2 = { url: m2url };
const m3 = { url: m3url };
const m4 = { url: m4url };
const m5 = { url: m5url };
const m6 = { url: m6url };

type Memory = {
  id: number;
  title: string;
  subtitle: string;
  caption: string;
  image: string;
  gradient: string;
};

const memories: Memory[] = [
  {
    id: 1,
    title: "Graceful You",
    subtitle: "Sunlit Afternoon",
    caption: "Sitting under the palm, lost in your own little world — pure elegance.",
    image: m1.url,
    gradient: "from-indigo-900 via-purple-800 to-pink-700",
  },
  {
    id: 2,
    title: "Cafe Glow",
    subtitle: "Soft Smiles",
    caption: "That cozy cafe, that warm look — a moment I keep replaying.",
    image: m2.url,
    gradient: "from-rose-900 via-pink-800 to-fuchsia-700",
  },
  {
    id: 3,
    title: "Pink Power",
    subtitle: "Street Style Queen",
    caption: "Confidence in pink — you own every street you walk on.",
    image: m3.url,
    gradient: "from-amber-700 via-rose-700 to-pink-800",
  },
  {
    id: 4,
    title: "Stripes & Sunshine",
    subtitle: "Bright Days",
    caption: "Your smile lights up the room more than any mirror behind you.",
    image: m4.url,
    gradient: "from-violet-900 via-fuchsia-800 to-pink-700",
  },
  {
    id: 5,
    title: "Pure Grace",
    subtitle: "Soft Moments",
    caption: "White suit, soft smile, golden hour — absolutely breathtaking.",
    image: m5.url,
    gradient: "from-pink-900 via-rose-700 to-red-800",
  },
  {
    id: 6,
    title: "That Smile",
    subtitle: "Forever Favorite",
    caption: "This smile is the reason my whole world feels brighter.",
    image: m6.url,
    gradient: "from-fuchsia-900 via-pink-800 to-rose-700",
  },
];


export function Memories() {
  const [active, setActive] = useState<number>(2);
  const [expanded, setExpanded] = useState<Memory | null>(null);

  const offset = (i: number) => i - active;

  return (
    <section id="memories" className="relative z-10 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/40 bg-card/50 px-4 py-1.5 text-xs uppercase tracking-widest text-primary backdrop-blur">
          <span>💖</span> Happy Birthday <span>💖</span>
        </div>
        <h2 className="text-neon font-display mb-16 text-5xl sm:text-7xl animate-flicker">
          Cute Memories
        </h2>

        {/* Carousel */}
        <div className="relative mx-auto flex h-[440px] items-center justify-center sm:h-[520px]">
          {memories.map((m, i) => {
            const o = offset(i);
            const abs = Math.abs(o);
            if (abs > 2) return null;
            const isActive = o === 0;
            return (
              <button
                key={m.id}
                onClick={() => (isActive ? setExpanded(m) : setActive(i))}
                className="absolute h-[380px] w-[240px] overflow-hidden rounded-2xl transition-all duration-500 ease-out sm:h-[460px] sm:w-[290px]"
                style={{
                  transform: `translateX(${o * 180}px) scale(${isActive ? 1.05 : 0.82 - abs * 0.05}) rotate(${o * 4}deg)`,
                  zIndex: 10 - abs,
                  opacity: abs > 1 ? 0.35 : 1,
                  boxShadow: isActive
                    ? "var(--glow-neon)"
                    : "0 10px 30px oklch(0 0 0 / 0.6)",
                  border: isActive ? "2px solid var(--neon)" : "1px solid var(--border)",
                }}
                aria-label={`${m.title} memory`}
              >
                <div className="relative flex h-full w-full flex-col justify-end p-5 text-left">
                  <img
                    src={m.image}
                    alt={m.title}
                    className="absolute inset-0 h-full w-full object-cover"
                    loading="lazy"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${m.gradient} opacity-40 mix-blend-multiply`} />
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="relative">
                    <p className="font-script text-3xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-4xl">
                      {m.title}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-widest text-white/90">
                      {m.subtitle}
                    </p>
                  </div>
                </div>

              </button>
            );
          })}

          <button
            onClick={() => setActive((a) => Math.max(0, a - 1))}
            className="absolute left-2 z-20 grid h-12 w-12 place-items-center rounded-full border border-primary/50 bg-card/70 text-primary backdrop-blur transition hover:bg-primary/20"
            aria-label="Previous"
          >
            ‹
          </button>
          <button
            onClick={() => setActive((a) => Math.min(memories.length - 1, a + 1))}
            className="absolute right-2 z-20 grid h-12 w-12 place-items-center rounded-full border border-primary/50 bg-card/70 text-primary backdrop-blur transition hover:bg-primary/20"
            aria-label="Next"
          >
            ›
          </button>
        </div>

        <p className="mt-8 text-sm text-muted-foreground">Tap the center card to open</p>
      </div>

      {/* Expanded modal */}
      {expanded && (
        <div
          onClick={() => setExpanded(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/85 p-4 backdrop-blur-md animate-fade-in-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="neon-border relative w-full max-w-lg overflow-hidden rounded-3xl bg-card"
          >
            <div className={`relative flex h-72 items-center justify-center bg-gradient-to-br ${expanded.gradient}`}>
              <img src={expanded.image} alt={expanded.title} className="h-full w-full object-cover" />
            </div>

            <div className="p-8 text-center">
              <p className="font-script text-neon-pink text-5xl">{expanded.title}</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                {expanded.subtitle}
              </p>
              <p className="mt-5 text-base text-foreground/90">{expanded.caption}</p>
              <button
                onClick={() => setExpanded(null)}
                className="mt-6 rounded-full border border-primary/50 px-6 py-2 text-sm text-primary transition hover:bg-primary/20"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
