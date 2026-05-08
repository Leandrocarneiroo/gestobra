
import React from 'react';

interface LogoProps {
  light?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ light = false, className = "" }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Ícone de Circuito Estilizado - Mantendo a forma, atualizando cores para o novo padrão */}
      <svg width="45" height="45" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        <path d="M30 20V80" stroke={light ? "white" : "#0a1628"} strokeWidth="8" strokeLinecap="round"/>
        <path d="M45 15C45 15 55 15 55 25C55 35 45 35 45 45C45 55 55 55 55 65C55 75 45 75 45 75" stroke="#00c8ff" strokeWidth="8" strokeLinecap="round"/>
        <path d="M60 25C60 25 70 25 70 35C70 45 60 45 60 45C60 45 70 45 70 55C70 65 60 65 60 65" stroke="#1a6fe8" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="30" cy="50" r="8" fill="#00c8ff" />
      </svg>
      
      <div className="flex flex-col leading-none">
        <span className={`text-3xl font-extrabold tracking-tighter ${light ? "text-white" : "text-[#0a1628]"}`}>
          Leandro Carneiro
        </span>
        <span className={`text-[7px] font-bold tracking-[0.2em] uppercase font-mono ${light ? "text-white/80" : "text-[#0a1628]/80"}`}>
          T.I & Inteligência Artificial
        </span>
      </div>
    </div>
  );
};
