import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

const perks = [
  'No credit card required',
  '14-day free trial',
  'Setup in under 5 minutes',
];

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(74,222,128,0.05) 0%, transparent 70%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.07), transparent)' }} />

      <div className="max-w-5xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/[0.07] text-[11px] font-semibold uppercase tracking-[0.12em] text-white/35 mb-8">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
            Ready when you are
          </div>

          {/* Headline */}
          <h2 className="text-[clamp(44px,8vw,100px)] font-black tracking-[-0.055em] leading-[0.9] text-white mb-6">
            Your competitors
            <br />
            are already here.
          </h2>

          <p className="text-[clamp(15px,2vw,19px)] text-white/35 max-w-lg mx-auto mb-10 leading-relaxed tracking-[-0.01em]">
            Every day without intent data is deals lost to reps who
            saw the signal first. Start your trial today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
            <a
              href="#"
              className="btn-primary px-8 py-4 rounded-xl text-[15px] font-semibold flex items-center gap-2.5 group"
            >
              Start free trial
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </a>
            <a href="#" className="btn-secondary px-8 py-4 rounded-xl text-[15px]">
              Book a demo
            </a>
          </div>

          {/* Perks */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            {perks.map((perk) => (
              <div key={perk} className="flex items-center gap-1.5 text-[12px] text-white/30">
                <Check size={11} className="text-green-400" />
                {perk}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom decorative element */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-20 mx-auto h-px max-w-xs"
          style={{ background: 'linear-gradient(to right, transparent, rgba(74,222,128,0.3), transparent)' }}
        />
      </div>
    </section>
  );
}
