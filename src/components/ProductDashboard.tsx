import { motion } from 'framer-motion';
import { Bell, Search, Zap, TrendingUp, Users, Target } from 'lucide-react';

export default function ProductDashboard() {
  const accounts = [
    { name: 'Acme Corporation', domain: 'acme.com', score: 94, signal: 'Funding + Hiring', status: 'HOT', change: '+12', revenue: '$48,000' },
    { name: 'DataPulse AI', domain: 'datapulse.ai', score: 88, signal: 'Intent: Pricing', status: 'HOT', change: '+8', revenue: '$32,000' },
    { name: 'TechFlow Inc', domain: 'techflow.io', score: 76, signal: 'G2 Review Activity', status: 'WARM', change: '+4', revenue: '$24,000' },
    { name: 'NovaSoft Ltd', domain: 'novasoft.com', score: 68, signal: 'Job Postings', status: 'WARM', change: '+2', revenue: '$18,000' },
    { name: 'Orbital Labs', domain: 'orbitallabs.io', score: 54, signal: 'Web Visit Spike', status: 'COLD', change: '-1', revenue: '$12,000' },
  ];

  return (
    <div className="glass rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
      {/* Chrome bar */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.06]"
        style={{ background: 'rgba(255,255,255,0.025)' }}>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(239,68,68,0.5)' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(245,158,11,0.5)' }} />
            <div className="w-3 h-3 rounded-full" style={{ background: 'rgba(34,197,94,0.5)' }} />
          </div>
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg text-[11px] text-white/30"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <span>app.signalos.io/signals</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Bell size={13} className="text-white/25" />
          <Search size={13} className="text-white/25" />
          <div className="w-6 h-6 rounded-full bg-green-400/80 flex items-center justify-center text-[9px] font-bold text-black">J</div>
        </div>
      </div>

      {/* Top nav */}
      <div className="flex items-center gap-1 px-5 py-2 border-b border-white/[0.04]">
        {['Signals', 'Accounts', 'Sequences', 'Pipeline', 'Reports'].map((tab, i) => (
          <button key={tab} className="px-3 py-1.5 rounded-md text-[11px] transition-all"
            style={{
              background: i === 0 ? 'rgba(74,222,128,0.1)' : 'transparent',
              color: i === 0 ? '#4ade80' : 'rgba(255,255,255,0.3)',
              border: i === 0 ? '1px solid rgba(74,222,128,0.2)' : '1px solid transparent',
            }}>
            {tab}
          </button>
        ))}
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-4 gap-px border-b border-white/[0.04]" style={{ background: 'rgba(255,255,255,0.02)' }}>
        {[
          { label: 'Active signals', value: '247', icon: Zap, color: '#4ade80' },
          { label: 'Pipeline value', value: '$4.2M', icon: TrendingUp, color: '#60a5fa' },
          { label: 'Hot accounts', value: '38', icon: Target, color: '#f59e0b' },
          { label: 'Engaged', value: '142', icon: Users, color: '#a78bfa' },
        ].map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="px-4 py-3" style={{ background: '#0a0a0a' }}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] text-white/25 uppercase tracking-[0.1em]">{stat.label}</span>
                <Icon size={10} style={{ color: stat.color }} />
              </div>
              <div className="text-[16px] font-bold tracking-[-0.03em] text-white">{stat.value}</div>
            </div>
          );
        })}
      </div>

      {/* Table */}
      <div className="overflow-hidden">
        {/* Header */}
        <div className="grid px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/20"
          style={{ gridTemplateColumns: '2fr 1fr 1.5fr 0.8fr 0.5fr 1fr' }}>
          <span>Account</span>
          <span>Score</span>
          <span>Top Signal</span>
          <span>Status</span>
          <span>Δ</span>
          <span className="text-right">ACV Est.</span>
        </div>

        {/* Rows */}
        {accounts.map((account, i) => (
          <motion.div
            key={account.name}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            className="grid px-4 py-3 border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group"
            style={{ gridTemplateColumns: '2fr 1fr 1.5fr 0.8fr 0.5fr 1fr' }}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-6 h-6 rounded-md flex items-center justify-center text-[9px] font-bold text-white/50"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.04)' }}>
                {account.name[0]}
              </div>
              <div>
                <div className="text-[12px] font-medium text-white/80 leading-none mb-0.5 group-hover:text-white transition-colors">{account.name}</div>
                <div className="text-[10px] text-white/25">{account.domain}</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex-1 max-w-[40px] h-1.5 rounded-full" style={{ background: 'rgba(255,255,255,0.05)' }}>
                <div className="h-full rounded-full"
                  style={{
                    width: `${account.score}%`,
                    background: account.score > 85 ? '#4ade80' : account.score > 70 ? '#f59e0b' : '#888',
                  }} />
              </div>
              <span className="text-[12px] font-semibold" style={{
                color: account.score > 85 ? '#4ade80' : account.score > 70 ? '#f59e0b' : '#888',
              }}>{account.score}</span>
            </div>

            <div className="flex items-center">
              <span className="text-[11px] text-white/40">{account.signal}</span>
            </div>

            <div className="flex items-center">
              <span
                className="px-2 py-0.5 rounded-full text-[9px] font-semibold"
                style={{
                  background: account.status === 'HOT' ? 'rgba(74,222,128,0.12)' : account.status === 'WARM' ? 'rgba(245,158,11,0.12)' : 'rgba(255,255,255,0.05)',
                  color: account.status === 'HOT' ? '#4ade80' : account.status === 'WARM' ? '#f59e0b' : '#666',
                  border: `1px solid ${account.status === 'HOT' ? 'rgba(74,222,128,0.2)' : account.status === 'WARM' ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.06)'}`,
                }}
              >
                {account.status}
              </span>
            </div>

            <div className="flex items-center">
              <span className="text-[11px] font-medium" style={{
                color: account.change.startsWith('+') ? '#4ade80' : '#888',
              }}>{account.change}</span>
            </div>

            <div className="flex items-center justify-end">
              <span className="text-[12px] font-semibold text-white/60">{account.revenue}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-4 py-2.5" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <span className="text-[10px] text-white/20">Showing 5 of 247 active signals</span>
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
          <span className="text-[10px] text-white/25">Live</span>
        </div>
      </div>
    </div>
  );
}
