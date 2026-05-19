import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="relative mt-24 py-12 md:py-20 border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-16">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-3 mb-6">
               <div className="relative w-8 h-8 flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-full h-full fill-none stroke-white stroke-2 group-hover:scale-110 transition-transform duration-500">
                  <path d="M12 28V12C12 12 24 12 24 15.5C24 19 12 20 12 20M16 20L28 28M28 12V28" />
                </svg>
              </div>
              <span className="font-sans font-medium text-lg tracking-widest uppercase">Raghav Kashyap</span>
            </Link>
            <p className="text-white/50 text-sm max-w-xs font-sans tracking-wide leading-relaxed">Independent Builder / Creative Technologist</p>
          </div>
          <div>
            <h4 className="font-sans font-semibold text-xs tracking-widest text-white uppercase mb-6">Navigation</h4>
            <ul className="space-y-3">
              {['Home', 'About', 'Websites', 'Projects', 'Sanskrit-Tech', 'Journey', 'Contact'].map((item) => (
                <li key={item}><Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-white/50 hover:text-white transition-colors text-sm">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-sans font-semibold text-xs tracking-widest text-white uppercase mb-6">Connect</h4>
            <ul className="space-y-3">
              <li><a href="https://locas.online" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">locas.online</a></li>
              <li><a href="https://www.xova.pro" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">xova.pro</a></li>
              <li><a href="https://ovaai.bio" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">ovaai.bio</a></li>
              <li className="pt-4 border-t border-white/10 mt-4"><a href="https://www.instagram.com/raghavkashyap78?igsh=amE2MDltd2VzOGdz" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">Instagram</a></li>
              <li><a href="https://wa.me/919693747328" target="_blank" rel="noreferrer" className="text-white/50 hover:text-white transition-colors text-sm">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs tracking-wider uppercase text-center md:text-left">© 2026 Raghav Kashyap. Built around ideas, attempts and future systems.</p>
        </div>
      </div>
    </footer>
  );
}
