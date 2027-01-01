import { ArrowRight, Mail, Menu, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { CONTACT_EMAIL, GUIDE_PDF, JOIN_URL, LAUNCH, OWNER, PRIVACY_URL } from '../content';
import { Logo, Wordmark } from './brand';

const NAV = [
  { href: '/#features', label: 'Features' },
  { href: '/#record', label: 'The record' },
  { href: '/#earn', label: 'Earn' },
  { href: '/#guide', label: 'Guide' },
  { href: '/#faq', label: 'FAQ' },
];

export function JoinButton({ className = 'btn-gold' }: { className?: string }) {
  return (
    <a href={JOIN_URL} className={`btn ${className}`}>
      Join Hi-Story
      <ArrowRight size={18} aria-hidden="true" />
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="top">
      <div className="wrap top-row">
        <a href="/" className="brand" aria-label="Hi-Story home">
          <Logo />
          <Wordmark />
        </a>
        <nav id="site-nav" aria-label="Main" className={open ? 'nav is-open' : 'nav'}>
          {NAV.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </a>
          ))}
        </nav>
        <JoinButton className="btn-forest btn-sm" />
        <button
          type="button"
          className="menu"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <X size={24} strokeWidth={2.5} aria-hidden="true" />
          ) : (
            <Menu size={24} strokeWidth={2.5} aria-hidden="true" />
          )}
        </button>
      </div>
      <div className="aso" aria-hidden="true" />
    </header>
  );
}

export function Copyright() {
  return (
    <span>
      © 2027{' '}
      <a href={OWNER.url} rel="noopener">
        {OWNER.name}
      </a>
      . All rights reserved.
    </span>
  );
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="aso" aria-hidden="true" />
      <div className="wrap foot-grid">
        <div className="foot-brand">
          <a href="/" className="brand" aria-label="Hi-Story home">
            <Logo />
            <Wordmark />
          </a>
          <p>Say hi to the people who made Nigeria. Opening {LAUNCH}.</p>
        </div>
        <nav aria-label="Footer" className="foot-links">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a href={GUIDE_PDF} download>
            Meet Hi-Story (PDF)
          </a>
          <a href={PRIVACY_URL}>Privacy</a>
        </nav>
        <a className="foot-mail" href={`mailto:${CONTACT_EMAIL}`}>
          <Mail size={18} aria-hidden="true" />
          {CONTACT_EMAIL}
        </a>
      </div>
      <div className="wrap foot-legal">
        <Copyright />
        <span>Hi-Story is independent and is not run or endorsed by any government.</span>
      </div>
    </footer>
  );
}

export function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
