import Image from "next/image";

import { EDUCATION, EXPERIENCE } from "@/constants";

export default function About() {
  return (
    <div id="about" className="scroll-mt-20">
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="scroll-mt-20 px-6 py-14 sm:px-10"
      >
        <h2 id="experience-heading" className="text-center text-[clamp(2rem,11vw,3rem)] font-black font-mono uppercase tracking-tighter text-white sm:text-6xl md:text-7xl">
          Experience
        </h2>
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-col gap-8">
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className="relative">

                <div className="p-6 rounded-xl border border-[#00bfff]/20 bg-black/40 backdrop-blur-sm text-white/90 hover:border-[#00bfff]/40 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    {exp.logo && (
                      <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border border-[#00bfff]/20 bg-white/5">
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          width={56}
                          height={56}
                          className="w-full h-full object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-mono uppercase tracking-tight text-white">
                        {exp.title}
                      </h3>

                    <p className="mt-2 text-xs sm:text-sm text-white/60 tracking-wide flex flex-wrap sm:flex-nowrap sm:items-center font-mono">
                      <span className="flex gap-2">
                        {[exp.company, exp.type, exp.location].filter(Boolean).join(" • ")}
                      </span>

                      <span className="w-full sm:w-auto sm:ml-auto sm:shrink-0 text-left block mt-1 sm:mt-0 text-[#00bfff]">
                        {exp.period.start} – {exp.period.end}
                      </span>
                    </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-3 list-none text-sm sm:text-base text-white/80 leading-relaxed">
                    {exp.bullets.map((b, idx) => (
                      <li key={idx} className="flex gap-3">
                        <span className="text-[#00bfff] mt-1 flex-shrink-0">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.tech && exp.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 rounded-full text-[10px] sm:text-xs font-mono uppercase tracking-wider bg-[#00bfff]/10 border border-[#00bfff]/30 text-[#00bfff] hover:bg-[#00bfff]/20 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="education"
        aria-labelledby="education-heading"
        className="scroll-mt-20 px-6 py-14 sm:px-10"
      >
        <h2 id="education-heading" className="text-center text-[clamp(2rem,11vw,3rem)] font-black font-mono uppercase tracking-tighter text-white sm:text-6xl md:text-7xl">
          Education
        </h2>
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="flex flex-col gap-6">
            {EDUCATION.map((edu, i) => (
              <div key={i} className="relative">

                <div className="p-6 rounded-xl border border-[#00bfff]/20 bg-black/40 backdrop-blur-sm text-white/90 hover:border-[#00bfff]/40 transition-all duration-300">
                  <div className="flex items-start gap-4">
                    {edu.logo && (
                      <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border border-[#00bfff]/20 bg-white/5">
                        <Image
                          src={edu.logo}
                          alt={edu.institute}
                          width={56}
                          height={56}
                          className="w-full h-full object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-mono uppercase tracking-tight text-white">
                        {edu.degree}
                        {edu.class && (
                          <>
                            <br />
                            <span className="text-sm text-white/70">
                              {edu.class}
                            </span>
                          </>
                        )}
                      </h3>

                      <p className="mt-2 text-xs sm:text-sm text-white/60 tracking-wide flex flex-wrap gap-2 font-mono">
                        <span className="text-[#00bfff]">
                          {edu.period.start} – {edu.period.end}
                        </span>
                        <span>
                          {edu.institute} • {edu.location}
                        </span>
                      </p>

                      <p className="mt-3 text-sm sm:text-base text-white/80 font-mono">
                        {edu.grade}
                        {edu.board && ` • ${edu.board}`}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
