import React from 'react';
import { motion } from 'framer-motion';

const Solutions = ({ id }: { id?: string }) => {
    const solutions = [
        {
            title: 'High-Voltage Design',
            desc: 'We create visual identities that demand attention and command respect. We don’t do generic.'
        },
        {
            title: 'Performance-First Tech',
            desc: 'Astro-powered speed that ensures your site loads before they can blink. Seamless, frictionless, electric.'
        },
        {
            title: 'Strategic Impact',
            desc: 'Design with a purpose. Every pixel is engineered to convert and tell your story with maximum force.'
        }
    ];

    return (
        <section id={id} className="py-24 px-6 md:px-12 bg-[#a2ff29] text-black text-left">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-16 leading-tight"
                >
                    The Volt<br /><span className="italic">Resolution</span>
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {solutions.map((sol, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-black text-white p-10 flex flex-col justify-between h-full"
                        >
                            <div>
                                <h3 className="text-2xl font-black uppercase mb-6 leading-tight">{sol.title}</h3>
                                <p className="text-slate-400 font-medium leading-relaxed">{sol.desc}</p>
                            </div>
                            <div className="mt-12 text-[#a2ff29]">
                                <span className="material-symbols-outlined text-4xl">bolt</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Solutions;
