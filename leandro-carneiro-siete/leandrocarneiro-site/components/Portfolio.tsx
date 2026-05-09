
import React from 'react';
import { motion } from 'framer-motion';

const WHATSAPP = 'https://wa.me/5534991461770';

const projetos = [
  {
    id: 'lumencontrol',
    emoji: '💡',
    categoria: 'SaaS · Gestão Pública',
    titulo: 'LumenControl',
    descricao: 'Plataforma para gestão inteligente de iluminação pública. Reduz custos operacionais e centraliza o controle de chamados para municípios.',
    badge: 'Em produção',
    badgeClass: 'bg-emerald-900/40 text-emerald-300',
    ctaMsg: 'Olá, Leandro! Vi o LumenControl no seu portfólio e tenho interesse em saber mais.',
  },
  {
    id: 'kit-automacao',
    emoji: '⚡',
    categoria: 'SaaS · Varejo & Distribuição',
    titulo: 'Kit de Automação Operacional',
    descricao: 'Suite de módulos com IA para identificação de produtos, orçamento rápido, alerta de ruptura de estoque e transferência entre filiais.',
    badge: 'Disponível agora',
    badgeClass: 'bg-emerald-900/40 text-emerald-300',
    ctaMsg: 'Olá, Leandro! Vi o Kit de Automação no seu portfólio e gostaria de testar para minha empresa.',
  },
  {
    id: 'gestor-obra',
    emoji: '🏗️',
    categoria: 'SaaS · Construção Civil',
    titulo: 'Gestor de Obra',
    descricao: 'Controle materiais, cronograma e orçamento de obras em um só lugar. Para construtores autônomos e pequenas construtoras.',
    badge: 'Em breve',
    badgeClass: 'bg-amber-900/40 text-amber-300',
    ctaMsg: '',
  },
];

export const Portfolio: React.FC = () => {
  return (
    <section id="portfolio" className="py-20 bg-[#060e1c] relative overflow-hidden transition-colors duration-300">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Título */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="font-mono text-[#00c8ff] text-sm uppercase tracking-widest">Sucesso Garantido</span>
          <h2 className="text-4xl font-extrabold text-white mt-2">
            Nossos <span className="text-[#00c8ff]">Projetos</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Soluções reais desenvolvidas para resolver problemas de empresas e municípios brasileiros.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {projetos.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="card-hover border border-white/10 rounded-3xl p-8 bg-white/5 flex flex-col gap-5 transition-all duration-300"
            >
              {/* Topo */}
              <div className="flex items-start justify-between gap-4">
                <span className="text-4xl">{p.emoji}</span>
                <span className={`text-xs font-mono font-semibold px-3 py-1 rounded-full ${p.badgeClass}`}>
                  {p.badge}
                </span>
              </div>

              {/* Textos */}
              <div>
                <p className="font-mono text-xs text-[#00c8ff] uppercase tracking-widest mb-1">{p.categoria}</p>
                <h3 className="text-2xl font-extrabold text-white">{p.titulo}</h3>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed flex-grow">{p.descricao}</p>

              {/* CTA */}
              {p.id === 'gestor-obra' ? (
                <div className="text-center py-3 px-8 rounded-2xl text-sm font-semibold text-gray-500 border border-white/10 border-dashed">
                  Disponível em breve
                </div>
              ) : (
                <a
                  href={`${WHATSAPP}?text=${encodeURIComponent(p.ctaMsg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gradient text-white font-bold py-3 px-8 rounded-2xl text-center shadow-md hover:shadow-xl transition-all text-sm"
                >
                  Quero saber mais
                </a>
              )}
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
