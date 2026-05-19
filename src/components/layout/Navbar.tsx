import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: "Websites", path: "/websites" },
  { name: "Projects", path: "/projects" }, { name: "Sanskrit-Tech", path: "/sanskrit-tech" },
  { name: "Journey", path: "/journey" }, { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 md:py-6 pointer-events-none">
        <div className="mx-auto max-w-7xl">
          <nav className="pointer-events-auto glass-strong rounded-full px-4 py-2 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 group px-2">
              <div className="relative w-8 h-8 flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-full h-full fill-none stroke-white stroke-2 group-hover:scale-110 transition-transform duration-500">
                  <path d="M12 28V12C12 12 24 12 24 15.5C24 19 12 20 12 20M16 20L28 28M28 12V28" />
                </svg>
                <div className="absolute w-10 h-10 border border-white/20 rounded-full group-hover:border-white/50 transition-colors" />
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} style={{ originX: 0.5, originY: 3 }} className="absolute w-1.5 h-1.5 bg-white rounded-full -top-1" />
              </div>
              <span className="font-sans font-medium text-sm tracking-widest uppercase hidden lg:block">Raghav Kashyap</span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {links.map((link) => (
                <Link key={link.path} to={link.path} className={cn("px-4 py-2 rounded-full text-xs font-medium tracking-widest uppercase transition-all relative", location.pathname === link.path ? "text-white" : "text-white/50 hover:text-white")}>
                  {location.pathname === link.path && <motion.div layoutId="navbar-indicator" className="absolute inset-0 bg-white/10 rounded-full" />}
                  <span className="relative z-10">{link.name}</span>
                </Link>
              ))}
            </div>

            <div className="hidden md:flex items-center">
              <Link to="/contact" className="group relative px-6 py-2 rounded-full bg-white text-black font-medium text-xs tracking-widest uppercase overflow-hidden transition-transform hover:scale-105 active:scale-95">
                <div className="absolute inset-0 bg-white/50 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">Let's Talk</span>
              </Link>
            </div>

            <button className="md:hidden p-2 text-white/80 hover:text-white transition-colors" onClick={() => setIsOpen(true)}>
              <Menu size={24} />
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1, backdropFilter: "blur(24px)" }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] bg-black/60 flex flex-col">
            <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
              <span className="font-sans font-medium tracking-widest uppercase text-white/80 text-sm">Navigation</span>
              <button className="p-2 text-white/80 hover:text-white transition-colors bg-white/5 rounded-full" onClick={() => setIsOpen(false)}><X size={24} /></button>
            </div>
            
            <div className="flex-1 flex flex-col items-center justify-center gap-6 p-6">
              {links.map((link, i) => (
                <motion.div key={link.path} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ delay: i * 0.05 }}>
                  <Link to={link.path} className={cn("text-3xl font-serif italic tracking-tight transition-colors", location.pathname === link.path ? "text-white" : "text-white/40 hover:text-white/80")} onClick={() => setIsOpen(false)}>
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="p-8 pb-12 flex justify-center gap-4">
              <a href="https://wa.me/919693747328" className="px-6 py-3 glass rounded-full text-sm font-medium uppercase tracking-widest">WhatsApp</a>
              <a href="https://www.instagram.com/raghavkashyap78?igsh=amE2MDltd2VzOGdz" className="px-6 py-3 glass rounded-full text-sm font-medium uppercase tracking-widest">Instagram</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
