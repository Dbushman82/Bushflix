import { useState } from "react";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image — positioned top so faces are visible */}
      <div
        className="absolute inset-0 bg-no-repeat"
        style={{
          backgroundImage: "url('/__mockup/images/family-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 15%",
        }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

      {/* Login Card — logo baked in at the top */}
      <div className="relative z-10 w-full max-w-[400px] mx-4">
        <div
          className="rounded-2xl overflow-hidden"
          style={{
            background: "rgba(8, 8, 8, 0.85)",
            backdropFilter: "blur(28px)",
            WebkitBackdropFilter: "blur(28px)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: "0 32px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.07)",
          }}
        >
          {/* Logo Header */}
          <div
            className="px-8 pt-7 pb-5 text-center"
            style={{
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              background: "rgba(229,9,20,0.04)",
            }}
          >
            <h1
              className="text-4xl font-black select-none"
              style={{
                background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "0.18em",
                fontFamily: "'Impact', 'Arial Black', sans-serif",
              }}
            >
              BUSHFLIX
            </h1>
            <p className="text-white/35 text-[10px] tracking-[0.35em] uppercase mt-1">
              Private Family Streaming
            </p>
          </div>

          {/* Form Body */}
          <div className="px-8 py-6">
            <h2 className="text-white text-xl font-semibold mb-0.5">Welcome back</h2>
            <p className="text-white/35 text-sm mb-6">Sign in to continue watching</p>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              {/* Email */}
              <div className="space-y-1.5">
                <label className="block text-white/50 text-[11px] font-medium tracking-widest uppercase">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl text-white placeholder-white/20 text-sm outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "1px solid rgba(229,9,20,0.55)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.1)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label className="block text-white/50 text-[11px] font-medium tracking-widest uppercase">
                  Password
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-3 pr-11 rounded-xl text-white placeholder-white/20 text-sm outline-none transition-all duration-200"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                    onFocus={(e) => {
                      e.target.style.border = "1px solid rgba(229,9,20,0.55)";
                      e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.1)";
                    }}
                    onBlur={(e) => {
                      e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                      e.target.style.boxShadow = "none";
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/55 transition-colors"
                  >
                    {showPassword ? (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* Remember + Forgot */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer group" onClick={() => setRememberMe(!rememberMe)}>
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center transition-all"
                    style={{
                      background: rememberMe ? "#e50914" : "rgba(255,255,255,0.07)",
                      border: rememberMe ? "1px solid #e50914" : "1px solid rgba(255,255,255,0.18)",
                    }}
                  >
                    {rememberMe && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className="text-white/35 text-xs group-hover:text-white/55 transition-colors select-none">
                    Remember me
                  </span>
                </label>
                <button type="button" className="text-xs text-white/35 hover:text-red-400 transition-colors">
                  Forgot password?
                </button>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl font-semibold text-white text-sm tracking-wide transition-all duration-200 active:scale-[0.98] mt-1"
                style={{
                  background: "linear-gradient(135deg, #e50914 0%, #b8060f 100%)",
                  boxShadow: "0 4px 20px rgba(229,9,20,0.4)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 28px rgba(229,9,20,0.6)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 20px rgba(229,9,20,0.4)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                }}
              >
                Sign In
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
              <span className="text-white/20 text-xs">switch profile</span>
              <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
            </div>

            {/* Profile Switcher */}
            <div className="flex justify-center gap-3">
              {[
                { name: "Dad", color: "#1d4ed8", emoji: "👨" },
                { name: "Mom", color: "#7c3aed", emoji: "👩" },
                { name: "Kid", color: "#ea580c", emoji: "👦" },
                { name: "Teen", color: "#059669", emoji: "🧑" },
              ].map((profile) => (
                <button key={profile.name} type="button" className="flex flex-col items-center gap-1.5 group">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all duration-200 group-hover:scale-110"
                    style={{
                      background: profile.color + "22",
                      border: `1px solid ${profile.color}44`,
                      boxShadow: `0 2px 12px ${profile.color}33`,
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.background = profile.color + "44";
                      (e.currentTarget as HTMLDivElement).style.border = `1px solid ${profile.color}99`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.background = profile.color + "22";
                      (e.currentTarget as HTMLDivElement).style.border = `1px solid ${profile.color}44`;
                    }}
                  >
                    {profile.emoji}
                  </div>
                  <span className="text-white/25 text-[10px] group-hover:text-white/50 transition-colors">
                    {profile.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Footer */}
            <p className="text-center text-white/20 text-xs mt-5">
              Don't have access?{" "}
              <button type="button" className="text-red-500/50 hover:text-red-400 transition-colors">
                Request an invite
              </button>
            </p>
          </div>
        </div>

        {/* Bottom tag */}
        <p className="text-center text-white/12 text-[10px] mt-3 tracking-[0.3em] uppercase">
          Private · Members Only
        </p>
      </div>
    </div>
  );
}
