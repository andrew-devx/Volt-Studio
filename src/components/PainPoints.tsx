import React from 'react';
import { motion } from 'framer-motion';

const PainPoints = ({ id }: { id?: string }) => {
    const pains = [
        {
            id: '01',
            title: 'Invisible Branding',
            desc: 'In a sea of generic designs, your brand is drowning. You’re blending in when you should be breaking out.'
        },
        {
            id: '02',
            title: 'Slow Conversion',
            desc: 'Traffic is coming in, but no one is staying. Your interface is a barrier, not a bridge to your customers.'
        },
        {
            id: '03',
            title: 'Technical Friction',
            desc: 'Clunky, outdated tech stacks are holding back your vision. You need speed, not more excuses.'
        }
    ];

    return (
        <section id={id} className="py-24 px-6 md:px-12 bg-white text-black text-left">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-16 leading-tight"
                >
                    Is your brand<br /><span className="bg-black text-white px-4 italic">Short-Circuiting?</span>
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {pains.map((pain, i) => (
                        <motion.div
                            key={pain.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="border-t-4 border-black pt-8"
                        >
                            <span className="text-sm font-black tracking-widest uppercase mb-4 block">{pain.id} // Problem</span>
                            <h3 className="text-3xl font-bold uppercase mb-4 tracking-tight">{pain.title}</h3>
                            <p className="text-slate-600 leading-relaxed font-medium">{pain.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PainPoints;
