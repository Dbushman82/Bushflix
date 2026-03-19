import { useState } from "react";
import { Search, Play, Plus, Share, ChevronDown } from "lucide-react";

export function MoviePage() {
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <div 
      className="w-full h-screen overflow-y-auto bg-black text-white selection:bg-red-500/30 font-sans"
      onScroll={(e) => setIsScrolled((e.target as HTMLDivElement).scrollTop > 0)}
    >
      {/* --- TOP NAV --- */}
      <nav 
        className={`fixed top-0 w-full z-50 flex items-center justify-between px-10 py-4 transition-all duration-300 ${
          isScrolled ? "bg-black/90 backdrop-blur-md shadow-lg" : "bg-gradient-to-b from-black/80 to-transparent"
        }`}
      >
        <div className="flex items-center gap-10">
          <h1
            className="text-3xl font-black select-none tracking-wider"
            style={{
              background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              fontFamily: "'Impact', 'Arial Black', sans-serif",
            }}
          >
            BUSHFLIX
          </h1>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-white hover:text-white/70 transition-colors">Home</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Movies</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">TV Series</a>
            <a href="#" className="text-white/70 hover:text-white transition-colors">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-white/70 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 cursor-pointer group">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-blue-600 to-purple-600 border border-white/10 flex items-center justify-center text-sm shadow-sm group-hover:border-white/30 transition-all">
              👨
            </div>
            <ChevronDown className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
          </div>
        </div>
      </nav>

      {/* --- HERO / BACKDROP --- */}
      <div className="relative w-full h-[55vh] min-h-[400px]">
        {/* Backdrop Gradient */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            background: "radial-gradient(circle at 70% 30%, #1e1b4b 0%, #0f172a 40%, #000000 80%)",
          }}
        >
          {/* subtle abstract texture/shapes */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent" />
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent" />
        </div>
        
        {/* Gradients for blending */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent" />

        {/* Hero Content Overlaid Bottom-Left */}
        <div className="absolute bottom-0 left-0 w-full px-10 pb-10 flex items-end gap-6">
          {/* Thumbnail */}
          <div 
            className="w-[80px] h-[110px] md:w-[120px] md:h-[180px] rounded-lg shadow-2xl shrink-0 border border-white/10 relative overflow-hidden group"
            style={{
              background: "linear-gradient(to bottom right, #312e81, #1e1b4b, #000)",
            }}
          >
            {/* abstract poster art */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-blue-500/20 blur-xl" />
            <div className="absolute bottom-4 left-0 w-full text-center z-20">
              <div className="text-[10px] uppercase tracking-[0.2em] text-blue-300/80 font-bold mb-1">Original</div>
              <div className="text-sm font-bold text-white tracking-wider">STARFALL</div>
            </div>
          </div>

          {/* Details */}
          <div className="flex-1 pb-2">
            <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 tracking-tight drop-shadow-lg">
              Starfall
            </h2>
            
            <div className="flex items-center gap-4 text-sm text-white/70 mb-4 font-medium">
              <span className="text-green-500 font-semibold">98% Match</span>
              <span>2024</span>
              <span className="px-1.5 py-0.5 border border-white/20 rounded text-[11px] leading-none text-white/60">PG-13</span>
              <span>1h 58m</span>
              <span className="text-white/40">•</span>
              <span>Action / Adventure</span>
            </div>

            <div className="flex items-center gap-2 mb-6 text-sm">
              <div className="flex text-yellow-500 text-lg">
                ★★★★<span className="text-white/20">★</span>
              </div>
              <span className="text-white/90 font-medium ml-1">4.2/5</span>
              <span className="text-white/40">· 1.2k ratings</span>
            </div>

            <div className="flex items-center gap-4">
              <button 
                className="flex items-center gap-2 text-white px-8 py-2.5 rounded hover:scale-105 transition-all font-bold shadow-[0_0_20px_rgba(229,9,20,0.4)]"
                style={{ background: "linear-gradient(135deg, #e50914 0%, #b8060f 100%)" }}
              >
                <Play className="w-5 h-5 fill-current" />
                Play
              </button>
              <button className="flex items-center gap-2 bg-white/10 text-white px-6 py-2.5 rounded hover:bg-white/20 transition-colors border border-white/10 backdrop-blur-sm font-medium">
                <Plus className="w-5 h-5" />
                Watchlist
              </button>
              <button className="flex items-center gap-2 bg-white/10 text-white px-6 py-2.5 rounded hover:bg-white/20 transition-colors border border-white/10 backdrop-blur-sm font-medium">
                <Share className="w-5 h-5" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- BELOW THE FOLD --- */}
      <div className="px-10 py-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Column (65%) */}
        <div className="lg:col-span-8 space-y-10">
          <section>
            <h3 className="text-xl font-bold mb-4 text-white/90">Synopsis</h3>
            <p className="text-white/60 leading-relaxed text-lg max-w-3xl">
              When a mysterious anomaly threatens the core of the galaxy, an unlikely crew of rogues and scientists must unite. 
              Navigating treacherous nebula storms and facing forgotten adversaries, they embark on a desperate mission to 
              reignite the dying stars before eternal darkness consumes their worlds.
            </p>
          </section>

          <section>
            <h3 className="text-xl font-bold mb-6 text-white/90">Cast</h3>
            <div className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar">
              {[
                { name: "Elena Rostova", role: "Dr. Aris", colors: "from-blue-500 to-purple-500" },
                { name: "Marcus Thorne", role: "Captain", colors: "from-red-500 to-orange-500" },
                { name: "Jin Woo", role: "Pilot", colors: "from-green-500 to-emerald-700" },
                { name: "Sarah Vance", role: "Engineer", colors: "from-yellow-400 to-orange-500" },
                { name: "David Kael", role: "Mercenary", colors: "from-slate-500 to-slate-700" }
              ].map((actor, i) => (
                <div key={i} className="flex flex-col items-center gap-3 shrink-0">
                  <div 
                    className={`w-20 h-20 rounded-full bg-gradient-to-br ${actor.colors} p-0.5 shadow-lg`}
                  >
                    <div className="w-full h-full bg-black/40 rounded-full border border-white/10 flex items-center justify-center backdrop-blur-sm">
                      <span className="text-white/50 text-xs font-medium uppercase tracking-wider">
                        {actor.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm font-medium text-white/90">{actor.name}</div>
                    <div className="text-xs text-white/50">{actor.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (35%) */}
        <div className="lg:col-span-4 space-y-8">
          <div className="bg-[#121212] rounded-xl p-6 border border-white/5 shadow-xl">
            <h3 className="text-sm font-bold text-white/40 uppercase tracking-widest mb-6 border-b border-white/5 pb-4">
              Details
            </h3>
            <dl className="space-y-4 text-sm">
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-white/40">Director</dt>
                <dd className="col-span-2 text-white/80 font-medium">Jonathan Crane</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-white/40">Genre</dt>
                <dd className="col-span-2 text-white/80 font-medium">Sci-Fi, Action, Adventure</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-white/40">Studio</dt>
                <dd className="col-span-2 text-white/80 font-medium">Nebula Pictures</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-white/40">Release</dt>
                <dd className="col-span-2 text-white/80 font-medium">October 12, 2024</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="text-white/40">Language</dt>
                <dd className="col-span-2 text-white/80 font-medium">English, Spanish, French</dd>
              </div>
            </dl>
          </div>

          <section>
            <h3 className="text-lg font-bold mb-4 text-white/90">More Like This</h3>
            <div className="space-y-3">
              {[
                { title: "Quantum Horizon", year: "2023", match: "94%", gradient: "from-indigo-900 to-purple-900" },
                { title: "Beyond the Void", year: "2021", match: "89%", gradient: "from-slate-900 to-zinc-800" },
                { title: "Solar Winds", year: "2024", match: "85%", gradient: "from-orange-900 to-red-900" },
              ].map((movie, i) => (
                <div key={i} className="flex gap-4 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className={`w-24 h-16 rounded bg-gradient-to-br ${movie.gradient} border border-white/10 shrink-0 relative overflow-hidden`}>
                     <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                     <Play className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-white/60 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <div className="text-sm font-bold text-white/90 group-hover:text-white transition-colors">
                      {movie.title}
                    </div>
                    <div className="flex items-center gap-2 text-xs mt-1">
                      <span className="text-green-500 font-medium">{movie.match}</span>
                      <span className="text-white/40">{movie.year}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      {/* Footer space */}
      <div className="h-20" />
    </div>
  );
}