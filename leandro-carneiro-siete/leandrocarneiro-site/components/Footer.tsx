
import React from 'react';
import { Facebook, Instagram, Linkedin, Twitter, Globe } from 'lucide-react';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#060e1c] text-white pt-12 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-16 mb-8">
          
          <div className="col-span-1 lg:col-span-1">
             <div className="mb-8">
                <Logo light={true} />
             </div>
            <p className="text-gray-400 mb-8 leading-relaxed font-medium">
              Elevando o padrão da tecnologia em Uberlândia com suporte especializado e Inteligência Artificial.
            </p>
            <div className="flex gap-4">
              <a href="https://linkedin.com/in/leandrocarneiroo" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-xl hover:bg-gradient-to-tr hover:from-[#00c8ff] hover:to-[#1a6fe8] transition-all transform hover:-translate-y-1">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-8 flex items-center gap-2 font-mono uppercase tracking-tighter">
              <span className="w-2 h-2 bg-[#00c8ff] rounded-full"></span> Navegação
            </h4>
            <ul className="space-y-4 text-gray-400 font-medium font-mono text-sm uppercase tracking-wider">
              <li><a href="#inicio" className="hover:text-white hover:pl-2 transition-all">Início</a></li>
              <li><a href="#sobre" className="hover:text-white hover:pl-2 transition-all">Sobre</a></li>
              <li><a href="#servicos" className="hover:text-white hover:pl-2 transition-all">Serviços</a></li>
              <li><a href="#portfolio" className="hover:text-white hover:pl-2 transition-all">Projetos</a></li>
              <li><a href="#contato" className="hover:text-white hover:pl-2 transition-all">Contato</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-8 flex items-center gap-2 font-mono uppercase tracking-tighter">
              <span className="w-2 h-2 bg-[#1a6fe8] rounded-full"></span> Especialidades
            </h4>
            <ul className="space-y-4 text-gray-400 font-medium font-mono text-sm uppercase tracking-wider">
              <li>Inteligência Artificial</li>
              <li>Automação de Processos</li>
              <li>Cibersegurança</li>
              <li>Suporte Especializado</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-xl mb-8 flex items-center gap-2 font-mono uppercase tracking-tighter">
              <span className="w-2 h-2 bg-[#00c8ff] rounded-full"></span> Unidade Uberlândia
            </h4>
            <div className="space-y-6 text-gray-400 font-medium font-mono">
              <p className="text-xs">CNPJ: 59.460.426/0001-70<br />Uberlândia, MG - BR</p>
              <div className="pt-2">
                <p className="text-[#00c8ff] font-bold text-sm lowercase">leandrolsc21@gmail.com</p>
                <p className="text-white font-black text-lg">+55 (34) 99146-1770</p>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-xs font-bold tracking-[0.2em] uppercase font-mono">
          <p>© 2026 Leandro Carneiro</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacidade</a>
            <a href="#" className="hover:text-white">Termos</a>
            <a href="#" className="flex items-center gap-1 hover:text-white"><Globe size={14}/> Português (BR)</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
