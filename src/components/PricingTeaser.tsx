import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Starter',
    price: '299',
    description: 'For growing sales teams ready to leverage intent data.',
    features: [
      'Up to 5 seats',
      '500 monitored accounts',
      '25 intent signal types',
      'CRM sync (HubSpot / Salesforce)',
      'Email support',
    ],
    cta: 'Start free trial',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '899',
    description: 'Full intelligence for high-velocity revenue teams.',
    features: [
      'Up to 25 seats',
      '5,000 monitored accounts',
      '50+ intent signal types',
      'AI prospect scoring',
      'Smart outreach sequences',
      'Revenue forecasting',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlight: true,
    badge: 'Most popular',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Tailored intelligence for complex revenue organizations.',
    features: [
      'Unlimited seats',
      'Unlimited accounts',
      'Custom signal sources',
      'Dedicated CSM',
      'Custom integrations',
      'SLA & SSO',
      'Onboarding & training',
    ],
    cta: 'Contact sales',
    highlight: false,
  },
];

export default function PricingTeaser() {
  return (
    <section id="pricing" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.05), transparent)' }} />

      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25 mb-4"
          >
            Transparent pricing
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white mb-4"
          >
            Pricing that scales
            <br />
            <span className="gradient-text">with your ambition.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-[15px] text-white/35 max-w-md mx-auto leading-relaxed"
          >
            No hidden fees, no per-seat gotchas. Pay for outcomes, not overhead.
          </motion.p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: plan.highlight ? 'rgba(74,222,128,0.04)' : 'rgba(255,255,255,0.02)',
                border: plan.highlight ? '1px solid rgba(74,222,128,0.2)' : '1px solid rgba(255,255,255,0.06)',
              }}
            >
              {/* Highlight glow */}
              {plan.highlight && (
                <div className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(200px circle at 50% 0%, rgba(74,222,128,0.06) 0%, transparent 70%)' }} />
              )}

              {/* Badge */}
              {plan.badge && (
                <div className="absolute top-4 right-4">
                  <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold"
                    style={{ background: 'rgba(74,222,128,0.15)', border: '1px solid rgba(74,222,128,0.25)', color: '#4ade80' }}>
                    <Zap size={8} />
                    {plan.badge}
                  </span>
                </div>
              )}

              <div className="p-7">
                {/* Name */}
                <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/35 mb-3">
                  {plan.name}
                </div>

                {/* Price */}
                <div className="flex items-end gap-1 mb-2">
                  {plan.price !== 'Custom' && <span className="text-[14px] text-white/40 mb-1">$</span>}
                  <span className="text-[42px] font-black tracking-[-0.05em] leading-none"
                    style={{ color: plan.highlight ? '#4ade80' : 'rgba(255,255,255,0.9)' }}>
                    {plan.price}
                  </span>
                  {plan.price !== 'Custom' && <span className="text-[13px] text-white/30 mb-1">/mo</span>}
                </div>

                <p className="text-[13px] text-white/35 leading-relaxed mb-6">
                  {plan.description}
                </p>

                {/* CTA */}
                <a
                  href="#"
                  className="block text-center py-3 rounded-xl text-[13px] font-semibold mb-6 transition-all duration-200"
                  style={{
                    background: plan.highlight ? '#f5f5f5' : 'rgba(255,255,255,0.06)',
                    color: plan.highlight ? '#080808' : 'rgba(255,255,255,0.7)',
                    border: plan.highlight ? 'none' : '1px solid rgba(255,255,255,0.08)',
                  }}
                >
                  {plan.cta}
                </a>

                {/* Features */}
                <div className="space-y-2.5">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2.5">
                      <Check size={11} style={{ color: plan.highlight ? '#4ade80' : 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
                      <span className="text-[13px] text-white/45">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
