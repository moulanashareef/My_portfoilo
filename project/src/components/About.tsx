import { useReveal } from '@/hooks/useReveal';
import { profile } from '@/data/portfolio';
import { Heart, Coffee, BookOpen, Code2 } from 'lucide-react';

const interests = [
  { icon: Code2, label: 'Coding' },
  { icon: BookOpen, label: 'Learning new tech' },
  { icon: Coffee, label: 'Problem solving' },
  { icon: Heart, label: 'Building projects' },
];

export default function About() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" ref={ref} className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="01" title="About me" />
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-10 lg:gap-16 items-start">
          {/* Portrait card */}
          <div className={`lg:col-span-2 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div className="relative">
              <div className="relative aspect-[4/5] rounded-3xl glass-strong overflow-hidden p-2">
                <div className="relative h-full w-full rounded-2xl bg-gradient-to-br from-brand-800/40 via-ink-900 to-accent-900/30 overflow-hidden">
                  {/* Decorative avatar */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="h-44 w-44 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-6xl font-bold text-ink-950 shadow-2xl shadow-brand-500/30">
                        AS
                      </div>
                      <div className="absolute -top-3 -right-3 h-10 w-10 rounded-full bg-accent-400 flex items-center justify-center text-ink-950 shadow-lg">
                        <Heart size={18} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  {/* Floating tags */}
                  <div className="absolute top-6 left-6 glass rounded-full px-3 py-1 text-xs text-ink-200 animate-float">
                    🎓 CSE Undergrad
                  </div>
                  <div className="absolute bottom-6 right-6 glass rounded-full px-3 py-1 text-xs text-ink-200 animate-float" style={{ animationDelay: '1.5s' }}>
                    💻 Builder
                  </div>
                </div>
              </div>
              {/* Floating accent */}
              <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-2xl bg-accent-500/20 blur-2xl" />
              <div className="absolute -top-4 -left-4 h-24 w-24 rounded-2xl bg-brand-500/20 blur-2xl" />
            </div>
          </div>

          {/* Text */}
          <div className={`lg:col-span-3 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <p className="text-lg sm:text-xl text-ink-200 leading-relaxed">
              I’m a Computer Science Engineering student at{' '}
              <span className="text-brand-300 font-medium">Annamacharya Institute of Technology and Science</span>{' '}
              with a strong passion for programming and problem solving. My core focus is on{' '}
              <span className="text-ink-100 font-medium">C++</span>,{' '}
              <span className="text-ink-100 font-medium">Data Structures & Algorithms</span>, and{' '}
              <span className="text-ink-100 font-medium">full-stack web development</span>.
            </p>
            <p className="mt-5 text-base text-ink-400 leading-relaxed">
              I’m a fresher eager to kick-start my career in software development. I spend my
              time building hands-on projects, practicing DSA problems daily, and learning new
              technologies. I believe in writing clean, efficient code and continuously
              improving my skills. I’m actively looking for internship opportunities where I
              can apply what I’ve learned and grow as a developer alongside experienced teams.
            </p>

            {/* Interests */}
            <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {interests.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex flex-col items-center gap-2 rounded-2xl glass p-4 text-center transition-all hover:bg-white/[0.05] hover:-translate-y-1"
                >
                  <Icon size={20} className="text-brand-300" />
                  <span className="text-xs text-ink-300 font-medium">{label}</span>
                </div>
              ))}
            </div>

            {/* Quick facts */}
            <dl className="mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {[
                { k: 'Currently', v: 'B.Tech CSE Student (2024–2028)' },
                { k: 'Focus', v: 'C++, DSA & Full-Stack Development' },
                { k: 'Looking for', v: 'Internships & entry-level roles' },
                { k: 'Based in', v: profile.location },
              ].map((item) => (
                <div key={item.k} className="flex flex-col">
                  <dt className="text-xs uppercase tracking-wider text-ink-500 font-semibold">{item.k}</dt>
                  <dd className="mt-0.5 text-sm text-ink-200 font-medium">{item.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <span className="font-mono text-sm text-brand-400 font-semibold">{index}.</span>
      <h2 className="text-2xl sm:text-3xl font-bold text-ink-50 tracking-tight">{title}</h2>
      <div className="h-px flex-1 bg-gradient-to-r from-ink-700 to-transparent" />
    </div>
  );
}
