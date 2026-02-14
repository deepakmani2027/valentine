import { useState, useCallback, useRef } from "react";
import { Button } from "@/components/ui/button";

type Screen = "proposal" | "envelope" | "letter" | "album";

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

const LoveLetterScreen = ({ onFoldBack, onViewAlbum }: { onFoldBack: () => void; onViewAlbum: () => void }) => {
  const [folding, setFolding] = useState(false);
  const [showAlbumGate, setShowAlbumGate] = useState(false);
  const [albumPassword, setAlbumPassword] = useState("");
  const [albumError, setAlbumError] = useState("");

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
      <div className="flex flex-col sm:flex-row gap-4 mt-8">
        <Button
          onClick={() => {
            setAlbumPassword("");
            setAlbumError("");
            setShowAlbumGate(true);
          }}
          className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-primary-foreground text-xl px-10 py-5 rounded-full shadow-[0_0_30px_hsl(349_90%_55%/0.5)] hover:shadow-[0_0_50px_hsl(349_90%_55%/0.7)] transition-all duration-300 font-bold font-handwritten"
        >
          View Our Album 📸
        </Button>
        <Button
          onClick={handleFold}
          className="bg-gradient-to-r from-[hsl(20,60%,55%)] to-[hsl(340,70%,50%)] hover:from-[hsl(20,60%,45%)] hover:to-[hsl(340,70%,40%)] text-primary-foreground text-xl px-10 py-5 rounded-full shadow-[0_0_30px_hsl(20_60%_55%/0.5)] hover:shadow-[0_0_50px_hsl(340_80%_55%/0.7)] transition-all duration-300 font-bold font-handwritten"
        >
          Fold & Put Back in Envelope 💌
        </Button>
      </div>
    )}

    {showAlbumGate && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
        <div className="w-full max-w-md rounded-2xl bg-[hsl(340,60%,18%)] border border-white/10 shadow-2xl p-6 sm:p-8">
          <h3 className="font-romantic text-3xl text-primary-foreground text-center">Password Protected 💌</h3>
          <p className="text-center text-muted-foreground mt-2">Enter the secret password to open the album.</p>

          <div className="mt-6">
            <input
              type="password"
              value={albumPassword}
              onChange={(e) => setAlbumPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-full bg-white/10 border border-white/20 text-primary-foreground placeholder:text-white/50 px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
            {albumError && (
              <p className="mt-3 text-center text-sm text-red-300">{albumError}</p>
            )}
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => {
                const normalized = albumPassword.trim().toUpperCase();
                if (normalized === "I LOVE YOU BETA") {
                  setShowAlbumGate(false);
                  onViewAlbum();
                } else {
                  setAlbumError("Wrong password. Try again 💔");
                }
              }}
              className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-primary-foreground text-lg px-6 py-3 rounded-full shadow-[0_0_20px_hsl(349_90%_55%/0.5)] transition-all duration-300 font-bold"
            >
              Unlock Album
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowAlbumGate(false)}
              className="flex-1 border-white/30 text-primary-foreground text-lg px-6 py-3 rounded-full"
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    )}
  </div>
  );
};

const ValentineAlbumScreen = ({ onBack }: { onBack: () => void }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<"next" | "prev" | null>(null);

  const pages = [
    {
      title: "Our Love Story",
      description: "A Book of Beautiful Moments We Share",
      type: "cover",
      emoji: "💕",
      bgGradient: "from-red-500 via-pink-500 to-rose-500",
    },
    {
      title: "Your Beautiful Smile",
      caption: "Moment 1",
      story: "Every time I see this smile, my heart skips a beat. This candid moment captures what I love most about you - the natural, radiant beauty that shines when you're happy. You're the first thing I think of each morning and the last thought before I sleep. 💕",
      bgColor: "bg-gradient-to-br from-pink-300 to-rose-300",
      emoji: "💕",
      imageUrl: "/1.jpeg",
    },
    {
      title: "Our Perfect Together",
      caption: "Moment 2",
      story: "It doesn't matter what day of the week it is. When we're together, every moment becomes extraordinary. You make ordinary days feel like celebrations. Every second with you is a gift I never take for granted. ✨",
      bgColor: "bg-gradient-to-br from-purple-300 to-pink-300",
      emoji: "✨",
      imageUrl: "/2.jpeg",
    },
    {
      title: "Close Enough to Feel Your Heart",
      caption: "Moment 3",
      story: "When we're this close, I can feel your heartbeat sync with mine. In these quiet moments, I realize that all I need in this world is right here beside me. Your presence is my peace. 💛",
      bgColor: "bg-gradient-to-br from-yellow-300 to-orange-300",
      emoji: "💛",
      imageUrl: "/3.jpeg",
    },
    {
      title: "Blessed to Call You Mine",
      caption: "Moment 4",
      story: "This sacred moment with you feels divine. When I'm with you, I feel like the luckiest person alive. You're my blessing, my prayer answered. In every moment, I'm grateful to have you in my life. 💑",
      bgColor: "bg-gradient-to-br from-orange-300 to-amber-300",
      emoji: "💑",
      imageUrl: "/4.jpeg",
    },
    {
      title: "Our Journey, Our Path",
      caption: "Moment 5",
      story: "I want to spend forever walking this path with you. Every step closer to you is a step toward happiness. Your hand in mine feels like home. In every lifetime, I would choose you again. 👣",
      bgColor: "bg-gradient-to-br from-blue-300 to-purple-300",
      emoji: "👣",
      imageUrl: "/5.jpeg",
    },
    {
      title: "You're My Favorite",
      caption: "Moment 6",
      story: "You're my favorite person, my favorite moment, my favorite everything. Watching you brings me endless joy. Your happiness is my happiness. These simple moments are what make my life complete. 🍪",
      bgColor: "bg-gradient-to-br from-amber-300 to-rose-300",
      emoji: "🍪",
      imageUrl: "/6.jpeg",
    },
    {
      title: "Magic in Simplicity",
      caption: "Moment 7",
      story: "In this moment, my world is complete. With just you beside me, I feel like the richest person alive. You elevate me to heights I never knew existed. Every moment with you feels magical. 📈",
      bgColor: "bg-gradient-to-br from-teal-300 to-cyan-300",
      emoji: "📈",
      imageUrl: "/7.jpeg",
    },
    {
      title: "Capturing Our Love",
      caption: "Moment 8",
      story: "These are the moments I want to freeze in time. Just us, smiling, being ourselves. I love capturing these genuine moments because they remind me why I love you so deeply. 📸",
      bgColor: "bg-gradient-to-br from-indigo-300 to-purple-300",
      emoji: "📸",
      imageUrl: "/8.jpeg",
    },
    {
      title: "In Every Moment",
      caption: "Moment 9",
      story: "Wherever we are, whatever we're doing, my heart is always with you. You're my constant, my forever, my everything. These moments are the chapters of our beautiful love story. 💫",
      bgColor: "bg-gradient-to-br from-red-300 to-pink-300",
      emoji: "💫",
      imageUrl: "/9.jpeg",
    },
    {
      title: "Your Laughter",
      caption: "Moment 10",
      story: "Your laughter is my favorite sound in the world. It brightens even my darkest days. When you smile at me like this, I remember exactly why I fell in love with you. Keep smiling, my love. 😊",
      bgColor: "bg-gradient-to-br from-green-300 to-emerald-300",
      emoji: "😊",
      imageUrl: "/10.jpeg",
    },
    {
      title: "Quiet Moments",
      caption: "Moment 11",
      story: "In the silence, I hear your heartbeat. In the stillness, I feel your presence. These quiet moments with you are more precious than any grand gesture. You make me feel at home. 🤫",
      bgColor: "bg-gradient-to-br from-slate-300 to-zinc-300",
      emoji: "🤫",
      imageUrl: "/11.jpeg",
    },
    {
      title: "Dancing Through Life",
      caption: "Moment 12",
      story: "Life is more beautiful when we dance together. Even without music, your presence makes everything feel like a celebration. I love every step of this journey with you. 💃",
      bgColor: "bg-gradient-to-br from-fuchsia-300 to-pink-300",
      emoji: "💃",
      imageUrl: "/12.jpeg",
    },
    {
      title: "Forever Starts Today",
      caption: "Moment 13",
      story: "Forever doesn't feel long enough when it comes to loving you. Every day with you is a gift. I want to build a thousand beautiful moments with you, starting right now. 💑",
      bgColor: "bg-gradient-to-br from-cyan-300 to-blue-300",
      emoji: "💑",
      imageUrl: "/13.jpeg",
    },
    {
      title: "Your Eyes Tell Stories",
      caption: "Moment 14",
      story: "When I look into your eyes, I see my future. I see dreams coming true. I see a love so pure and beautiful it takes my breath away. Your eyes are my favorite place to get lost. 👀",
      bgColor: "bg-gradient-to-br from-rose-300 to-pink-300",
      emoji: "👀",
      imageUrl: "/14.jpeg",
    },
    {
      title: "Sunsets With You",
      caption: "Moment 15",
      story: "Watching sunsets is beautiful, but watching them with you is breathtaking. Every sunset reminds me that even endings can be beautiful when we're together. You paint my world in golden hues. 🌅",
      bgColor: "bg-gradient-to-br from-orange-400 to-yellow-300",
      emoji: "🌅",
      imageUrl: "/15.jpeg",
    },
    {
      title: "Your Touch",
      caption: "Moment 16",
      story: "Your touch sends electricity through my veins. When you hold my hand, I feel invincible. When you wrap me in your arms, I feel like I'm home. You're my safe place. ✨",
      bgColor: "bg-gradient-to-br from-purple-300 to-violet-300",
      emoji: "✨",
      imageUrl: "/16.jpeg",
    },
    {
      title: "Coffee & Conversations",
      caption: "Moment 17",
      story: "Hours disappear when we're talking. Your words, your thoughts, your dreams - I want to hear them all. Every conversation with you fills my heart with joy. You're my favorite person to talk to. ☕",
      bgColor: "bg-gradient-to-br from-amber-400 to-orange-300",
      emoji: "☕",
      imageUrl: "/17.jpeg",
    },
    {
      title: "Our Shared Dreams",
      caption: "Moment 18",
      story: "I love dreaming of our future together. With you by my side, I believe anything is possible. Our dreams are no longer just mine - they're ours. And that makes them even more beautiful. 🌙",
      bgColor: "bg-gradient-to-br from-indigo-400 to-purple-300",
      emoji: "🌙",
      imageUrl: "/18.jpeg",
    },
    {
      title: "Your Kindness",
      caption: "Moment 19",
      story: "Your heart is as beautiful as your smile. The way you care, the way you love, the way you make the world a better place - it inspires me every single day. You're my hero, Anjali. 💖",
      bgColor: "bg-gradient-to-br from-red-300 to-rose-300",
      emoji: "💖",
      imageUrl: "/19.jpeg",
    },
    {
      title: "Rainy Day Blues",
      caption: "Moment 20",
      story: "Even on rainy days, you make my world bright. Your presence is sunshine in my darkest moments. Together, we can weather any storm. You're my shelter from the rain. 🌧️",
      bgColor: "bg-gradient-to-br from-blue-400 to-slate-300",
      emoji: "🌧️",
      imageUrl: "/20.jpeg",
    },
    {
      title: "Dancing in the Rain",
      caption: "Moment 21",
      story: "With you, I'd dance in the rain without hesitation. You make me brave enough to embrace chaos. Life with you is an adventure, and I'm ready for every moment of it. 💫",
      bgColor: "bg-gradient-to-br from-teal-400 to-cyan-300",
      emoji: "💫",
      imageUrl: "/21.jpeg",
    },
    {
      title: "Your Strength",
      caption: "Moment 22",
      story: "Your strength inspires me to be better. The way you face challenges, the way you never give up - it shows me what true courage looks like. You're my inspiration, my love. 💪",
      bgColor: "bg-gradient-to-br from-lime-300 to-green-300",
      emoji: "💪",
      imageUrl: "/22.jpeg",
    },
    {
      title: "Late Night Talks",
      caption: "Moment 23",
      story: "Our late night conversations are my favorite. When the world is asleep, I'm awake with you, sharing dreams and fears. These intimate moments bond us deeper every day. 🌟",
      bgColor: "bg-gradient-to-br from-violet-300 to-purple-300",
      emoji: "🌟",
      imageUrl: "/23.jpeg",
    },
    {
      title: "Your Presence",
      caption: "Moment 24",
      story: "Your mere presence calms my anxieties. I don't need anything else when I have you. You're my peace, my home, my everything. Just being near you is enough. 🕊️",
      bgColor: "bg-gradient-to-br from-blue-300 to-indigo-300",
      emoji: "🕊️",
      imageUrl: "/24.jpeg",
    },
    {
      title: "Growing Together",
      caption: "Moment 25",
      story: "I love watching us grow together. Every challenge we face makes us stronger. Every success we celebrate makes our bond deeper. With you, I'm becoming the best version of myself. 🌱",
      bgColor: "bg-gradient-to-br from-green-300 to-emerald-300",
      emoji: "🌱",
      imageUrl: "/25.jpeg",
    },
    {
      title: "Your Dreams Matter",
      caption: "Moment 26",
      story: "Your dreams are my dreams. I will support you, believe in you, and cheer for you no matter what. You have everything it takes to achieve greatness, and I'm honored to be part of your journey. 🎯",
      bgColor: "bg-gradient-to-br from-yellow-300 to-orange-300",
      emoji: "🎯",
      imageUrl: "/26.jpeg",
    },
    {
      title: "Adventures Await",
      caption: "Moment 27",
      story: "I want to explore the world with you. Every place becomes magical when we're together. Our love story is the greatest adventure I could ever embark on. Let's make memories everywhere. 🗺️",
      bgColor: "bg-gradient-to-br from-orange-300 to-red-300",
      emoji: "🗺️",
      imageUrl: "/27.jpeg",
    },
    {
      title: "Your Imperfections",
      caption: "Moment 28",
      story: "I love all of you - your strengths and your vulnerabilities. Your imperfections make you perfectly you. There's nothing about you I would change. You're exactly as you should be. 💕",
      bgColor: "bg-gradient-to-br from-pink-300 to-rose-300",
      emoji: "💕",
      imageUrl: "/28.jpeg",
    },
    {
      title: "Slow Moments",
      caption: "Moment 29",
      story: "I want to slow down and cherish every single moment with you. Life moves too fast. Let's pause and appreciate the beauty of right now, right here, together. 🕐",
      bgColor: "bg-gradient-to-br from-rose-300 to-amber-300",
      emoji: "🕐",
      imageUrl: "/29.jpeg",
    },
    {
      title: "Your Voice",
      caption: "Moment 30",
      story: "Your voice is my favorite sound. Whether you're laughing, talking, or just breathing, it's music to my ears. I could listen to you all day and never get tired. 🎵",
      bgColor: "bg-gradient-to-br from-purple-300 to-pink-300",
      emoji: "🎵",
      imageUrl: "/30.jpeg",
    },
    {
      title: "Building Our Home",
      caption: "Moment 31",
      story: "Home isn't a place - it's you. Wherever you are, I'm home. I want to build a life with you, brick by brick, memory by memory. Our home is our love. 🏡",
      bgColor: "bg-gradient-to-br from-amber-300 to-yellow-300",
      emoji: "🏡",
      imageUrl: "/31.jpeg",
    },
    {
      title: "Your Ambitions",
      caption: "Moment 32",
      story: "I admire your drive and ambition. The way you chase your dreams with such passion inspires me. Together, we'll conquer the world. There's nothing we can't achieve. 🚀",
      bgColor: "bg-gradient-to-br from-blue-400 to-purple-300",
      emoji: "🚀",
      imageUrl: "/32.jpeg",
    },
    {
      title: "Heartbeat Synchrony",
      caption: "Moment 33",
      story: "When we're together, our heartbeats sync. It's like our souls recognize each other. This connection transcends the physical - it's something deeply spiritual. You're my soulmate. 💓",
      bgColor: "bg-gradient-to-br from-red-300 to-pink-300",
      emoji: "💓",
      imageUrl: "/33.jpeg",
    },
    {
      title: "Your Support",
      caption: "Moment 34",
      story: "You've been my rock through every storm. Your support means everything to me. I feel invincible knowing you're by my side. Thank you for believing in me. 🪨",
      bgColor: "bg-gradient-to-br from-slate-300 to-gray-300",
      emoji: "🪨",
      imageUrl: "/34.jpeg",
    },
    {
      title: "Morning Sunshine",
      caption: "Moment 35",
      story: "Every morning with you is a blessing. Waking up to see your face is the perfect start to my day. You are my sunshine, my joy, my reason to smile. ☀️",
      bgColor: "bg-gradient-to-br from-yellow-300 to-orange-300",
      emoji: "☀️",
      imageUrl: "/35.jpeg",
    },
    {
      title: "Your Wisdom",
      caption: "Moment 36",
      story: "Your perspective on life teaches me something new every day. Your wisdom guides me when I'm lost. I love learning from you and growing alongside you. 🦉",
      bgColor: "bg-gradient-to-br from-amber-300 to-orange-300",
      emoji: "🦉",
      imageUrl: "/36.jpeg",
    },
    {
      title: "Unexpected Moments",
      caption: "Moment 37",
      story: "The best moments are the unexpected ones with you. Spontaneous laughs, sudden hugs, random conversations - these are the moments that make life worth living. 🎲",
      bgColor: "bg-gradient-to-br from-fuchsia-300 to-pink-300",
      emoji: "🎲",
      imageUrl: "/37.jpeg",
    },
    {
      title: "Your Passion",
      caption: "Moment 38",
      story: "The passion you bring to everything - whether it's your work, your hobbies, or our love - is intoxicating. Your enthusiasm is contagious. I love your fiery spirit. 🔥",
      bgColor: "bg-gradient-to-br from-orange-400 to-red-300",
      emoji: "🔥",
      imageUrl: "/38.jpeg",
    },
    {
      title: "Breaking Barriers",
      caption: "Moment 39",
      story: "With you, I feel safe breaking down my walls. You see the real me, and you love me anyway. That's the greatest gift - being truly known and truly loved. 🚪",
      bgColor: "bg-gradient-to-br from-teal-300 to-blue-300",
      emoji: "🚪",
      imageUrl: "/39.jpeg",
    },
    {
      title: "Silent Communication",
      caption: "Moment 40",
      story: "Sometimes we don't need words. A look, a touch, a smile - that's all we need. Our connection is so strong that silence between us speaks volumes. 🤐",
      bgColor: "bg-gradient-to-br from-gray-300 to-zinc-300",
      emoji: "🤐",
      imageUrl: "/40.jpeg",
    },
    {
      title: "Your Laugh",
      caption: "Moment 41",
      story: "Your laugh is my favorite melody. It fills my heart with warmth. Knowing that I can make you laugh this hard is one of my greatest joys. Keep laughing, my love. 😄",
      bgColor: "bg-gradient-to-br from-yellow-300 to-lime-300",
      emoji: "😄",
      imageUrl: "/41.jpeg",
    },
    {
      title: "Eternity With You",
      caption: "Moment 42",
      story: "If I had forever with you, it still wouldn't be enough. I want to spend eternity making you happy, loving you fiercely, and cherishing every moment. You're my forever. ♾️",
      bgColor: "bg-gradient-to-br from-purple-400 to-indigo-300",
      emoji: "♾️",
      imageUrl: "/42.jpeg",
    },
    {
      title: "Your Vulnerability",
      caption: "Moment 43",
      story: "Thank you for letting me see your vulnerable side. Your openness and honesty make our relationship unshakeable. I promise to always hold your heart carefully. 💌",
      bgColor: "bg-gradient-to-br from-pink-400 to-rose-300",
      emoji: "💌",
      imageUrl: "/43.jpeg",
    },
    {
      title: "Our Legacy",
      caption: "Moment 44",
      story: "I want to create a beautiful legacy with you. Years from now, I want to look back at all these moments and smile knowing we built something extraordinary together. 👑",
      bgColor: "bg-gradient-to-br from-amber-400 to-rose-300",
      emoji: "👑",
      imageUrl: "/44.jpeg",
    },
    {
      title: "The One",
      caption: "Moment 45",
      story: "You are the one. The one I choose every single day. The one I want to wake up to for the rest of my life. The one who makes everything make sense. Forever starts with you. 💕",
      bgColor: "bg-gradient-to-br from-red-400 to-pink-300",
      emoji: "💕",
      imageUrl: "/45.jpeg",
    },
    {
      title: "Always & Forever",
      description: "My Heart Belongs to You",
      type: "back-cover",
      emoji: "💕",
      bgGradient: "from-red-500 via-pink-500 to-rose-500",
      story: "Thank you for being my Valentine, my love, my everything. All 45 moments captured here represent our beautiful journey together. Every photograph tells our story, but every moment with you captures my heart. I promise to love you more with each passing day. Forever starts now, with you. 💕",
    },
  ];

  const handleNextPage = () => {
    if (currentPage < pages.length - 1 && !isFlipping) {
      setFlipDirection("next");
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 600);
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setFlipDirection("prev");
      setIsFlipping(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setIsFlipping(false);
        setFlipDirection(null);
      }, 600);
    }
  };

  const page = pages[currentPage];

  return (
    <div className="relative z-10 min-h-screen py-6 px-2 sm:py-8 sm:px-4 bg-gradient-to-b from-transparent via-transparent to-transparent flex flex-col items-center justify-center">
      <div className="w-full">
        <h2 className="font-romantic text-2xl sm:text-4xl text-primary-foreground text-center mb-4 sm:mb-6 animate-pulse-glow">
          📖 Our Valentine Album 💕
        </h2>

        {/* Book Container */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="w-full max-w-xl sm:max-w-2xl perspective">
            {/* Book Cover */}
            <div
              className={`relative w-full aspect-[3/4] rounded-lg sm:rounded-xl shadow-xl sm:shadow-2xl transition-all duration-700 transform overflow-hidden ${
                isFlipping ? "scale-95 opacity-50" : "scale-100 opacity-100"
              }`}
              style={{
                background:
                  page.bgGradient || page.bgColor
                    ? page.bgGradient
                      ? `linear-gradient(135deg, ${
                          {
                            "from-red-500 via-pink-500 to-rose-500": "rgb(239, 68, 68) 0%, rgb(236, 72, 153) 50%, rgb(244, 63, 94) 100%",
                          }[page.bgGradient] || "hsl(340,70%,50%) 0%, hsl(20,60%,55%) 100%"
                        })`
                      : page.bgColor
                    : "linear-gradient(135deg, hsl(340,70%,50%) 0%, hsl(20,60%,55%) 100%)",
                transformStyle: "preserve-3d",
              }}
            >
              {isFlipping && (
                <div
                  className={`absolute inset-0 z-30 page-turn ${flipDirection === "prev" ? "page-turn-prev" : "page-turn-next"}`}
                />
              )}
              {/* Book Spine */}
              <div className="absolute left-0 top-0 bottom-0 w-2 sm:w-3 bg-gradient-to-r from-black/30 to-transparent rounded-l-lg sm:rounded-l-xl z-10" />

              {/* Page Content */}
              <div className="h-full flex flex-col items-center justify-center p-4 sm:p-6 text-white text-center relative">
                {page.type === "cover" && (
                  <div className="space-y-4 sm:space-y-6">
                    <div className="text-6xl sm:text-8xl animate-bounce">{page.emoji}</div>
                    <h1 className="font-romantic text-3xl sm:text-5xl font-bold">{page.title}</h1>
                    <p className="text-lg sm:text-2xl font-handwritten">{page.description}</p>
                    <div className="mt-6 sm:mt-12 text-2xl sm:text-4xl">💕 ✨ 💕 ✨ 💕</div>
                  </div>
                )}

                {page.type === "back-cover" && (
                  <div className="space-y-4 sm:space-y-8">
                    <div className="text-6xl sm:text-8xl animate-pulse">{page.emoji}</div>
                    <h1 className="font-romantic text-3xl sm:text-5xl font-bold">{page.title}</h1>
                    <p className="text-sm sm:text-xl font-handwritten leading-relaxed">{page.description}</p>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3 sm:p-4">
                      <p className="text-xs sm:text-sm leading-relaxed">{page.story}</p>
                    </div>
                    <div className="text-4xl sm:text-5xl mt-4 sm:mt-6">💕</div>
                  </div>
                )}

                {!page.type && (
                  <div className="space-y-1 w-full h-full flex flex-col justify-between py-2 sm:py-3">
                    {/* Header */}
                    <div className="flex-shrink-0 text-center">
                      <div className="text-5xl sm:text-6xl mb-2 animate-pulse">{page.emoji}</div>
                      <h2 className="font-romantic text-2xl sm:text-4xl font-bold drop-shadow-lg leading-tight text-white">{page.title}</h2>
                      <p className="text-sm sm:text-lg font-handwritten drop-shadow-lg mt-1 text-white/90 tracking-wide">{page.caption}</p>
                    </div>

                    {/* Story Section - Above Image */}
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-2 sm:p-2 flex items-center overflow-y-auto flex-shrink-0 max-h-20">
                      <p className="text-xs sm:text-sm leading-snug drop-shadow-lg">{page.story}</p>
                    </div>

                    {/* Image Section - Bottom & Large */}
                    {page.imageUrl && (
                      <div className="flex items-center justify-center flex-1 min-h-0">
                        <img 
                          src={page.imageUrl} 
                          alt={page.title}
                          className="h-full max-w-full object-contain rounded-lg shadow-2xl border-2 border-white/30"
                          loading="lazy"
                        />
                      </div>
                    )}

                    {/* Footer */}
                    <div className="flex justify-center flex-shrink-0">
                      <div className="relative flex items-center gap-2 text-3xl sm:text-5xl font-bold animate-bottom-float">
                        <span className="drop-shadow-[0_0_20px_rgba(255,105,180,0.9)]">💕</span>
                        <span className="text-2xl sm:text-4xl opacity-90">✨</span>
                        <span className="drop-shadow-[0_0_20px_rgba(255,105,180,0.9)]">💕</span>
                        <span className="absolute -inset-2 -z-10 rounded-full bg-pink-400/20 blur-xl" />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Page Number */}
              <div className="absolute bottom-2 right-3 text-white/60 font-romantic text-xs sm:text-lg z-20">
                {currentPage + 1} / {pages.length}
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-center items-center gap-3 sm:gap-4 mb-6">
          <Button
            onClick={handlePrevPage}
            disabled={currentPage === 0 || isFlipping}
            className="bg-primary/80 hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground text-xs sm:text-base px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-all"
          >
            ← Prev
          </Button>

          <div className="text-primary-foreground font-romantic text-sm sm:text-lg">
            {currentPage + 1} / {pages.length}
          </div>

          <Button
            onClick={handleNextPage}
            disabled={currentPage === pages.length - 1 || isFlipping}
            className="bg-primary/80 hover:bg-primary disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground text-xs sm:text-base px-4 sm:px-6 py-2 sm:py-3 rounded-full transition-all"
          >
            Next →
          </Button>
        </div>

        {/* Book Progress Bar */}
        <div className="max-w-xs sm:max-w-md mx-auto mb-4 sm:mb-6 px-4">
          <div className="h-1.5 sm:h-2 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full transition-all duration-300"
              style={{ width: `${((currentPage + 1) / pages.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Back Button */}
        <div className="flex justify-center gap-3 sm:gap-4 px-4">
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-[hsl(20,60%,55%)] to-[hsl(340,70%,50%)] hover:from-[hsl(20,60%,45%)] hover:to-[hsl(340,70%,40%)] text-primary-foreground text-sm sm:text-lg px-6 sm:px-8 py-3 sm:py-4 rounded-full shadow-[0_0_30px_hsl(20_60%_55%/0.5)] hover:shadow-[0_0_50px_hsl(340_80%_55%/0.7)] transition-all duration-300 font-bold"
          >
            Back to Letter 💌
          </Button>
        </div>
      </div>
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
      {screen === "letter" && <LoveLetterScreen onFoldBack={() => setScreen("envelope")} onViewAlbum={() => setScreen("album")} />}
      {screen === "album" && <ValentineAlbumScreen onBack={() => setScreen("letter")} />}
    </div>
  );
};

export default Index;
