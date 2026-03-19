import { useState } from "react";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/__mockup/images/family-bg.png')" }}
      />

      {/* Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />

      {/* Logo / Header */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-10">
        <h1
          className="text-5xl font-black tracking-wider text-transparent select-none"
          style={{
            background: "linear-gradient(135deg, #e50914 0%, #ff6b35 60%, #ffd700 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            textShadow: "none",
            letterSpacing: "0.15em",
            fontFamily: "'Bebas Neue', 'Impact', 'Arial Black', sans-serif",
          }}
        >
          BUSHFLIX
        </h1>
        <p className="text-center text-white/50 text-xs tracking-[0.3em] uppercase mt-0.5">
          Family Streaming
        </p>
      </div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-[420px] mx-4">
        {/* Glass Card */}
        <div
          className="rounded-2xl p-8 pt-10"
          style={{
            background: "rgba(10, 10, 10, 0.82)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 32px 64px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          <h2 className="text-white text-2xl font-bold mb-1 text-center">
            Welcome back
          </h2>
          <p className="text-white/40 text-sm text-center mb-8">
            Sign in to continue watching
          </p>

          {/* Form */}
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="block text-white/60 text-xs font-medium tracking-wider uppercase">
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3.5 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "1px solid rgba(229,9,20,0.6)";
                    e.target.style.background = "rgba(255,255,255,0.09)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.target.style.background = "rgba(255,255,255,0.06)";
                    e.target.style.boxShadow = "none";
                  }}
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="block text-white/60 text-xs font-medium tracking-wider uppercase">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3.5 pr-12 rounded-xl text-white placeholder-white/25 text-sm outline-none transition-all duration-200"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                  onFocus={(e) => {
                    e.target.style.border = "1px solid rgba(229,9,20,0.6)";
                    e.target.style.background = "rgba(255,255,255,0.09)";
                    e.target.style.boxShadow = "0 0 0 3px rgba(229,9,20,0.12)";
                  }}
                  onBlur={(e) => {
                    e.target.style.border = "1px solid rgba(255,255,255,0.1)";
                    e.target.style.background = "rgba(255,255,255,0.06)";
                    e.target.style.boxShadow = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  ) : (
                    <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div
                  className="w-4 h-4 rounded flex items-center justify-center transition-all cursor-pointer"
                  style={{
                    background: rememberMe ? "rgba(229,9,20,0.9)" : "rgba(255,255,255,0.08)",
                    border: rememberMe ? "1px solid rgba(229,9,20,0.9)" : "1px solid rgba(255,255,255,0.2)",
                  }}
                  onClick={() => setRememberMe(!rememberMe)}
                >
                  {rememberMe && (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
                <span className="text-white/40 text-xs group-hover:text-white/60 transition-colors select-none">
                  Remember me
                </span>
              </label>
              <button type="button" className="text-xs text-white/40 hover:text-red-400 transition-colors">
                Forgot password?
              </button>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white text-sm tracking-wide mt-2 transition-all duration-200 active:scale-[0.98] relative overflow-hidden group"
              style={{
                background: "linear-gradient(135deg, #e50914 0%, #c0060f 100%)",
                boxShadow: "0 4px 24px rgba(229,9,20,0.35)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 6px 32px rgba(229,9,20,0.55)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.boxShadow = "0 4px 24px rgba(229,9,20,0.35)";
                (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
              }}
            >
              <span className="relative z-10">Sign In</span>
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span className="text-white/25 text-xs">or</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Profile Switcher */}
          <div className="text-center">
            <p className="text-white/30 text-xs mb-3">Switch profile</p>
            <div className="flex justify-center gap-3">
              {[
                { name: "Dad", color: "from-blue-600 to-blue-800", initial: "D" },
                { name: "Mom", color: "from-purple-600 to-purple-800", initial: "M" },
                { name: "Kid", color: "from-orange-500 to-orange-700", initial: "K" },
                { name: "Teen", color: "from-emerald-600 to-emerald-800", initial: "T" },
              ].map((profile) => (
                <button
                  key={profile.name}
                  type="button"
                  className="flex flex-col items-center gap-1.5 group"
                >
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${profile.color} flex items-center justify-center text-white font-bold text-base transition-all duration-200 group-hover:scale-110 group-hover:shadow-lg`}
                    style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.4)" }}
                  >
                    {profile.initial}
                  </div>
                  <span className="text-white/30 text-[10px] group-hover:text-white/60 transition-colors">
                    {profile.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-white/20 text-xs mt-6">
            Don't have access?{" "}
            <button type="button" className="text-red-500/60 hover:text-red-400 transition-colors">
              Request an invite
            </button>
          </p>
        </div>

        {/* Bottom badge */}
        <p className="text-center text-white/15 text-[10px] mt-4 tracking-widest uppercase">
          Private · Members Only · Family Access
        </p>
      </div>
    </div>
  );
}
