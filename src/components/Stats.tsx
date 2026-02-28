import React from 'react';
import { motion } from 'framer-motion';

const Stats = () => {
    return (
        <section className="py-24 px-6 md:px-12 border-b border-white/10 flex flex-col md:flex-row items-center justify-between gap-12">
            <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="max-w-xl text-left"
            >
                <h4 className="text-white text-4xl font-black uppercase mb-6 tracking-tighter leading-tight">
                    Quantifiable results for <span className="text-[#a2ff29]">ambitious</span> brands.
                </h4>
                <p className="text-slate-400 font-medium leading-relaxed">
                    Our performance is measured by the growth of our partners. We don't just design; we drive engagement and scale businesses through creative excellence.
                </p>
            </motion.div>
            <div className="w-full max-w-lg space-y-12">
                {[
                    { label: "New Clients", val: "48", percent: "75%" },
                    { label: "Projects Completed", val: "125", percent: "90%" }
                ].map((stat, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, scaleX: 0 }}
                        whileInView={{ opacity: 1, scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                        className="origin-left"
                    >
                        <div className="flex justify-between items-end mb-4 font-black uppercase tracking-tighter">
                            <span className="text-[#a2ff29] text-5xl">{stat.val}</span>
                            <span className="text-white text-sm">{stat.label}</span>
                        </div>
                        <div className="h-1 bg-white/10 w-full">
                            <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: stat.percent }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.2, duration: 1 }}
                                className="h-full bg-[#a2ff29]"
                            />
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
