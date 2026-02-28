import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@nanostores/react';
import { isModalOpen } from '../stores/modalStore';
import { X, Send, Bolt, CheckCircle } from 'lucide-react';

const LeadModal = () => {
  const $isModalOpen = useStore(isModalOpen);
  const [step, setStep] = useState(1); // 1: Form, 2: Success/Under Construction
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: ''
  });

  if (!$isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.project) {
      setStep(2);
    }
  };

  const closeModal = () => {
    isModalOpen.set(false);
    setTimeout(() => {
        setStep(1);
        setFormData({ name: '', email: '', project: '' });
    }, 300);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="absolute inset-0 bg-black/90 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-xl bg-white text-black p-8 md:p-12"
        >
          <button
            onClick={closeModal}
            className="absolute top-6 right-6 text-black hover:text-[#a2ff29] transition-colors"
          >
            <X size={24} />
          </button>

          {step === 1 ? (
            <div className="text-left">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-black p-1 text-[#a2ff29]">
                  <Bolt size={20} fill="currentColor" />
                </div>
                <span className="text-xs font-black uppercase tracking-[0.3em]">Start a Project</span>
              </div>
              
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 leading-none">
                Bring your vision<br/><span className="italic">To Life.</span>
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Your Name</label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Full Name"
                    className="w-full border-b-2 border-slate-200 focus:border-black outline-none py-3 text-lg font-bold transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Email Address</label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="hello@company.com"
                    className="w-full border-b-2 border-slate-200 focus:border-black outline-none py-3 text-lg font-bold transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2 block">Project Summary</label>
                  <textarea
                    required
                    rows={3}
                    value={formData.project}
                    onChange={(e) => setFormData({...formData, project: e.target.value})}
                    placeholder="Tell us about your brand..."
                    className="w-full border-b-2 border-slate-200 focus:border-black outline-none py-3 text-lg font-bold transition-colors resize-none"
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-black text-white font-black text-lg py-5 tracking-tighter flex items-center justify-center gap-3 group hover:bg-[#a2ff29] hover:text-black transition-all"
                >
                  TRANSMIT BRIEF
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="flex justify-center mb-8">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12 }}
                >
                    <CheckCircle size={80} className="text-[#a2ff29]" strokeWidth={3} />
                </motion.div>
              </div>
              <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">Brief Received.</h2>
              <p className="text-slate-500 font-medium mb-12 max-w-sm mx-auto">
                Our team is reviewing your project details. Please note that Volt Studio is currently <span className="text-black font-bold underline underline-offset-4 decoration-[#a2ff29]">Under Construction</span>.
              </p>
              <button
                onClick={closeModal}
                className="bg-black text-white font-black text-sm px-12 py-4 tracking-widest uppercase hover:bg-slate-800 transition-colors"
              >
                Return to Site
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default LeadModal;
