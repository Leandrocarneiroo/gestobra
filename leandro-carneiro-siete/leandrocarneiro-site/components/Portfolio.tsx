
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const projects = [
  { 
    title: 'Plataforma E-learning', 
    category: 'Dev Web', 
    id: '1501504905252-473c47e087f8'
  },
  { 
    title: 'App Financeiro Mobile', 
    category: 'Dev Mobile', 
    id: '1512941937669-90a1b58e7e9c'
  },
  { 
    title: 'Migração Cloud ERP', 
    category: 'Cloud', 
    id: '1451187580459-43490279c0fa'
  },
  { 
    title: 'Auditoria Cibersegurança', 
    category: 'Segurança', 
    id: '1563986768609-322da13575f3'
  },
  { 
    title: 'Sistema Gestão Clínica', 
    category: 'Dev Web', 
    id: '1576091160550-2173dba999ef'
  },
];

// Helper para gerar URLs otimizadas do Unsplash
const getUnsplashUrl = (id: string, width: number) => 
  `https://images.unsplash.com/photo-${id}?auto=format,compress&q=75&w=${width}&fm=webp&fit=crop`;

const PortfolioSkeleton = () => (
  <div className="relative overflow-hidden rounded-[2.5rem] aspect-[4/3] bg-gray-200 dark:bg-gray-800 animate-pulse">
    <div className="absolute bottom-10 left-10 space-y-3 w-2/3">
      <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/4"></div>
      <div className="h-6 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
    </div>
  </div>
);

export const Portfolio: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simula o tempo de carregamento dos recursos para exibir o skeleton
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="portfolio" className="py-12 bg-white dark:bg-[#0a1e30] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8">
          <div>
            <h4 className="text-[#39b54a] font-black tracking-widest uppercase mb-4 text-sm">Sucesso Garantido</h4>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#243746] dark:text-white">Nossos Projetos</h2>
          </div>
          <p className="text-gray-500 dark:text-gray-400 max-w-sm mt-6 md:mt-0 text-lg">
            Soluções reais que transformaram o dia a dia de nossos parceiros tecnológicos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[600px]">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <React.Fragment key="skeleton-portfolio">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={`p-skeleton-${i}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <PortfolioSkeleton />
                  </motion.div>
                ))}
              </React.Fragment>
            ) : (
              <React.Fragment key="actual-portfolio">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="relative group overflow-hidden rounded-[2.5rem] aspect-[4/3] cursor-pointer shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent dark:border-white/5 bg-gray-100 dark:bg-gray-900"
                  >
                    <img 
                      src={getUnsplashUrl(project.id, 800)} 
                      srcSet={`${getUnsplashUrl(project.id, 400)} 400w, ${getUnsplashUrl(project.id, 800)} 800w, ${getUnsplashUrl(project.id, 1200)} 1200w`}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      alt={`Case de sucesso em ${project.category}: ${project.title}. Solução tecnológica de alta performance desenvolvida pela Inova Soluções em TI em Uberlândia, Minas Gerais.`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 dark:brightness-90"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#243746] via-[#243746]/40 to-transparent opacity-0 group-hover:opacity-95 transition-opacity duration-300 flex flex-col justify-end p-10">
                      <span className="text-[#39b54a] font-black text-xs uppercase tracking-widest mb-2">{project.category}</span>
                      <h3 className="text-white text-2xl font-extrabold">{project.title}</h3>
                    </div>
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
