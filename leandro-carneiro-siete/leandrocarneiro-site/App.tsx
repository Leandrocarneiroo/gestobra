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

const WHATSAPP_BASE = 'https://wa.me/5534991461770';

const produtos = [
  {
    id: 'lumencontrol',
    icon: '💡',
    nome: 'LumenControl',
    tagline: 'Gestão inteligente de iluminação pública',
    descricao: 'Plataforma SaaS para municípios monitorarem, controlarem e reduzirem custos com iluminação pública. Primeiro cliente em implantação.',
    badge: 'Em implantação — disponível 22/04',
    badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300',
    ctaLabel: 'Quero saber mais',
    ctaMsg: 'Olá, Leandro! Vi o LumenControl no seu site e tenho interesse em saber mais sobre a solução para iluminação pública.',
  },
  {
    id: 'btech-kit',
    icon: '⚡',
    nome: 'Kit de Automação Operacional',
    tagline: 'IA aplicada à operação do seu negócio',
    descricao: 'Conjunto de módulos com IA para identificação de produtos, orçamento rápido, alerta de ruptura de estoque e transferência entre filiais. Ideal para comércio e distribuição.',
    badge: 'Disponível agora',
    badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300',
    ctaLabel: 'Testar agora',
    ctaMsg: 'Olá, Leandro! Vi o Kit de Automação Operacional no seu site e gostaria de testar para minha empresa.',
  },
];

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
                transition={{ duration: 0.6 }}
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
                transition={{ duration: 0.6 }}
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

        {/* Produtos */}
        <section id="produtos" className="py-20 bg-white dark:bg-[#0a1628] transition-colors duration-300 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full grid-bg opacity-10 pointer-events-none"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-14"
            >
              <span className="font-mono text-[#00c8ff] text-sm uppercase tracking-widest">Produtos</span>
              <h2 className="text-4xl font-extrabold text-[#0a1628] dark:text-white mt-2">
                Soluções que <span className="text-[#00c8ff]">já estão no mercado</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-xl mx-auto">
                Produtos desenvolvidos para resolver problemas reais de empresas e municípios brasileiros.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {produtos.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="card-hover border border-gray-200 dark:border-white/10 rounded-3xl p-8 bg-gray-50 dark:bg-white/5 flex flex-col gap-5 transition-all duration-300"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-4xl">{p.icon}</div>
                    <span className={`text-xs font-mono font-semibold px-3 py-1 rounded-full ${p.badgeColor}`}>
                      {p.badge}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-[#0a1628] dark:text-white">{p.nome}</h3>
                    <p className="text-[#00c8ff] font-mono text-sm mt-1">{p.tagline}</p>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed flex-grow">{p.descricao}</p>
                  <a
                    href={`${WHATSAPP_BASE}?text=${encodeURIComponent(p.ctaMsg)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gradient text-white font-bold py-3 px-8 rounded-2xl text-center shadow-md hover:shadow-xl transition-all"
                  >
                    {p.ctaLabel}
                  </a>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <LeadModal isOpen={isLeadModalOpen} onClose={() => setIsLeadModalOpen(false)} />
    </div>
  );
};

export default App;
