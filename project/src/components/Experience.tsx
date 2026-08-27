import { Briefcase, Trophy } from 'lucide-react';
import { experience, achievements } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading, SectionShell } from '@/components/Section';

export default function Experience() {
  const { ref, isVisible } = useReveal();

  return (
    <SectionShell id="experience">
      <div ref={ref}>
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="05" title="Experience & Achievements" />
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Experience */}
          <div className="lg:col-span-3">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-300 uppercase tracking-wider mb-6">
              <Briefcase size={16} className="text-brand-400" />
              My journey
            </h3>
            <div className="relative">
              <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-brand-500/40 via-ink-700 to-transparent" />
              <div className="flex flex-col gap-8">
                {experience.map((exp, i) => (
                  <div
                    key={exp.role + exp.organization}
                    className={`relative pl-16 reveal ${isVisible ? 'is-visible' : ''}`}
                    style={{ transitionDelay: `${0.1 + i * 0.15}s` }}
                  >
                    <div className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center rounded-2xl glass-strong">
                      <Briefcase size={18} className="text-brand-300" />
                    </div>
                    <div className="glass rounded-2xl p-6 transition-all hover:bg-white/[0.05] hover:-translate-y-1">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <h4 className="text-base font-bold text-ink-50">{exp.role}</h4>
                          <p className="text-sm text-brand-300 font-medium">{exp.organization}</p>
                        </div>
                        <span className="rounded-full glass px-3 py-1 text-xs text-ink-300 font-medium">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-3 text-sm text-ink-400 leading-relaxed">{exp.description}</p>
                      <ul className="mt-4 flex flex-col gap-2">
                        {exp.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-sm text-ink-300">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-ink-300 uppercase tracking-wider mb-6">
              <Trophy size={16} className="text-accent-400" />
              Awards & certifications
            </h3>
            <div className="flex flex-col gap-3">
              {achievements.map((a, i) => (
                <div
                  key={a.title}
                  className={`flex items-start gap-4 glass rounded-2xl p-4 transition-all hover:bg-white/[0.05] hover:-translate-y-1 reveal ${
                    isVisible ? 'is-visible' : ''
                  }`}
                  style={{ transitionDelay: `${0.1 + i * 0.08}s` }}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-700/10 border border-accent-500/20">
                    <a.icon size={18} className="text-accent-300" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-ink-100">{a.title}</h4>
                    <p className="text-xs text-ink-400 mt-0.5">
                      {a.issuer} · {a.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
