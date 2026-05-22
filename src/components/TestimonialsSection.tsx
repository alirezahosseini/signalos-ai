import { motion } from 'framer-motion';

const testimonials = [
  {
    quote:
      "SignalOS completely changed how we approach prospecting. We went from spraying and praying to surgical precision. Our SDR team's productivity tripled in the first month.",
    author: 'Sarah Chen',
    role: 'VP of Sales',
    company: 'Meridian Technologies',
    metric: '3x SDR productivity',
    initials: 'SC',
    color: '#4ade80',
  },
  {
    quote:
      "The intent signal accuracy is genuinely scary good. We're reaching out to companies the same day they start evaluating our category — before any competitor even knows they exist.",
    author: 'Marcus Webb',
    role: 'Head of Revenue',
    company: 'Apex Analytics',
    metric: '$1.8M ARR added',
    initials: 'MW',
    color: '#60a5fa',
  },
  {
    quote:
      "We replaced three point solutions with SignalOS and cut our stack cost by 40%. More importantly, our win rate went from 22% to 34% in one quarter. The ROI conversation is a non-starter.",
    author: 'Priya Sharma',
    role: 'Chief Revenue Officer',
    company: 'CloudBridge Systems',
    metric: '+12pt win rate',
    initials: 'PS',
    color: '#a78bfa',
  },
  {
    quote:
      "The forecasting module alone justified the entire contract. Our CFO now trusts our pipeline numbers for the first time in three years. That's a political miracle in any organization.",
    author: 'James Okonkwo',
    role: 'SVP Sales Operations',
    company: 'Nexum Financial',
    metric: '94% forecast accuracy',
    initials: 'JO',
    color: '#f59e0b',
  },
  {
    quote:
      "New AEs are ramping in 6 weeks instead of 4 months. The AI tells them who to call, when to call, and exactly what to say. It's like giving every rep a veteran co-pilot.",
    author: 'Leila Rostami',
    role: 'Director of Sales Enablement',
    company: 'Datura Software',
    metric: '60% faster ramp',
    initials: 'LR',
    color: '#34d399',
  },
  {
    quote:
      "I was skeptical about another AI sales tool. SignalOS proved me wrong in the first week. The signal-to-noise ratio is unlike anything I've seen — these aren't vanity metrics, they're real buyers.",
    author: 'Tom Adeyemi',
    role: 'Enterprise Account Executive',
    company: 'Orbital Labs',
    metric: '5x response rate',
    initials: 'TA',
    color: '#f472b6',
  },
];

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.06, duration: 0.6 }}
      className="group relative p-7 rounded-2xl border border-white/[0.06] overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.02)' }}
      whileHover={{
        borderColor: 'rgba(255,255,255,0.1)',
        background: 'rgba(255,255,255,0.04)',
        y: -2,
      }}
    >
      {/* Accent top border */}
      <div
        className="absolute top-0 left-6 right-6 h-px rounded-b-full"
        style={{ background: `linear-gradient(to right, transparent, ${testimonial.color}30, transparent)` }}
      />

      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(200px circle at 30% 20%, ${testimonial.color}06 0%, transparent 70%)` }}
      />

      {/* Metric badge */}
      <div className="flex items-center justify-between mb-5">
        <div
          className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold"
          style={{
            background: `${testimonial.color}12`,
            border: `1px solid ${testimonial.color}20`,
            color: testimonial.color,
          }}
        >
          {testimonial.metric}
        </div>
        {/* Quote mark */}
        <div className="text-[32px] leading-none font-black text-white/06 select-none">"</div>
      </div>

      {/* Quote */}
      <p className="text-[14px] text-white/55 leading-relaxed font-normal mb-6 tracking-[-0.01em]">
        "{testimonial.quote}"
      </p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-black"
          style={{ background: testimonial.color }}
        >
          {testimonial.initials}
        </div>
        <div>
          <div className="text-[13px] font-semibold text-white/80 tracking-[-0.02em]">{testimonial.author}</div>
          <div className="text-[11px] text-white/35">{testimonial.role} · {testimonial.company}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-28">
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
            Customer stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-[clamp(32px,5vw,56px)] font-black tracking-[-0.04em] leading-[1] text-white"
          >
            Don't take our word
            <br />
            <span className="gradient-text">for it.</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.author} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
