
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Zap, Laptop, ChevronDown, Cpu, Sparkles, Headset } from 'lucide-react';

interface HeroProps {
  onOpenLeadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenLeadModal }) => {
  return (
    <section id="inicio" className="relative pt-24 pb-12 lg:pt-32 lg:pb-20 overflow-hidden gradient-bg text-white">
      {/* Grid Background Overlay */}
      <div className="absolute inset-0 grid-bg opacity-30"></div>
      
      {/* Elementos decorativos de fundo */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00c8ff]/10 rounded-full blur-[120px] -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#1a6fe8]/10 rounded-full blur-[100px] -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-3/5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[#00c8ff] font-bold text-xs tracking-widest uppercase mb-8 font-mono">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00c8ff] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00c8ff]"></span>
                </span>
                T.I & Inteligência Artificial
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold leading-[1.1] mb-4">
                Soluções em <span className="gradient-text">T.I</span> & <span className="text-[#00c8ff]">Inteligência Artificial</span>
              </h1>
              <p className="text-sm font-bold text-[#00c8ff] mb-8 font-mono uppercase tracking-[0.3em]">Uberlândia – MG</p>
              
              <p className="text-xl text-gray-300 mb-12 max-w-2xl leading-relaxed font-light">
                Inovação tecnológica para sua casa ou empresa. Do suporte técnico especializado à implementação de IA para otimizar seus processos.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-5">
                <a 
                  href="https://wa.me/5534991461770"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient text-white font-extrabold py-5 px-12 rounded-2xl shadow-2xl hover:translate-y-[-4px] transition-all flex items-center justify-center gap-3"
                >
                  Diagnóstico Gratuito <ArrowRight size={20} />
                </a>
                <a 
                  href="#servicos" 
                  className="bg-white/5 backdrop-blur-sm border border-white/20 text-white font-extrabold py-5 px-12 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                >
                  Nossas Soluções <ChevronDown size={20} className="animate-bounce" />
                </a>
              </div>
            </motion.div>

            <motion.div 
              className="mt-8 flex flex-wrap items-center gap-10 opacity-70"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <div className="flex items-center gap-3">
                <Cpu className="text-[#00c8ff]" size={24} /> <span className="font-semibold font-mono text-sm uppercase tracking-wider">IA & Automação</span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-[#1a6fe8]" size={24} /> <span className="font-semibold font-mono text-sm uppercase tracking-wider">Suporte Técnico</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="text-[#00c8ff]" size={24} /> <span className="font-semibold font-mono text-sm uppercase tracking-wider">Inovação Digital</span>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="hidden lg:block lg:w-2/5"
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#00c8ff] to-[#1a6fe8] rounded-[3rem] blur-2xl opacity-20 -rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop" 
                alt="Inteligência Artificial e Tecnologia" 
                className="relative z-10 rounded-[2.5rem] shadow-3xl border border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              <div className="absolute -bottom-8 -left-8 z-20 bg-[#0a1628] p-6 rounded-3xl shadow-2xl border border-white/10 animate-float">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-[#00c8ff]/20 rounded-xl flex items-center justify-center text-[#00c8ff]">
                    <Headset size={28} />
                  </div>
                  <div>
                    <div className="text-lg font-black text-white font-mono leading-tight">ATENDIMENTO</div>
                    <div className="text-xs text-gray-400 font-bold uppercase tracking-wider font-mono">ÁGIL</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
