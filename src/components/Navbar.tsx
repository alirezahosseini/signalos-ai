import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Product', href: '#features' },
  { label: 'How it works', href: '#showcase' },
  { label: 'Metrics', href: '#metrics' },
  { label: 'Customers', href: '#testimonials' },
  { label: 'Pricing', href: '#' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
    >
      <div
        className={`w-full max-w-6xl rounded-2xl px-5 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'glass shadow-2xl shadow-black/60'
            : 'bg-transparent'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="relative w-7 h-7 shrink-0">
            <div className="absolute inset-0 rounded-[6px]"
              style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)' }} />
            <div className="absolute inset-[3px] rounded-[3px] bg-white/90 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-black" />
            </div>
            <div className="absolute top-[3px] right-[3px] w-[5px] h-[5px] rounded-full bg-green-400" />
          </div>
          <span className="text-[15px] font-bold tracking-[-0.03em] text-white/90">
            Signal<span className="text-white/50">OS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3.5 py-2 text-[13px] font-medium text-white/40 hover:text-white/80 transition-colors duration-200 rounded-xl hover:bg-white/[0.04]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-2">
          <a
            href="#"
            className="px-4 py-2 text-[13px] font-medium text-white/40 hover:text-white/70 transition-colors rounded-xl hover:bg-white/[0.04]"
          >
            Sign in
          </a>
          <a
            href="#"
            className="btn-primary px-4 py-2 text-[13px] rounded-xl"
          >
            Get early access →
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 flex flex-col gap-1"
          aria-label="Toggle menu"
        >
          <motion.div
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 5 : 0 }}
            transition={{ duration: 0.25 }}
            className="w-5 h-[1.5px] bg-white/60 rounded-full"
          />
          <motion.div
            animate={{ opacity: menuOpen ? 0 : 1, x: menuOpen ? -4 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-4 h-[1.5px] bg-white/60 rounded-full"
          />
          <motion.div
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -5 : 0 }}
            transition={{ duration: 0.25 }}
            className="w-5 h-[1.5px] bg-white/60 rounded-full"
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="absolute top-full left-4 right-4 mt-2 glass rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <nav className="flex flex-col p-3 gap-0.5">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-3 text-[14px] font-medium text-white/50 hover:text-white hover:bg-white/[0.04] rounded-xl transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="border-t border-white/[0.06] mt-2 pt-2 flex flex-col gap-1.5">
                <a href="#" className="px-4 py-2.5 text-[14px] text-white/40 hover:text-white/70 transition-colors rounded-xl">
                  Sign in
                </a>
                <a href="#" className="btn-primary px-4 py-2.5 text-[14px] rounded-xl text-center">
                  Get early access →
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
