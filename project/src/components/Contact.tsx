import { useState, type FormEvent } from 'react';
import { Mail, MapPin, Send, Github, Linkedin, Twitter, CheckCircle2 } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { useReveal } from '@/hooks/useReveal';
import { SectionHeading, SectionShell } from '@/components/Section';

export default function Contact() {
  const { ref, isVisible } = useReveal();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setSent(false);
      setForm({ name: '', email: '', message: '' });
    }, 3500);
  };

  return (
    <SectionShell id="contact">
      <div ref={ref}>
        <div className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading index="06" title="Get in Touch" />
        </div>

        <div className="mt-14 grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left — invitation */}
          <div className={`lg:col-span-2 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <h3 className="text-2xl sm:text-3xl font-bold text-ink-50 text-balance">
              Let’s build something{' '}
              <span className="font-serif italic text-brand-300">together.</span>
            </h3>
            <p className="mt-4 text-ink-400 leading-relaxed">
              I’m actively looking for software development internships, entry-level roles, and
              opportunities to collaborate on interesting projects. My inbox is always open —
              whether it’s an opportunity, a question, or just to say hi.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 glass rounded-xl p-4 transition-all hover:bg-white/[0.05] hover:-translate-y-0.5 group"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300">
                  <Mail size={18} />
                </div>
                <div>
                  <div className="text-xs text-ink-500 font-medium">Email</div>
                  <div className="text-sm text-ink-100 font-medium group-hover:text-brand-200">{profile.email}</div>
                </div>
              </a>
              <div className="flex items-center gap-3 glass rounded-xl p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/15 text-accent-300">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="text-xs text-ink-500 font-medium">Location</div>
                  <div className="text-sm text-ink-100 font-medium">{profile.location}</div>
                </div>
              </div>
            </div>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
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
                  className="flex h-11 w-11 items-center justify-center rounded-xl glass text-ink-300 transition-all hover:text-brand-300 hover:bg-white/[0.06] hover:-translate-y-0.5"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className={`lg:col-span-3 reveal ${isVisible ? 'is-visible' : ''}`} style={{ transitionDelay: '0.2s' }}>
            <form
              onSubmit={handleSubmit}
              className="glass-strong rounded-3xl p-6 sm:p-8"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <Field
                  label="Your name"
                  id="name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Jane Doe"
                  required
                />
                <Field
                  label="Email"
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="jane@example.com"
                  required
                />
              </div>
              <div className="mt-4">
                <label htmlFor="message" className="block text-xs font-semibold text-ink-300 uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about your project or opportunity…"
                  className="w-full rounded-xl bg-ink-900/60 border border-white/[0.06] px-4 py-3 text-sm text-ink-100 placeholder:text-ink-600 outline-none transition-all focus:border-brand-500/40 focus:ring-2 focus:ring-brand-500/20 resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={sent}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-400 to-brand-500 px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {sent ? (
                  <>
                    <CheckCircle2 size={17} />
                    Message sent — thank you!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </SectionShell>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  type = 'text',
  required,
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-ink-300 uppercase tracking-wider mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl bg-ink-900/60 border border-white/[0.06] px-4 py-3 text-sm text-ink-100 placeholder:text-ink-600 outline-none transition-all focus:border-brand-500/40 focus:ring-2 focus:ring-brand-500/20"
      />
    </div>
  );
}
