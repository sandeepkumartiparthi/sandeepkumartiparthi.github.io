const achievements = [
  {
    type: "Experience • Internship",
    title: "Summer Internship — Web Application Development",
    organization: "National Institute of Technology, Andhra Pradesh",
    period: "21 May 2026 – 3 Jul 2026 • Offline Mode",
    description:
      "Completed Summer Internship in Web Application Development at the Dept. of Computer Science and Engineering, NIT Andhra Pradesh.",
    thumbnail: "/assets/nit_ap_internship.png",
  },
  {
    type: "Experience • Gen AI Internship",
    title: "Campus Internship — Gen AI",
    organization: "Huebits Tech Pvt. Ltd.",
    period: "08 Jun 2026 – 11 Jul 2026 • ID: HUEBITS/AI/2026/589",
    description:
      'Worked on the project titled "AI driven bank assistant for transaction analysis and customer support."',
    thumbnail: "/assets/huebits_genai_internship.png",
  },
  {
    type: "Achievement • Certification",
    title: "Digital Skills Readiness Program — DotNet Full Stack",
    organization: "Wipro TalentNext",
    period: "Jul 2026 – Oct 2026 • ID: TNext-SE-2026-N_262250033",
    description:
      "Successfully completed the Wipro TalentNext Tech Skill course in DotNet Full Stack.",
    thumbnail: "/assets/wipro_dotnet_fullstack.png",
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

        {/* Experience & Certificate Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((item, idx) => (
            <div
              key={idx}
              className="group rounded-2xl border border-white/15 overflow-hidden bg-white/[0.05] hover:border-white/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-white/10 flex flex-col"
              style={{ backdropFilter: "blur(20px)" }}
            >
              <div className="relative h-56 overflow-hidden bg-zinc-950 flex items-center justify-center p-2.5">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700 rounded-lg"
                />
              </div>

              <div className="p-5 flex flex-col flex-1 border-t border-white/10">
                <span className="text-[10px] uppercase tracking-[0.22em] text-white/45 font-mono mb-2">
                  {item.type}
                </span>
                <h3 className="text-base font-bold text-white leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-white/75 font-medium mb-1">
                  {item.organization}
                </p>
                <p className="text-[11px] text-white/45 font-mono mb-3">
                  {item.period}
                </p>
                <p className="text-xs text-white/60 leading-relaxed mb-4 flex-1">
                  {item.description}
                </p>
                <div className="flex justify-end pt-2 border-t border-white/5">
                  <a
                    href={item.thumbnail}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] text-white/70 hover:text-white transition-colors font-mono uppercase tracking-wider"
                  >
                    <span>View Certificate</span>
                    <span>↗</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
