import { GraduationCap, Award, CheckCircle2 } from 'lucide-react';
import { education } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading, SectionShell } from '@/components/Section';

export default function Education() {
  const { ref, isVisible } = useReveal();

  return (
    <SectionShell id="education">
      <div ref={ref}>
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="02" title="Education" />
        </div>

        <div className="mt-14 relative">
          {/* Timeline line */}
          <div className="absolute left-5 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-brand-500/40 via-ink-700 to-transparent" />

          <div className="flex flex-col gap-10">
            {education.map((edu, i) => (
              <div
                key={edu.institution}
                className={`relative pl-16 sm:pl-20 reveal ${isVisible ? 'is-visible' : ''}`}
                style={{ transitionDelay: `${0.1 + i * 0.15}s` }}
              >
                {/* Node */}
                <div className="absolute left-0 top-1 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-2xl glass-strong">
                  <GraduationCap size={20} className="text-brand-300" />
                </div>

                <div className="glass rounded-2xl p-6 sm:p-7 transition-all hover:bg-white/[0.05] hover:-translate-y-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-ink-50">{edu.institution}</h3>
                      <p className="mt-1 text-sm text-brand-300 font-medium">{edu.degree}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="rounded-full glass px-3 py-1 text-xs text-ink-300 font-medium">
                        {edu.period}
                      </span>
                      {edu.gpa && (
                        <span className="inline-flex items-center gap-1 text-xs text-accent-300 font-semibold">
                          <Award size={13} />
                          {edu.gpa}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-ink-400 leading-relaxed">{edu.description}</p>

                  <ul className="mt-4 flex flex-col gap-2">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2.5 text-sm text-ink-300">
                        <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
