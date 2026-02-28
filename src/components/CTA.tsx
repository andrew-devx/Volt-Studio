import React from 'react';
import { motion } from 'framer-motion';
import { isModalOpen } from '../stores/modalStore';

const CTA = ({ id }: { id?: string }) => {
    return (
        <section id={id} className="py-24 px-6 md:px-12 bg-white flex flex-col items-center text-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-4xl"
            >
                <h2 className="text-black text-5xl md:text-8xl font-black uppercase tracking-tighter mb-12 leading-none">
                    Ready to <br /> <span className="bg-black text-[#a2ff29] px-6 italic">Plug In?</span>
                </h2>
                <p className="text-slate-600 text-xl md:text-2xl font-medium mb-16 max-w-2xl mx-auto">
                    Stop blending into the static. Let's build a brand that commands attention and drives high-voltage results.
                </p>
                <button
                    onClick={() => isModalOpen.set(true)}
                    className="group relative inline-flex items-center gap-4 bg-black text-white px-12 py-6 font-black text-xl uppercase tracking-tighter hover:bg-[#a2ff29] hover:text-black transition-all duration-300"
                >
                    Start a Project
                    <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">bolt</span>
                </button>
            </motion.div>
        </section>
    );
};

export default CTA;
