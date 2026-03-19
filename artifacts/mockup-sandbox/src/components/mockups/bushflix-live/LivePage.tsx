import { useState } from "react";
import { Search, Bell, Radio, Tv, Users } from "lucide-react";

const CATEGORIES = ["All", "News", "Sports", "Entertainment", "Kids", "Music", "Movies"];

const channels = [
  {
    id: 1,  name: "BushNews 24",   num: "CH 1",  cat: "News",
    img: "/__mockup/images/live-news-studio.png",
    program: "BREAKING: Markets in Focus",   next: "World Report",
    progress: 62, viewers: "1,247", end: "15:00",
    accent: "#e50914",
  },
  {
    id: 2,  name: "Sports Central", num: "CH 5",  cat: "Sports",
    img: "/__mockup/images/card-ozark.png",
    program: "Championship: Live Match",      next: "Post-Game Analysis",
    progress: 38, viewers: "4,891", end: "16:30",
    accent: "#f59e0b",
  },
  {
    id: 3,  name: "Family Fun",     num: "CH 9",  cat: "Entertainment",
    img: "/__mockup/images/hero-mountain.png",
    program: "The Mountain Trail",            next: "Campfire Stories",
    progress: 55, viewers: "832",   end: "14:45",
    accent: "#10b981",
  },
  {
    id: 4,  name: "BushKids",       num: "CH 12", cat: "Kids",
    img: "/__mockup/images/card-spacepups.png",
    program: "Space Pups — S2 E4",           next: "Dino Dash",
    progress: 80, viewers: "2,103", end: "14:30",
    accent: "#8b5cf6",
  },
  {
    id: 5,  name: "Cinema 24",      num: "CH 15", cat: "Movies",
    img: "/__mockup/images/backdrop-starfall.png",
    program: "Starfall — Live Premiere",     next: "Director Q&A",
    progress: 20, viewers: "3,560", end: "16:00",
    accent: "#3b82f6",
  },
  {
    id: 6,  name: "Nature World",   num: "CH 20", cat: "Entertainment",
    img: "/__mockup/images/card-campfire.png",
    program: "Amazon Expedition",            next: "Deep Sea Secrets",
    progress: 70, viewers: "621",   end: "15:15",
    accent: "#22c55e",
  },
  {
    id: 7,  name: "Music Live",     num: "CH 25", cat: "Music",
    img: "/__mockup/images/card-neoncity.png",
    program: "Neon City Concert Night",      next: "Top 40 Countdown",
    progress: 45, viewers: "1,874", end: "15:30",
    accent: "#ec4899",
  },
  {
    id: 8,  name: "BushMovies",     num: "CH 30", cat: "Movies",
    img: "/__mockup/images/backdrop-willow.png",
    program: "Willow Creek — Ep 5",         next: "Behind the Scenes",
    progress: 33, viewers: "988",   end: "15:45",
    accent: "#f97316",
  },
];

const epgData = [
  { ch: "CH 1  BushNews 24",    slots: ["14:00 • Morning Brief", "15:00 • World Report", "16:00 • Evening News"] },
  { ch: "CH 5  Sports Central", slots: ["13:00 • Pre-Match",     "14:30 • Live Match",    "16:30 • Analysis"]    },
  { ch: "CH 9  Family Fun",     slots: ["14:00 • Mountain Trail","14:45 • Campfire Tales","15:30 • Game Night"]  },
  { ch: "CH 12 BushKids",       slots: ["13:30 • Dino Dash",     "14:00 • Space Pups",   "14:30 • Art Attack"]  },
  { ch: "CH 15 Cinema 24",      slots: ["12:00 • Neon City",     "14:00 • Starfall Live","16:00 • Director Q&A"]},
];

const featured = channels[0];

export function LivePage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visible = activeCategory === "All"
    ? channels
    : channels.filter(c => c.cat === activeCategory);

  return (
    <div className="w-full h-screen bg-[#080808] text-white overflow-y-auto overflow-x-hidden flex flex-col font-sans">

      {/* NAV */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-10 py-4 shrink-0"
        style={{ background: "rgba(8,8,8,0.95)", borderBottom: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(12px)" }}>
        <div className="flex items-center gap-10">
          <h1 className="text-3xl font-black select-none"
            style={{
              background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
              letterSpacing: "0.15em", fontFamily: "'Impact', 'Arial Black', sans-serif",
            }}>BUSHFLIX</h1>
          <div className="flex items-center gap-6 text-sm font-medium text-white/70">
            <a href="#" className="hover:text-white/90 transition-colors">Home</a>
            <a href="#" className="hover:text-white/90 transition-colors">Movies</a>
            <a href="#" className="hover:text-white/90 transition-colors">TV Series</a>
            <a href="#" className="flex items-center gap-1.5 text-white font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
              </span>
              Live
            </a>
            <a href="#" className="hover:text-white/90 transition-colors">Kids</a>
          </div>
        </div>
        <div className="flex items-center gap-5 text-white/80">
          <button className="hover:text-white transition-colors"><Search className="w-5 h-5" /></button>
          <button className="hover:text-white transition-colors"><Bell className="w-5 h-5" /></button>
          <div className="w-9 h-9 rounded-xl overflow-hidden bg-gradient-to-br from-blue-700 to-blue-900">
            <img src="/__mockup/images/face-dad.png" alt="Dad" className="w-full h-full object-cover object-center" />
          </div>
        </div>
      </nav>

      {/* FEATURED HERO */}
      <div className="relative shrink-0" style={{ height: "38vh" }}>
        <img src={featured.img} alt={featured.name}
          className="absolute inset-0 w-full h-full object-cover object-center" />
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to right, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.55) 50%, rgba(8,8,8,0.1) 100%)"
        }} />
        <div className="absolute inset-0" style={{
          background: "linear-gradient(to top, rgba(8,8,8,1) 0%, rgba(8,8,8,0) 40%)"
        }} />

        <div className="absolute inset-0 flex items-center px-10">
          <div className="max-w-lg">
            {/* Live badge */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-md">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                </span>
                LIVE
              </div>
              <span className="text-white/50 text-xs font-semibold tracking-widest uppercase">{featured.num}</span>
              <div className="flex items-center gap-1 text-white/40 text-xs">
                <Users className="w-3 h-3" />
                <span>{featured.viewers} watching</span>
              </div>
            </div>

            <div className="flex items-center gap-3 mb-1">
              <Radio className="w-5 h-5 text-red-500 shrink-0" />
              <h2 className="text-4xl font-black tracking-tight">{featured.name}</h2>
            </div>
            <p className="text-white/70 text-sm font-semibold mb-1 ml-8">{featured.program}</p>
            <p className="text-white/30 text-xs mb-4 ml-8">Up next: {featured.next} · Ends {featured.end}</p>

            {/* Progress bar */}
            <div className="ml-8 mb-5">
              <div className="h-1 bg-white/15 rounded-full w-64">
                <div className="h-full bg-red-500 rounded-full" style={{ width: `${featured.progress}%` }} />
              </div>
              <div className="flex justify-between text-white/25 text-[10px] mt-1 w-64">
                <span>14:32</span><span>Ends {featured.end}</span>
              </div>
            </div>

            <div className="flex gap-3 ml-8">
              <button className="flex items-center gap-2 px-5 py-2.5 bg-red-600 text-white rounded-md font-bold hover:bg-red-500 transition-all active:scale-95 text-sm">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                Watch Live
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-white/10 text-white rounded-md font-bold hover:bg-white/20 backdrop-blur-md transition-all text-sm">
                <Tv className="w-3.5 h-3.5" /> Mini Player
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY TABS */}
      <div className="flex items-center gap-1 px-10 pt-4 pb-3 shrink-0 border-b border-white/5">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className="px-4 py-1.5 rounded-full text-sm font-medium transition-all"
            style={{
              background: activeCategory === cat ? "#e50914" : "rgba(255,255,255,0.07)",
              color: activeCategory === cat ? "#fff" : "rgba(255,255,255,0.5)",
            }}
          >{cat}</button>
        ))}
        <div className="ml-auto flex items-center gap-2 text-white/30 text-xs">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
          </span>
          {channels.length} channels live
        </div>
      </div>

      {/* CHANNEL GRID */}
      <div className="px-10 pt-5 pb-3 shrink-0">
        <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">Now Live</h3>
        <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
          {visible.map(ch => (
            <div key={ch.id}
              className="relative group cursor-pointer rounded-xl overflow-hidden border transition-all duration-200 hover:scale-[1.03] hover:z-10"
              style={{
                border: `1px solid rgba(255,255,255,0.08)`,
                boxShadow: `0 4px 20px rgba(0,0,0,0.4)`,
                aspectRatio: "16/9",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.border = `1px solid ${ch.accent}55`; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 32px ${ch.accent}30`; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.border = `1px solid rgba(255,255,255,0.08)`; (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px rgba(0,0,0,0.4)`; }}
            >
              <img src={ch.img} alt={ch.name} className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/10" />

              {/* Top badges */}
              <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-2">
                <span className="text-[9px] font-bold text-white/70 bg-black/50 px-1.5 py-0.5 rounded backdrop-blur-sm">
                  {ch.num}
                </span>
                <div className="flex items-center gap-1 bg-red-600/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded backdrop-blur-sm">
                  <span className="relative flex h-1.5 w-1.5 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-white" />
                  </span>
                  LIVE
                </div>
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 p-2.5">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-white leading-tight">{ch.name}</span>
                  <div className="flex items-center gap-0.5 text-white/40 text-[9px]">
                    <Users className="w-2.5 h-2.5" />{ch.viewers}
                  </div>
                </div>
                <p className="text-white/55 text-[10px] leading-tight truncate mb-1.5">{ch.program}</p>
                <div className="h-0.5 bg-white/15 rounded-full">
                  <div className="h-full rounded-full" style={{ width: `${ch.progress}%`, background: ch.accent }} />
                </div>
                <div className="flex justify-between text-white/25 text-[8px] mt-0.5">
                  <span>NOW</span><span>↑ {ch.next}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EPG — PROGRAM GUIDE */}
      <div className="px-10 pt-2 pb-6 shrink-0">
        <h3 className="text-sm font-semibold text-white/60 uppercase tracking-widest mb-4">Program Guide</h3>
        <div className="rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.07)" }}>
          {/* Time header */}
          <div className="grid text-[10px] font-bold text-white/30 uppercase tracking-widest px-4 py-2"
            style={{ gridTemplateColumns: "160px 1fr 1fr 1fr", background: "rgba(255,255,255,0.03)" }}>
            <span>Channel</span>
            <span>14:00 — 15:00</span>
            <span>15:00 — 16:00</span>
            <span>16:00 — 17:00</span>
          </div>
          {epgData.map((row, i) => (
            <div key={i}
              className="grid items-center px-4 py-2.5 border-t"
              style={{
                gridTemplateColumns: "160px 1fr 1fr 1fr",
                borderColor: "rgba(255,255,255,0.05)",
                background: i % 2 === 0 ? "rgba(255,255,255,0.015)" : "transparent",
              }}>
              <span className="text-[11px] font-semibold text-white/60 truncate pr-4">{row.ch}</span>
              {row.slots.map((slot, j) => (
                <div key={j}
                  className="mr-2 px-2.5 py-1.5 rounded-lg text-[10px] cursor-pointer transition-colors hover:bg-white/10"
                  style={{
                    background: j === 0 ? "rgba(229,9,20,0.18)" : "rgba(255,255,255,0.04)",
                    border: j === 0 ? "1px solid rgba(229,9,20,0.4)" : "1px solid rgba(255,255,255,0.06)",
                    color: j === 0 ? "#fff" : "rgba(255,255,255,0.45)",
                  }}>
                  {j === 0 && (
                    <div className="flex items-center gap-1 mb-0.5">
                      <span className="text-red-500 font-bold text-[8px]">● LIVE NOW</span>
                    </div>
                  )}
                  {slot}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
