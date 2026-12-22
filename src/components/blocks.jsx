import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Expand, MessageSquare, TrendingUp, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { href, useI18n } from '../i18n/index.jsx';
import { Button, Container, Eyebrow, GridBackdrop, Reveal, SectionHead } from './ui.jsx';
import { FlowBackdrop, FlowRail, LightBackdrop } from './Flow.jsx';

// En-tête sombre des pages intérieures
export function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <section className="relative overflow-hidden bg-navy-950 pb-20 pt-16 sm:pb-24 sm:pt-20">
      <GridBackdrop />
      <FlowBackdrop />
      <Container className="relative">
        <Reveal><Eyebrow light>{eyebrow}</Eyebrow></Reveal>
        <Reveal delay={80}><h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl">{title}</h1></Reveal>
        {lead && <Reveal delay={160}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/70">{lead}</p></Reveal>}
        {children}
      </Container>
    </section>
  );
}

export function Process() {
  const { t } = useI18n();
  return (
    <section className="relative isolate overflow-hidden bg-mist py-24">
      <LightBackdrop flip />
      <Container>
        <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} lead={t.home.processLead} />
        <FlowRail gap="1rem" className="mt-12 hidden md:block" />
        <ol className="mt-14 grid gap-4 md:mt-5 md:grid-cols-5">
          {t.process.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 80} className="relative rounded-2xl border border-line bg-white p-6 transition-shadow duration-300 hover:shadow-[0_18px_40px_-24px_rgba(10,23,48,.35)]">
              <span className="font-serif text-4xl italic text-navy-600/40">0{i + 1}</span>
              <h3 className="mt-4 text-[15px] font-bold leading-snug text-navy-950">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CtaBand() {
  const { lang, t } = useI18n();
  return (
    <section className="py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[28px] bg-navy-900 px-8 py-14 sm:px-14">
          <GridBackdrop />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl">{t.home.ctaTitle}</h2>
              <p className="mt-4 text-lg text-white/70">{t.home.ctaText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to={href(lang, 'contact')} variant="accent" arrow>{t.common.book}</Button>
              <Button to={href(lang, 'contact')} variant="outline">{t.common.quote}</Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

// Visuel de remplacement tant qu'il n'y a pas de capture : abstrait, sans fausses données
function ProjectVisual({ type }) {
  const bars = { catalog: [70, 50, 85, 60], ads: [40, 75, 55, 90], jobs: [60, 80, 45, 70], map: [55, 65, 80, 50], grid: [75, 45, 60, 85] }[type] || [60, 60, 60, 60];
  return (
    <div className="relative h-full w-full overflow-hidden bg-navy-900" aria-hidden="true">
      <GridBackdrop />
      <div className="absolute inset-6 rounded-xl border border-white/10 bg-navy-950/60 p-4">
        <div className="flex gap-1.5"><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-white/20" /><span className="h-2 w-2 rounded-full bg-accent/70" /></div>
        <div className="mt-4 grid grid-cols-[1fr_2fr] gap-3">
          <div className="space-y-2">{[1, 2, 3, 4].map((i) => <div key={i} className="h-2 rounded bg-white/10" />)}</div>
          <div className="flex items-end gap-2">{bars.map((h, i) => <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-accent/60 to-accent/10" style={{ height: `${h}%`, minHeight: 24 }} />)}</div>
        </div>
      </div>
    </div>
  );
}

// Visionneuse plein écran des captures
function Lightbox({ images, index, setIndex, onClose, title }) {
  const { t } = useI18n();
  const go = (d) => setIndex((index + d + images.length) % images.length);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow; document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  });
  const btn = 'flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20';
  return createPortal(
    <div className="fixed inset-0 z-[70] flex flex-col bg-navy-950/95 p-4 backdrop-blur-sm sm:p-8" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className="flex items-center justify-between gap-4 text-white" onClick={(e) => e.stopPropagation()}>
        <p className="truncate text-sm font-semibold">{title} <span className="ml-2 font-normal text-white/50">{index + 1} / {images.length}</span></p>
        <button type="button" onClick={onClose} className={btn} aria-label={t.projects.close} autoFocus><X size={20} /></button>
      </div>
      <div className="relative flex min-h-0 flex-1 items-center justify-center py-4">
        <img src={images[index]} alt={`${title} — ${t.projects.capture} ${index + 1}`} className="max-h-full max-w-full rounded-xl object-contain shadow-2xl" onClick={(e) => e.stopPropagation()} />
        {images.length > 1 && (
          <>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(-1); }} className={`${btn} absolute left-0 sm:left-2`} aria-label={t.projects.prev}><ChevronLeft size={22} /></button>
            <button type="button" onClick={(e) => { e.stopPropagation(); go(1); }} className={`${btn} absolute right-0 sm:right-2`} aria-label={t.projects.next}><ChevronRight size={22} /></button>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}

// compact : version courte pour l'accueil (le détail complet reste sur la page Réalisations)
export function ProjectCard({ p, delay = 0, compact = false }) {
  const { lang, t } = useI18n();
  const c = p[lang];
  const images = [p.image, ...(p.gallery || [])].filter(Boolean);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={delay} as="article" id={compact ? undefined : p.slug} className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[22px] border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_28px_60px_-32px_rgba(10,23,48,.45)]">
      <div className="relative aspect-[16/10] overflow-hidden border-b border-line">
        {images.length
          ? <button type="button" onClick={() => setOpen(true)} className="block h-full w-full cursor-zoom-in" aria-label={`${c.name} — ${t.projects.capture} ${active + 1}/${images.length}`}>
              <img src={images[active]} alt={c.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
              <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-navy-950/70 text-white opacity-0 backdrop-blur transition group-hover:opacity-100"><Expand size={15} aria-hidden="true" /></span>
            </button>
          : <ProjectVisual type={p.visual} />}
        <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-900 backdrop-blur">
          {t.projects.filters[p.category]}
        </span>
        {!images.length && <span className="absolute bottom-3 right-4 text-[11px] font-medium text-white/40">{t.projects.noCapture}</span>}
      </div>
      {images.length > 1 && !compact && (
        <div className="flex gap-2 border-b border-line bg-mist px-4 py-3">
          {images.map((src, i) => (
            <button key={src} type="button" onClick={() => setActive(i)} aria-label={`${t.projects.capture} ${i + 1}`} aria-pressed={i === active}
              className={`h-11 w-[68px] overflow-hidden rounded-md border-2 transition ${i === active ? 'border-accent-deep' : 'border-transparent opacity-60 hover:opacity-100'}`}>
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}
      {open && <Lightbox images={images} index={active} setIndex={setActive} onClose={() => setOpen(false)} title={c.name} />}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="text-xl font-bold tracking-tight text-navy-950">{c.name}</h3>
        <p className={`mt-2 text-sm leading-relaxed ${compact ? 'text-ink/70' : 'font-semibold text-navy-900'}`}>{c.description}</p>
        {c.result && (
          <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-navy-950 px-4 py-3 text-sm font-semibold text-white">
            <TrendingUp size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span><span className="text-accent">{t.common.outcome} · </span>{c.result}</span>
          </p>
        )}
        {compact ? (
          <>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {p.stack.slice(0, 4).map((s) => <span key={s} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink/70">{s}</span>)}
              {p.stack.length > 4 && <span className="px-1.5 py-1 text-xs font-medium text-ink/45">+{p.stack.length - 4}</span>}
            </div>
            <div className="mt-auto pt-6">
              <Link to={`${href(lang, 'projects')}#${p.slug}`} className="group/l inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 transition hover:text-accent-deep">
                {t.common.details}<ArrowRight size={15} className="transition-transform group-hover/l:translate-x-0.5" aria-hidden="true" />
              </Link>
            </div>
          </>
        ) : (<>
        <p className="mt-4 rounded-xl bg-mist px-4 py-3 text-sm text-ink/80"><span className="font-semibold text-navy-900">{t.common.problem} · </span>{c.problem}</p>
        {c.role && <p className="mt-3 rounded-xl border border-accent-deep/25 bg-accent-soft px-4 py-3 text-sm text-ink/80"><span className="font-semibold text-navy-900">{t.common.role} · </span>{c.role}</p>}
        <ul className="mt-4 space-y-1.5 text-sm text-ink/75">
          {c.features.map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-accent-deep" aria-hidden="true" />{f}</li>)}
        </ul>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => <span key={s} className="rounded-full border border-line px-2.5 py-1 text-xs font-medium text-ink/70">{s}</span>)}
        </div>
        <div className="mt-auto pt-6">
          {p.demo
            ? <Button href={p.demo} target="_blank" rel="noopener" variant="dark">{t.common.demo}<ArrowUpRight size={16} aria-hidden="true" /></Button>
            : p.client
              ? <span className="inline-flex items-center gap-2 text-sm font-medium text-ink/50">{t.common.clientProject}</span>
              : null}
        </div>
        </>)}
      </div>
    </Reveal>
  );
}
