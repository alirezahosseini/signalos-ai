import { motion } from 'framer-motion';

const companies = [
  { name: 'Salesforce', letter: 'S' },
  { name: 'HubSpot', letter: 'H' },
  { name: 'Notion', letter: 'N' },
  { name: 'Figma', letter: 'F' },
  { name: 'Stripe', letter: 'S' },
  { name: 'Linear', letter: 'L' },
  { name: 'Vercel', letter: 'V' },
  { name: 'Intercom', letter: 'I' },
  { name: 'Segment', letter: 'S' },
  { name: 'Amplitude', letter: 'A' },
  { name: 'Mixpanel', letter: 'M' },
  { name: 'Apollo', letter: 'A' },
];

function LogoItem({ name, letter }: { name: string; letter: string }) {
  return (
    <div className="flex items-center gap-2.5 px-6 shrink-0 group">
      <div
        className="w-6 h-6 rounded flex items-center justify-center text-[10px] font-bold text-white/30 group-hover:text-white/50 transition-colors"
        style={{ background: 'rgba(255,255,255,0.05)' }}
      >
        {letter}
      </div>
      <span className="text-[13px] font-semibold tracking-[-0.02em] text-white/25 group-hover:text-white/40 transition-colors whitespace-nowrap">
        {name}
      </span>
    </div>
  );
}

export default function TrustSection() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 mb-10 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[12px] font-semibold uppercase tracking-[0.15em] text-white/25"
        >
          Trusted by forward-thinking teams at
        </motion.p>
      </div>

      {/* Marquee container */}
      <div className="relative overflow-hidden">
        {/* Left fade */}
        <div
          className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #080808, transparent)' }}
        />
        {/* Right fade */}
        <div
          className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #080808, transparent)' }}
        />

        <div className="flex marquee-track" style={{ width: 'max-content' }}>
          {[...companies, ...companies].map((company, i) => (
            <LogoItem key={i} name={company.name} letter={company.letter} />
          ))}
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-4 mt-16">
        <div className="h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.06), transparent)' }} />
      </div>
    </section>
  );
}
