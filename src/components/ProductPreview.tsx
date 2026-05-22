import { motion } from 'framer-motion';
import ProductDashboard from './ProductDashboard';

export default function ProductPreview() {
  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(74,222,128,0.03) 0%, transparent 70%)' }} />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/25 mb-4"
          >
            Product preview
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white mb-4"
          >
            Your pipeline,
            <br />
            <span className="gradient-text">finally intelligent.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.6 }}
            className="text-[15px] text-white/35 max-w-lg mx-auto leading-relaxed"
          >
            Real-time intent signals, AI scoring, and predictive insights — all
            in one clean workspace your whole team will actually use.
          </motion.p>
        </div>

        {/* Dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Glow effect behind dashboard */}
          <div
            className="absolute -inset-8 rounded-3xl blur-3xl opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(74,222,128,0.08) 0%, transparent 70%)' }}
          />

          <ProductDashboard />
        </motion.div>
      </div>
    </section>
  );
}
