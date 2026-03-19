import React, { useState } from "react";
import { Search, Bell, User, Play, Plus, Star, ChevronDown, Check } from "lucide-react";

export function SeriesPage() {
  const [activeSeason, setActiveSeason] = useState(1);
  const [inWatchlist, setInWatchlist] = useState(false);

  return (
    <div className="w-full min-h-screen bg-[#060606] text-white font-sans overflow-x-hidden pb-16">
      {/* ── TOP NAVIGATION ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-5 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
        <div className="flex items-center gap-10">
          {/* Logo */}
          <h1
            className="text-3xl font-black select-none tracking-widest"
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

          {/* Nav Links */}
          <div className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-white/60 hover:text-white transition-colors">Home</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Movies</a>
            <a href="#" className="text-white transition-colors font-semibold">TV Series</a>
            <a href="#" className="text-white/60 hover:text-white transition-colors">Kids</a>
          </div>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-6 text-white/80">
          <button className="hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-md bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center border border-white/10 shadow-sm">
              <span className="text-sm">👨</span>
            </div>
            <ChevronDown className="w-4 h-4 text-white/60" />
          </div>
        </div>
      </nav>

      {/* ── HERO / BACKDROP ── */}
      <div className="relative w-full h-[45vh] min-h-[360px] max-h-[500px] flex items-end">
        {/* Warm Gradient Backdrop */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            background: "linear-gradient(to top right, #051923, #003554, #bc4749, #f2e8cf)",
            opacity: 0.7,
          }}
        />
        {/* Vignette and Fades */}
        <div className="absolute inset-0 z-0 bg-gradient-to-t from-[#060606] via-[#060606]/60 to-transparent" />
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#060606] via-[#060606]/40 to-transparent" />
        
        {/* Hero Content Overlay */}
        <div className="relative z-10 w-full max-w-screen-xl mx-auto px-8 pb-8 flex items-end gap-6">
          {/* Series Poster Thumbnail */}
          <div 
            className="w-[80px] h-[110px] shrink-0 rounded-lg shadow-2xl border border-white/20 overflow-hidden"
            style={{
              background: "linear-gradient(135deg, #a4161a 0%, #660708 100%)",
            }}
          >
            <div className="w-full h-full flex items-center justify-center opacity-30">
              <span className="text-4xl font-serif">W</span>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-2 text-white drop-shadow-lg">
              Willow Creek
            </h2>
            
            {/* Metadata Row */}
            <div className="flex flex-wrap items-center gap-2 text-white/70 text-sm font-medium mb-3">
              <span>2023</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="px-1.5 py-0.5 border border-white/30 rounded text-xs">TV-14</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>3 Seasons</span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>Drama / Family</span>
            </div>

            {/* Rating & Tags */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="flex items-center text-[#ffc200]">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current opacity-50" />
                <span className="ml-2 text-white/90 font-medium text-sm">4.7/5</span>
                <span className="ml-1 text-white/50 text-xs">· 3.4k ratings</span>
              </div>
              <div className="hidden sm:flex gap-2">
                <span className="px-2 py-1 bg-white/10 rounded-full text-[10px] font-semibold tracking-wider uppercase border border-white/5 text-white/80">Family Friendly</span>
                <span className="px-2 py-1 bg-white/10 rounded-full text-[10px] font-semibold tracking-wider uppercase border border-white/5 text-white/80">Drama</span>
                <span className="px-2 py-1 bg-[#e50914]/20 text-[#ff4f2b] rounded-full text-[10px] font-semibold tracking-wider uppercase border border-[#e50914]/30">Award Winner</span>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4">
              <button 
                className="flex items-center gap-2 px-6 py-2.5 bg-[#e50914] hover:bg-[#f6121d] text-white rounded-md font-semibold transition-all shadow-[0_0_15px_rgba(229,9,20,0.4)] hover:shadow-[0_0_20px_rgba(229,9,20,0.6)] hover:-translate-y-0.5"
              >
                <Play className="w-5 h-5 fill-current" />
                Play S1E1
              </button>
              <button 
                onClick={() => setInWatchlist(!inWatchlist)}
                className="flex items-center gap-2 px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-md font-semibold transition-all backdrop-blur-sm hover:-translate-y-0.5"
              >
                {inWatchlist ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                Watchlist
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── BELOW HERO ── */}
      <div className="max-w-screen-xl mx-auto px-8 mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column - 60% */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
          {/* Season Tabs */}
          <div className="flex items-center gap-8 border-b border-white/10">
            {[1, 2, 3].map((season) => (
              <button
                key={season}
                onClick={() => setActiveSeason(season)}
                className={`pb-3 text-lg font-medium transition-colors relative ${
                  activeSeason === season ? "text-white" : "text-white/40 hover:text-white/70"
                }`}
              >
                Season {season}
                {activeSeason === season && (
                  <span className="absolute bottom-0 left-0 w-full h-1 bg-[#e50914] rounded-t-sm" />
                )}
              </button>
            ))}
          </div>

          {/* Episode List */}
          <div className="flex flex-col gap-4">
            {[
              { ep: 1, title: "The Return", desc: "After 10 years away, Sarah comes back to Willow Creek to settle her family's estate.", dur: "45 min", color: "from-amber-600 to-red-800" },
              { ep: 2, title: "Old Friends", desc: "A chance encounter at the local diner stirs up complicated feelings and old rivalries.", dur: "42 min", color: "from-teal-700 to-emerald-900" },
              { ep: 3, title: "The Festival", desc: "The town prepares for the annual harvest festival. A storm threatens the event.", dur: "48 min", color: "from-indigo-600 to-purple-800" },
              { ep: 4, title: "Secrets Buried", desc: "Sarah uncovers a hidden diary in the attic that changes everything she knew.", dur: "43 min", color: "from-rose-600 to-orange-800" },
            ].map((episode, idx) => (
              <div 
                key={episode.ep}
                className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group"
              >
                <span className="text-xl font-bold text-white/20 w-8 text-center group-hover:text-white/50 transition-colors">
                  {episode.ep}
                </span>
                
                {/* Episode Thumbnail */}
                <div 
                  className={`w-[120px] h-[68px] rounded-md shrink-0 bg-gradient-to-br ${episode.color} shadow-inner border border-white/10 relative overflow-hidden flex items-center justify-center`}
                >
                  <div className="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
                    <Play className="w-4 h-4 text-white fill-current ml-0.5" />
                  </div>
                </div>

                <div className="flex-1 min-w-0 pr-4">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-base font-semibold text-white/90 group-hover:text-white truncate">
                      {episode.title}
                    </h4>
                  </div>
                  <p className="text-sm text-white/50 line-clamp-2">
                    {episode.desc}
                  </p>
                </div>

                <span className="text-xs text-white/30 font-medium shrink-0">
                  {episode.dur}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - 40% */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-8">
          
          {/* Synopsis */}
          <div className="text-white/70 text-base leading-relaxed">
            <p>
              When a successful city lawyer inherits her estranged grandfather's property in the small, quirky town of Willow Creek, she expects a quick sale. Instead, she finds herself entangled in the lives of the eccentric locals, uncovering family secrets, and discovering what it truly means to be home.
            </p>
          </div>

          {/* About Card */}
          <div className="bg-[#111] border border-white/5 rounded-xl p-5 shadow-lg">
            <h3 className="text-white/90 font-semibold mb-4 text-sm tracking-wider uppercase">About the Show</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/40">Creator</span>
                <span className="text-white/80 font-medium">Elena Rostova</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/40">Genre</span>
                <span className="text-white/80 font-medium">Family Drama</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-white/40">Network</span>
                <span className="text-white/80 font-medium">Bushflix Original</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40">Premiered</span>
                <span className="text-white/80 font-medium">October 2023</span>
              </div>
            </div>
          </div>

          {/* You May Also Like */}
          <div>
            <h3 className="text-white/90 font-semibold mb-4 text-sm tracking-wider uppercase">You May Also Like</h3>
            <div className="flex flex-col gap-3">
              {[
                { title: "Northern Lights", desc: "Drama · 2021", color: "from-cyan-800 to-blue-900" },
                { title: "The Family Table", desc: "Comedy · 2022", color: "from-orange-600 to-red-800" },
                { title: "Riverside", desc: "Mystery · 2024", color: "from-slate-700 to-zinc-900" },
              ].map((rec, i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className={`w-[80px] h-[45px] rounded bg-gradient-to-br ${rec.color} shrink-0 border border-white/10 flex items-center justify-center opacity-80 group-hover:opacity-100 transition-opacity`} />
                  <div>
                    <h5 className="text-sm font-medium text-white/90 group-hover:text-white transition-colors">{rec.title}</h5>
                    <p className="text-xs text-white/40">{rec.desc}</p>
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
