import React from 'react';
import { Application } from '../types';
import { ArrowRight, Star } from 'lucide-react';

interface AppCardProps {
  app: Application;
  onOpenApp: (appId: string) => void;
  key?: any;
}

export default function AppCard({ app, onOpenApp }: AppCardProps) {
  // Map specific colors and borders based on appId for high-premium finish
  const getAppStyleTheme = (id: string) => {
    switch (id) {
      case 'neurodivergent':
        return {
          accent: '#7b4dff',
          badgeBg: 'rgba(123, 77, 255, 0.08)',
          glow: 'rgba(123, 77, 255, 0.2)',
          gradient: 'from-[#7b4dff]/8 to-[#7b4dff]/2'
        };
      case 'reading':
        return {
          accent: '#10b981',
          badgeBg: 'rgba(16, 185, 129, 0.08)',
          glow: 'rgba(16, 185, 129, 0.2)',
          gradient: 'from-[#10b981]/8 to-[#10b981]/2'
        };
      case 'math':
        return {
          accent: '#215cff',
          badgeBg: 'rgba(33, 92, 255, 0.08)',
          glow: 'rgba(33, 92, 255, 0.22)',
          gradient: 'from-[#215cff]/8 to-[#215cff]/2'
        };
      case 'bilingual':
        return {
          accent: '#ff6a00',
          badgeBg: 'rgba(255, 106, 0, 0.08)',
          glow: 'rgba(255, 106, 0, 0.18)',
          gradient: 'from-[#ff6a00]/8 to-[#ff6a00]/2'
        };
      default:
        return {
          accent: '#215cff',
          badgeBg: 'rgba(33, 92, 255, 0.08)',
          glow: 'rgba(33, 92, 255, 0.2)',
          gradient: 'from-blue-50 to-transparent'
        };
    }
  };

  const theme = getAppStyleTheme(app.id);

  return (
    <article 
      className="bg-white border border-[#e2e8f0] rounded-[24px] p-6 flex flex-col items-center text-center shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_45px_rgba(8,20,46,0.06)] hover:border-[#cbd5e1] hover:-translate-y-1.5 transition-all duration-300 duration-300 relative group overflow-hidden"
    >
      {/* Subtle brand color glow background circle inside card */}
      <div 
        className="absolute -top-[50px] -right-[50px] w-[130px] h-[130px] rounded-full blur-2xl opacity-40 pointer-events-none group-hover:opacity-60 transition-opacity duration-300"
        style={{ backgroundColor: theme.accent }}
      ></div>

      {/* App Icon Glass Sphere */}
      <div 
        className="w-[108px] h-[108px] rounded-[22px] flex items-center justify-center text-[50px] mb-5 select-none relative transition-transform duration-300 group-hover:scale-105 border shadow-[inset_0_2px_10px_rgba(255,255,255,0.8),0_4px_12px_rgba(8,20,46,0.03)]"
        style={{ 
          backgroundColor: app.bgColor,
          borderColor: `rgba(${app.id === 'neurodivergent' ? '123,77,255' : app.id === 'reading' ? '16,185,129' : app.id === 'math' ? '33,92,255' : '255,106,0'}, 0.15)`
        }}
      >
        <span>{app.icon}</span>
        {/* Futuristic digital grid watermark inside icon bubble */}
        <div className="absolute inset-0 bg-radial-gradient opacity-10 rounded-[22px]" />
      </div>

      {/* App Title */}
      <h3 className="text-[17px] font-extrabold text-lexium-navy tracking-tight leading-snug mb-2 min-h-[50px] flex items-center gap-1.5 text-center justify-center group-hover:text-lexium-blue transition-colors">
        <span>{app.name}</span>
        {app.id === 'neurodivergent' && (
          <Star className="w-3.5 h-3.5 fill-[#eab308] text-[#eab308] shrink-0" />
        )}
      </h3>

      {/* App Description */}
      <p className="text-[12.5px] text-lexium-muted font-medium leading-relaxed max-w-[240px] mb-6 flex-grow">
        {app.description}
      </p>

      {/* Action Button */}
      <button
        onClick={() => onOpenApp(app.id)}
        className="w-full mt-auto border-[1.5px] font-bold text-xs rounded-xl py-3 px-4 flex justify-center items-center gap-2 transition-all duration-200 cursor-pointer outline-none relative overflow-hidden"
        style={{
          borderColor: theme.accent,
          color: theme.accent,
          backgroundColor: 'transparent',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = theme.accent;
          e.currentTarget.style.color = '#ffffff';
          e.currentTarget.style.boxShadow = `0 10px 24px -6px ${theme.glow}`;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = theme.accent;
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        <span className="tracking-wide">Abrir Caderno</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200" />
      </button>
    </article>
  );
}
