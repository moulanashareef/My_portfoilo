import { ArrowDown, Github, Linkedin, Twitter, MapPin, Sparkles } from 'lucide-react';
import { profile, stats } from '@/data/portfolio';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950 to-ink-900" />
        <div className="absolute top-[-10%] left-[5%] h-[420px] w-[420px] rounded-full bg-brand-600/20 blur-[120px] animate-float" />
        <div className="absolute bottom-[5%] right-[8%] h-[380px] w-[380px] rounded-full bg-accent-600/15 blur-[120px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[35%] right-[30%] h-[260px] w-[260px] rounded-full bg-sky-600/10 blur-[100px] animate-float" style={{ animationDelay: '4s' }} />
        <div className="absolute inset-0 noise-overlay opacity-[0.025]" />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%)',
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 w-full">
        <div className="flex flex-col items-center text-center">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-ink-200 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Open to internships & entry-level roles
          </div>

          {/* Name */}
          <h1 className="mt-7 max-w-4xl text-balance text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-ink-50 animate-fade-up">
            Hi, I’m <span className="gradient-text">{profile.name.split(' ')[0]}</span> — I build
            <br className="hidden sm:block" /> software with{' '}
            <span className="font-serif italic font-normal text-brand-300">intention.</span>
          </h1>

          {/* Tagline */}
          <p className="mt-6 max-w-xl text-lg text-ink-300 leading-relaxed animate-fade-up" style={{ animationDelay: '0.1s' }}>
            {profile.intro}
          </p>

          {/* Meta row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-400 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-brand-400" />
              {profile.location}
            </span>
            <span className="hidden sm:inline text-ink-700">•</span>
            <span className="inline-flex items-center gap-1.5">
              <Sparkles size={15} className="text-accent-400" />
              {profile.tagline}
            </span>
          </div>

          {/* CTAs */}
          <div className="mt-9 flex flex-col sm:flex-row items-center gap-3 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-brand-500 px-6 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5"
            >
              View my work
              <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3 text-sm font-semibold text-ink-100 transition-all hover:bg-white/[0.06]"
            >
              Contact me
            </a>
          </div>

          {/* Socials */}
          <div className="mt-8 flex items-center gap-4 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            {[
              { Icon: Github, href: profile.socials[0].href, label: 'GitHub' },
              { Icon: Linkedin, href: profile.socials[1].href, label: 'LinkedIn' },
              { Icon: Twitter, href: profile.socials[2].href, label: 'Twitter' },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-ink-300 transition-all hover:text-brand-300 hover:bg-white/[0.06] hover:-translate-y-0.5"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: '0.5s' }}>
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass rounded-2xl p-5 text-center transition-all hover:bg-white/[0.05] hover:-translate-y-1"
            >
              <div className="text-3xl sm:text-4xl font-bold gradient-text">{s.value}</div>
              <div className="mt-1 text-xs sm:text-sm text-ink-400 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
