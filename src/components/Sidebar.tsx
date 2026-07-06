import React from 'react';
import { Home, Layers, Grid, FileText, Users, Lock, LogOut, CheckCircle2, Bot, Sparkles, MessageSquare, ArrowLeft } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  onChangeTab: (tab: string) => void;
  onOpenLogin: () => void;
  isLoggedIn: boolean;
  username: string;
  userEmail: string;
  onLogout: () => void;
  onOpenAIChat?: () => void; // Interactive AI Dialog
  onBackToPortal?: () => void; // Return to landing page portal
}

export default function Sidebar({
  currentTab,
  onChangeTab,
  onOpenLogin,
  isLoggedIn,
  username,
  userEmail,
  onLogout,
  onOpenAIChat,
  onBackToPortal
}: SidebarProps) {
  const menuItems = [
    { id: 'inicio', name: 'Início', icon: Home },
    { id: 'cadernos', name: 'Cadernos de Avaliação', icon: Layers },
    { id: 'aplicativos', name: 'Aplicativos', icon: Grid },
    { id: 'relatorios', name: 'Relatórios', icon: FileText },
    { id: 'alunos', name: 'Gerenciar Alunos', icon: Users },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 w-[290px] bg-white border-r border-[#e2e8f0] p-6 flex flex-col z-20 text-lexium-navy shadow-sm transition-all overflow-y-auto">
      {/* Premium Logo Section */}
      <div className="h-[95px] flex flex-col justify-center mb-6 shrink-0 border-b border-[#f1f5f9]">
        <div className="flex items-center justify-start py-2">
          <img 
            src="/lexium.png" 
            alt="Lexium" 
            className="h-14 w-auto max-w-full object-contain filter drop-shadow-[0_1px_4px_rgba(33,92,255,0.05)]" 
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Back to Portal Button */}
      {onBackToPortal && (
        <button
          onClick={onBackToPortal}
          className="w-full mb-4 border border-blue-100 bg-blue-50/50 hover:bg-blue-50 hover:border-blue-200 text-blue-600 font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-all outline-none"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar ao Portal Principal</span>
        </button>
      )}

      {/* Nav Menu */}
      <nav className="flex flex-col gap-1.5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`w-full border-0 text-left px-4 py-3 rounded-xl flex items-center gap-3.5 text-sm font-semibold cursor-pointer transition-all duration-200 outline-none relative group
                ${isActive 
                  ? 'bg-gradient-to-r from-lexium-blue to-lexium-purple text-white shadow-md shadow-lexium-blue/15 glow-blue scale-[1.01]' 
                  : 'bg-transparent text-lexium-muted hover:bg-[#edf2f7]/65 hover:text-lexium-navy hover:translate-x-1'
                }`}
            >
              <Icon className={`w-[18px] h-[18px] shrink-0 transition-transform group-hover:scale-105 duration-200 ${isActive ? 'text-white' : 'text-lexium-muted'}`} />
              <span className="tracking-wide">{item.name}</span>
              {isActive && (
                <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-lexium-cyan animate-pulse"></span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Assistente Lexium IA (Interactive Beta Box) */}
      <div className="mt-6 bg-gradient-to-b from-[#0c1e43] to-lexium-navy border border-white/5 rounded-2xl p-4 text-white relative overflow-hidden shadow-lg select-none">
        {/* Abstract code lines background */}
        <div className="absolute right-0 top-0 opacity-10 pointer-events-none text-[8px] font-mono leading-relaxed">
          {`{ai: true}\n[lexium-hub]\npulse: 98%`}
        </div>
        
        {/* Friendly floating styled robot face */}
        <div className="flex items-center gap-3 mb-2.5 relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-lexium-blue/20 to-lexium-cyan/20 border border-lexium-cyan/30 flex items-center justify-center shrink-0 relative">
            {/* Pulsing state online */}
            <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-lexium-green rounded-full border border-lexium-navy"></span>
            
            {/* Custom SVG Robot Face */}
            <svg viewBox="0 0 100 100" className="w-7.5 h-7.5">
              {/* Outer headset */}
              <rect x="15" y="32" width="70" height="42" rx="14" fill="#1e293b" />
              {/* Screen backdrop */}
              <rect x="22" y="38" width="56" height="30" rx="8" fill="#0f172a" />
              {/* Eyes glowing neon */}
              <circle cx="38" cy="53" r="4" fill="#00d4ff" className="animate-pulse" />
              <circle cx="62" cy="53" r="4" fill="#00d4ff" className="animate-pulse" />
              {/* Smile */}
              <path d="M44 60 Q50 64 56 60" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round" fill="none" />
              {/* Antenna */}
              <rect x="47" y="16" width="6" height="16" fill="#64748b" />
              <circle cx="50" cy="14" r="5" fill="#7b4dff" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xs">Assistente Lexium</span>
              <span className="text-[7.5px] uppercase font-bold bg-[#215cff] text-white px-1.5 py-0.5 rounded">BETA</span>
            </div>
            <span className="text-[9.5px] text-lexium-cyan/90 font-mono tracking-wider">Gemini 3.5 Active</span>
          </div>
        </div>
        
        <p className="text-[11px] text-white/75 leading-relaxed mb-3 font-medium">
          Seu aliado com IA para análises e recomendações personalizadas.
        </p>
        <button
          onClick={onOpenAIChat}
          className="w-full py-2.5 px-3 bg-[#215cff] hover:bg-[#1d4ed8] text-white rounded-xl text-xs font-bold border-0 cursor-pointer flex items-center justify-center gap-1.5 hover:shadow-cyan-400/20 active:scale-95 transition-all outline-none"
        >
          <Bot className="w-3.5 h-3.5" />
          <span>Conversar agora</span>
          <Sparkles className="w-3 h-3 text-lexium-cyan animate-pulse" />
        </button>
      </div>

      {/* Profile / Educator Access Drawer Block */}
      <div className="mt-auto pt-5 border-t border-[#f1f5f9]">
        {isLoggedIn ? (
          <div className="bg-[#f8fafc] border border-lexium-line/75 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#215cff]/10 text-lexium-blue flex items-center justify-center font-bold text-base hover:scale-105 transition-transform duration-250 select-none">
                {username.charAt(0).toUpperCase()}
              </div>
              <div className="overflow-hidden">
                <p className="font-extrabold text-xs text-lexium-navy truncate leading-tight mb-0.5">{username}</p>
                <div className="flex items-center gap-1 w-full shrink-0">
                  <CheckCircle2 className="w-3 h-3 text-lexium-green" />
                  <p className="text-[10px] text-lexium-muted font-medium truncate">{userEmail}</p>
                </div>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="w-full text-center py-2 text-xs font-bold text-lexium-orange hover:text-red-600 bg-transparent border-0 cursor-pointer flex items-center justify-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sair da Conta</span>
            </button>
          </div>
        ) : (
          <div className="bg-[#f8fafc] border border-lexium-line/75 rounded-2xl p-4 text-center flex flex-col items-center">
            <div className="w-10 h-10 rounded-xl border border-lexium-line bg-white flex items-center justify-center mb-3">
              <Lock className="w-4 h-4 text-lexium-purple" />
            </div>
            <strong className="block text-xs font-extrabold text-lexium-navy mb-1.5">Acesso do Educador</strong>
            <p className="text-[11px] text-lexium-muted leading-relaxed mb-3 font-medium">
              Faça login para habilitar recomendações PEI geradas pelo Gemini.
            </p>
            <button
              onClick={onOpenLogin}
              className="w-full border-0 bg-gradient-to-r from-lexium-blue to-lexium-purple text-white rounded-xl py-2.5 text-xs font-extrabold uppercase tracking-wider cursor-pointer shadow-sm hover:opacity-95 active:scale-98 transition-all duration-150"
            >
              Fazer Login
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}
