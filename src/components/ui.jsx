import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const base = 'group inline-flex items-center justify-center gap-2.5 rounded-xl px-5 py-3 text-[15px] font-semibold leading-none transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-deep focus-visible:ring-offset-2 active:translate-y-px';
const variants = {
  primary: 'bg-accent text-navy-950 hover:bg-[#d4f562]',
  dark: 'bg-navy-950 text-white hover:bg-navy-800',
  accent: 'bg-accent text-navy-950 hover:bg-[#d4f562]',
  outline: 'border border-white/20 bg-white/[.04] text-white hover:border-white/45 hover:bg-white/10',
  outlineDark: 'border border-line bg-white text-navy-950 shadow-[0_1px_2px_rgba(10,23,48,.06)] hover:border-navy-900/30',
  ghost: 'px-0 text-navy-900 hover:text-navy-700',
};
// Pastille de flèche : contraste inversé selon le bouton
const chips = {
  primary: 'bg-navy-950 text-accent', dark: 'bg-accent text-navy-950', accent: 'bg-navy-950 text-accent',
  outline: 'bg-white/15 text-white', outlineDark: 'bg-navy-950 text-white', ghost: 'bg-navy-950 text-white',
};

export function Button({ to, href, variant = 'primary', arrow = false, className = '', children, ...rest }) {
  const cls = `${base} ${variants[variant]} ${arrow ? 'pr-2.5' : ''} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <span className={`flex h-7 w-7 items-center justify-center rounded-lg transition-transform duration-200 group-hover:translate-x-0.5 ${chips[variant]}`} aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.4} />
        </span>
      )}
    </>
  );
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>;
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>;
  return <button className={cls} {...rest}>{inner}</button>;
}

export function Eyebrow({ children, light = false }) {
  return (
    <p className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] ${light ? 'text-accent' : 'text-navy-600'}`}>
      <span className={`h-px w-6 ${light ? 'bg-accent' : 'bg-navy-600'}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>{children}</div>;
}

// Apparition douce au défilement (désactivée si l'utilisateur préfère moins d'animations)
export function Reveal({ children, delay = 0, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} {...rest} className={`${className} ${shown ? 'animate-rise' : 'opacity-0'}`} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

// Inclinaison 3D qui suit la souris (souris uniquement ; désactivée si l'utilisateur préfère moins d'animations).
// global : suit la souris dans toute la fenêtre (en-tête) ; sinon seulement au survol de l'élément (cartes).
// rest : inclinaison au repos [rotateX, rotateY] en degrés. idle : léger mouvement automatique sur écran tactile.
export function Tilt({ max = 8, rest = [0, 0], global = false, idle = false, glare = false, className = '', children }) {
  const ref = useRef(null);
  const [mode, setMode] = useState('static');
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) { if (idle) setMode('idle'); return; }
    setMode('live');
    let raf = 0;
    const set = (rx, ry, gx = 50, gy = 50, on = 0) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--rx', `${rx.toFixed(2)}deg`); el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
        el.style.setProperty('--gx', `${gx}%`); el.style.setProperty('--gy', `${gy}%`); el.style.setProperty('--glare', on);
      });
    };
    const clamp = (v) => Math.max(-0.5, Math.min(0.5, v));
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const px = global ? clamp((e.clientX - (r.left + r.width / 2)) / window.innerWidth) : (e.clientX - r.left) / r.width - 0.5;
      const py = global ? clamp((e.clientY - (r.top + r.height / 2)) / window.innerHeight) : (e.clientY - r.top) / r.height - 0.5;
      set(rest[0] - py * max, rest[1] + px * max, (px + 0.5) * 100, (py + 0.5) * 100, 1);
    };
    const reset = () => set(rest[0], rest[1]);
    reset();
    const target = global ? window : el;
    target.addEventListener('pointermove', move, { passive: true });
    (global ? document.documentElement : el).addEventListener('pointerleave', reset);
    return () => {
      cancelAnimationFrame(raf);
      target.removeEventListener('pointermove', move);
      (global ? document.documentElement : el).removeEventListener('pointerleave', reset);
    };
  }, [max, global, rest[0], rest[1], idle]);
  const style = mode === 'idle'
    ? undefined
    : { transform: `perspective(1100px) rotateX(var(--rx, ${rest[0]}deg)) rotateY(var(--ry, ${rest[1]}deg))` };
  return (
    <div ref={ref} style={style}
      className={`relative [transform-style:preserve-3d] ${mode === 'live' ? 'transition-transform duration-500 ease-out' : ''} ${mode === 'idle' ? 'animate-float3d' : ''} ${className}`}>
      {children}
      {glare && mode === 'live' && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{ opacity: 'var(--glare, 0)', background: 'radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,255,255,.35), transparent 55%)', mixBlendMode: 'soft-light' }} />
      )}
    </div>
  );
}

export function SectionHead({ eyebrow, title, lead, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-[2.6rem] ${light ? 'text-white' : 'text-navy-950'}`}>{title}</h2>
      {lead && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-white/70' : 'text-ink/70'}`}>{lead}</p>}
    </div>
  );
}

// Fond quadrillé discret des sections sombres
export function GridBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-[.07]"
         style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '56px 56px', maskImage: 'radial-gradient(ellipse at 70% 40%, #000 30%, transparent 75%)' }} />
  );
}
