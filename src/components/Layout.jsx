import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Mail, MessageCircle, Linkedin, Download, MapPin } from 'lucide-react';
import { href, useI18n, useSwitchHref } from '../i18n/index.jsx';
import { site, whatsappLink } from '../data/site.js';
import { Button, Container } from './ui.jsx';

const pages = ['services', 'solutions', 'projects', 'about', 'contact'];

function Logo({ lang }) {
  return (
    <Link to={href(lang, 'home')} className="flex items-center gap-3" aria-label="Miriam ANIBABA">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-serif text-xl italic text-accent">ma</span>
      <span className="leading-tight">
        <span className="block text-[15px] font-bold tracking-tight text-white">Miriam ANIBABA</span>
        <span className="block text-[11px] font-medium uppercase tracking-[.16em] text-white/50">AI Agents · Automation</span>
      </span>
    </Link>
  );
}

function LangSwitch() {
  const { lang } = useI18n();
  const { to } = useSwitchHref();
  return (
    <div className="flex items-center rounded-full border border-white/15 p-0.5 text-xs font-bold" role="group" aria-label="Langue / Language">
      {['fr', 'en'].map((l) => (
        l === lang
          ? <span key={l} className="rounded-full bg-white px-2.5 py-1 text-navy-950" aria-current="true">{l.toUpperCase()}</span>
          : <Link key={l} to={to} className="rounded-full px-2.5 py-1 text-white/60 transition hover:text-white" hrefLang={l}>{l.toUpperCase()}</Link>
      ))}
    </div>
  );
}

function Navbar() {
  const { lang, t } = useI18n();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const linkCls = ({ isActive }) => `relative py-2 text-sm font-medium transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white'} after:absolute after:-bottom-0.5 after:left-0 after:h-px after:bg-accent after:transition-all ${isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'}`;
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-navy-950/90 backdrop-blur-md shadow-[0_1px_0_rgba(255,255,255,.06)]' : 'bg-navy-950'}`}>
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Logo lang={lang} />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {pages.map((p) => <NavLink key={p} to={href(lang, p)} className={linkCls}>{t.nav[p]}</NavLink>)}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <LangSwitch />
          <Button to={href(lang, 'contact')} className="!py-2.5">{t.nav.cta}</Button>
        </div>
        <div className="flex items-center gap-3 lg:hidden">
          <LangSwitch />
          <button onClick={() => setOpen(!open)} className="rounded-full border border-white/15 p-2 text-white" aria-expanded={open} aria-label={open ? t.nav.close : t.nav.menu}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </Container>
      {open && (
        <div className="border-t border-white/10 bg-navy-950 lg:hidden">
          <Container className="flex flex-col py-4">
            {pages.map((p) => (
              <NavLink key={p} to={href(lang, p)} className={({ isActive }) => `border-b border-white/5 py-3.5 text-base font-medium ${isActive ? 'text-accent' : 'text-white/80'}`}>{t.nav[p]}</NavLink>
            ))}
            <Button to={href(lang, 'contact')} className="mt-5" arrow>{t.nav.cta}</Button>
          </Container>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const { lang, t } = useI18n();
  return (
    <footer className="bg-navy-950 text-white/70">
      <Container className="grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo lang={lang} />
          <p className="mt-5 max-w-sm text-sm leading-relaxed">{t.footer.tagline}</p>
          <p className="mt-4 inline-flex items-center gap-2 text-sm"><MapPin size={15} className="text-accent" aria-hidden="true" />{site.city}</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-white/40">{t.footer.pages}</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {['home', ...pages].map((p) => <li key={p}><Link to={href(lang, p)} className="transition hover:text-white">{t.nav[p]}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-white/40">{t.footer.contact}</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition hover:text-white"><Mail size={15} aria-hidden="true" />{site.email}</a></li>
            <li><a href={whatsappLink(t.contact.whatsappText)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition hover:text-white"><MessageCircle size={15} aria-hidden="true" />WhatsApp</a></li>
            <li><a href={site.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 transition hover:text-white"><Linkedin size={15} aria-hidden="true" />LinkedIn</a></li>
            <li><a href={site.cv} download className="inline-flex items-center gap-2 transition hover:text-white"><Download size={15} aria-hidden="true" />{t.common.downloadCv}</a></li>
          </ul>
        </div>
      </Container>
      <div className="border-t border-white/10">
        <Container className="flex flex-col justify-between gap-2 py-6 text-xs text-white/40 sm:flex-row">
          <span>© {new Date().getFullYear()} Miriam ANIBABA. {t.footer.rights}</span>
          <span>Cotonou · Bénin</span>
        </Container>
      </div>
    </footer>
  );
}

// Bouton WhatsApp toujours visible en bas à droite : ouvre directement la discussion avec un message prérempli
function WhatsAppButton() {
  const { t } = useI18n();
  return (
    <a href={whatsappLink(t.contact.whatsappText)} target="_blank" rel="noopener" aria-label={t.common.whatsappChat} title={t.common.whatsappChat}
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_10px_30px_-8px_rgba(37,211,102,.7)] transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 sm:bottom-6 sm:right-6 lg:py-3 lg:pl-3.5 lg:pr-5">
      <svg viewBox="0 0 32 32" width="26" height="26" fill="currentColor" aria-hidden="true">
        <path d="M16.04 3C8.86 3 3.02 8.83 3.02 16c0 2.3.6 4.54 1.75 6.51L3 29l6.65-1.74A12.98 12.98 0 0 0 16.04 29C23.2 29 29 23.17 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.95 1.03 1.05-3.84-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.96 4.86-10.8 10.84-10.8 5.97 0 10.82 4.84 10.82 10.8 0 5.96-4.85 10.8-10.82 10.8Zm5.94-8.09c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.66.15-.15.33-.38.49-.57.16-.19.22-.33.33-.54.11-.22.05-.41-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.15 1.33 3.36c.16.22 2.3 3.5 5.57 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.41.19-1.55-.08-.14-.3-.22-.62-.38Z" />
      </svg>
      <span className="hidden text-sm font-semibold lg:inline">{t.common.whatsappChat}</span>
    </a>
  );
}

export default function Layout() {
  const { pathname, hash } = useLocation();
  // Haut de page à chaque changement de page, ou défilement vers l'ancre (#projet) si elle existe
  useEffect(() => {
    const el = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return (
    <div className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-navy-950">Aller au contenu</a>
      <Navbar />
      <main id="contenu" className="flex-1"><Outlet /></main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
