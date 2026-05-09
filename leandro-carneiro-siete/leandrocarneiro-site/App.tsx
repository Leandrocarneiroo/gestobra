import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { LeadModal } from './components/LeadModal';
import { motion } from 'framer-motion';


const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as 'light' | 'dark') || 'light';
  });
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'light' ? 'dark' : 'light'));

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden transition-colors duration-300 dark:bg-[#060e1c]">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow">
        <Hero onOpenLeadModal={() => setIsLeadModalOpen(true)} />

        {/* Sobre */}
        <section id="sobre" className="py-12 bg-white dark:bg-[#0a1628] transition-colors duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-10 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="lg:flex lg:items-center lg:gap-12">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:w-1/2 mb-10 lg:mb-0"
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#00c8ff] to-[#1a6fe8] rounded-[3rem] blur-2xl opacity-10"></div>
                  <img
                    src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop"
                    alt="Tecnologia de ponta e Inteligência Artificial"
                    className="relative z-10 rounded-[2.5rem] shadow-2xl dark:opacity-90 transition-opacity object-cover aspect-video lg:aspect-square"
                  />
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="lg:w-1/2"
              >
                <h2 className="text-4xl font-extrabold text-[#0a1628] dark:text-white mb-6">
                  Especialista em <span className="text-[#00c8ff]">T.I & IA</span>
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  Leandro Carneiro é especialista em T.I e Inteligência Artificial, formado em Sistemas de Informação e baseado em Uberlândia – MG. Atendo pessoas e empresas com suporte técnico especializado e implementação de soluções com IA para otimizar processos e reduzir custos.
                </p>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => setIsLeadModalOpen(true)}
                    className="btn-gradient text-white font-bold py-4 px-10 rounded-2xl shadow-lg hover:shadow-xl transition-all"
                  >
                    Falar com Especialista
                  </button>
                  <a
                    href="#servicos"
                    className="bg-gray-100 dark:bg-white/10 text-[#0a1628] dark:text-white font-bold py-4 px-10 rounded-2xl hover:bg-gray-200 dark:hover:bg-white/20 transition-all font-mono text-sm uppercase tracking-wider"
                  >
                    Nossos Serviços
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Services />
        <Portfolio />

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <LeadModal isOpen={isLeadModalOpen} onClose={() => setIsLeadModalOpen(false)} />
    </div>
  );
};

export default App;
