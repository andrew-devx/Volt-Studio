import React, { useState } from 'react';
import { motion } from 'framer-motion';

const FAQ = () => {
    const faqs = [
        {
            q: "Why should we choose Volt over a traditional agency?",
            a: "Traditional agencies are slow and bloated. We are agile, tech-forward, and focus on high-impact results. We build with the latest tech to ensure your brand is fast and future-proof."
        },
        {
            q: "What is your typical turnaround time?",
            a: "We move at the speed of light. Most projects are delivered in 4-6 weeks, from first spark to final launch."
        },
        {
            q: "Do you handle both design and development?",
            a: "Yes. We offer a full-stack creative service. We design the vision and develop the reality using high-performance stacks like Astro and React."
        },
        {
            q: "Is SEO included in your process?",
            a: "SEO isn't an afterthought; it's the core. We build with semantic HTML and technical optimizations that search engines love."
        }
    ];

    return (
        <section className="py-24 px-6 md:px-12 bg-black border-t border-white/10 text-left">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-16 text-white text-center"
                >
                    Common <span className="text-[#a2ff29]">Questions</span>
                </motion.h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.details
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            className="group border-b border-white/10 pb-4 cursor-pointer focus:outline-none"
                        >
                            <summary className="flex items-center justify-between text-xl font-bold uppercase tracking-tight text-white list-none py-4">
                                {faq.q}
                                <span className="material-symbols-outlined text-[#a2ff29] group-open:rotate-180 transition-transform">expand_more</span>
                            </summary>
                            <p className="text-slate-400 leading-relaxed mt-4 font-medium max-w-2xl">
                                {faq.a}
                            </p>
                        </motion.details>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FAQ;
