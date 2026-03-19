import { useState } from "react";
import { Search, Bell } from "lucide-react";

const profiles = [
  { name: "Dad",    img: "/__mockup/images/avatar-dad.png",    color: "#1d4ed8", bg: "from-blue-700 to-blue-900" },
  { name: "Mom",    img: "/__mockup/images/avatar-mom.png",    color: "#7c3aed", bg: "from-purple-700 to-purple-900" },
  { name: "Maggie", img: "/__mockup/images/avatar-maggie.png", color: "#db2777", bg: "from-pink-600 to-pink-900" },
  { name: "Mati",   img: "/__mockup/images/avatar-mati.png",   color: "#ea580c", bg: "from-orange-600 to-orange-900" },
  { name: "Pietro", img: "/__mockup/images/avatar-pietro.png", color: "#059669", bg: "from-emerald-600 to-emerald-900" },
];

export function HomePage() {
  const [activeProfile, setActiveProfile] = useState<string | null>(null);

  /* ── WHO'S WATCHING SCREEN ── */
  if (!activeProfile) {
    return (
      <div
        className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "#0a0a0a" }}
      >
        <div className="absolute inset-0 opacity-20"
          style={{ background: "radial-gradient(ellipse at 50% 60%, #1e1b4b 0%, transparent 70%)" }} />

        <h1
          className="text-5xl font-black select-none mb-2"
          style={{
            background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
            letterSpacing: "0.18em", fontFamily: "'Impact', 'Arial Black', sans-serif",
          }}
        >BUSHFLIX</h1>

        <h2 className="text-white text-2xl font-semibold mb-1 mt-6">Who's watching?</h2>
        <p className="text-white/35 text-sm mb-10">Choose your profile to continue</p>

        <div className="flex gap-6">
          {profiles.map((p) => (
            <button
              key={p.name}
              onClick={() => setActiveProfile(p.name)}
              className="flex flex-col items-center gap-3 group"
            >
              <div
                className="w-28 h-28 rounded-xl overflow-hidden border-2 transition-all duration-200 group-hover:scale-105 group-hover:shadow-2xl"
                style={{
                  border: `2px solid ${p.color}33`,
                  boxShadow: `0 8px 32px ${p.color}22`,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = `2px solid ${p.color}bb`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px ${p.color}55`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.border = `2px solid ${p.color}33`;
                  (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${p.color}22`;
                }}
              >
                <img src={p.img} alt={p.name} className="w-full h-full object-cover object-center" />
              </div>
              <span className="text-white/50 text-sm font-medium group-hover:text-white transition-colors">{p.name}</span>
            </button>
          ))}
        </div>

        <button className="mt-10 text-white/25 text-xs hover:text-white/50 transition-colors border border-white/10 px-4 py-2 rounded-lg hover:border-white/25">
          + Add Profile
        </button>
      </div>
    );
  }

  const profile = profiles.find(p => p.name === activeProfile)!;

  /* ── MAIN HOME SCREEN ── */
  return (
    <div className="w-full h-screen bg-[#080808] text-white overflow-hidden flex flex-col font-sans">

      {/* TOP NAV */}
      <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-5 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-10">
          <h1 className="text-3xl font-black select-none"
            style={{
              background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              letterSpacing: "0.15em", fontFamily: "'Impact', 'Arial Black', sans-serif",
            }}>BUSHFLIX</h1>
          <div className="flex items-center gap-6 text-sm font-medium text-white/70">
            <a href="#" className="text-white font-semibold">Home</a>
            <a href="#" className="hover:text-white/90 transition-colors">Movies</a>
            <a href="#" className="hover:text-white/90 transition-colors">TV Series</a>
            <a href="#" className="hover:text-white/90 transition-colors">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-5 text-white/80">
          <button className="hover:text-white transition-colors"><Search className="w-5 h-5" /></button>
          <button className="hover:text-white transition-colors"><Bell className="w-5 h-5" /></button>
          {/* Profile with switch option */}
          <div className="relative group">
            <div
              className={`w-9 h-9 rounded-xl overflow-hidden cursor-pointer border-2 transition-all bg-gradient-to-br ${profile.bg}`}
              style={{ border: `2px solid ${profile.color}55` }}
            >
              <img src={profile.img} alt={profile.name} className="w-full h-full object-cover object-center" />
            </div>
            {/* Switch profile dropdown */}
            <div className="absolute right-0 top-full mt-2 w-44 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 translate-y-1 group-hover:translate-y-0"
              style={{ background: "rgba(18,18,18,0.97)", border: "1px solid rgba(255,255,255,0.1)", boxShadow: "0 16px 40px rgba(0,0,0,0.7)" }}>
              <div className="px-3 py-2 text-white/30 text-[10px] uppercase tracking-widest border-b border-white/5">Switch Profile</div>
              {profiles.map(p => (
                <button key={p.name} onClick={() => setActiveProfile(p.name)}
                  className="flex items-center gap-3 w-full px-3 py-2.5 hover:bg-white/5 transition-colors text-left">
                  <div className={`w-7 h-7 rounded-lg overflow-hidden bg-gradient-to-br ${p.bg} shrink-0`}>
                    <img src={p.img} alt={p.name} className="w-full h-full object-cover object-center" />
                  </div>
                  <span className={`text-sm ${p.name === activeProfile ? "text-white font-semibold" : "text-white/60"}`}>{p.name}</span>
                  {p.name === activeProfile && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-red-500" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div className="relative shrink-0 flex items-center px-10" style={{ height: "42vh" }}>
        <div className="absolute inset-0 z-0">
          <img src="/__mockup/images/hero-mountain.png" alt="hero"
            className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to right, rgba(8,8,8,1) 0%, rgba(8,8,8,0.5) 55%, rgba(8,8,8,0.1) 100%)"
          }} />
          <div className="absolute inset-0" style={{
            background: "linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0) 35%)"
          }} />
        </div>
        <div className="relative z-10 max-w-xl mt-10">
          <div className="flex items-center gap-3 mb-2 text-xs font-bold tracking-widest text-white/50 uppercase">
            <span>Bushflix Original</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span className="text-yellow-400">4.8 ★</span>
          </div>
          <h2 className="text-5xl font-black mb-3 tracking-tight drop-shadow-lg" style={{ fontFamily: "serif" }}>
            The Mountain Trail
          </h2>
          <p className="text-white/65 text-sm leading-relaxed mb-5 max-w-lg">
            A family sets out on a cross-country adventure, only to discover the greatest journey is the one that brings them closer together.
          </p>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-md font-bold hover:bg-white/90 transition-all active:scale-95">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              Play Now
            </button>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-white/15 text-white rounded-md font-bold hover:bg-white/25 backdrop-blur-md transition-all active:scale-95">
              <span className="text-lg leading-none">+</span> My List
            </button>
          </div>
        </div>
      </div>

      {/* CONTENT ROWS */}
      <div className="flex-1 flex flex-col justify-evenly px-10 z-10 pb-2">

        {/* Continue Watching */}
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-white/90 flex items-center gap-2">
            Continue Watching
            <span className="text-xs font-normal text-white/35 border border-white/10 px-2 py-0.5 rounded-full">For {activeProfile}</span>
          </h3>
          <div className="flex gap-3">
            {[
              { title: "Ozark Escape",   img: "/__mockup/images/card-ozark.png",    progress: "75%" },
              { title: "Neon City",      img: "/__mockup/images/card-neoncity.png", progress: "30%" },
              { title: "Campfire Tales", img: "/__mockup/images/card-campfire.png", progress: "90%" },
              { title: "Space Pups",     img: "/__mockup/images/card-spacepups.png",progress: "15%" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-200 hover:scale-105 hover:z-20 shadow-lg" style={{ width: 200, height: 112 }}>
                <img src={show.img} alt={show.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute bottom-6 left-3 right-3">
                  <span className="text-xs font-bold text-white drop-shadow-md">{show.title}</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div className="h-full bg-[#e50914]" style={{ width: show.progress }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Family Picks */}
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-white/90">Family Picks</h3>
          <div className="flex gap-3">
            {[
              { title: "The Mountain Trail", img: "/__mockup/images/hero-mountain.png" },
              { title: "Campfire Tales",     img: "/__mockup/images/card-campfire.png" },
              { title: "Space Pups",         img: "/__mockup/images/card-spacepups.png" },
              { title: "Willow Creek",       img: "/__mockup/images/backdrop-willow.png" },
              { title: "Starfall",           img: "/__mockup/images/backdrop-starfall.png" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-200 hover:scale-105 hover:z-20 shadow-lg" style={{ width: 170, height: 95 }}>
                <img src={show.img} alt={show.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                <div className="absolute bottom-2 left-3 right-2">
                  <span className="text-[11px] font-bold text-white drop-shadow-md">{show.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* New This Week */}
        <div className="space-y-2">
          <h3 className="text-base font-semibold text-white/90">New This Week</h3>
          <div className="flex gap-3">
            {[
              { title: "Starfall",           img: "/__mockup/images/backdrop-starfall.png", isNew: true },
              { title: "Neon City",          img: "/__mockup/images/card-neoncity.png" },
              { title: "Ozark Escape",       img: "/__mockup/images/card-ozark.png" },
              { title: "The Mountain Trail", img: "/__mockup/images/hero-mountain.png" },
              { title: "Willow Creek",       img: "/__mockup/images/backdrop-willow.png" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-lg overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-200 hover:scale-105 hover:z-20 shadow-lg" style={{ width: 170, height: 95 }}>
                <img src={show.img} alt={show.title} className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                {show.isNew && <div className="absolute top-0 right-0 bg-[#e50914] text-[9px] font-bold px-1.5 py-0.5 rounded-bl-md">NEW</div>}
                <div className="absolute bottom-2 left-3 right-2">
                  <span className="text-[11px] font-bold text-white drop-shadow-md">{show.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
