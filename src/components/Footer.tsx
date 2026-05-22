

const footerLinks = {
  Product: ['Features', 'Changelog', 'Roadmap', 'Integrations', 'API'],
  Solutions: ['For SDRs', 'For AEs', 'For RevOps', 'For Founders', 'Enterprise'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies'],
};

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.05] pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="relative w-7 h-7">
                <div className="absolute inset-0 rounded-md" style={{ background: 'rgba(255,255,255,0.08)' }} />
                <div className="absolute inset-[3px] rounded-sm bg-white/90 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-black" />
                </div>
                <div className="absolute top-[3px] right-[3px] w-1 h-1 rounded-full bg-green-400" />
              </div>
              <span className="text-[15px] font-semibold tracking-[-0.03em] text-white/90">SignalOS</span>
            </div>
            <p className="text-[13px] text-white/30 leading-relaxed max-w-[200px]">
              AI-powered customer intelligence for modern sales teams.
            </p>
            <div className="flex items-center gap-1.5 mt-4">
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 pulse-dot" />
              <span className="text-[11px] text-white/25">All systems operational</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/25 mb-4">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[13px] text-white/35 hover:text-white/70 transition-colors duration-200"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[12px] text-white/20">
            © 2025 SignalOS, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[12px] text-white/20 hover:text-white/50 transition-colors">Twitter</a>
            <a href="#" className="text-[12px] text-white/20 hover:text-white/50 transition-colors">LinkedIn</a>
            <a href="#" className="text-[12px] text-white/20 hover:text-white/50 transition-colors">GitHub</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
