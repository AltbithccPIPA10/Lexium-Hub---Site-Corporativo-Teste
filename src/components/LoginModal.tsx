import React, { useState } from 'react';
import { Lock, X } from 'lucide-react';

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (name: string, email: string) => void;
}

export default function LoginModal({ onClose, onLoginSuccess }: LoginModalProps) {
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput) {
      setErrorMsg('Por favor, digite o e-mail.');
      return;
    }

    // Google Simulado / Login Prático
    const defaultName = emailInput.split('@')[0];
    const formattedName = defaultName.charAt(0).toUpperCase() + defaultName.slice(1);
    onLoginSuccess(formattedName + " (Professor)", emailInput);
    onClose();
  };

  const handleGoogleSimulated = () => {
    // Standard simulation
    onLoginSuccess("Prof. Regina Costa", "educacional@altbit.com.br");
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-lexium-navy2/80 backdrop-blur-sm flex items-center justify-center z-50 p-6 animate-fade-in">
      <div className="w-[430px] max-w-full bg-white rounded-3xl p-8 text-center shadow-[0_34px_90px_rgba(0,0,0,0.35)] relative overflow-hidden board border-lexium-line">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-5 top-5 p-2 bg-slate-100 hover:bg-slate-200 border-0 text-lexium-navy hover:text-red-500 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header Decors */}
        <div className="w-14 h-14 rounded-full border border-lexium-line flex items-center justify-center text-xl mb-4 bg-[#f6f9ff] mx-auto text-lexium-purple shadow-sm">
          <Lock className="w-6 h-6" />
        </div>

        <h2 className="text-2xl font-black text-lexium-navy tracking-tight mb-2">Acesse o Hub Lexium</h2>
        <p className="text-xs text-lexium-muted leading-relaxed mb-6">
          Entre ou crie sua conta institucional para acessar ferramentas IA de PEI e acompanhamento de alunos.
        </p>

        {/* Direct Google Access */}
        <button
          onClick={handleGoogleSimulated}
          className="w-full bg-gradient-to-r from-[#6627e8] to-[#1765ff] text-white border-0 rounded-xl py-3.5 font-black text-[14px] cursor-pointer shadow-lg shadow-lexium-purple/15 active:scale-95 transition-all text-center flex items-center justify-center gap-2 mb-4"
        >
          <span>Acessar com o Google</span>
        </button>

        <div className="flex items-center gap-2 my-5 shrink-0">
          <div className="flex-grow h-px bg-lexium-line"></div>
          <span className="text-[10px] uppercase font-black tracking-widest text-lexium-muted">ou use e-mail</span>
          <div className="flex-grow h-px bg-lexium-line"></div>
        </div>

        {/* Credential login form */}
        <form onSubmit={handleSimulatedSubmit} className="flex flex-col gap-4 text-left">
          <div>
            <label className="block text-[10px] font-black uppercase text-lexium-navy tracking-wider mb-2">E-mail Institucional</label>
            <input
              type="email"
              required
              placeholder="Ex: professor@escola.com"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              className="w-full bg-slate-50 border border-lexium-line rounded-lg px-4 py-2.5 text-sm font-semibold outline-none focus:border-lexium-purple focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-[10px] font-black uppercase text-lexium-navy tracking-wider mb-2">Senha de segurança</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              className="w-full bg-slate-50 border border-lexium-line rounded-lg px-4 py-2.5 text-sm font-semibold outline-none focus:border-lexium-purple focus:bg-white"
            />
          </div>

          {errorMsg && <p className="text-xs text-red-500 font-bold mb-1">{errorMsg}</p>}

          <button
            type="submit"
            className="w-full border-0 bg-lexium-navy hover:bg-[#0c213d] text-white py-3 font-extrabold rounded-lg text-xs cursor-pointer transition-colors shadow-sm"
          >
            Entrar / Cadastrar
          </button>
        </form>
      </div>
    </div>
  );
}
