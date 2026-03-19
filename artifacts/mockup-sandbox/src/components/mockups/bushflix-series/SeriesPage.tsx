import { useState } from "react";
import { Search, Bell, Play, Plus, Star, ChevronDown, Check } from "lucide-react";

export function SeriesPage() {
  const [activeSeason, setActiveSeason] = useState(1);
  const [inWatchlist, setInWatchlist] = useState(false);

  return (
    <div className="w-full h-screen bg-[#060606] text-white font-sans overflow-x-hidden overflow-y-auto pb-12">

      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-10 py-4 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-10">
          <h1 className="text-3xl font-black select-none tracking-widest"
            style={{ background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", fontFamily: "'Impact', 'Arial Black', sans-serif" }}>
            BUSHFLIX
          </h1>
          <div className="flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-white/60 hover:text-white">Home</a>
            <a href="#" className="text-white/60 hover:text-white">Movies</a>
            <a href="#" className="text-white font-semibold">TV Series</a>
            <a href="#" className="text-white/60 hover:text-white">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-5 text-white/80">
          <button className="hover:text-white"><Search className="w-5 h-5" /></button>
          <button className="hover:text-white"><Bell className="w-5 h-5" /></button>
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center border border-white/10 text-base">👨</div>
            <ChevronDown className="w-4 h-4 text-white/50" />
          </div>
        </div>
      </nav>

      {/* HERO */}
      <div className="relative w-full" style={{ height: "48vh", minHeight: 340 }}>
        <img src="/__mockup/images/backdrop-willow.png" alt="Willow Creek backdrop"
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060606]/80 via-[#060606]/30 to-transparent" />

        <div className="absolute bottom-0 left-0 w-full px-10 pb-7 flex items-end gap-7">

          {/* Glass series poster */}
          <div className="shrink-0 relative" style={{ width: 120, height: 176 }}>
            <img src="/__mockup/images/poster-willow.png" alt="Willow Creek poster"
              className="w-full h-full object-cover rounded-xl" />
            {/* glass overlay */}
            <div className="absolute inset-0 rounded-xl" style={{
              background: "linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.0) 60%)",
              border: "1px solid rgba(255,255,255,0.28)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.22)",
            }} />
          </div>

          <div className="flex-1 pb-1">
            <h2 className="text-5xl font-extrabold tracking-tight mb-2 text-white drop-shadow-xl">Willow Creek</h2>
            <div className="flex flex-wrap items-center gap-2 text-white/65 text-sm mb-3">
              <span>2023</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span className="px-1.5 py-0.5 border border-white/25 rounded text-xs">TV-14</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span>3 Seasons</span>
              <span className="w-1 h-1 rounded-full bg-white/30" />
              <span>Drama / Family</span>
            </div>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              <div className="flex items-center text-yellow-400">
                {[...Array(4)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                <Star className="w-3.5 h-3.5 fill-current opacity-40" />
                <span className="ml-2 text-white/85 font-medium text-sm">4.7/5</span>
                <span className="ml-1 text-white/40 text-xs">· 3.4k ratings</span>
              </div>
              <div className="flex gap-2">
                <span className="px-2 py-0.5 bg-white/10 rounded-full text-[10px] font-semibold uppercase border border-white/5 text-white/70">Family Friendly</span>
                <span className="px-2 py-0.5 bg-white/10 rounded-full text-[10px] font-semibold uppercase border border-white/5 text-white/70">Drama</span>
                <span className="px-2 py-0.5 bg-[#e50914]/20 text-[#ff4f2b] rounded-full text-[10px] font-semibold uppercase border border-[#e50914]/30">Award Winner</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-2.5 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
                style={{ background: "#e50914", boxShadow: "0 0 16px rgba(229,9,20,0.4)" }}>
                <Play className="w-4 h-4 fill-current" /> Play S1E1
              </button>
              <button onClick={() => setInWatchlist(!inWatchlist)}
                className="flex items-center gap-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/15 rounded-lg font-semibold backdrop-blur-sm transition-all">
                {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />} Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BELOW HERO */}
      <div className="px-10 mt-8 grid grid-cols-12 gap-10">

        {/* Left: Season tabs + episodes */}
        <div className="col-span-7 flex flex-col gap-5">
          <div className="flex items-center gap-8 border-b border-white/10">
            {[1, 2, 3].map((s) => (
              <button key={s} onClick={() => setActiveSeason(s)}
                className={`pb-3 text-base font-medium relative transition-colors ${activeSeason === s ? "text-white" : "text-white/35 hover:text-white/65"}`}>
                Season {s}
                {activeSeason === s && <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#e50914] rounded-t-sm" />}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2">
            {[
              { ep: 1, title: "The Return",       desc: "After 10 years away, Sarah comes back to Willow Creek to settle her family's estate.",     dur: "45 min", img: "/__mockup/images/backdrop-willow.png" },
              { ep: 2, title: "Old Friends",       desc: "A chance encounter at the local diner stirs up complicated feelings and old rivalries.",    dur: "42 min", img: "/__mockup/images/card-campfire.png" },
              { ep: 3, title: "The Festival",      desc: "The town prepares for the annual harvest festival. A storm threatens the event.",           dur: "48 min", img: "/__mockup/images/hero-mountain.png" },
              { ep: 4, title: "Secrets Buried",    desc: "Sarah uncovers a hidden diary in the attic that changes everything she knew.",              dur: "43 min", img: "/__mockup/images/card-ozark.png" },
            ].map((episode) => (
              <div key={episode.ep} className="flex items-center gap-4 p-3 rounded-xl hover:bg-white/5 cursor-pointer group">
                <span className="text-lg font-bold text-white/20 w-6 text-center group-hover:text-white/45 transition-colors shrink-0">{episode.ep}</span>
                {/* Episode thumbnail with glass feel */}
                <div className="relative shrink-0 rounded-lg overflow-hidden" style={{ width: 128, height: 72 }}>
                  <img src={episode.img} alt={episode.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{
                    background: "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.3) 100%)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: "0.5rem",
                  }} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-sm">
                      <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-white/90 group-hover:text-white mb-0.5">{episode.title}</h4>
                  <p className="text-xs text-white/45 line-clamp-2">{episode.desc}</p>
                </div>
                <span className="text-xs text-white/25 shrink-0">{episode.dur}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: synopsis + details + recs */}
        <div className="col-span-5 flex flex-col gap-6">
          <p className="text-white/60 text-sm leading-relaxed">
            When a successful city lawyer inherits her estranged grandfather's property in the small, quirky town of Willow Creek,
            she expects a quick sale. Instead, she finds herself entangled in the lives of the eccentric locals, uncovering family
            secrets, and discovering what it truly means to be home.
          </p>

          <div className="rounded-xl p-5 border border-white/5" style={{ background: "#111" }}>
            <h3 className="text-white/85 font-semibold mb-3 text-xs tracking-widest uppercase">About the Show</h3>
            <div className="space-y-2.5 text-sm">
              {[["Creator","Elena Rostova"],["Genre","Family Drama"],["Network","Bushflix Original"],["Premiered","Oct 2023"]].map(([k,v]) => (
                <div key={k} className="flex justify-between border-b border-white/5 pb-2 last:border-0">
                  <span className="text-white/35">{k}</span>
                  <span className="text-white/75 font-medium">{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white/85 font-semibold mb-3 text-xs tracking-widest uppercase">You May Also Like</h3>
            <div className="flex flex-col gap-2">
              {[
                { title: "Northern Lights",    desc: "Drama · 2021",   img: "/__mockup/images/card-ozark.png" },
                { title: "The Family Table",   desc: "Comedy · 2022",  img: "/__mockup/images/card-campfire.png" },
                { title: "Riverside",          desc: "Mystery · 2024", img: "/__mockup/images/card-neoncity.png" },
              ].map((rec, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer group">
                  <div className="relative w-20 h-12 rounded-lg overflow-hidden shrink-0 border border-white/10">
                    <img src={rec.img} alt={rec.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 60%)" }} />
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-white/85 group-hover:text-white">{rec.title}</h5>
                    <p className="text-xs text-white/35">{rec.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
