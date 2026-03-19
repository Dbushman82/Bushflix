import { useState } from "react";
import { Search, Play, Plus, Share, ChevronDown } from "lucide-react";

export function MoviePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <div
      className="w-full h-screen overflow-y-auto bg-black text-white font-sans"
      onScroll={(e) => setIsScrolled((e.target as HTMLDivElement).scrollTop > 0)}
    >
      {/* NAV */}
      <nav className={`fixed top-0 w-full z-50 flex items-center justify-between px-10 py-4 transition-all duration-300 ${isScrolled ? "bg-black/90 backdrop-blur-md" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
        <div className="flex items-center gap-10">
          <h1 className="text-3xl font-black select-none tracking-wider"
            style={{ background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Impact', 'Arial Black', sans-serif" }}>
            BUSHFLIX
          </h1>
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-white/70 hover:text-white">Home</a>
            <a href="#" className="text-white font-semibold">Movies</a>
            <a href="#" className="text-white/70 hover:text-white">TV Series</a>
            <a href="#" className="text-white/70 hover:text-white">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-5">
          <button className="text-white/70 hover:text-white"><Search className="w-5 h-5" /></button>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center text-base border border-white/10">👨</div>
            <ChevronDown className="w-4 h-4 text-white/50" />
          </div>
        </div>
      </nav>

      {/* HERO BACKDROP */}
      <div className="relative w-full" style={{ height: "52vh", minHeight: 380 }}>
        <img src="/__mockup/images/backdrop-starfall.png" alt="Starfall backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

        {/* Hero content bottom-left */}
        <div className="absolute bottom-0 left-0 w-full px-10 pb-8 flex items-end gap-7">

          {/* Glass poster */}
          <div className="shrink-0 relative" style={{ width: 120, height: 176 }}>
            <img src="/__mockup/images/poster-starfall.png" alt="Starfall poster"
              className="w-full h-full object-cover rounded-xl" />
            {/* glass overlay */}
            <div className="absolute inset-0 rounded-xl"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.0) 60%)",
                border: "1px solid rgba(255,255,255,0.25)",
                boxShadow: "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.2)",
                backdropFilter: "blur(1px)",
              }} />
            <div className="absolute bottom-3 left-0 right-0 text-center z-10">
              <div className="text-[9px] uppercase tracking-widest text-blue-300/70 font-bold mb-0.5">Original</div>
              <div className="text-xs font-bold text-white tracking-wider">STARFALL</div>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 pb-1">
            <h2 className="text-5xl font-bold text-white mb-3 tracking-tight drop-shadow-xl">Starfall</h2>
            <div className="flex items-center gap-4 text-sm text-white/70 mb-3 font-medium">
              <span className="text-green-400 font-semibold">98% Match</span>
              <span>2024</span>
              <span className="px-1.5 py-0.5 border border-white/20 rounded text-[11px] text-white/60">PG-13</span>
              <span>1h 58m</span>
              <span className="text-white/40">•</span>
              <span>Action / Adventure</span>
            </div>
            <div className="flex items-center gap-2 mb-5 text-sm">
              <span className="text-yellow-400 text-base">★★★★</span><span className="text-white/20 text-base">★</span>
              <span className="text-white/90 font-medium ml-1">4.2/5</span>
              <span className="text-white/40">· 1.2k ratings</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 text-white px-7 py-2.5 rounded-lg font-bold shadow-lg transition-all hover:scale-105"
                style={{ background: "linear-gradient(135deg, #e50914 0%, #b8060f 100%)", boxShadow: "0 0 20px rgba(229,9,20,0.4)" }}>
                <Play className="w-4 h-4 fill-current" /> Play
              </button>
              <button className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-lg border border-white/15 backdrop-blur-sm font-medium hover:bg-white/20 transition-colors">
                <Plus className="w-4 h-4" /> Watchlist
              </button>
              <button className="flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-lg border border-white/15 backdrop-blur-sm font-medium hover:bg-white/20 transition-colors">
                <Share className="w-4 h-4" /> Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BELOW THE FOLD */}
      <div className="px-10 py-8 grid grid-cols-12 gap-10">
        {/* Left */}
        <div className="col-span-8 space-y-8">
          <section>
            <h3 className="text-lg font-bold mb-3 text-white/90">Synopsis</h3>
            <p className="text-white/55 leading-relaxed">
              When a mysterious anomaly threatens the core of the galaxy, an unlikely crew of rogues and scientists must unite.
              Navigating treacherous nebula storms and facing forgotten adversaries, they embark on a desperate mission to
              reignite the dying stars before eternal darkness consumes their worlds.
            </p>
          </section>

          <section>
            <h3 className="text-lg font-bold mb-5 text-white/90">Cast</h3>
            <div className="flex gap-5">
              {[
                { name: "Elena Rostova", role: "Dr. Aris",   colors: "from-blue-500 to-purple-500" },
                { name: "Marcus Thorne", role: "Captain",    colors: "from-red-500 to-orange-500" },
                { name: "Jin Woo",       role: "Pilot",      colors: "from-green-500 to-emerald-700" },
                { name: "Sarah Vance",   role: "Engineer",   colors: "from-yellow-400 to-orange-500" },
                { name: "David Kael",    role: "Mercenary",  colors: "from-slate-500 to-slate-700" },
              ].map((actor, i) => (
                <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                  <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${actor.colors} p-0.5 shadow-lg`}>
                    <div className="w-full h-full bg-black/40 rounded-full flex items-center justify-center backdrop-blur-sm"
                      style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                      <span className="text-white/60 text-xs font-bold">{actor.name.split(" ").map(n => n[0]).join("")}</span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-xs font-medium text-white/90">{actor.name}</div>
                    <div className="text-[10px] text-white/45">{actor.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right */}
        <div className="col-span-4 space-y-7">
          <div className="rounded-xl p-5 border border-white/5" style={{ background: "#121212" }}>
            <h3 className="text-xs font-bold text-white/35 uppercase tracking-widest mb-4 border-b border-white/5 pb-3">Details</h3>
            <dl className="space-y-3 text-sm">
              {[["Director","Jonathan Crane"],["Genre","Sci-Fi, Action"],["Studio","Nebula Pictures"],["Release","Oct 12, 2024"],["Language","English, Spanish"]].map(([k,v]) => (
                <div key={k} className="flex gap-3">
                  <dt className="text-white/35 w-16 shrink-0">{k}</dt>
                  <dd className="text-white/75 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <section>
            <h3 className="text-base font-bold mb-3 text-white/90">More Like This</h3>
            <div className="space-y-2">
              {[
                { title: "Quantum Horizon", year: "2023", match: "94%", img: "/__mockup/images/backdrop-starfall.png" },
                { title: "Beyond the Void",  year: "2021", match: "89%", img: "/__mockup/images/card-neoncity.png" },
                { title: "Solar Winds",      year: "2024", match: "85%", img: "/__mockup/images/hero-mountain.png" },
              ].map((movie, i) => (
                <div key={i} className="flex gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer group">
                  <div className="w-24 h-14 rounded-lg shrink-0 relative overflow-hidden border border-white/10">
                    <img src={movie.img} alt={movie.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-7 h-7 rounded-full bg-black/60 flex items-center justify-center backdrop-blur-sm">
                        <Play className="w-3.5 h-3.5 text-white fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-sm font-semibold text-white/85 group-hover:text-white">{movie.title}</div>
                    <div className="flex gap-2 text-xs mt-0.5">
                      <span className="text-green-400 font-medium">{movie.match}</span>
                      <span className="text-white/35">{movie.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <div className="h-8" />
    </div>
  );
}
