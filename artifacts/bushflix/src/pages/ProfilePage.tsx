import { useLocation } from "wouter";

const profiles = [
  { name: "Dad",    img: "/images/face-dad.png",    color: "#1d4ed8" },
  { name: "Mom",    img: "/images/face-mom.png",    color: "#7c3aed" },
  { name: "Maggie", img: "/images/face-maggie.png", color: "#db2777" },
  { name: "Mati",   img: "/images/face-mati.png",   color: "#ea580c" },
  { name: "Pietro", img: "/images/face-pietro.png", color: "#059669" },
];

export default function ProfilePage() {
  const [, navigate] = useLocation();

  function selectProfile(name: string) {
    localStorage.setItem("bushflix-profile", name);
    navigate("/home");
  }

  return (
    <div
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
      style={{ background: "#0a0a0a" }}
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{ background: "radial-gradient(ellipse at 50% 60%, #1e1b4b 0%, transparent 70%)" }}
      />

      <button
        onClick={() => navigate("/")}
        className="absolute top-8 left-8 z-10 text-3xl font-black select-none"
        style={{
          background: "linear-gradient(135deg, #e50914 0%, #ff4f2b 55%, #ffc200 100%)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text",
          letterSpacing: "0.18em", fontFamily: "'Impact', 'Arial Black', sans-serif",
        }}
      >
        BUSHFLIX
      </button>

      <h2 className="relative text-white text-2xl font-semibold mb-2 mt-16">Who's watching?</h2>
      <p className="relative text-white/35 text-sm mb-10 text-center">Choose your profile to continue</p>

      {/* Grid: 3 columns on mobile, 5 in a row on desktop */}
      <div className="relative grid gap-5 w-full max-w-md"
        style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        {profiles.map((p) => (
          <button
            key={p.name}
            onClick={() => selectProfile(p.name)}
            className="flex flex-col items-center gap-3 group"
          >
            <div
              className="w-full aspect-square rounded-xl overflow-hidden transition-all duration-200 group-hover:scale-105 group-active:scale-95"
              style={{
                border: `2px solid ${p.color}44`,
                boxShadow: `0 8px 32px ${p.color}22`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.border = `2px solid ${p.color}cc`;
                el.style.boxShadow = `0 12px 40px ${p.color}55`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement;
                el.style.border = `2px solid ${p.color}44`;
                el.style.boxShadow = `0 8px 32px ${p.color}22`;
              }}
            >
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover object-center"
                draggable={false}
              />
            </div>
            <span className="text-white/55 text-sm font-medium group-hover:text-white transition-colors">
              {p.name}
            </span>
          </button>
        ))}

        {/* Add Profile — spans remaining space in the grid */}
        <button className="flex flex-col items-center gap-3 group">
          <div
            className="w-full aspect-square rounded-xl flex items-center justify-center transition-all duration-200 group-hover:border-white/25"
            style={{ border: "2px dashed rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.03)" }}
          >
            <span className="text-white/25 text-3xl leading-none group-hover:text-white/50 transition-colors">+</span>
          </div>
          <span className="text-white/25 text-sm group-hover:text-white/50 transition-colors">Add Profile</span>
        </button>
      </div>
    </div>
  );
}
