import { useState } from "react";
import { useLocation } from "wouter";

export default function LoginPage() {
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  function handleSignIn(e: React.FormEvent) {
    e.preventDefault();
    navigate("/profile");
  }

  return (
    <div className="relative w-full min-h-screen flex overflow-hidden">

      {/* ── BACKGROUND (always visible, full-bleed on mobile) ── */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-no-repeat"
          style={{ backgroundImage: "url('/images/family-bg.png')", backgroundSize: "cover", backgroundPosition: "center 15%" }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
        {/* On desktop: fade right edge into the panel */}
        <div className="absolute inset-0 hidden md:block"
          style={{ background: "linear-gradient(to right, transparent 40%, rgba(6,6,6,0.97) 70%, rgba(6,6,6,1) 100%)" }} />
        {/* On mobile: darken more so form is legible */}
        <div className="absolute inset-0 md:hidden bg-black/60" />
      </div>

      {/* ── LOGO (top-left, always visible) ── */}
      <div className="absolute top-8 left-8 z-10">
        <h1 className="text-4xl md:text-5xl font-black select-none"
          style={{ background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", letterSpacing: "0.18em", fontFamily: "'Impact', 'Arial Black', sans-serif" }}>
          BUSHFLIX
        </h1>
        <p className="text-white/40 text-[10px] tracking-[0.3em] uppercase mt-0.5">Private Family Streaming</p>
      </div>

      {/* ── SPACER: pushes form to right on desktop ── */}
      <div className="hidden md:flex flex-1" />

      {/* ── LOGIN PANEL ── */}
      <div className="relative z-10 w-full md:w-[420px] md:shrink-0 flex items-center justify-center min-h-screen md:min-h-0"
        style={{ background: "rgba(6,6,6,0)" }}>
        <div className="w-full max-w-sm md:max-w-none mx-auto px-6 py-8 md:px-10 md:py-8 rounded-2xl md:rounded-none"
          style={{ background: "rgba(6,6,6,0.88)", backdropFilter: "blur(16px)", border: "1px solid rgba(255,255,255,0.06)" }}>

          {/* Spacer for logo on mobile */}
          <div className="h-16 md:h-0" />

          <h2 className="text-white text-2xl font-bold mb-1">Welcome back</h2>
          <p className="text-white/35 text-sm mb-1">Sign in to continue watching</p>
          <p className="text-white/25 text-xs mb-6 italic">Any email and password will work for this demo</p>

          <form className="space-y-4" onSubmit={handleSignIn}>
            <div className="space-y-1.5">
              <label className="block text-white/45 text-[11px] font-medium tracking-widest uppercase">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com" autoComplete="email"
                className="w-full px-4 py-3 rounded-xl text-white placeholder-white/20 text-sm outline-none transition-all duration-200"
                style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                onFocus={(e) => { e.target.style.border = "1px solid rgba(229,9,20,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.1)"; }}
                onBlur={(e) => { e.target.style.border = "1px solid rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-white/45 text-[11px] font-medium tracking-widest uppercase">Password</label>
              <div className="relative">
                <input type={showPassword ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 rounded-xl text-white placeholder-white/20 text-sm outline-none transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                  onFocus={(e) => { e.target.style.border = "1px solid rgba(229,9,20,0.55)"; e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.1)"; }}
                  onBlur={(e) => { e.target.style.border = "1px solid rgba(255,255,255,0.1)"; e.target.style.boxShadow = "none"; }}
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/55 transition-colors">
                  {showPassword ? (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                  ) : (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group" onClick={() => setRememberMe(!rememberMe)}>
                <div className="w-4 h-4 rounded flex items-center justify-center transition-all"
                  style={{ background: rememberMe ? "#e50914" : "rgba(255,255,255,0.07)", border: rememberMe ? "1px solid #e50914" : "1px solid rgba(255,255,255,0.18)" }}>
                  {rememberMe && <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                </div>
                <span className="text-white/35 text-xs group-hover:text-white/55 transition-colors select-none">Remember me</span>
              </label>
              <button type="button" className="text-xs text-white/35 hover:text-red-400 transition-colors">Forgot password?</button>
            </div>

            <button type="submit"
              className="w-full py-3 rounded-xl font-semibold text-white text-sm tracking-wide transition-all duration-200 active:scale-[0.98] mt-1"
              style={{ background: "linear-gradient(135deg, #e50914 0%, #b8060f 100%)", boxShadow: "0 4px 20px rgba(229,9,20,0.4)" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 28px rgba(229,9,20,0.6)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(229,9,20,0.4)"; (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"; }}
            >Sign In</button>
          </form>

          <p className="text-center text-white/20 text-xs mt-6">
            Don't have access?{" "}
            <button type="button" className="text-red-500/50 hover:text-red-400 transition-colors">Request an invite</button>
          </p>
        </div>
      </div>
    </div>
  );
}
