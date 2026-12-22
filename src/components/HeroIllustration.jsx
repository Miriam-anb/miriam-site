import { Bot, Mail, ShoppingBag, Table2, Users, Inbox, CheckCircle2 } from 'lucide-react';
import { useI18n } from '../i18n/index.jsx';
import { curve, FlowDot, useReducedMotion } from './Flow.jsx';

// Illustration originale : une demande entre, l'agent IA la traite et agit dans les outils connectés.
// Des points lumineux montrent le trajet de la demande, en boucle (cycle de 4,5 s).
const nodes = {
  in: { x: 88, y: 210 },
  agent: { x: 272, y: 210 },
  crm: { x: 470, y: 70 },
  mail: { x: 470, y: 163 },
  sheet: { x: 470, y: 256 },
  shop: { x: 470, y: 349 },
  done: { x: 272, y: 372 },
};
const CYCLE = 4.5;

function Node({ x, y, icon: Icon, label, accent = false, small = false, width }) {
  const w = width || (small ? 118 : 156);
  const color = accent ? '#050C1A' : 'rgba(255,255,255,.9)';
  return (
    <g transform={`translate(${x - w / 2} ${y - 22})`}>
      <rect width={w} height="44" rx="12" className={accent ? 'fill-accent' : 'fill-navy-800'} stroke={accent ? 'none' : 'rgba(255,255,255,.12)'} />
      <Icon x={12} y={14} width={16} height={16} size={16} strokeWidth={2} color={color} aria-hidden="true" />
      <text x={36} y={26.5} fill={color} fontSize="12.5" fontWeight="600">{label}</text>
    </g>
  );
}

export default function HeroIllustration() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const l = t.home.illu;
  const outs = ['crm', 'mail', 'sheet', 'shop'];
  const entree = curve({ x: nodes.in.x + 86, y: nodes.in.y }, { x: nodes.agent.x - 78, y: nodes.agent.y });
  const sorties = outs.map((k) => curve({ x: nodes.agent.x + 78, y: nodes.agent.y }, { x: nodes[k].x - 59, y: nodes[k].y }));
  const fin = `M${nodes.agent.x} ${nodes.agent.y + 22} V ${nodes.done.y - 22}`;
  const label = `${l.trigger} → ${l.agent} → ${l.crm}, ${l.mail}, ${l.sheet}, ${l.shop}`;
  return (
    <svg viewBox="0 0 560 420" className="h-auto w-full overflow-visible" role="img" aria-label={label}>
      {/* Liens */}
      <g fill="none" strokeLinecap="round">
        <path d={entree} stroke="rgba(200,240,75,.4)" strokeWidth="1.6" />
        {sorties.map((d, i) => <path key={i} d={d} stroke="rgba(255,255,255,.18)" strokeWidth="1.4" />)}
        <path d={fin} stroke="rgba(200,240,75,.4)" strokeWidth="1.6" />
      </g>

      {/* Halo de l'agent, qui « respire » pendant le traitement */}
      <circle cx={nodes.agent.x} cy={nodes.agent.y} r="62" fill="rgba(200,240,75,.06)" stroke="rgba(200,240,75,.18)" className="motion-safe:animate-pulse2" />

      {/* Trajet de la demande : entrée → agent → outils → tâche terminée */}
      {!reduce && <>
        <FlowDot d={entree} start={0} end={0.22} cycle={CYCLE} r={4} />
        {sorties.map((d, i) => <FlowDot key={i} d={d} start={0.3 + i * 0.05} end={0.58 + i * 0.05} cycle={CYCLE} />)}
        <FlowDot d={fin} start={0.78} end={0.95} cycle={CYCLE} r={4} />
      </>}

      <Node {...nodes.in} icon={Inbox} label={l.trigger} width={172} />
      <Node {...nodes.agent} icon={Bot} label={l.agent} accent />
      <Node {...nodes.crm} icon={Users} label={l.crm} small />
      <Node {...nodes.mail} icon={Mail} label={l.mail} small />
      <Node {...nodes.sheet} icon={Table2} label={l.sheet} small />
      <Node {...nodes.shop} icon={ShoppingBag} label={l.shop} small />
      <Node {...nodes.done} icon={CheckCircle2} label={l.done} />
    </svg>
  );
}
