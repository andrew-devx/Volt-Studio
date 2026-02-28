import React from 'react';
import { motion } from 'framer-motion';
import { isModalOpen } from '../stores/modalStore';

const Hero = ({ children }: { children?: React.ReactNode }) => {
  return (
    <section className="relative flex flex-col items-center justify-center pt-24 pb-20 px-6 text-center border-b border-white/10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto"
      >
        <div className="inline-block border border-[#a2ff29] text-[#a2ff29] px-3 py-1 mb-8 text-[10px] tracking-[0.3em] uppercase font-bold">
          Freelance Creative Agency
        </div>
        <h1 className="text-white text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter uppercase mb-12">
          Shaping Ideas into <span className="text-[#a2ff29] italic">Bold</span> Experiences
        </h1>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <button
            onClick={() => isModalOpen.set(true)}
            className="w-full md:w-auto bg-[#a2ff29] text-black font-black text-lg py-5 px-12 tracking-tighter hover:bg-white transition-all transform hover:-translate-y-1"
          >
            LET'S WORK TOGETHER
          </button>
          <p className="max-w-xs text-left text-sm text-slate-400 font-medium leading-relaxed border-l border-white/20 pl-6">
            Turning vision into reality through high-impact design and strategic digital solutions.
          </p>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="mt-20 w-full max-w-7xl aspect-[21/9] bg-black relative overflow-hidden group border border-white/10"
      >
        {/* Overlays */}
        <div className="absolute inset-0 bg-[#a2ff29]/10 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10"></div>

        {children}
      </motion.div>
    </section>
  );
};

export default Hero;
