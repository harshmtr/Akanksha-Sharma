import { useState } from "react";

const surprises = [
  {
    img: "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",
    caption: "Thank you for being such a kind, supportive, and amazing friend. Your positivity and smile make every moment brighter. I hope this year brings you success, good health, and countless reasons to smile",
  },
  {
    img: "https://media.giphy.com/media/26BRBKqUiq586bRVm/giphy.gif",
    caption: "May your year be as bright and joyful as your smile ✨",
  },
  {
    img: "https://media.giphy.com/media/3oEjI5VtIhHvK37WYo/giphy.gif",
    caption: "Sending you the biggest hug and a thousand little wishes 💖",
  },
];

export function Surprise() {
  const [i, setI] = useState(0);
  const s = surprises[i];

  return (
    <section id="surprise" className="relative z-10 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-neon font-script text-5xl sm:text-7xl animate-flicker">
          A Little Surprise
        </h2>
        <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
          🎁 Just For You 🎁
        </p>

        <div className="neon-border mt-10 overflow-hidden rounded-3xl bg-card/60 backdrop-blur">
          <div className="relative aspect-video w-full overflow-hidden bg-background">
            <img
              key={s.img}
              src={s.img}
              alt="Birthday surprise"
              className="h-full w-full object-cover animate-fade-in-up"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-background/95 via-background/60 to-transparent p-6">
              <p className="mx-auto inline-block max-w-xl rounded-xl bg-card/80 px-5 py-3 text-sm text-foreground/95 backdrop-blur sm:text-base">
                {s.caption}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={() => {
            const next = (i + 1) % surprises.length;
            setI(next);
            if (next === 0) {
              document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" });
            }
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/50 bg-card/70 px-6 py-2 text-xs uppercase tracking-widest text-primary backdrop-blur transition hover:bg-primary/20"
        >
          💖 Next Surprise Loading →
        </button>
        <div>
          <button
            onClick={() =>
              document.getElementById("memories")?.scrollIntoView({ behavior: "smooth" })
            }
            className="mt-4 text-xs uppercase tracking-widest text-muted-foreground transition hover:text-primary"
          >
            Skip to memories ↓
          </button>
        </div>
      </div>
    </section>
  );
}
