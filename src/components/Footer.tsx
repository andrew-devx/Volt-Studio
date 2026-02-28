import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
    return (
        <footer className="bg-black text-white pt-24 pb-12 px-6 md:px-12 border-t border-white/10 text-left">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="max-w-7xl mx-auto"
            >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-8">
                            <div className="bg-[#a2ff29] p-1">
                                <span className="material-symbols-outlined text-black font-bold">bolt</span>
                            </div>
                            <span className="text-2xl font-bold tracking-tighter text-white uppercase">Volt Studio</span>
                        </div>
                        <p className="text-slate-500 max-w-sm text-lg leading-relaxed">
                            A freelance creative agency turning vision into reality through high-impact design and bold digital experiences.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-8">Contact</h4>
                        <ul className="flex flex-col gap-4">
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <span className="material-symbols-outlined text-[#a2ff29] text-sm">call</span>
                                <span className="text-slate-400 group-hover:text-white transition-colors">+1 (555) 012-3456</span>
                            </li>
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <span className="material-symbols-outlined text-[#a2ff29] text-sm">mail</span>
                                <span className="text-slate-400 group-hover:text-white transition-colors">hello@voltstudio.design</span>
                            </li>
                            <li className="flex items-center gap-3 group cursor-pointer">
                                <span className="material-symbols-outlined text-[#a2ff29] text-sm">location_on</span>
                                <span className="text-slate-400 group-hover:text-white transition-colors">72nd St, Brooklyn, NY</span>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white text-xs font-bold uppercase tracking-[0.3em] mb-8">Social</h4>
                        <div className="flex gap-4">
                            <a className="size-10 bg-white/5 flex items-center justify-center hover:bg-[#a2ff29] hover:text-black transition-all" href="#">
                                <span className="material-symbols-outlined text-lg">share</span>
                            </a>
                            <a className="size-10 bg-white/5 flex items-center justify-center hover:bg-[#a2ff29] hover:text-black transition-all" href="#">
                                <span className="material-symbols-outlined text-lg">public</span>
                            </a>
                            <a className="size-10 bg-white/5 flex items-center justify-center hover:bg-[#a2ff29] hover:text-black transition-all" href="#">
                                <span className="material-symbols-outlined text-lg">link</span>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex gap-8 mb-4 md:mb-0">
                        <a className="text-slate-600 hover:text-white text-xs uppercase tracking-widest transition-colors" href="#services">Services</a>
                        <a className="text-slate-600 hover:text-white text-xs uppercase tracking-widest transition-colors" href="#about">About</a>
                        <a className="text-slate-600 hover:text-white text-xs uppercase tracking-widest transition-colors" href="#process">Process</a>
                        <a className="text-slate-600 hover:text-white text-xs uppercase tracking-widest transition-colors" href="#contact">Contact</a>
                    </div>
                    <p className="text-slate-600 text-xs uppercase tracking-widest text-center md:text-right">© 2024 Volt Design Studio. All Rights Reserved.</p>
                </div>
            </motion.div>
        </footer>
    );
};

export default Footer;
