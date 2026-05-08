
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contato" className="py-12 bg-[#F8FAFC] dark:bg-[#060e1c] transition-colors duration-300 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-5 pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20">
          
          <div>
            <h4 className="text-[#00c8ff] font-black tracking-widest uppercase mb-4 text-sm font-mono">Conecte-se</h4>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-[#0a1628] dark:text-white mb-8">Pronto para o próximo nível?</h2>
            
            <div className="space-y-8 mb-8">
              <div className="flex items-start gap-5">
                <div className="bg-[#00c8ff]/10 dark:bg-[#00c8ff]/20 p-4 rounded-2xl text-[#00c8ff]">
                  <Phone size={28} />
                </div>
                <div>
                  <h5 className="font-extrabold text-[#0a1628] dark:text-white text-lg font-mono uppercase tracking-tight">Suporte Imediato</h5>
                  <p className="text-gray-500 dark:text-gray-400 font-medium font-mono">+55 (34) 99146-1770</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="bg-[#1a6fe8]/10 dark:bg-[#1a6fe8]/20 p-4 rounded-2xl text-[#1a6fe8]">
                  <Mail size={28} />
                </div>
                <div>
                  <h5 className="font-extrabold text-[#0a1628] dark:text-white text-lg font-mono uppercase tracking-tight">E-mail Corporativo</h5>
                  <p className="text-gray-500 dark:text-gray-400 font-medium font-mono">leandrolsc21@gmail.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-5">
                <div className="bg-[#00c8ff]/10 dark:bg-[#00c8ff]/20 p-4 rounded-2xl text-[#00c8ff]">
                  <MapPin size={28} />
                </div>
                <div>
                  <h5 className="font-extrabold text-[#0a1628] dark:text-white text-lg font-mono uppercase tracking-tight">Nossa Base</h5>
                  <p className="text-gray-500 dark:text-gray-400 font-medium font-mono">Uberlândia, MG - Brasil</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden shadow-2xl h-72 border-4 border-white dark:border-[#0a1628]">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120739.04365738814!2d-48.330894080766115!3d-18.922114251761623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94a4450a804791e3%3A0x6a1006509a2d8e05!2sUberl%C3%A2ndia%2C%20MG!5e0!3m2!1spt-BR!2sbr!4v1715424056281!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy"
                className="dark:grayscale dark:invert-[0.9] dark:contrast-[1.1]"
              ></iframe>
            </div>
          </div>

          <div className="bg-white dark:bg-[#0a1628] p-10 lg:p-14 rounded-[3rem] shadow-2xl border border-gray-100 dark:border-white/5">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-3 font-mono">Nome *</label>
                  <input required type="text" className="w-full px-6 py-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] text-[#0a1628] dark:text-white outline-none transition-all font-medium" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-3 font-mono">Telefone *</label>
                  <input required type="tel" className="w-full px-6 py-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] text-[#0a1628] dark:text-white outline-none transition-all font-medium" placeholder="(34) 99999-9999" />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-3 font-mono">E-mail Corporativo *</label>
                <input required type="email" className="w-full px-6 py-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] text-[#0a1628] dark:text-white outline-none transition-all font-medium" placeholder="empresa@email.com" />
              </div>
              
              <div>
                <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-3 font-mono">Descreva sua Necessidade *</label>
                <textarea required rows={4} className="w-full px-6 py-4 rounded-2xl bg-[#F8FAFC] dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] text-[#0a1628] dark:text-white outline-none transition-all font-medium" placeholder="Como a Inova pode ajudar você hoje?"></textarea>
              </div>

              <div className="flex items-center gap-4">
                <input required type="checkbox" id="terms" className="w-6 h-6 accent-[#00c8ff] cursor-pointer" />
                <label htmlFor="terms" className="text-sm text-gray-500 dark:text-gray-400 font-medium cursor-pointer">Aceito o armazenamento dos meus dados para fins de retorno comercial.</label>
              </div>

              <button 
                type="submit" 
                className={`w-full py-5 rounded-2xl font-black text-white text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${submitted ? 'bg-green-500' : 'btn-gradient active:scale-95'}`}
                disabled={submitted}
              >
                {submitted ? (
                  <> <CheckCircle size={24} /> Mensagem Recebida! </>
                ) : (
                  <> <Send size={24} /> Solicitar Proposta </>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};
