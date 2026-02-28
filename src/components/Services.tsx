import React from 'react';
import { motion } from 'framer-motion';
import { isModalOpen } from '../stores/modalStore';

const Services = ({ id }: { id?: string }) => {
    const services = [
        {
            title: 'Branding',
            icon: 'fingerprint',
            description: 'Building identity through bold visual systems, strategic positioning, and narrative storytelling that resonates.'
        },
        {
            title: 'Design',
            icon: 'palette',
            description: 'Crafting intuitive and aesthetic digital experiences across web, mobile, and print mediums.'
        },
        {
            title: 'Marketing',
            icon: 'rocket_launch',
            description: 'Strategic growth through creative storytelling and data-driven campaigns that convert audiences.'
        }
    ];

    return (
        <section id={id} className="py-24 px-6 md:px-12 border-b border-white/10 text-left">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto mb-20"
            >
                <h2 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
                    Our <br /> <span className="text-[#a2ff29]">Services</span>
                </h2>
                <p className="text-slate-400 text-lg md:text-xl font-medium max-w-2xl">
                    We provide end-to-end creative solutions for modern brands ready to disrupt their industry.
                </p>
            </motion.div>

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-1">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group bg-neutral-900 border border-white/5 p-12 hover:bg-[#a2ff29] transition-all duration-500 cursor-pointer"
                        onClick={() => isModalOpen.set(true)}
                    >
                        <span className="material-symbols-outlined text-middle-green-yellow text-5xl mb-12 group-hover:text-black transition-colors">
                            {service.icon}
                        </span>
                        <h3 className="text-white text-3xl font-black uppercase mb-6 tracking-tighter group-hover:text-black transition-colors leading-none">
                            {service.title}
                        </h3>
                        <p className="text-slate-400 font-medium leading-relaxed group-hover:text-black/80 transition-colors">
                            {service.description}
                        </p>
                        <div className="mt-12 flex items-center gap-4 text-white group-hover:text-black font-black uppercase tracking-widest text-xs">
                            Work With Us
                            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
                                arrow_forward
                            </span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Services;
