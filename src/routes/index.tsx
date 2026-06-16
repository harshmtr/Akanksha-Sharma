import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HeartParticles } from "@/components/HeartParticles";
import { Memories } from "@/components/Memories";
import { Surprise } from "@/components/Surprise";
import { MusicToggle } from "@/components/MusicToggle";
import { SplashScreen } from "@/components/SplashScreen";
import cutieGifUrl from "@/assets/tenor.gif?url";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy Birthday — A Special Surprise For You" },
      {
        name: "description",
        content: "A neon-lit birthday surprise filled with love, messages, and cute memories made just for you.",
      },
      { property: "og:title", content: "Happy Birthday — A Special Surprise" },
      {
        property: "og:description",
        content: "A neon birthday surprise with messages and cute memories.",
      },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Great+Vibes&family=Pacifico&family=Poppins:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  component: Index,
});

function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-24 text-center">
      <p className="mb-6 text-xs uppercase tracking-[0.4em] text-primary/90 sm:text-sm animate-fade-in-up">
        ✦ A Special Day For A Special Person ✦
      </p>

      <h1
        className="text-neon font-script text-[3.5rem] leading-none sm:text-8xl md:text-9xl animate-flicker"
        style={{ animationDelay: "0.2s" }}
      >
        Happy Birthday
      </h1>

      <p
        className="mt-8 max-w-xl text-base text-foreground/85 sm:text-lg animate-fade-in-up"
        style={{ animationDelay: "0.5s" }}
      >
        To Someone Who Makes Every Moment Beautiful 💖
      </p>

      <button
        onClick={() => scrollTo("message")}
        className="mt-12 animate-pulse-glow group inline-flex items-center gap-3 rounded-full border-2 border-primary bg-card/40 px-8 py-4 text-sm font-medium uppercase tracking-widest text-foreground backdrop-blur transition hover:bg-primary/20 sm:text-base"
        style={{ animation: "fade-in-up 0.8s ease-out 0.8s both, pulse-glow 2.5s ease-in-out 1.6s infinite" }}
      >
        Click to Start Surprise
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </button>

      <div className="pointer-events-none absolute bottom-10 left-6 text-5xl opacity-50 sm:text-7xl">
        👫
      </div>
      <div
        className="pointer-events-none absolute bottom-10 right-6 text-5xl opacity-60 sm:text-7xl"
        style={{ filter: "drop-shadow(0 0 12px var(--neon))" }}
      >
        🎁
      </div>
    </section>
  );
}

function Message() {
  const notes = [
    "You are my favorite part of life.",
    "Every moment with you feels like magic.",
    "Happy Birthday my Friend",
  ];

  return (
    <section id="message" className="relative z-10 px-4 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <h2 className="text-neon font-script text-5xl sm:text-7xl animate-flicker">
            A Message For You
          </h2>
          <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-primary">
            💖 Straight From My Heart 💖
          </p>
        </div>

        <div className="neon-border mt-12 grid gap-8 rounded-3xl bg-card/50 p-6 backdrop-blur sm:p-10 md:grid-cols-[280px_1fr] md:gap-12">
          {/* Card */}
          <div className="neon-border mx-auto flex h-72 w-full max-w-[260px] flex-col items-center justify-between overflow-hidden rounded-2xl bg-gradient-to-b from-pink-900/40 to-fuchsia-900/40 p-4 text-center">
            <div>
              <p className="font-script text-sm text-primary">For My</p>
              <p className="font-script text-neon-pink text-4xl leading-tight">Cutie</p>
            </div>
            <img
              src={cutieGifUrl}
              alt="Happy Birthday dancing cat"
              className="h-40 w-40 rounded-xl object-cover shadow-[var(--glow-soft)]"
            />
            <button
              className="grid h-10 w-10 place-items-center rounded-full bg-primary text-primary-foreground shadow-[var(--glow-soft)] transition hover:scale-110"
              aria-label="Play message"
            >
              ▶
            </button>
          </div>

          {/* Notes */}
          <ul className="flex flex-col justify-center gap-5">
            {notes.map((n, i) => (
              <li
                key={i}
                className="flex items-start gap-3 rounded-xl border border-border bg-background/40 px-5 py-4 text-left text-base sm:text-lg"
                style={{ animation: `fade-in-up 0.6s ease-out ${i * 0.15}s both` }}
              >
                <span className="mt-1 text-primary">💖</span>
                <span className="font-script text-2xl text-foreground/95 sm:text-3xl">{n}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 text-center">
          <button
            onClick={() =>
              document.getElementById("surprise")?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-card/60 px-6 py-2 text-xs uppercase tracking-widest text-primary backdrop-blur transition hover:bg-primary/20"
          >
            You Mean The World To Me →
          </button>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/50 px-4 py-10 text-center text-sm text-muted-foreground">
      <p className="font-script text-2xl text-primary">Made with love, just for you 💕</p>
    </footer>
  );
}

function Index() {
  const [entered, setEntered] = useState(false);

  return (
    <main className="relative min-h-screen">
      {!entered && <SplashScreen onEnter={() => setEntered(true)} />}
      <HeartParticles count={28} />
      <div className="relative z-10">
        <header className="fixed left-4 top-4 z-30">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/50 bg-card/70 px-4 py-1.5 text-xs uppercase tracking-widest text-primary backdrop-blur">
            💖 Happy Birthday
          </span>
        </header>
        <MusicToggle autoStart={entered} />
        <Hero />
        <Message />
        <Surprise />
        <Memories />
        <Footer />
      </div>
    </main>
  );
}
