import React from 'react';
import { motion } from 'framer-motion';
import { isModalOpen } from '../stores/modalStore';

const Founder = ({ children, id }: { children?: React.ReactNode, id?: string }) => {
    return (
        <section id={id} className="py-24 px-6 md:px-12 border-b border-white/10 overflow-hidden text-left font-['Space_Grotesk']">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative group"
                >
                    <div className="absolute -inset-4 bg-[#a2ff29] z-0 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                    <div className="relative z-10 bg-black aspect-[4/5] overflow-hidden">
                        {children}
                    </div>
                    <div className="absolute bottom-8 right-8 z-20 bg-[#a2ff29] text-black px-6 py-4 font-black text-xl uppercase">
                        FOUNDER / CEO
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-white text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
                        Meet our <br /> <span className="text-[#a2ff29]">Founder</span>
                    </h2>
                    <p className="text-slate-300 text-lg md:text-xl font-medium leading-relaxed mb-12">
                        Leading the charge in bold, minimalist design and brand strategy. Marcus Thorne founded Volt with a single mission: to eliminate the noise and create visual impact that demands attention.
                    </p>
                    <div className="grid grid-cols-2 gap-8 mb-12 border-t border-white/10 pt-12">
                        <div>
                            <h4 className="text-[#a2ff29] text-4xl font-black mb-2 tracking-tighter whitespace-nowrap">15+</h4>
                            <p className="text-slate-500 uppercase text-xs font-bold tracking-widest">Years of Exp</p>
                        </div>
                        <div>
                            <h4 className="text-[#a2ff29] text-4xl font-black mb-2 tracking-tighter whitespace-nowrap">200+</h4>
                            <p className="text-slate-500 uppercase text-xs font-bold tracking-widest">Awards Won</p>
                        </div>
                    </div>
                    <button
                        onClick={() => isModalOpen.set(true)}
                        className="border-2 border-[#a2ff29] text-[#a2ff29] px-10 py-4 font-black text-lg tracking-tighter hover:bg-[#a2ff29] hover:text-black transition-all"
                    >
                        Read Story
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Founder;
