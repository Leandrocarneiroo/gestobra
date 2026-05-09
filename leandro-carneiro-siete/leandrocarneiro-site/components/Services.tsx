
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Wifi, HardDrive, ShieldCheck, Briefcase, Home, Wrench, Settings, Cpu, Bot, BrainCircuit } from 'lucide-react';

const services = [
  {
    icon: <BrainCircuit size={36} />,
    title: 'Inteligência Artificial',
    desc: 'Desenvolvimento de Agentes de IA, automação inteligente de processos e integração de IA generativa na operação da sua empresa.',
    category: 'INOVAÇÃO'
  },
  {
    icon: <Briefcase size={36} />,
    title: 'TI Corporativa',
    desc: 'Suporte técnico dedicado para empresas — gestão de servidores, manutenção preventiva e atendimento ágil para sua equipe não parar.',
    category: 'EMPRESARIAL'
  },
  {
    icon: <ShieldCheck size={36} />,
    title: 'Cibersegurança',
    desc: 'Proteção contra invasões, antivírus corporativo, backup em nuvem e conformidade com LGPD para sua empresa operar com segurança.',
    category: 'SEGURANÇA'
  },
  {
    icon: <Wifi size={36} />,
    title: 'Redes & Conectividade',
    desc: 'Redes Wi-Fi corporativas de alta performance, sistemas Mesh, cabeamento estruturado e VPN para home office.',
    category: 'INFRAESTRUTURA'
  },
  {
    icon: <HardDrive size={36} />,
    title: 'Hardware & Upgrades',
    desc: 'Manutenção física, upgrades de SSD e memória RAM, recuperação de dados e diagnóstico de equipamentos.',
    category: 'MANUTENÇÃO'
  },
  {
    icon: <Settings size={36} />,
    title: 'Software & Sistemas',
    desc: 'Instalação e configuração de sistemas operacionais, licenciamento Microsoft, softwares de produtividade e recuperação de dados críticos.',
    category: 'SISTEMAS'
  },
];

const SkeletonCard = () => (
  <div className="bg-[#F8FAFC] dark:bg-[#0a1e30] p-10 rounded-[2.5rem] border-2 border-transparent animate-pulse">
    <div className="mb-8 w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-2xl"></div>
    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-3/4 mb-4"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-full"></div>
      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-full w-5/6"></div>
    </div>
  </div>
);

export const Services: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="servicos" className="py-12 bg-white dark:bg-[#071829] relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h4 className="text-[#00c8ff] font-black tracking-widest uppercase mb-4 text-sm font-mono">Nossas Soluções</h4>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] dark:text-white">Inovação & Suporte</h2>
          <p className="mt-6 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            Unimos o suporte técnico tradicional com as mais recentes tecnologias de Inteligência Artificial para impulsionar seu negócio.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 min-h-[600px]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <React.Fragment key="skeleton-grid">
                {[...Array(6)].map((_, i) => (
                  <motion.div key={`skeleton-${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <SkeletonCard />
                  </motion.div>
                ))}
              </React.Fragment>
            ) : (
              <React.Fragment key="services-grid">
                {services.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group relative bg-[#F8FAFC] dark:bg-[#0a1e30] p-10 rounded-[2.5rem] border-2 border-transparent hover:border-[#00c8ff]/30 transition-all duration-500 card-hover"
                  >
                    <div className="mb-8 w-16 h-16 bg-white dark:bg-[#1a2b38] rounded-2xl flex items-center justify-center text-[#00c8ff] shadow-sm group-hover:bg-[#00c8ff] group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <span className="inline-block px-3 py-1 rounded-full bg-gray-200 dark:bg-gray-800 text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-4 font-mono">
                      {item.category}
                    </span>
                    <h3 className="text-2xl font-bold mb-4 text-[#0a1628] dark:text-white group-hover:text-[#00c8ff] transition-colors">{item.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 leading-relaxed font-medium mb-6 italic">
                      {item.desc}
                    </p>
                    <div className="h-1 w-12 bg-gray-200 dark:bg-gray-700 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-[#00c8ff] group-hover:to-[#1a6fe8] transition-all duration-500 rounded-full"></div>
                  </motion.div>
                ))}
              </React.Fragment>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
