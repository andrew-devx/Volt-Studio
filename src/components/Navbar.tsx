import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { isModalOpen } from '../stores/modalStore';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Process', href: '#process' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav className="sticky top-0 z-[60] w-full border-b border-white/10 bg-black/80 backdrop-blur-md px-6 md:px-12 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="bg-[#a2ff29] p-1">
            <span className="material-symbols-outlined text-black font-bold">bolt</span>
          </div>
          <span className="text-xl font-bold tracking-tighter text-white uppercase">Volt Studio</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              className="text-xs font-bold uppercase tracking-widest text-[#94a3b8] hover:text-[#a2ff29] transition-colors"
              href={link.href}
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => isModalOpen.set(true)}
            className="hidden sm:block bg-[#a2ff29] text-black text-xs font-bold uppercase px-6 py-3 tracking-widest hover:bg-white transition-colors"
          >
            Hire Us
          </button>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-black border-b border-white/10 px-6 py-12 flex flex-col items-center gap-8 z-50 shadow-2xl"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={handleLinkClick}
                className="text-2xl font-black uppercase tracking-tighter text-white hover:text-[#a2ff29] transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => {
                isModalOpen.set(true);
                setIsOpen(false);
              }}
              className="w-full max-w-xs bg-[#a2ff29] text-black text-sm font-bold uppercase px-8 py-4 tracking-widest hover:bg-white transition-colors"
            >
              Hire Us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
