import { skillCategories } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading, SectionShell } from '@/components/Section';

export default function Skills() {
  const { ref, isVisible } = useReveal();

  return (
    <SectionShell id="skills">
      <div ref={ref}>
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="03" title="Skills & Tooling" />
        </div>
        <p className={`mt-4 max-w-2xl text-ink-400 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.05s' }}>
          A snapshot of the technologies I reach for most often. I’m always picking up new ones —
          the bar below reflects my comfort level, not just exposure.
        </p>

        <div className="mt-14 grid sm:grid-cols-2 gap-5">
          {skillCategories.map((cat, i) => (
            <div
              key={cat.title}
              className={`glass rounded-2xl p-6 sm:p-7 transition-all hover:bg-white/[0.05] reveal ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500/20 to-brand-700/10 border border-brand-500/20">
                  <cat.icon size={20} className="text-brand-300" />
                </div>
                <h3 className="text-base font-bold text-ink-50">{cat.title}</h3>
              </div>

              <ul className="mt-6 flex flex-col gap-4">
                {cat.skills.map((skill, j) => (
                  <li key={skill.name}>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-ink-200 font-medium">{skill.name}</span>
                      <span className="text-xs text-ink-500 font-mono">{skill.level}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-full bg-ink-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-500 transition-all duration-1000 ease-out"
                        style={{
                          width: isVisible ? `${skill.level}%` : '0%',
                          transitionDelay: `${0.3 + i * 0.1 + j * 0.08}s`,
                        }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
