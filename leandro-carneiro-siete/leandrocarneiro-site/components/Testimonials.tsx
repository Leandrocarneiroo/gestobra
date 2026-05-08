
import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Ricardo Mendes",
    role: "Proprietário, AgroTech",
    text: "A Inova transformou nossa infraestrutura de rede. O suporte é rápido e eficiente, recomendo a todos em Uberlândia.",
    rating: 5
  },
  {
    name: "Ana Paula Costa",
    role: "Diretora, Clínica Vida",
    text: "O desenvolvimento do nosso sistema interno foi impecável. Atendimento personalizado e solução de alta tecnologia.",
    rating: 5
  },
  {
    name: "Carlos Eduardo",
    role: "Gerente TI, Nova Ponte Logística",
    text: "Eles resolveram problemas crônicos de segurança que outras empresas não conseguiam. Profissionais de altíssimo nível.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="py-12 bg-[#243746] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <Quote className="text-[#39b54a] mx-auto mb-6 opacity-50" size={64} />
          <h2 className="text-4xl lg:text-5xl font-extrabold">Confiança em cada bit</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((rev, i) => (
            <div key={i} className="bg-white/5 p-10 rounded-[2.5rem] border border-white/10 relative backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <div className="flex mb-6">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={18} className="text-[#39b54a] fill-[#39b54a]" />
                ))}
              </div>
              <p className="text-gray-300 italic mb-8 text-lg leading-relaxed">"{rev.text}"</p>
              <div>
                <h4 className="font-extrabold text-white text-xl">{rev.name}</h4>
                <p className="text-sm font-bold text-[#39b54a] uppercase tracking-wider">{rev.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
