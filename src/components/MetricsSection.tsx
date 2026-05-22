import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const metrics = [
  {
    value: 240,
    suffix: '%',
    prefix: '+',
    label: 'Average pipeline increase',
    description: 'Teams using SignalOS see a 240% lift in qualified pipeline within the first 90 days.',
  },
  {
    value: 91,
    suffix: '%',
    prefix: '',
    label: 'Prediction accuracy',
    description: 'Our AI model achieves 91% accuracy in identifying accounts likely to convert this quarter.',
  },
  {
    value: 5,
    suffix: 'x',
    prefix: '',
    label: 'Faster outreach velocity',
    description: 'Sales reps using SignalOS reach out 5x faster to newly triggered accounts than competitors.',
  },
  {
    value: 62,
    suffix: '%',
    prefix: '',
    label: 'Reduction in ramp time',
    description: 'New sales hires become productive 62% faster with AI-guided prospecting workflows.',
  },
];

function Counter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, value, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function MetricsSection() {
  return (
    <section id="metrics" className="relative py-28 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 100% 80% at 50% 50%, rgba(74,222,128,0.025) 0%, transparent 70%)' }} />
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)' }} />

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
            By the numbers
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white"
          >
            Results that speak
            <br />
            <span className="gradient-text-green">for themselves.</span>
          </motion.h2>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {metrics.map((metric, index) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              className="group relative p-8 lg:p-10 flex flex-col"
              style={{ background: '#080808' }}
            >
              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(160px circle at 40% 40%, rgba(74,222,128,0.04) 0%, transparent 70%)' }}
              />

              {/* Number */}
              <div className="text-[clamp(52px,6vw,80px)] font-black tracking-[-0.05em] leading-none text-white mb-4 tabular-nums">
                <span className="text-white/20">{metric.prefix}</span>
                <span className="gradient-text-green">
                  <Counter value={metric.value} />
                </span>
                <span className="text-green-400/60">{metric.suffix}</span>
              </div>

              {/* Label */}
              <div className="text-[13px] font-semibold tracking-[-0.02em] text-white/70 mb-3">
                {metric.label}
              </div>

              {/* Description */}
              <p className="text-[12px] text-white/30 leading-relaxed mt-auto">
                {metric.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-[11px] text-white/20">
            Based on aggregate data from 1,200+ customer accounts. Results may vary.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
