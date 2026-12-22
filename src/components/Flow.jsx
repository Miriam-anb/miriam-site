import { useEffect, useState } from 'react';

// Animations des schémas « workflow » : des points lumineux circulent le long des liens.
// Rien ne bouge si l'utilisateur a demandé moins d'animations dans son système.
export function useReducedMotion() {
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const m = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduce(m.matches);
    const on = (e) => setReduce(e.matches);
    m.addEventListener?.('change', on);
    return () => m.removeEventListener?.('change', on);
  }, []);
  return reduce;
}

export const curve = (a, b) => {
  const mx = (a.x + b.x) / 2;
  return `M${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

// Un point qui parcourt le chemin d entre start et end (fractions du cycle), visible seulement pendant le trajet
export function FlowDot({ d, start, end, cycle = 4, r = 3.5, className = 'fill-accent' }) {
  const t = (x) => Math.min(1, Math.max(0, x)).toFixed(3);
  const fade = Math.min(0.03, (end - start) / 4);
  return (
    <circle r={r} className={className} opacity="0">
      <animateMotion dur={`${cycle}s`} repeatCount="indefinite" path={d} calcMode="linear"
        keyPoints="0;0;1;1" keyTimes={`0;${t(start)};${t(end)};1`} />
      <animate attributeName="opacity" dur={`${cycle}s`} repeatCount="indefinite"
        values="0;0;1;1;0;0" keyTimes={`0;${t(start)};${t(start + fade)};${t(end - fade)};${t(end)};1`} />
    </circle>
  );
}

// Fond des en-têtes de pages : deux lueurs qui dérivent lentement et un petit réseau de blocs
// reliés, parcouru par des points lumineux (rappel du schéma de l'accueil). Purement décoratif.
const R = {
  a: { x: 70, y: 96 }, b: { x: 70, y: 264 }, c: { x: 250, y: 180 },
  d: { x: 430, y: 74 }, e: { x: 430, y: 180 }, f: { x: 430, y: 286 },
  g: { x: 600, y: 128 }, h: { x: 600, y: 238 },
};
const LIENS = [['a', 'c', 0, 0.22], ['b', 'c', 0.04, 0.26], ['c', 'd', 0.3, 0.52], ['c', 'e', 0.33, 0.55], ['c', 'f', 0.36, 0.58],
  ['d', 'g', 0.62, 0.84], ['e', 'g', 0.65, 0.87], ['e', 'h', 0.68, 0.9], ['f', 'h', 0.71, 0.93]];
const BW = 64, BH = 30;

export function FlowBackdrop() {
  const reduce = useReducedMotion();
  const liens = LIENS.map(([x, y, s, e]) => ({ d: curve({ x: R[x].x + BW / 2, y: R[x].y }, { x: R[y].x - BW / 2, y: R[y].y }), s, e }));
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute -top-32 right-[8%] h-80 w-80 rounded-full bg-accent/[.09] blur-3xl motion-safe:animate-drift" />
      <span className="absolute -bottom-40 right-[38%] h-96 w-96 rounded-full blur-3xl motion-safe:animate-drift" style={{ background: 'rgba(76,110,245,.14)', animationDelay: '-8s' }} />
      <svg viewBox="0 0 680 360" className="absolute -bottom-10 right-[-120px] w-[440px] opacity-35 md:bottom-auto md:right-[-40px] md:top-1/2 md:w-[min(680px,52vw)] md:-translate-y-1/2 md:opacity-100"
        style={{ maskImage: 'linear-gradient(to right, transparent, #000 35%)', WebkitMaskImage: 'linear-gradient(to right, transparent, #000 35%)' }}>
        <g fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.3">
          {liens.map((l, i) => <path key={i} d={l.d} />)}
        </g>
        {!reduce && liens.map((l, i) => <FlowDot key={i} d={l.d} start={l.s} end={l.e} cycle={6} r={3} />)}
        {Object.entries(R).map(([k, p]) => (
          <g key={k} transform={`translate(${p.x - BW / 2} ${p.y - BH / 2})`}>
            <rect width={BW} height={BH} rx="9" fill={k === 'c' ? 'rgba(200,240,75,.16)' : 'rgba(15,33,64,.9)'} stroke={k === 'c' ? 'rgba(200,240,75,.55)' : 'rgba(255,255,255,.14)'} />
            <rect x="10" y={BH / 2 - 2.5} width={k === 'c' ? 26 : 34} height="5" rx="2.5" fill={k === 'c' ? 'rgba(200,240,75,.7)' : 'rgba(255,255,255,.18)'} />
          </g>
        ))}
      </svg>
    </div>
  );
}

// Fond des sections claires : une trame de petits points qui s'efface vers le bas
// et deux halos très doux qui dérivent lentement. Placé derrière le contenu (-z-10 dans une section isolate).
export function LightBackdrop({ flip = false }) {
  const mask = `radial-gradient(ellipse 75% 85% at ${flip ? '88%' : '12%'} 0%, #000 20%, transparent 80%)`;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0"
        style={{ backgroundImage: 'radial-gradient(rgba(10,23,48,.22) 1.2px, transparent 1.6px)', backgroundSize: '22px 22px', maskImage: mask, WebkitMaskImage: mask }} />
      <span className={`absolute -top-32 h-80 w-80 rounded-full bg-accent/[.22] blur-3xl motion-safe:animate-drift ${flip ? '-right-24' : '-left-24'}`} />
      <span className={`absolute -bottom-36 h-96 w-96 rounded-full blur-3xl motion-safe:animate-drift ${flip ? 'left-[15%]' : 'right-[12%]'}`}
        style={{ background: 'rgba(76,110,245,.07)', animationDelay: '-8s' }} />
    </div>
  );
}

// Fil d'automatisation au-dessus d'une rangée de cartes : un point vert parcourt la ligne
// et chaque étape s'allume à son passage. Les points sont alignés sur le centre des colonnes.
export function FlowRail({ count = 5, gap = '1.25rem', className = '' }) {
  const inset = `calc((100% - ${count - 1} * ${gap}) / ${count * 2})`;
  const pas = 4.8 / (count - 1); // le point met 4,8 s pour aller du premier au dernier
  return (
    <div aria-hidden="true" className={`pointer-events-none relative h-4 ${className}`}>
      <div className="absolute top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-navy-900/10 via-navy-900/25 to-navy-900/10" style={{ left: inset, right: inset }}>
        {Array.from({ length: count }, (_, i) => (
          <span key={i} className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-navy-900/25 bg-white motion-safe:animate-node"
            style={{ left: `${(i * 100) / (count - 1)}%`, animationDelay: `${i * pas}s` }} />
        ))}
        <span className="absolute top-1/2 -ml-[6px] h-3 w-3 -translate-y-1/2 rounded-full bg-accent opacity-0 shadow-[0_0_0_4px_rgba(200,240,75,.3),0_0_14px_rgba(127,165,28,.6)] motion-safe:animate-travel" />
      </div>
    </div>
  );
}
