import { Search, Bell } from "lucide-react";

export function HomePage() {
  return (
    <div className="w-full h-screen bg-[#080808] text-white overflow-hidden flex flex-col font-sans">
      
      {/* ── TOP NAV ── */}
      <nav className="absolute top-0 left-0 w-full z-50 flex items-center justify-between px-10 py-5 bg-gradient-to-b from-black/80 to-transparent">
        <div className="flex items-center gap-10">
          <h1
            className="text-3xl font-black select-none"
            style={{
              background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              letterSpacing: "0.15em",
              fontFamily: "'Impact', 'Arial Black', sans-serif",
            }}
          >
            BUSHFLIX
          </h1>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-white/70">
            <a href="#" className="text-white font-semibold">Home</a>
            <a href="#" className="hover:text-white/90 transition-colors">Movies</a>
            <a href="#" className="hover:text-white/90 transition-colors">TV Series</a>
            <a href="#" className="hover:text-white/90 transition-colors">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-6 text-white/80">
          <button className="hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full cursor-pointer flex items-center justify-center text-sm border border-blue-500/30 bg-blue-500/20 hover:border-blue-500/60 transition-colors">
            👨
          </div>
        </div>
      </nav>

      {/* ── HERO SECTION ── */}
      <div 
        className="relative shrink-0 flex items-center px-10"
        style={{ height: '45vh' }}
      >
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: `
              linear-gradient(to right, rgba(8,8,8,1) 0%, rgba(8,8,8,0.4) 60%, rgba(8,8,8,0) 100%),
              linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0) 25%),
              linear-gradient(135deg, #0f172a 0%, #31135e 50%, #1e3a8a 100%)
            `
          }}
        />
        <div className="relative z-10 max-w-2xl mt-12">
          <div className="flex items-center gap-3 mb-2 text-xs font-bold tracking-widest text-white/50 uppercase">
            <span>Bushflix Original</span>
            <span className="w-1 h-1 rounded-full bg-white/30" />
            <span className="text-yellow-500">4.8 ★</span>
          </div>
          <h2 className="text-6xl font-black mb-3 tracking-tight drop-shadow-lg font-serif">
            The Mountain Trail
          </h2>
          <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-xl text-balance">
            A family sets out on a cross-country adventure, only to discover that the greatest journey is the one that brings them closer together. Will they brave the storm?
          </p>
          <div className="flex items-center gap-4">
            <button 
              className="flex items-center gap-2 px-6 py-2.5 bg-white text-black rounded-md font-bold hover:bg-white/90 transition-all active:scale-95"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              Play Now
            </button>
            <button 
              className="flex items-center gap-2 px-6 py-2.5 bg-white/20 text-white rounded-md font-bold hover:bg-white/30 backdrop-blur-md transition-all active:scale-95"
            >
              <span className="text-xl leading-none">+</span>
              My List
            </button>
          </div>
        </div>
      </div>

      {/* ── CONTENT ROWS ── */}
      <div className="flex-1 flex flex-col justify-center px-10 gap-5 z-10 pb-4">
        
        {/* Row 1: Continue Watching */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white/90 flex items-center gap-2">
            Continue Watching
            <span className="text-xs font-normal text-white/40 border border-white/10 px-2 py-0.5 rounded-full">For Dad</span>
          </h3>
          <div className="flex gap-4">
            {[
              { title: "Ozark Escape", grad: "linear-gradient(135deg, #111827, #065f46)", progress: "75%" },
              { title: "Tech Hunters", grad: "linear-gradient(135deg, #312e81, #1e1b4b)", progress: "30%" },
              { title: "River's Edge", grad: "linear-gradient(135deg, #7c2d12, #450a0a)", progress: "90%" },
              { title: "Skyward", grad: "linear-gradient(135deg, #0f766e, #172554)", progress: "15%" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-md overflow-hidden border border-white/10 transition-transform duration-300 hover:scale-105 hover:border-white/30 hover:z-20 shadow-lg" style={{ width: 180, height: 100 }}>
                <div className="absolute inset-0" style={{ background: show.grad }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 p-3 flex flex-col justify-end">
                  <span className="text-sm font-bold text-white shadow-black drop-shadow-md">{show.title}</span>
                </div>
                {/* Progress Bar */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                  <div className="h-full bg-[#e50914]" style={{ width: show.progress }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Family Picks */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white/90">Family Picks</h3>
          <div className="flex gap-4">
            {[
              { title: "Campfire Tales", grad: "linear-gradient(135deg, #b45309, #78350f)" },
              { title: "The Magic Barn", grad: "linear-gradient(135deg, #4d7c0f, #14532d)" },
              { title: "Space Pups", grad: "linear-gradient(135deg, #6d28d9, #312e81)" },
              { title: "Ocean Deep", grad: "linear-gradient(135deg, #0369a1, #082f49)" },
              { title: "Mystery Island", grad: "linear-gradient(135deg, #be185d, #831843)" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-md overflow-hidden border border-white/10 transition-transform duration-300 hover:scale-105 hover:border-white/30 hover:z-20 shadow-lg" style={{ width: 160, height: 90 }}>
                <div className="absolute inset-0" style={{ background: show.grad }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-2 left-3 right-2">
                  <span className="text-xs font-bold text-white shadow-black drop-shadow-md">{show.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Row 3: New This Week */}
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-white/90">New This Week</h3>
          <div className="flex gap-4">
            {[
              { title: "Desert Sun", grad: "linear-gradient(135deg, #d97706, #9a3412)" },
              { title: "Neon City", grad: "linear-gradient(135deg, #c026d3, #701a75)" },
              { title: "Frozen Paths", grad: "linear-gradient(135deg, #0284c7, #1e3a8a)" },
              { title: "The Great Oak", grad: "linear-gradient(135deg, #16a34a, #064e3b)" },
              { title: "Silver Lining", grad: "linear-gradient(135deg, #475569, #0f172a)" },
            ].map((show, i) => (
              <div key={i} className="relative group cursor-pointer shrink-0 rounded-md overflow-hidden border border-white/10 transition-transform duration-300 hover:scale-105 hover:border-white/30 hover:z-20 shadow-lg" style={{ width: 160, height: 90 }}>
                <div className="absolute inset-0" style={{ background: show.grad }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                {i === 0 && <div className="absolute top-0 right-0 bg-[#e50914] text-[9px] font-bold px-1.5 py-0.5 rounded-bl-md">NEW</div>}
                <div className="absolute bottom-2 left-3 right-2">
                  <span className="text-xs font-bold text-white shadow-black drop-shadow-md">{show.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
