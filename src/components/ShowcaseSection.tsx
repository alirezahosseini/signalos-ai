import { motion } from 'framer-motion';
import { CheckCircle, AlertCircle, TrendingUp, Users, Zap } from 'lucide-react';

const steps = [
  {
    id: '01',
    title: 'Detect buying signals in real time',
    description:
      'SignalOS monitors over 50 intent data sources — from G2 reviews to job postings, funding events, and web behavior — to identify when companies enter a buying cycle.',
    visual: 'signals',
  },
  {
    id: '02',
    title: 'AI scores and ranks your pipeline',
    description:
      'Every prospect is scored across 200+ firmographic and behavioral signals. Your reps always know exactly who to call next, with confidence.',
    visual: 'scoring',
  },
  {
    id: '03',
    title: 'Automate personalized outreach at scale',
    description:
      'Generate hyper-personalized sequences powered by prospect context. 5x response rates, zero generic emails.',
    visual: 'outreach',
  },
  {
    id: '04',
    title: 'Close faster with pipeline intelligence',
    description:
      'Real-time deal health alerts, forecast accuracy, and coaching prompts ensure nothing slips through the cracks.',
    visual: 'pipeline',
  },
];

function SignalsVisual() {
  const signals = [
    { icon: TrendingUp, label: 'Funding event detected', company: 'Acme Corp', time: '2m ago', color: '#4ade80' },
    { icon: Users, label: 'Hiring 12 sales roles', company: 'TechFlow Inc', time: '5m ago', color: '#60a5fa' },
    { icon: Zap, label: 'Visited pricing page ×3', company: 'DataPulse', time: '9m ago', color: '#f59e0b' },
    { icon: AlertCircle, label: 'Competitor contract expiring', company: 'NovaSoft', time: '14m ago', color: '#a78bfa' },
  ];

  return (
    <div className="space-y-2">
      {signals.map((signal, i) => {
        const Icon = signal.icon;
        return (
          <motion.div
            key={signal.label}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="flex items-center gap-3 p-3 rounded-xl border border-white/[0.06]"
            style={{ background: 'rgba(255,255,255,0.03)' }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: `${signal.color}15`, border: `1px solid ${signal.color}25` }}
            >
              <Icon size={12} style={{ color: signal.color }} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[11px] font-medium text-white/70 truncate">{signal.label}</div>
              <div className="text-[10px] text-white/30">{signal.company}</div>
            </div>
            <span className="text-[10px] text-white/25 shrink-0">{signal.time}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

function ScoringVisual() {
  const accounts = [
    { name: 'Acme Corp', score: 94, fit: 'High', intent: 'Active', revenue: '$48K' },
    { name: 'DataPulse', score: 88, fit: 'High', intent: 'Active', revenue: '$32K' },
    { name: 'TechFlow', score: 76, fit: 'Med', intent: 'Warm', revenue: '$24K' },
    { name: 'NovaSoft', score: 61, fit: 'Med', intent: 'Cold', revenue: '$18K' },
  ];

  return (
    <div className="space-y-1.5">
      <div className="flex items-center gap-3 px-3 mb-3">
        <span className="text-[10px] text-white/25 w-28">Account</span>
        <span className="text-[10px] text-white/25 w-16">Score</span>
        <span className="text-[10px] text-white/25 w-14">Fit</span>
        <span className="text-[10px] text-white/25 flex-1">Intent</span>
        <span className="text-[10px] text-white/25">ACV</span>
      </div>
      {accounts.map((a, i) => (
        <motion.div
          key={a.name}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.08, duration: 0.4 }}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-white/[0.04]"
          style={{ background: i === 0 ? 'rgba(74,222,128,0.04)' : 'rgba(255,255,255,0.02)' }}
        >
          <span className="text-[12px] font-medium text-white/80 w-28">{a.name}</span>
          <div className="flex items-center gap-1.5 w-16">
            <div className="flex-1 h-1 rounded-full" style={{ background: 'rgba(255,255,255,0.06)' }}>
              <div
                className="h-full rounded-full"
                style={{ width: `${a.score}%`, background: a.score > 85 ? '#4ade80' : a.score > 70 ? '#f59e0b' : '#888' }}
              />
            </div>
            <span className="text-[10px] text-white/50">{a.score}</span>
          </div>
          <span className={`text-[10px] font-medium w-14 ${a.fit === 'High' ? 'text-green-400' : 'text-yellow-400'}`}>{a.fit}</span>
          <span className={`text-[10px] flex-1 ${a.intent === 'Active' ? 'text-green-400' : a.intent === 'Warm' ? 'text-yellow-400' : 'text-white/30'}`}>{a.intent}</span>
          <span className="text-[11px] font-semibold text-white/60">{a.revenue}</span>
        </motion.div>
      ))}
    </div>
  );
}

function OutreachVisual() {
  return (
    <div className="space-y-3">
      {/* Email preview */}
      <div className="rounded-xl border border-white/[0.07] overflow-hidden" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="px-4 py-2.5 border-b border-white/[0.05] flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-400/60" />
          <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
          <div className="w-2 h-2 rounded-full bg-green-400/60" />
          <span className="text-[10px] text-white/25 ml-2">AI-generated sequence · Step 1 of 5</span>
        </div>
        <div className="p-4">
          <div className="text-[11px] text-white/35 mb-1">To: sarah@acmecorp.com</div>
          <div className="text-[11px] font-medium text-white/70 mb-3">Re: Acme Corp's expansion into APAC</div>
          <div className="text-[12px] text-white/50 leading-relaxed space-y-2">
            <p>Hi Sarah,</p>
            <p>Saw Acme just raised your Series B — congrats on the momentum.</p>
            <p>Given you're scaling the sales team from 12 → 40 reps, I wanted to share how <span className="text-green-400">SignalOS</span> helped a similar company cut ramp time by 60%...</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Open rate', value: '68%', delta: '+31%' },
          { label: 'Reply rate', value: '24%', delta: '+5x' },
          { label: 'Meetings', value: '12', delta: 'this week' },
        ].map((stat) => (
          <div key={stat.label} className="p-3 rounded-xl border border-white/[0.06] text-center" style={{ background: 'rgba(255,255,255,0.02)' }}>
            <div className="text-[15px] font-bold tracking-[-0.03em] text-white">{stat.value}</div>
            <div className="text-[9px] text-green-400 font-medium">{stat.delta}</div>
            <div className="text-[9px] text-white/30 mt-0.5">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PipelineVisual() {
  const stages = [
    { name: 'Qualified', count: 48, value: '$1.2M', risk: 'low' },
    { name: 'Demo', count: 23, value: '$890K', risk: 'low' },
    { name: 'Proposal', count: 14, value: '$640K', risk: 'medium' },
    { name: 'Closing', count: 8, value: '$480K', risk: 'high' },
  ];

  return (
    <div className="space-y-2.5">
      {stages.map((stage, i) => (
        <motion.div
          key={stage.name}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="text-[11px] text-white/40 w-20">{stage.name}</span>
          <div className="flex-1 h-6 rounded-lg overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)' }}>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${[80, 58, 38, 24][i]}%` }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
              className="h-full rounded-lg flex items-center px-2"
              style={{
                background: stage.risk === 'low'
                  ? 'rgba(74,222,128,0.15)'
                  : stage.risk === 'medium'
                  ? 'rgba(245,158,11,0.15)'
                  : 'rgba(239,68,68,0.15)',
              }}
            >
              <span className="text-[10px] font-medium whitespace-nowrap"
                style={{ color: stage.risk === 'low' ? '#4ade80' : stage.risk === 'medium' ? '#f59e0b' : '#f87171' }}>
                {stage.count} deals
              </span>
            </motion.div>
          </div>
          <div className="flex items-center gap-1.5">
            {stage.risk === 'high' && <AlertCircle size={10} className="text-red-400" />}
            {stage.risk === 'low' && <CheckCircle size={10} className="text-green-400" />}
            <span className="text-[11px] font-semibold text-white/60 w-16 text-right">{stage.value}</span>
          </div>
        </motion.div>
      ))}
      <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between">
        <span className="text-[11px] text-white/30">Total pipeline</span>
        <span className="text-[15px] font-bold tracking-[-0.03em] text-white">$3.21M</span>
      </div>
    </div>
  );
}

function StepVisual({ visual }: { visual: string }) {
  return (
    <div className="glass rounded-2xl p-5 border border-white/[0.07]">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-white/15" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/10" />
          <div className="w-1.5 h-1.5 rounded-full bg-white/08" />
        </div>
        <span className="text-[10px] text-white/25 font-medium uppercase tracking-[0.1em]">SignalOS</span>
      </div>
      {visual === 'signals' && <SignalsVisual />}
      {visual === 'scoring' && <ScoringVisual />}
      {visual === 'outreach' && <OutreachVisual />}
      {visual === 'pipeline' && <PipelineVisual />}
    </div>
  );
}

export default function ShowcaseSection() {
  return (
    <section id="showcase" className="relative py-28">
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(74,222,128,0.02) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25 mb-4"
          >
            How it works
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white"
          >
            From signal to signed
            <br />
            <span className="gradient-text">in four steps.</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-dense' : ''
              }`}
            >
              {/* Text */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="text-[11px] font-black tracking-[-0.01em]"
                    style={{ color: 'rgba(255,255,255,0.12)' }}
                  >
                    {step.id}
                  </span>
                  <div className="h-px flex-1 max-w-[40px]" style={{ background: 'rgba(255,255,255,0.08)' }} />
                </div>
                <h3 className="text-[clamp(22px,3vw,34px)] font-black tracking-[-0.04em] leading-tight text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-[15px] text-white/40 leading-relaxed">
                  {step.description}
                </p>
                <div className="mt-8">
                  <a
                    href="#"
                    className="inline-flex items-center gap-2 text-[13px] font-medium text-white/50 hover:text-green-400 transition-colors group"
                  >
                    Explore this feature
                    <span className="group-hover:translate-x-1 transition-transform inline-block">→</span>
                  </a>
                </div>
              </div>

              {/* Visual */}
              <div className={index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}>
                <StepVisual visual={step.visual} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
