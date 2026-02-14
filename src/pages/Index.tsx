import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";

type Screen = "proposal" | "envelope" | "letter";

const FloatingHearts = () => {
  const hearts = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 12 + Math.random() * 24,
    emoji: ["❤️", "💕", "💖", "💗", "🌹", "✨"][Math.floor(Math.random() * 6)],
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <span
          key={h.id}
          className="absolute animate-float-heart"
          style={{
            left: `${h.left}%`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            fontSize: `${h.size}px`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  );
};

const Sparkles = () => {
  const sparkles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 4,
    size: 8 + Math.random() * 16,
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className="absolute animate-sparkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            animationDelay: `${s.delay}s`,
            fontSize: `${s.size}px`,
          }}
        >
          ✨
        </span>
      ))}
    </div>
  );
};

const HeartBurst = () => {
  const bursts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    angle: (i * 30 * Math.PI) / 180,
    distance: 80 + Math.random() * 120,
  }));

  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-50">
      {bursts.map((b) => (
        <span
          key={b.id}
          className="absolute text-3xl animate-heart-burst"
          style={{
            animationDelay: `${b.id * 0.05}s`,
            transform: `translate(${Math.cos(b.angle) * b.distance}px, ${Math.sin(b.angle) * b.distance}px)`,
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
};

const LargeAnimatedHeart = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0">
      <div className="animate-large-heart-pulse text-9xl" style={{ opacity: 0.9 }}>
        ❤️
      </div>
      <div className="absolute animate-heart-glow" />
    </div>
  );
};

const RunawayNoButton = () => {
  const [pos, setPos] = useState<{ left: string; top: string } | null>(null);

  const runAway = useCallback(() => {
    const left = Math.random() * (window.innerWidth - 120);
    const top = Math.random() * (window.innerHeight - 80);
    setPos({ left: `${left}px`, top: `${top}px` });
  }, []);

  return (
    <Button
      variant="outline"
      className={`${pos ? 'fixed' : 'relative'} border-4 border-red-500 text-white bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600 text-3xl px-12 py-5 font-bold rounded-full transition-all duration-150 hover:scale-125 shadow-[0_0_30px_rgba(220,38,38,0.8)] hover:shadow-[0_0_50px_rgba(220,38,38,1)] z-40`}
      style={pos ? {
        left: pos.left,
        top: pos.top,
        transition: "left 0.15s ease-out, top 0.15s ease-out",
      } : {}}
      onMouseEnter={runAway}
      onClick={runAway}
    >
      No 😢
    </Button>
  );
};

const ProposalScreen = ({ onYes }: { onYes: () => void }) => (
  <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-8 px-4">
    <h1 className="font-romantic text-5xl sm:text-7xl md:text-8xl text-primary-foreground animate-pulse-glow text-center leading-tight">
      Anjali, Will You Be
      <br />
      My Valentine? 💕
    </h1>
    <p className="text-muted-foreground text-lg sm:text-xl font-handwritten">
      — from Deepak, with all my heart 💖
    </p>

    <div className="mt-12 flex items-center gap-6">
      <Button
        onClick={onYes}
        className="bg-primary hover:bg-primary/90 text-primary-foreground text-3xl px-16 py-8 rounded-full shadow-[0_0_30px_hsl(340_80%_55%/0.5)] hover:shadow-[0_0_50px_hsl(340_80%_55%/0.7)] transition-all duration-300 font-bold hover:scale-110 transform"
      >
        Yes! 💖
      </Button>
      <RunawayNoButton />
    </div>
  </div>
);

const EnvelopeScreen = ({ onOpen }: { onOpen: () => void }) => (
  <div className="relative z-10 flex flex-col items-center justify-center min-h-screen gap-8 px-4">
    <h2 className="font-romantic text-4xl sm:text-6xl text-primary-foreground animate-pulse-glow">
      She said Yes! 🎉
    </h2>

    <div className="animate-envelope-bounce cursor-pointer mt-4" onClick={onOpen}>
      <div className="relative w-72 h-48 sm:w-96 sm:h-64">
        <div className="absolute inset-0 bg-gradient-to-b from-[hsl(20,60%,75%)] to-[hsl(20,50%,65%)] rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.3)] border-2 border-[hsl(20,40%,55%)]" />
        <div
          className="absolute top-0 left-0 right-0 h-1/2 origin-top"
          style={{
            background: "linear-gradient(135deg, hsl(20,55%,70%) 50%, hsl(20,50%,60%) 50%)",
            clipPath: "polygon(0 0, 50% 100%, 100% 0)",
          }}
        />
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 text-5xl sm:text-6xl z-10">💌</div>
        <div className="absolute bottom-2 left-4 right-4 h-12 bg-[hsl(40,60%,95%)] rounded-t-sm opacity-80" />
      </div>
    </div>

    <Button
      onClick={onOpen}
      className="bg-primary hover:bg-primary/90 text-primary-foreground text-xl px-10 py-5 rounded-full shadow-[0_0_30px_hsl(340_80%_55%/0.5)] hover:shadow-[0_0_50px_hsl(340_80%_55%/0.7)] transition-all duration-300 font-bold mt-4"
    >
      Open with Love 💌
    </Button>
  </div>
);

const LoveLetterScreen = ({ onFoldBack }: { onFoldBack: () => void }) => {
  const [folding, setFolding] = useState(false);

  const handleFold = () => {
    setFolding(true);
    setTimeout(() => onFoldBack(), 800);
  };

  return (
  <div className="relative z-10 flex flex-col items-center justify-center min-h-screen py-12 px-4">
    <div className={`${folding ? "animate-fold-up" : "animate-unfold"} w-full max-w-2xl`} style={{ perspective: "1000px" }}>
      <div className="bg-[hsl(40,60%,95%)] rounded-lg shadow-[0_10px_60px_rgba(0,0,0,0.3)] p-8 sm:p-12 relative overflow-hidden">
        <span className="absolute top-3 left-3 text-2xl opacity-60">🌹</span>
        <span className="absolute top-3 right-3 text-2xl opacity-60">🌹</span>
        <span className="absolute bottom-3 left-3 text-2xl opacity-60">💕</span>
        <span className="absolute bottom-3 right-3 text-2xl opacity-60">💕</span>

        <div className="border-2 border-[hsl(340,60%,75%)] rounded-md p-6 sm:p-10">
          <h2 className="font-romantic text-4xl sm:text-5xl text-[hsl(340,70%,40%)] text-center mb-6">
            My Dearest Anjali 💖
          </h2>

          <div className="font-handwritten text-lg sm:text-xl leading-relaxed text-[hsl(340,30%,25%)] space-y-4">
            <p>
              From the moment you walked into my life, everything changed. The world became more beautiful, the days brighter, and my heart found its home.
            </p>
            <p>
              You are the reason I believe in magic — in the way your smile lights up every room, in the way your laughter is my favorite song, in the way your eyes hold all the stars I'll ever need.
            </p>
            <p>
              Every day with you feels like a dream I never want to wake up from. You make me a better person, and I promise to spend every moment making you feel as special as you are.
            </p>
            <p>
              I love you more than words could ever say, more than all the hearts in the world, more than yesterday and less than tomorrow.
            </p>
            <p className="text-center mt-8 text-2xl">Forever & Always Yours,</p>
            <p className="font-romantic text-center text-4xl sm:text-5xl text-[hsl(340,70%,40%)] mt-2">
              Deepak 💕
            </p>
          </div>
        </div>

        <div className="text-center mt-6 text-3xl">💖 🌹 💕 🌹 💖</div>
      </div>
    </div>

    {!folding && (
      <Button
        onClick={handleFold}
        className="mt-8 bg-gradient-to-r from-[hsl(20,60%,55%)] to-[hsl(340,70%,50%)] hover:from-[hsl(20,60%,45%)] hover:to-[hsl(340,70%,40%)] text-primary-foreground text-xl px-10 py-5 rounded-full shadow-[0_0_30px_hsl(20_60%_55%/0.5)] hover:shadow-[0_0_50px_hsl(340_80%_55%/0.7)] transition-all duration-300 font-bold font-handwritten"
      >
        Fold & Put Back in Envelope 💌
      </Button>
    )}
  </div>
  );
};

const Index = () => {
  const [screen, setScreen] = useState<Screen>("proposal");
  const [showBurst, setShowBurst] = useState(false);
  const [showLargeHeart, setShowLargeHeart] = useState(false);

  const handleYes = () => {
    setShowBurst(true);
    setShowLargeHeart(true);
    setTimeout(() => {
      setShowBurst(false);
    }, 800);
    setTimeout(() => {
      setShowLargeHeart(false);
      setScreen("envelope");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-secondary to-background overflow-hidden relative">
      <FloatingHearts />
      <Sparkles />
      {showBurst && <HeartBurst />}
      {showLargeHeart && <LargeAnimatedHeart />}

      {screen === "proposal" && <ProposalScreen onYes={handleYes} />}
      {screen === "envelope" && <EnvelopeScreen onOpen={() => setScreen("letter")} />}
      {screen === "letter" && <LoveLetterScreen onFoldBack={() => setScreen("envelope")} />}
    </div>
  );
};

export default Index;
