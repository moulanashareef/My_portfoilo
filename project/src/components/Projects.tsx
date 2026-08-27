import { ArrowUpRight, Calendar } from 'lucide-react';
import { projects } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading, SectionShell } from '@/components/Section';

export default function Projects() {
  const { ref, isVisible } = useReveal();

  return (
    <SectionShell id="projects">
      <div ref={ref}>
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="04" title="Featured Projects" />
        </div>
        <p className={`mt-4 max-w-2xl text-ink-400 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.05s' }}>
          A selection of things I’ve built that I’m most proud of. Each one taught me something
          different — about architecture, about users, or about myself.
        </p>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className={`group relative overflow-hidden rounded-3xl glass p-6 sm:p-7 transition-all hover:bg-white/[0.05] hover:-translate-y-1 reveal ${
                isVisible ? 'is-visible' : ''
              }`}
              style={{ transitionDelay: `${0.1 + i * 0.12}s` }}
            >
              {/* Gradient backdrop */}
              <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs text-ink-500 font-mono">
                      <Calendar size={13} />
                      {project.year}
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-ink-50 transition-colors group-hover:text-brand-200">
                      {project.title}
                    </h3>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl glass text-ink-300 transition-all group-hover:bg-brand-500 group-hover:text-ink-950 group-hover:border-transparent"
                      aria-label={`View ${project.title}`}
                    >
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>

                <p className="mt-3 text-sm text-ink-300 font-medium leading-relaxed">
                  {project.blurb}
                </p>
                <p className="mt-3 text-sm text-ink-400 leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-lg bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 text-xs font-medium text-ink-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
