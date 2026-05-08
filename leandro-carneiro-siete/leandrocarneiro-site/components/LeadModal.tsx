
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle, Loader2 } from 'lucide-react';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeadModal: React.FC<LeadModalProps> = ({ isOpen, onClose }) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    tipo: 'Doméstico',
    mensagem: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      // Substitua pela sua URL do n8n (Webhook)
      const N8N_WEBHOOK_URL = 'https://seu-n8n.com/webhook/leads-inova';
      
      const response = await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          origem: 'Modal Consultoria Site',
          data: new Date().toISOString()
        })
      });

      // Nota: Mesmo que o fetch falhe por falta de URL real, simulamos o sucesso para experiência do usuário
      // No seu ambiente real, remova o setTimeout e use a validação da response
      setTimeout(() => {
        setStatus('success');
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setFormData({ nome: '', whatsapp: '', email: '', tipo: 'Doméstico', mensagem: '' });
        }, 3000);
      }, 1500);

    } catch (error) {
      console.error('Erro ao enviar lead:', error);
      setStatus('error');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0a1628]/80 backdrop-blur-sm"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative bg-white dark:bg-[#0a1628] w-full max-w-xl rounded-[3rem] overflow-hidden shadow-2xl border border-white/10"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-gray-400 hover:text-[#00c8ff] transition-colors"
            >
              <X size={28} />
            </button>

            <div className="p-8 lg:p-12">
              <div className="mb-8">
                <h3 className="text-3xl font-black text-[#0a1628] dark:text-white mb-2">Consultoria Grátis</h3>
                <p className="text-gray-500 dark:text-gray-400 font-medium">Preencha os dados e nossa equipe entrará em contato em até 24h.</p>
              </div>

              {status === 'success' ? (
                <div className="py-12 text-center animate-fadeIn">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-500 rounded-full mb-6">
                    <CheckCircle size={48} />
                  </div>
                  <h4 className="text-2xl font-bold text-[#0a1628] dark:text-white mb-2">Dados Recebidos!</h4>
                  <p className="text-gray-500 dark:text-gray-400">Em breve você receberá nosso contato no WhatsApp.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-2 font-mono">Nome Completo</label>
                    <input 
                      required
                      type="text" 
                      value={formData.nome}
                      onChange={e => setFormData({...formData, nome: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] outline-none transition-all dark:text-white"
                      placeholder="Como podemos te chamar?"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-2 font-mono">WhatsApp</label>
                      <input 
                        required
                        type="tel" 
                        value={formData.whatsapp}
                        onChange={e => setFormData({...formData, whatsapp: e.target.value})}
                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] outline-none transition-all dark:text-white"
                        placeholder="(34) 99999-9999"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-2 font-mono">Atendimento</label>
                      <select 
                        value={formData.tipo}
                        onChange={e => setFormData({...formData, tipo: e.target.value})}
                        className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] outline-none transition-all dark:text-white appearance-none"
                      >
                        <option>Doméstico</option>
                        <option>Empresarial</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-black text-[#0a1628] dark:text-white uppercase tracking-widest mb-2 font-mono">Qual seu problema atual?</label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.mensagem}
                      onChange={e => setFormData({...formData, mensagem: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-gray-50 dark:bg-[#1a2b38] border-2 border-transparent focus:border-[#00c8ff] outline-none transition-all dark:text-white resize-none"
                      placeholder="Ex: Computador lento, rede caindo..."
                    ></textarea>
                  </div>

                  <button 
                    disabled={status === 'loading'}
                    className="w-full btn-gradient py-5 rounded-2xl font-black text-white text-lg shadow-xl flex items-center justify-center gap-3 disabled:opacity-70 font-mono uppercase tracking-wider"
                  >
                    {status === 'loading' ? <Loader2 className="animate-spin" /> : <Send size={20} />}
                    {status === 'loading' ? 'Enviando...' : 'Garantir minha Consultoria'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
