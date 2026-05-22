import { motion } from 'framer-motion';

const integrations = [
  { name: 'Salesforce', category: 'CRM', color: '#00A1E0' },
  { name: 'HubSpot', category: 'CRM', color: '#FF7A59' },
  { name: 'Outreach', category: 'Sales Engagement', color: '#5C35CC' },
  { name: 'Salesloft', category: 'Sales Engagement', color: '#4D9FEE' },
  { name: 'LinkedIn', category: 'Data Source', color: '#0A66C2' },
  { name: 'Slack', category: 'Notifications', color: '#4A154B' },
  { name: 'Gong', category: 'Conversation AI', color: '#FF6644' },
  { name: 'G2', category: 'Intent Data', color: '#FF492C' },
  { name: 'ZoomInfo', category: 'Enrichment', color: '#FC6B2D' },
  { name: 'Apollo', category: 'Prospecting', color: '#7C3AED' },
  { name: 'Clearbit', category: 'Enrichment', color: '#6366F1' },
  { name: 'Bombora', category: 'Intent Data', color: '#10B981' },
];

function IntegrationTile({ name, category, color, index }: {
  name: string;
  category: string;
  color: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04, duration: 0.5 }}
      whileHover={{ y: -2, scale: 1.02 }}
      className="group relative p-4 rounded-2xl border border-white/[0.06] flex flex-col items-center text-center gap-2 overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.02)' }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl pointer-events-none"
        style={{ background: `radial-gradient(80px circle at 50% 30%, ${color}08 0%, transparent 70%)` }}
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-400"
        style={{ background: `linear-gradient(to right, transparent, ${color}50, transparent)` }}
      />

      <div
        className="w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-black text-white"
        style={{ background: `${color}20`, border: `1px solid ${color}30` }}
      >
        {name[0]}
      </div>
      <div>
        <div className="text-[12px] font-semibold text-white/70 leading-tight">{name}</div>
        <div className="text-[10px] text-white/25 mt-0.5">{category}</div>
      </div>
    </motion.div>
  );
}

export default function IntegrationsSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25 mb-4"
            >
              Integrations
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[clamp(28px,4vw,48px)] font-black tracking-[-0.04em] leading-[1.05] text-white"
            >
              Plugs into your
              <br />
              <span className="gradient-text">existing stack.</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-[14px] text-white/35 max-w-xs leading-relaxed lg:text-right"
          >
            Native integrations with your CRM, outreach tools, and data providers.
            No engineering required.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {integrations.map((integration, i) => (
            <IntegrationTile key={integration.name} {...integration} index={i} />
          ))}
        </div>

        {/* More */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mt-8 text-center"
        >
          <a href="#" className="text-[13px] text-white/30 hover:text-white/60 transition-colors">
            + 40 more integrations →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
