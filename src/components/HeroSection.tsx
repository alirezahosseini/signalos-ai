import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, TrendingUp, Target } from 'lucide-react';

function AnimatedGrid() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, transparent 0%, #080808 70%)',
      }} />
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 60% 50% at 50% 100%, transparent 0%, #080808 80%)',
      }} />
      <motion.div
        className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(74,222,128,0.04) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, repeatType: 'mirror' }}
      />
      <motion.div
        className="absolute top-[10%] right-[10%] w-[400px] h-[400px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 70%)' }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, repeatType: 'mirror', delay: 2 }}
      />
    </div>
  );
}

function FloatingCard({ delay, posStyle, children }: {
  delay: number;
  posStyle: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.8 }}
      style={posStyle}
      className="absolute glass rounded-xl p-3 hidden xl:block"
      whileHover={{ scale: 1.03 }}
    >
      {children}
    </motion.div>
  );
}

function LiveSignalCard() {
  const items = [
    { name: 'Acme Corp', score: '94%', color: '#4ade80' },
    { name: 'Stripe Inc.', score: '78%', color: '#facc15' },
    { name: 'Vercel Ltd.', score: '91%', color: '#4ade80' },
  ];

  return (
    <div className="w-[210px]">
      <div className="flex items-center gap-2 mb-2.5">
        <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: 'rgba(74,222,128,0.15)' }}>
          <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
        </div>
        <span className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.12em]">Live Signal</span>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5 + i * 0.3 }}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded flex items-center justify-center text-[8px] font-bold text-white/50"
                style={{ background: 'rgba(255,255,255,0.07)' }}>
                {item.name[0]}
              </div>
              <span className="text-[11px] text-white/65">{item.name}</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: item.color }} />
              <span className="text-[10px] text-white/35">{item.score}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function RevenueCard() {
  const bars = [40, 55, 45, 70, 60, 85, 75, 95];
  return (
    <div className="w-[180px]">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.1em]">Pipeline</span>
        <TrendingUp size={11} className="text-green-400" />
      </div>
      <div className="text-[22px] font-bold tracking-[-0.04em] text-white mb-0.5">$4.2M</div>
      <div className="flex items-center gap-1">
        <span className="text-[10px] text-green-400 font-medium">+24%</span>
        <span className="text-[10px] text-white/30">this quarter</span>
      </div>
      <div className="mt-2.5 flex gap-1 items-end h-8">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 1.2 + i * 0.08, duration: 0.4 }}
            style={{
              height: `${h}%`,
              transformOrigin: 'bottom',
              background: i === 7 ? 'rgba(74,222,128,0.7)' : 'rgba(255,255,255,0.08)',
              flex: 1,
              borderRadius: 2,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function AIScoreCard() {
  return (
    <div className="w-[160px]">
      <div className="flex items-center gap-2 mb-2.5">
        <Target size={11} className="text-green-400" />
        <span className="text-[10px] font-semibold text-white/40 uppercase tracking-[0.1em]">AI Score</span>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative w-10 h-10">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="2.5" />
            <motion.circle
              cx="18" cy="18" r="14"
              fill="none"
              stroke="#4ade80"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="87.96"
              initial={{ strokeDashoffset: 87.96 }}
              animate={{ strokeDashoffset: 87.96 * 0.09 }}
              transition={{ delay: 1.4, duration: 1.2 }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[9px] font-bold text-white">91</div>
        </div>
        <div>
          <div className="text-[11px] font-semibold text-white/80">Enterprise</div>
          <div className="text-[10px] text-white/35">ready to buy</div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -40]);

  const avatarColors = ['#3B4A5C', '#2D3B4E', '#1E2D40', '#162438', '#0E1B2C'];

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-24 pb-20">
      <AnimatedGrid />

      <FloatingCard delay={1.0} posStyle={{ left: '4%', top: '20%' }}>
        <LiveSignalCard />
      </FloatingCard>
      <FloatingCard delay={1.1} posStyle={{ right: '5%', top: '16%' }}>
        <RevenueCard />
      </FloatingCard>
      <FloatingCard delay={1.2} posStyle={{ right: '4%', top: '58%' }}>
        <AIScoreCard />
      </FloatingCard>

      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative z-10 flex flex-col items-center text-center max-w-5xl mx-auto px-4"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0, duration: 0.7 }}
          className="flex items-center gap-2 mb-8"
        >
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-white/[0.08] text-[12px] font-medium text-white/60">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
              <span>Now in beta</span>
            </div>
            <div className="w-px h-3 bg-white/10" />
            <span className="text-white/40">Series A — $12M raised</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="text-[clamp(44px,8vw,96px)] font-black tracking-[-0.05em] leading-[0.92] mb-6 text-white"
        >
          Turn buying signals
          <br />
          <span className="gradient-text-green text-glow-green">into revenue.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="text-[clamp(15px,2vw,19px)] text-white/45 font-normal leading-relaxed max-w-xl mb-10 tracking-[-0.01em]"
        >
          SignalOS identifies real-time intent data and surfaces
          sales-ready companies before your competitors notice.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center gap-3"
        >
          <a href="#" className="btn-primary px-6 py-3.5 rounded-xl text-[14px] font-semibold flex items-center gap-2 group">
            Start for free
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-200" />
          </a>
          <a href="#showcase" className="btn-secondary px-6 py-3.5 rounded-xl text-[14px]">
            See it in action
          </a>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-10 flex items-center gap-4 text-[12px] text-white/30"
        >
          <div className="flex -space-x-2">
            {avatarColors.map((c, i) => (
              <div
                key={i}
                className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center text-[8px] font-bold text-white/60"
                style={{ background: c }}
              >
                {['A', 'B', 'C', 'D', 'E'][i]}
              </div>
            ))}
          </div>
          <span>
            Trusted by <strong className="text-white/50 font-semibold">1,200+</strong> sales teams worldwide
          </span>
        </motion.div>
      </motion.div>

      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #080808, transparent)' }}
      />
    </section>
  );
}
