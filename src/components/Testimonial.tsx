import React from 'react';
import { motion } from 'framer-motion';

const Testimonial = ({ children }: { children?: React.ReactNode }) => {
    return (
        <section className="py-24 px-6 md:px-12 text-left">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="max-w-5xl mx-auto bg-[#a2ff29] p-12 md:p-24 relative overflow-hidden"
            >
                <span className="material-symbols-outlined absolute top-12 right-12 text-black/10 text-[200px] leading-none select-none pointer-events-none">format_quote</span>
                <div className="relative z-10">
                    <p className="text-black text-3xl md:text-5xl font-black uppercase tracking-tighter leading-tight mb-16">
                        "Volt Design Studio didn't just redesign our website; they redefined how we present ourselves to the world. Their bold approach is exactly what we needed."
                    </p>
                    <div className="flex items-center gap-6">
                        <div className="size-16 bg-black overflow-hidden relative">
                            {children}
                        </div>
                        <div>
                            <h5 className="text-black font-black uppercase tracking-tight text-xl">Sarah Mitchell</h5>
                            <p className="text-black/60 font-bold uppercase text-xs tracking-widest">CEO @ Techflow</p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};

export default Testimonial;
