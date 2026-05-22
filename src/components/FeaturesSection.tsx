import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Zap,
  Brain,
  TrendingUp,
  Clock,
  GitMerge,
  BarChart3,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Live Intent Signals',
    description:
      'Real-time behavioral intelligence from 50+ data sources. Know when prospects are actively researching your category before they raise their hand.',
    tag: 'Real-time',
    accent: '#4ade80',
  },
  {
    icon: Brain,
    title: 'AI Prospect Scoring',
    description:
      'Proprietary ML model trained on $2B+ in B2B revenue data. Surface your highest-fit accounts with 91% prediction accuracy.',
    tag: '91% accuracy',
    accent: '#a78bfa',
  },
  {
    icon: TrendingUp,
    title: 'Revenue Forecasting',
    description:
      'Stop guessing your close rate. Our AI forecasts deal outcomes with pipeline-level precision so your team commits with confidence.',
    tag: 'Predictive',
    accent: '#60a5fa',
  },
  {
    icon: Clock,
    title: 'Smart Outreach Timing',
    description:
      'Send at the exact moment prospects are most likely to respond. AI-optimized sequences that increase reply rates by 5x.',
    tag: '5x reply rate',
    accent: '#f59e0b',
  },
  {
    icon: GitMerge,
    title: 'CRM Sync',
    description:
      'Native two-way sync with Salesforce, HubSpot, and Pipedrive. Zero manual data entry, zero gaps in your pipeline intelligence.',
    tag: 'Native integrations',
    accent: '#34d399',
  },
  {
    icon: BarChart3,
    title: 'Pipeline Intelligence',
    description:
      'Understand deal health at every stage. Identify at-risk deals before they slip and prioritize effort where it matters most.',
    tag: 'Deal health',
    accent: '#f472b6',
  },
];

function FeatureCard({ feature, index }: { feature: typeof features[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ delay: index * 0.07, duration: 0.6 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative group p-6 rounded-2xl border border-white/[0.06] overflow-hidden"
      style={{
        background: hovered
          ? 'rgba(255,255,255,0.04)'
          : 'rgba(255,255,255,0.02)',
        transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        borderColor: hovered ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)',
      }}
    >
      {/* Background glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        animate={{
          opacity: hovered ? 1 : 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(120px circle at 30% 30%, ${feature.accent}08 0%, transparent 70%)`,
        }}
      />

      {/* Shimmer line on hover */}
      {hovered && (
        <div
          className="absolute top-0 left-0 right-0 h-px rounded-t-2xl"
          style={{ background: `linear-gradient(to right, transparent, ${feature.accent}40, transparent)` }}
        />
      )}

      {/* Icon */}
      <div className="relative mb-5">
        <div
          className="w-9 h-9 rounded-lg flex items-center justify-center"
          style={{
            background: `${feature.accent}12`,
            border: `1px solid ${feature.accent}20`,
            transition: 'all 0.3s',
            ...(hovered ? { background: `${feature.accent}20`, border: `1px solid ${feature.accent}35` } : {}),
          }}
        >
          <Icon size={16} style={{ color: feature.accent }} />
        </div>
      </div>

      {/* Tag */}
      <div className="mb-3">
        <span
          className="text-[10px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: `${feature.accent}90` }}
        >
          {feature.tag}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-[16px] font-bold tracking-[-0.03em] text-white mb-2.5 leading-tight">
        {feature.title}
      </h3>

      {/* Description */}
      <p className="text-[13px] leading-relaxed text-white/40 font-normal">
        {feature.description}
      </p>

      {/* Arrow on hover */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : -8 }}
        transition={{ duration: 0.2 }}
        className="absolute bottom-5 right-5"
      >
        <div className="text-[11px] font-medium" style={{ color: feature.accent }}>
          Learn more →
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-28">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-16 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25 mb-4"
          >
            Platform capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white mb-4"
          >
            Intelligence that
            <br />
            <span className="gradient-text">compounds daily.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-[15px] text-white/35 leading-relaxed font-normal max-w-lg"
          >
            Every feature is built around a single obsession: getting your
            reps in front of the right buyer at the exact right moment.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
