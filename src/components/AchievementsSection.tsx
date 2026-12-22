const experiences = [
  {
    role: "Summer Intern — Web Application Development",
    organization: "National Institute of Technology, Andhra Pradesh",
    period: "21 May 2026 – 3 Jul 2026 • Offline Mode",
    description:
      "Completed Summer Internship in Web Application Development at the Dept. of Computer Science and Engineering, NIT Andhra Pradesh.",
  },
  {
    role: "Campus Intern — Gen AI",
    organization: "Huebits Tech Pvt. Ltd.",
    period: "08 Jun 2026 – 11 Jul 2026",
    description:
      'Worked on the project titled "AI driven bank assistant for transaction analysis and customer support."',
  },
];

export default function AchievementsSection() {
  return (
    <section
      id="achievements"
      className="relative w-full bg-black text-white px-4 sm:px-8 md:px-16 lg:px-24 py-16 md:py-24 overflow-hidden"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Label */}
        <div className="flex items-center justify-center gap-4 mb-5">
          <div className="w-10 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.45em] text-white/40 font-mono">
            Experience &amp; Achievements
          </span>
          <div className="w-10 h-px bg-white/20" />
        </div>

        {/* Heading */}
        <h2
          className="text-center font-black tracking-tight leading-none mb-14 bg-gradient-to-b from-white via-white to-white/45 bg-clip-text text-transparent"
          style={{ fontSize: "clamp(28px, 5vw, 64px)" }}
        >
          Achievements &amp; Experience
        </h2>

        {/* Accepted IEEE PuneCon 2026 Research Paper */}
        <div
          className="mb-10 rounded-2xl border border-white/15 bg-white/[0.05] hover:border-white/30 transition-all duration-500 p-6 sm:p-8 backdrop-blur-md shadow-2xl shadow-black/40"
          style={{ backdropFilter: "blur(20px)" }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] uppercase tracking-[0.25em] font-mono bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Accepted Paper • IEEE PuneCon 2026
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-white/45 font-mono">
              Research Publication
            </span>
          </div>

          <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white leading-snug tracking-tight mb-2">
            QuadGuard: Cryptographic Provenance and Small Multimodal Models for Edge-Capable Quad-Modal Misinformation Defense — A Survey and Conceptual Framework
          </h3>

          <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
            Accepted at IEEE PuneCon 2026. Proposes a cryptographic provenance and edge-capable small multimodal model architecture for real-time quad-modal misinformation defense.
          </p>
        </div>

        {/* Experience Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-white/15 bg-white/[0.05] hover:border-white/30 transition-all duration-500 p-6 backdrop-blur-md flex flex-col justify-between"
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/45 font-mono block mb-2">
                  Experience
                </span>
                <h3 className="text-lg font-bold text-white leading-snug mb-1">
                  {item.role}
                </h3>
                <p className="text-sm text-white/80 font-medium mb-1">
                  {item.organization}
                </p>
                <p className="text-[11px] text-white/45 font-mono mb-4">
                  {item.period}
                </p>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
