import { ArrowUp, Github, Linkedin, Twitter, Heart } from 'lucide-react';
import { profile } from '@/data/portfolio';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-600 font-bold text-ink-950 text-lg">
              A
            </span>
            <div>
              <div className="text-sm font-semibold text-ink-100">{profile.name}</div>
              <div className="text-xs text-ink-500">{profile.tagline}</div>
            </div>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-3">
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
                className="flex h-10 w-10 items-center justify-center rounded-xl glass text-ink-300 transition-all hover:text-brand-300 hover:bg-white/[0.06]"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>

          {/* Back to top */}
          <a
            href="#home"
            className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium text-ink-200 transition-all hover:bg-white/[0.06] hover:-translate-y-0.5"
          >
            Back to top
            <ArrowUp size={15} />
          </a>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/[0.04] pt-6">
          <p className="text-xs text-ink-500">
            © {new Date().getFullYear()} {profile.name}. All Rights Reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-xs text-ink-500">
            Made with <Heart size={12} className="text-brand-400" fill="currentColor" /> by Shaik Moulana Shareef
          </p>
        </div>
      </div>
    </footer>
  );
}
