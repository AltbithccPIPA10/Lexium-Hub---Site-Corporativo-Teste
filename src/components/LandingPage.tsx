import React, { useState, useEffect, useRef } from 'react';
import { 
  Brain, Mic, Calculator, Globe, ArrowRight, Sparkles, CheckCircle2, Loader2,
  ChevronRight, ChevronLeft, Building, Mail, User, ShieldCheck, Zap, Layers, Award, Calendar,
  Lock, Gauge, LineChart, FolderOpen, FileText, Shield, Contrast,
  Check, Heart, GraduationCap, Users, Puzzle, Headphones, TrendingUp, BookOpen
} from 'lucide-react';

interface LandingPageProps {
  onEnterApp: (targetAppId?: string) => void;
}

function CountingNumber({ value, duration = 2000, suffix = "", prefix = "" }: { value: number; duration?: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) {
      setCount(end);
      return;
    }

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / 50), 25);
    const steps = totalMiliseconds / incrementTime;
    const stepValue = Math.ceil(end / steps);
    
    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  const formatted = count >= 1000 ? count.toLocaleString('pt-BR') : count;

  return <span>{prefix}{formatted}{suffix}</span>;
}

interface FloatingInsightCardProps {
  category: { pt: string; en: string };
  title: { pt: string; en: string };
  desc: { pt: string; en: string };
  icon: React.ComponentType<any>;
  iconBg: string;
  iconColor: string;
  barColor: string;
  lang: 'pt' | 'en';
  positionClass: string;
  metricTag?: string;
  aiInsight?: { pt: string; en: string };
}

function FloatingInsightCard({
  category,
  title,
  desc,
  icon: Icon,
  iconBg,
  iconColor,
  barColor,
  lang,
  positionClass,
  metricTag = "IA",
  aiInsight = { pt: "Análise preditiva em tempo real", en: "Real-time predictive analysis" }
}: FloatingInsightCardProps) {
  return (
    <div className={`absolute ${positionClass} hidden xl:flex flex-col w-[234px] bg-white/75 backdrop-blur-[24px] border border-slate-200/35 rounded-[28px] p-5 shadow-[0_8px_32px_rgba(0,0,0,0.015)] hover:shadow-[0_22px_45px_rgba(99,102,241,0.06)] hover:border-indigo-500/25 hover:-translate-y-1 hover:scale-[1.015] transition-all duration-300 group z-30 select-none overflow-hidden animate-fade-in-up`}>
      {/* 5. Microdetails: Neural networks and glowing mesh inside card */}
      <svg className="absolute inset-0 w-full h-full text-slate-400/[0.04] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="25" cy="35" r="1.5" className="fill-indigo-500/10" />
        <circle cx="190" cy="25" r="1.5" className="fill-blue-500/10" />
        <circle cx="160" cy="90" r="1.5" className="fill-indigo-500/10" />
        <circle cx="45" cy="120" r="2" className="fill-purple-500/15 animate-subtle-fade" />
        <line x1="25" y1="35" x2="190" y2="25" stroke="currentColor" strokeWidth="0.5" />
        <line x1="190" y1="25" x2="160" y2="90" stroke="currentColor" strokeWidth="0.5" />
        <line x1="25" y1="35" x2="160" y2="90" stroke="currentColor" strokeWidth="0.5" />
        <line x1="45" y1="120" x2="160" y2="90" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Decorative ambient subtle light beam */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-indigo-500/5 blur-xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors duration-500" />
      <div className="absolute -bottom-8 -left-8 w-20 h-20 rounded-full bg-blue-500/5 blur-xl pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-500" />

      {/* Top circular icon and live status indicator */}
      <div className="flex items-center justify-between mb-4 relative z-10">
        <div className={`w-9.5 h-9.5 rounded-full ${iconBg} ${iconColor} border border-slate-100/50 flex items-center justify-center shadow-2xs transition-transform duration-500 group-hover:scale-110`}>
          <Icon className="w-4.5 h-4.5 stroke-[2.2]" />
        </div>
        
        {/* 1. Indicador vivo (Live status indicator with discrete pulse) */}
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-slate-100/60 border border-slate-200/30 text-[9px] font-bold tracking-wider text-slate-400 group-hover:text-indigo-600 group-hover:border-indigo-100 group-hover:bg-indigo-50/40 transition-all duration-300">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-subtle-pulse absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-40"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-indigo-500/80"></span>
          </span>
          <span className="group-hover:hidden uppercase text-[8px]">{lang === 'pt' ? 'Analisando' : 'Analyzing'}</span>
          <span className="hidden group-hover:inline uppercase text-[8px]">{lang === 'pt' ? 'Sincronizado' : 'Synced'}</span>
        </div>
      </div>

      {/* 2. Indicador principal (Metric badge with higher visual prominence) */}
      <div className="flex items-center gap-1.5 mb-1 relative z-10">
        <span className="text-[10px] font-black tracking-[0.15em] uppercase text-slate-400 block leading-none">
          {category[lang]}
        </span>
        <span className="inline-flex items-center px-1.5 py-0.5 rounded-[5px] text-[8.5px] font-extrabold bg-gradient-to-r from-indigo-500/10 to-blue-500/10 border border-indigo-500/20 text-indigo-600 shadow-[0_2px_10px_rgba(99,102,241,0.04)] group-hover:from-indigo-500/20 group-hover:to-blue-500/20 transition-all duration-300">
          {metricTag}
        </span>
      </div>

      {/* Title */}
      <h4 className="text-xs font-bold text-slate-800 tracking-tight leading-snug mb-1.5 group-hover:text-slate-950 transition-colors duration-200 relative z-10">
        {title[lang]}
      </h4>

      {/* Short complementary text */}
      <p className="text-[11px] text-slate-500 leading-normal font-medium line-clamp-2 relative z-10">
        {desc[lang]}
      </p>

      {/* 3. Insight gerado pela IA (Custom microscopic code statement) */}
      <div className="mt-3 pt-2.5 border-t border-slate-100/70 flex items-center gap-1.5 text-[9px] font-mono text-indigo-500/75 tracking-tight leading-none relative z-10">
        <Sparkles className="w-3 h-3 text-indigo-400 animate-subtle-fade shrink-0" />
        <span className="line-clamp-1 italic">
          {lang === 'pt' ? `[IA]: ${aiInsight.pt}` : `[AI]: ${aiInsight.en}`}
        </span>
      </div>

      {/* 4. Barra inteligente (Smart bottom bar with slow continuous update) */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer-flow {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes subtle-pulse {
          0%, 100% { opacity: 0.25; transform: scale(1); }
          50% { opacity: 0.75; transform: scale(1.4); }
        }
        @keyframes subtle-fade {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.9; }
        }
        .animate-shimmer-flow {
          background-size: 200% auto;
          animation: shimmer-flow 12s ease-in-out infinite;
        }
        .animate-subtle-pulse {
          animation: subtle-pulse 4.5s ease-in-out infinite;
        }
        .animate-subtle-fade {
          animation: subtle-fade 5.5s ease-in-out infinite;
        }
      `}} />
      <div className={`absolute bottom-0 left-6 right-6 h-[3px] rounded-t-full bg-gradient-to-r from-blue-500 via-indigo-400 to-purple-500 animate-shimmer-flow transition-all duration-300 group-hover:left-4 group-hover:right-4 group-hover:h-[4px]`} />
    </div>
  );
}
const COLUMN_DATA = {
  left: {
    headersPt: [
      "● IA ANALISANDO",
      "● Aprendizagem Monitorada",
      "● Evolução Detectada",
      "● Novos Insights",
      "● Desenvolvimento Acompanhado"
    ],
    headersEn: [
      "● AI ANALYZING",
      "● Monitored Learning",
      "● Evolution Detected",
      "● New Insights",
      "● Tracked Development"
    ],
    editorialPt: [
      ["Acompanhe", "a evolução", "dos alunos", "em tempo real."],
      ["Cada estudante", "possui", "um ritmo", "único", "de aprendizagem."],
      ["A Inteligência", "Artificial", "identifica", "novas", "oportunidades."],
      ["Avaliações", "adaptadas", "geram", "intervenções", "mais precisas."],
      ["Fluência", "leitora", "monitorada", "continuamente."]
    ],
    editorialEn: [
      ["Monitor", "the evolution", "of students", "in real time."],
      ["Each student", "has", "a unique", "pace of", "learning."],
      ["Artificial", "Intelligence", "identifies", "new", "opportunities."],
      ["Adapted", "assessments", "generate", "more precise", "interventions."],
      ["Reading", "fluency", "monitored", "continuously."]
    ],
    insightsPt: [
      "IA identificou novos padrões de aprendizagem.",
      "Potencialidades cognitivas atualizadas.",
      "Novas oportunidades pedagógicas detectadas.",
      "Sugestões de intervenção disponíveis.",
      "Mapa neurocognitivo sincronizado.",
      "Evolução da aprendizagem atualizada."
    ],
    insightsEn: [
      "AI identified new learning patterns.",
      "Cognitive potentials updated.",
      "New pedagogical opportunities detected.",
      "Intervention suggestions available.",
      "Neurocognitive map synchronized.",
      "Learning evolution updated."
    ]
  },
  right: {
    headersPt: [
      "● IA PROCESSANDO",
      "● Rede Monitorada",
      "● Painel Atualizado",
      "● Dados Sincronizados",
      "● Inteligência Ativa"
    ],
    headersEn: [
      "● AI PROCESSING",
      "● Monitored Network",
      "● Panel Updated",
      "● Synced Data",
      "● Active Intelligence"
    ],
    editorialPt: [
      ["Transforme", "dados", "em decisões", "pedagógicas."],
      ["Mapeie", "toda", "a rede", "de ensino."],
      ["Indicadores", "VAAR", "sempre", "atualizados."],
      ["Consultoria", "especializada", "para", "gestores."],
      ["Painéis", "inteligentes", "para", "sua rede."]
    ],
    editorialEn: [
      ["Transform", "data", "into pedagogical", "decisions."],
      ["Map", "the entire", "educational", "network."],
      ["VAAR", "indicators", "always", "updated."],
      ["Specialized", "consulting", "for", "managers."],
      ["Intelligent", "dashboards", "for your", "network."]
    ],
    insightsPt: [
      "Indicadores sincronizados com sucesso.",
      "Novo painel estratégico disponível.",
      "Análise da rede concluída.",
      "IA detectou oportunidades de melhoria.",
      "Recomendações para gestores atualizadas.",
      "Dados consolidados automaticamente."
    ],
    insightsEn: [
      "Indicators synchronized successfully.",
      "New strategic dashboard available.",
      "Network analysis completed.",
      "AI detected opportunities for improvement.",
      "Recommendations for managers updated.",
      "Data consolidated automatically."
    ]
  }
};

const FOOTER_DATA = {
  pt: [
    "Atualizado agora",
    "Sincronizado",
    "Rede monitorada",
    "Dados processados",
    "Insight disponível"
  ],
  en: [
    "Updated now",
    "Synced",
    "Network monitored",
    "Data processed",
    "Insight available"
  ]
};

interface AIIntelligenceColumnProps {
  side: 'left' | 'right';
  lang: 'pt' | 'en';
  globalCycleIndex: number;
}

function AIIntelligenceColumn({ side, lang, globalCycleIndex }: AIIntelligenceColumnProps) {
  const [localIndex, setLocalIndex] = useState(0);

  const [opacity, setOpacity] = useState(1);
  const [transformY, setTransformY] = useState(0);
  const [blurVal, setBlurVal] = useState(0);

  const isFirstRun = useRef(true);

  useEffect(() => {
    if (isFirstRun.current) {
      isFirstRun.current = false;
      setLocalIndex(globalCycleIndex);
      return;
    }

    let isMounted = true;
    let delayTimeout: NodeJS.Timeout;
    let fadeOutTimeout: NodeJS.Timeout;

    // Left updates immediately. Right updates after a delayed lag between 300ms and 700ms (500ms) to represent correlation!
    const runDelay = side === 'left' ? 0 : 500;

    delayTimeout = setTimeout(() => {
      if (!isMounted) return;

      // 1. Fade out smoothly with extremely light blur and translate
      setOpacity(0);
      setTransformY(4);
      setBlurVal(1.5);

      fadeOutTimeout = setTimeout(() => {
        if (!isMounted) return;

        // 2. Update local state
        setLocalIndex(globalCycleIndex);

        // 3. Fade in smoothly
        setOpacity(1);
        setTransformY(0);
        setBlurVal(0);
      }, 700);

    }, runDelay);

    return () => {
      isMounted = false;
      clearTimeout(delayTimeout);
      clearTimeout(fadeOutTimeout);
    };
  }, [globalCycleIndex, side]);

  const data = side === 'left' ? COLUMN_DATA.left : COLUMN_DATA.right;

  const currentHeaderList = lang === 'pt' ? data.headersPt : data.headersEn;
  const currentEditorialList = lang === 'pt' ? data.editorialPt : data.editorialEn;
  const currentInsightList = lang === 'pt' ? data.insightsPt : data.insightsEn;
  const currentFooterList = lang === 'pt' ? FOOTER_DATA.pt : FOOTER_DATA.en;

  const headerText = currentHeaderList[localIndex % currentHeaderList.length];
  const editorialText = currentEditorialList[localIndex % currentEditorialList.length];
  const insightText = currentInsightList[localIndex % currentInsightList.length];
  const footerText = currentFooterList[localIndex % currentFooterList.length];

  return (
    <div className="w-full max-w-[420px] lg:max-w-[320px] mx-auto flex flex-col justify-between h-auto lg:h-[510px] min-h-[160px] lg:min-h-[480px] p-5 lg:p-6 bg-white/45 backdrop-blur-[24px] border border-white/50 rounded-[32px] shadow-[0_4px_30px_rgba(0,0,0,0.01)] hover:-translate-y-[2px] hover:shadow-[0_12px_40px_rgba(99,102,241,0.03)] hover:border-indigo-500/10 transition-all duration-300 group overflow-hidden select-none relative">
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes subtle-pulse {
          0%, 100% { opacity: 0.35; transform: scale(1); }
          50% { opacity: 0.85; transform: scale(1.35); }
        }
        .animate-subtle-pulse {
          animation: subtle-pulse 4.5s ease-in-out infinite;
        }
      `}} />

      {/* Ambient neural-like microdetails (opacity < 6%) */}
      <svg className="absolute inset-0 w-full h-full text-indigo-500/[0.03] pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="40" r="1.5" fill="currentColor" />
        <circle cx="280" cy="80" r="2" fill="currentColor" className="animate-pulse" style={{ animationDuration: '6s' }} />
        <circle cx="150" cy="200" r="1.5" fill="currentColor" />
        <circle cx="60" cy="320" r="1" fill="currentColor" />
        <line x1="20" y1="40" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="280" y1="80" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
        <line x1="60" y1="320" x2="150" y2="200" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Extreme subtle glow on hover */}
      <div className="absolute -inset-px bg-gradient-to-b from-indigo-500/[0.015] to-blue-500/[0.015] rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* AREA 1 & 2: Header */}
      <div 
        className="flex flex-col gap-1 z-10 relative transition-all duration-700 ease-in-out"
        style={{
          opacity: opacity,
          transform: `translateY(${transformY}px)`,
          filter: `blur(${blurVal}px)`
        }}
      >
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-subtle-pulse absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-45"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-[8.5px] font-black tracking-widest text-blue-600/90 uppercase">
            {headerText}
          </span>
        </div>
        <div className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
          {lang === 'pt' ? 'INSIGHT EM TEMPO REAL' : 'REAL-TIME INSIGHT'}
        </div>
      </div>

      {/* AREA 3: Editorial Message */}
      <div 
        className="my-3 lg:my-4 z-10 flex-grow flex flex-col justify-center relative transition-all duration-700 ease-in-out"
        style={{
          opacity: opacity,
          transform: `translateY(${transformY}px)`,
          filter: `blur(${blurVal}px)`
        }}
      >
        {/* On desktop, we display it styled as a magazine cover with planned line breaks */}
        <div className="hidden lg:block text-[28px] xl:text-[32px] font-semibold text-slate-800 leading-[1.15] tracking-tight text-left">
          {editorialText.map((word, index) => (
            <div key={index} className="opacity-95 hover:opacity-100 transition-opacity duration-200">
              {word}
            </div>
          ))}
        </div>
        {/* On mobile/tablet, we display it as an elegant compact inline string */}
        <div className="lg:hidden text-xs sm:text-sm font-semibold text-slate-700 leading-snug text-left">
          {editorialText.join(" ")}
        </div>
      </div>

      {/* AREA 4: Dynamic Message */}
      <div className="z-10 min-h-[30px] flex items-center relative">
        <p 
          className="text-[11px] sm:text-[11.5px] font-medium text-slate-400 leading-normal text-left transition-all duration-700 ease-in-out"
          style={{
            opacity: opacity,
            transform: `translateY(${transformY}px)`,
            filter: `blur(${blurVal}px)`
          }}
        >
          {insightText}
        </p>
      </div>

      {/* AREA 5: Line with neural nodes (Desktop Only to keep mobile extremely clean and compact) */}
      <div className="hidden lg:block relative w-full h-12 my-3 z-10">
        {/* Very thin vertical line running down the column */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px] bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-400 rounded-full">
          {/* Neuronal branch extensions with < 6% opacity */}
          <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-12 text-indigo-500/5 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 12,24 Q 48,12 96,24 T 180,24" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <path d="M 24,12 Q 96,36 172,12" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </svg>
          
          {/* 3 very small pulsing nodes */}
          <div className="absolute top-[20%] -left-[3px] w-[7px] h-[7px] rounded-full bg-blue-500 border border-white shadow-[0_0_8px_rgba(59,130,246,0.3)] opacity-80 animate-pulse" />
          <div className="absolute top-[50%] -left-[3px] w-[7px] h-[7px] rounded-full bg-purple-500 border border-white shadow-[0_0_8px_rgba(168,85,247,0.3)] opacity-80 animate-pulse" style={{ animationDelay: '1.5s' }} />
          <div className="absolute top-[80%] -left-[3px] w-[7px] h-[7px] rounded-full bg-cyan-400 border border-white shadow-[0_0_8px_rgba(34,211,238,0.3)] opacity-80 animate-pulse" style={{ animationDelay: '3s' }} />
        </div>
      </div>

      {/* AREA 6: Footer with changing cycle indicator */}
      <div className="mt-1 flex items-center gap-1.5 z-10 text-[9px] sm:text-[10px] font-bold text-emerald-600/85 tracking-wide select-none relative">
        <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
        <span 
          className="transition-all duration-700 ease-in-out uppercase tracking-widest text-[8.5px]"
          style={{
            opacity: opacity,
            transform: `translateY(${transformY}px)`
          }}
        >
          {footerText}
        </span>
      </div>
    </div>
  );
}


interface ConsilioSliderProps {
  lang: 'pt' | 'en';
}

function ConsilioSlider({ lang }: ConsilioSliderProps) {
  const images = [
    { src: "/lexcons.png", alt: "Lexium Consilium" },
    { src: "/consil1.png", alt: "Conselho de Aprendizagem" },
    { src: "/consil2.png", alt: "Parâmetros Pedagógicos" },
    { src: "/pruvo1.png", alt: "PRUVO - Plataforma de Simulados Inteligentes" },
    { src: "/consil3.png", alt: "Evolução da Rede" },
    { src: "/consil4.png", alt: "Governança Inteligente" }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, images.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div 
      className="w-full max-w-5xl bg-white border border-slate-100/80 rounded-[32px] p-3.5 shadow-[0_12px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_24px_50px_rgba(0,0,0,0.06)] hover:scale-[1.005] transition-all duration-500 relative group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="overflow-hidden rounded-[24px] relative">
        <div 
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {images.map((img, idx) => (
            <div key={idx} className="w-full shrink-0 flex justify-center items-center">
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-auto rounded-[24px] object-contain select-none"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button 
          onClick={handlePrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 duration-300 z-20 hover:scale-105 cursor-pointer"
          aria-label={lang === 'pt' ? "Anterior" : "Previous"}
        >
          <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/80 hover:bg-white text-slate-800 border border-slate-100 shadow-[0_4px_12px_rgba(0,0,0,0.05)] flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 duration-300 z-20 hover:scale-105 cursor-pointer"
          aria-label={lang === 'pt' ? "Próximo" : "Next"}
        >
          <ChevronRight className="w-6 h-6 stroke-[2.5]" />
        </button>

        {/* Floating progress indicators at the bottom */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-slate-900/40 backdrop-blur-md px-3 py-1.5 rounded-full z-20">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === idx ? 'w-6 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}


interface ScrollDrivenTypewriterProps {
  textPt: string;
  textEn: string;
  lang: 'pt' | 'en';
}

function ScrollDrivenTypewriter({ textPt, textEn, lang }: ScrollDrivenTypewriterProps) {
  const containerRef = React.useRef<HTMLHeadingElement>(null);
  const [isTriggered, setIsTriggered] = useState(false);
  const [visibleLength, setVisibleLength] = useState(0);
  const [completed, setCompleted] = useState(false);

  const fullText = lang === 'pt' ? textPt : textEn;

  // Viewport trigger using IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsTriggered(true);
        }
      },
      { threshold: 0.15 }
    );

    const el = containerRef.current;
    if (el) {
      observer.observe(el);
    }

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, []);

  // Support resetting when scrolling back to the top of the page
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 15) {
        setIsTriggered(false);
        setVisibleLength(0);
        setCompleted(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Extremely fluid, fast, and uniform typewriter timing loop
  useEffect(() => {
    if (!isTriggered || completed) return;

    let timer: number;
    let currentLength = visibleLength;

    const typeChar = () => {
      if (currentLength < fullText.length) {
        currentLength++;
        setVisibleLength(currentLength);
        timer = window.setTimeout(typeChar, 30); // 30ms per character for uniform and fluid typing
      } else {
        setCompleted(true);
      }
    };

    timer = window.setTimeout(typeChar, 30);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isTriggered, completed, fullText, visibleLength]);

  // Handle language changes cleanly
  useEffect(() => {
    if (completed) {
      setVisibleLength(fullText.length);
    } else {
      setVisibleLength(0);
    }
  }, [lang, fullText, completed]);

  const displayedText = fullText.slice(0, visibleLength);
  const isTyping = !completed && visibleLength > 0 && visibleLength < fullText.length;

  return (
    <h3
      ref={containerRef}
      data-typed-strings={fullText}
      className="text-2xl sm:text-3xl lg:text-[33px] font-semibold text-slate-900 leading-[1.3] tracking-tight min-h-[3.5em] sm:min-h-[2.6em] transition-all duration-300"
    >
      {displayedText}
      {isTyping && (
        <span className="inline-block w-[3px] h-[0.85em] bg-blue-600 ml-1.5 align-middle animate-pulse" style={{ animationDuration: '0.8s' }} />
      )}
    </h3>
  );
}

export default function LandingPage({ onEnterApp }: LandingPageProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [miniSlideIndex, setMiniSlideIndex] = useState(0);
  const [isReadingHovered, setIsReadingHovered] = useState(false);
  const [mathSlideIndex, setMathSlideIndex] = useState(0);
  const [isMathHovered, setIsMathHovered] = useState(false);
  const [bilingualSlideIndex, setBilingualSlideIndex] = useState(0);
  const [isBilingualHovered, setIsBilingualHovered] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSchool, setContactSchool] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Accessibility & Localization States
  const [lang, setLang] = useState<'pt' | 'en'>('pt');
  const [fontSizeOffset, setFontSizeOffset] = useState(0); // 0 to 3 (representing default, +2px, +4px, +6px)
  const [highContrast, setHighContrast] = useState(false);

  // Global cycle state for AI Intelligence Columns (synchronized interval of 5.5s)
  const [globalCycleIndex, setGlobalCycleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlobalCycleIndex(prev => prev + 1);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  // Carousel state for Compromisso com Resultados
  const [compromiseIndex, setCompromiseIndex] = useState(0);
  const compromiseImages = [
    "/rel1.jpeg",
    "/rel2.jpeg",
    "/rel3.png",
    "/rel4.png",
    "/rel5.png",
    "/rel6.png",
    "/rel7.png",
    "/lgpd (2).png"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCompromiseIndex(prev => (prev + 1) % compromiseImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [compromiseIndex, compromiseImages.length]);

  // Bilingual settings interactive panel states
  const [bilLang, setBilLang] = useState<'en' | 'es' | 'pt'>('en');
  const [voiceRate, setVoiceRate] = useState(1.0);
  const [isPlayingPronunciation, setIsPlayingPronunciation] = useState(false);

  // Synchronize base font-size with HTML root element
  useEffect(() => {
    document.documentElement.style.fontSize = fontSizeOffset > 0 ? `${16 + fontSizeOffset * 2}px` : '';
    return () => {
      document.documentElement.style.fontSize = '';
    };
  }, [fontSizeOffset]);

  // Synchronize high contrast on body element
  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('dark-contrast');
    } else {
      document.body.classList.remove('dark-contrast');
    }
    return () => {
      document.body.classList.remove('dark-contrast');
    };
  }, [highContrast]);

  const t = {
    pt: {
      accBarText: "Sua Rede, ainda não é parceira Lexium Plataforma Educacional? ",
      accBarLink: "Clique aqui e fale com um especialista.",
      headerCta: "Acessar o Lexium Hub",
      partner: "PARCEIRO EXCLUSIVO",
      portalTagline: "PORTAL DE TECNOLOGIA EDUCACIONAL",
      heroTitlePart1: "A Inteligência Artificial a",
      heroTitlePart2: " serviço da ",
      heroTitlePart3: "Aprendizagem",
      heroDesc: "O Lexium Hub integra recursos de ponta de triagem neurodivergente, rastreamento de leitura por voz e análise de fluência matemática em uma única plataforma robusta para escolas e especialistas.",
      featuredProducts: "PRODUTOS EM DESTAQUE",
      solucoesTagline: "MÓDULOS DE APRENDIZADO",
      solucoesTitle: "Explore o Ecossistema Lexium",
      solucoesSubtitle: "Conheça nossas Soluções Inteligentes",
      solucoesDesc: "Selecione um dos nossos módulos pedagógicos abaixo para interagir em tempo real e descobrir os recursos de ponta, impactos práticos e metodologias avançadas da nossa tecnologia educacional.",
      licensingType: "Licenciamento Escolar",
      fullCatalog: "",
      suiteTitle: "Explore nosso Hub de Soluções Inteligentes",
      suiteDesc: "Acesse cada produto desenvolvido com máxima precisão pedagógica, prontos para serem integrados às rotinas de ensino da sua instituição.",
      contactPreTitle: "IMPULSIONE SUA ESCOLA",
      contactTitle: "Solicite uma Demonstração e Orçamento",
      contactDesc: "Agende uma apresentação guiada dos nossos recursos pedagógicos e receba uma simulação personalizada de implantação sob medida para a sua instituição.",
      licensingLabel: "Licenciamento",
      licensingSub: "Licenciamento anual integrado por aluno",
      emailLabel: "E-mail Comercial",
      contactCardTitle: "Entrar em Contato",
      contactCardSub: "Insira seus dados para receber nosso contato.",
      nameLabel: "Nome do Responsável",
      emailInputLabel: "E-mail Comercial",
      schoolLabel: "Escola ou Cidade",
      messageLabel: "Mensagem ou Dúvida",
      sendBtn: "Enviar Solicitação",
      contactSuccessTitle: "Mensagem Enviada com Sucesso!",
      contactSuccessDesc: "Obrigado por seu interesse. Nossa equipe comercial entrará em contato em até 24 horas úteis.",
      differentTitle: "Diferenciais que Transformam a Gestão Escolar",
      differentPreTitle: "COMPROMISSO COM RESULTADOS",
      differentDesc: "O Lexium Hub não é apenas software; é um ecossistema pedagógico projetado em parceria com especialistas da Altbit para revolucionar a forma como o aprendizado é medido e apoiado.",
      differentBtn: "Conhecer a Plataforma Completa",
      differentCard1Title: "Segurança de Dados • LGPD",
      differentCard1Desc: "Conformidade jurídica integral e segurança cibernética de última geração para proteger dados pessoais de crianças e adolescentes de ponta a ponta.",
      differentCard2Title: "Decisões Rápidas",
      differentCard2Desc: "Substitua percepções informais por dados estruturados imediatos, melhorando significativamente o tempo de resposta pedagógica em atrasos de aprendizagem.",
      differentCard3Title: "Relatórios de Alta Resolução",
      differentCard3Desc: "Geração automatizada de laudos de triagem com gráficos limpos e fáceis de interpretar por pais, educadores e equipes médicas.",
      differentCard4Title: "Apoio à Coordenação",
      differentCard4Desc: "Acompanhe indicadores de leitura de turmas inteiras, reduzindo em até 80% a carga horária administrativa com testes individuais e manuais de leitura.",
      developedBy: "Lexium Hub • Desenvolvido sob medida por Altbit Tecnologia",
      privacyPolicy: "Política de Privacidade",
      termsOfUse: "Termos de Uso",
      verDetalhes: "Ver Detalhes",
      card1Category: "Cuidado & Inclusão",
      card2Category: "Voz & Fonologia",
      card3Category: "Raciocínio Lógico",
      card4Category: "Linguagem Global",
      card1Footer: "Triagem de Inclusão",
      card2Footer: "Fluência Leitora Infantil",
      card3Footer: "Automatização Numérica",
      card4Footer: "Escuta & Fala Bilíngue",
      impactPhrase: "A verdadeira equidade na educação acontece quando adaptamos o caminho, e não a meta. Com a nossa tecnologia, garantir avaliações adaptadas para alunos neurodivergentes deixa de ser um desafio de gestão e se torna uma realidade simplificada: validamos o potencial de cada um, geramos dados de evolução seguros e entregamos a inclusão que o seu município precisa."
    },
    en: {
      accBarText: "Your Network, not a partner of Lexium Educational Platform yet? ",
      accBarLink: "Click here and speak with a specialist.",
      headerCta: "Access Lexium Hub",
      partner: "EXCLUSIVE PARTNER",
      portalTagline: "EDUCATIONAL TECHNOLOGY PORTAL",
      heroTitlePart1: "Artificial Intelligence at the",
      heroTitlePart2: " service of ",
      heroTitlePart3: "Learning",
      heroDesc: "The Lexium Hub integrates cutting-edge neurodivergent screening, voice reading tracking, and math fluency analysis into a single robust platform for schools and specialists.",
      featuredProducts: "FEATURED PRODUCTS",
      solucoesTagline: "LEARNING MODULES",
      solucoesTitle: "Explore the Lexium Ecosystem",
      solucoesSubtitle: "Discover our Intelligent Solutions",
      solucoesDesc: "Select one of our pedagogical modules below to interact in real-time and discover the cutting-edge features, practical impacts, and advanced methodologies of our educational technology.",
      licensingType: "School Licensing",
      fullCatalog: "",
      suiteTitle: "Explore our Intelligent Solutions Hub",
      suiteDesc: "Access each product developed with maximum pedagogical precision, ready to be integrated into your institution's teaching routines.",
      contactPreTitle: "BOOST YOUR SCHOOL",
      contactTitle: "Request a Demo and Quote",
      contactDesc: "Schedule a guided presentation of our pedagogical resources and receive a customized implementation proposal tailored for your institution.",
      licensingLabel: "Licensing",
      licensingSub: "Integrated annual licensing per student",
      emailLabel: "Sales Email",
      contactCardTitle: "Get in Touch",
      contactCardSub: "Enter your details to receive our contact.",
      nameLabel: "Contact Person",
      emailInputLabel: "Commercial Email",
      schoolLabel: "School or City",
      messageLabel: "Message or Question",
      sendBtn: "Send Request",
      contactSuccessTitle: "Message Sent Successfully!",
      contactSuccessDesc: "Thank you for your interest. Our sales team will get back to you within 24 business hours.",
      differentTitle: "Key Differences that Transform School Management",
      differentPreTitle: "COMMITMENT TO RESULTS",
      differentDesc: "Lexium Hub is not just software; it is a pedagogical ecosystem designed in partnership with Altbit specialists to revolutionize how learning is measured and supported.",
      differentBtn: "Explore the Full Platform",
      differentCard1Title: "Data Security • LGPD",
      differentCard1Desc: "Full legal compliance and cutting-edge cybersecurity to protect personal data of children and teenagers end-to-end.",
      differentCard2Title: "Fast Decisions",
      differentCard2Desc: "Replace informal perceptions with immediate structured data, significantly improving pedagogical response times in learning gaps.",
      differentCard3Title: "High-Resolution Reports",
      differentCard3Desc: "Automated generation of screening reports with clean and easy-to-interpret charts for parents, educators, and medical teams.",
      differentCard4Title: "Coordination Support",
      differentCard4Desc: "Track reading indicators for whole classes, reducing administrative workload by up to 80% with individual and manual reading tests.",
      developedBy: "Lexium Hub • Custom developed by Altbit Tecnologia",
      privacyPolicy: "Privacy Policy",
      termsOfUse: "Terms of Use",
      verDetalhes: "View Details",
      card1Category: "Care & Inclusion",
      card2Category: "Voice & Phonology",
      card3Category: "Logical Reasoning",
      card4Category: "Global Language",
      card1Footer: "Inclusion Screening",
      card2Footer: "Children's Reading Fluency",
      card3Footer: "Numeric Automation",
      card4Footer: "Bilingual Listening & Speaking",
      impactPhrase: "True equity in education happens when we adapt the path, not the goal. With our technology, ensuring customized assessments for neurodivergent students ceases to be a management challenge and becomes a simplified reality: we validate each individual's potential, generate secure evolution data, and deliver the inclusion your municipality needs."
    }
  };

  const slides = [
    {
      id: 'neurodivergent',
      name: lang === 'pt' ? 'Teste Neurodivergente' : 'Neurodivergent Test',
      tagline: lang === 'pt' ? 'Mapeamento Cognitivo de Precisão' : 'Precision Cognitive Mapping',
      highlight: lang === 'pt' 
        ? 'Avaliação multidimensional de inteligência e triagem baseada em evidências para identificar indicadores de TEA, TDAH, Dislexia, Discalculia e processamento sensorial.'
        : 'Multidimensional assessment of intelligence and evidence-based screening to identify indicators of ASD, ADHD, Dyslexia, Dyscalculia, and sensory processing.',
      color: 'from-violet-600 via-purple-600 to-indigo-700',
      textColor: 'text-purple-600',
      bgColor: 'bg-purple-50/70',
      borderColor: 'border-purple-200/60',
      glowColor: 'shadow-purple-500/20',
      icon: Brain,
      bullets: lang === 'pt' ? [
        'Identificação precoce de sinais de neurodivergência com rastreio validado',
        'Relatórios detalhados com escores de sensibilidade por habilidade (0 a 100)',
        'Sugestões de intervenção e adaptação pedagógica baseadas no perfil do aluno'
      ] : [
        'Early identification of neurodivergence signs with validated screening',
        'Detailed reports with sensitivity scores per skill (0 to 100)',
        'Intervention suggestions and pedagogical adaptation based on student profile'
      ],
      ctaText: lang === 'pt' ? 'Acessar Triagem Cognitiva' : 'Access Cognitive Screening'
    },
    {
      id: 'reading',
      name: lang === 'pt' ? 'PIPA Voice AI • Fluência Leitora' : 'PIPA Voice AI • Reading Fluency',
      tagline: lang === 'pt' ? 'Inteligência de Reconhecimento de Voz' : 'Voice Recognition Intelligence',
      highlight: lang === 'pt'
        ? 'Análise de áudio avançada em tempo real para cálculo automático de velocidade de leitura (WCPM - palavras corretas por minuto), precisão fonética e expressividade.'
        : 'Advanced real-time audio analysis for automatic calculation of reading speed (WCPM - words correct per minute), phonetic precision, and expressiveness.',
      color: 'from-blue-600 via-cyan-600 to-indigo-700',
      textColor: 'text-blue-600',
      bgColor: 'bg-blue-50/70',
      borderColor: 'border-blue-200/60',
      glowColor: 'shadow-blue-500/20',
      icon: Mic,
      bullets: lang === 'pt' ? [
        'Mapeamento de velocidade e expressividade de leitura em segundos',
        'Contador de erros interativo e detecção automática de hesitações',
        'Histórico evolutivo de leitura com relatórios adaptados às diretrizes do MEC'
      ] : [
        'Mapping of reading speed and expressiveness in seconds',
        'Interactive error counter and automatic detection of hesitations',
        'Evolutionary reading history with reports adapted to MEC guidelines'
      ],
      ctaText: lang === 'pt' ? 'Acessar Fluência Leitora' : 'Access Reading Fluency'
    },
    {
      id: 'math',
      name: lang === 'pt' ? 'Fluência em Matemática' : 'Math Fluency',
      tagline: lang === 'pt' ? 'Agilidade de Raciocínio Lógico-Numérico' : 'Logical-Numerical Reasoning Agility',
      highlight: lang === 'pt'
        ? 'Trilhas inteligentes de cálculo mental e agilidade operacional projetadas para diagnosticar lacunas de base e desenvolver a automatização numérica com suporte ativo da IA.'
        : 'Intelligent mental calculation tracks and operational agility designed to diagnose foundational gaps and develop numerical automation with active AI support.',
      color: 'from-emerald-600 via-teal-600 to-green-700',
      textColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50/70',
      borderColor: 'border-emerald-200/60',
      glowColor: 'shadow-emerald-500/20',
      icon: Calculator,
      bullets: lang === 'pt' ? [
        'Análise de tempo de resposta e acurácia por tipo de operação',
        'Feedbacks gamificados imediatos que estimulam a autoconfiança',
        'Mapeamento de habilidades em total conformidade com a BNCC'
      ] : [
        'Analysis of response time and accuracy by type of operation',
        'Immediate gamified feedback that boosts self-confidence',
        'Skill mapping in full compliance with BNCC guidelines'
      ],
      ctaText: lang === 'pt' ? 'Acessar Fluência Matemática' : 'Access Math Fluency'
    },
    {
      id: 'bilingual',
      name: lang === 'pt' ? 'Fluência Bilíngue' : 'Bilingual Fluency',
      tagline: lang === 'pt' ? 'Proficiência Multilíngue e Pronúncia' : 'Multilingual Proficiency and Pronunciation',
      highlight: lang === 'pt'
        ? 'Avaliação comunicativa imersiva que avalia competências de escuta, compreensão e fala no aprendizado de novos idiomas com correção fina de pronúncia por inteligência artificial.'
        : 'Immersive communicative assessment evaluating listening, comprehension, and speaking skills in learning new languages with fine AI-powered pronunciation correction.',
      color: 'from-amber-500 via-orange-600 to-red-600',
      textColor: 'text-amber-600',
      bgColor: 'bg-amber-50/60',
      borderColor: 'border-amber-200/60',
      glowColor: 'shadow-amber-500/20',
      icon: Globe,
      bullets: lang === 'pt' ? [
        'Prática de diálogo realista com assistente virtual interativo',
        'Avaliação com base no padrão internacional de proficiência CEFR',
        'Identificação pontual de pontos de melhoria fonética e vocabulário'
      ] : [
        'Realistic dialogue practice with an interactive virtual assistant',
        'Assessment based on the international CEFR proficiency standard',
        'Targeted identification of phonetic improvement areas and vocabulary'
      ],
      ctaText: lang === 'pt' ? 'Acessar Fluência Bilíngue' : 'Access Bilingual Fluency'
    }
  ];

  // Auto-rotating slides every 4.5 seconds (4500ms)
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [slides.length]);

  const miniSlides = [
    {
      src: '/img2.png',
      title: lang === 'pt' ? 'Etapa 1: Seleção' : 'Step 1: Selection',
      desc: lang === 'pt' ? 'Foco na interface de seleção de alunos e turmas' : 'Focusses on class and student selection interface'
    },
    {
      src: '/img6.png',
      title: lang === 'pt' ? 'Etapa 2: Nomeação' : 'Step 2: Naming',
      desc: lang === 'pt' ? 'Painel de coleta lúdica com figuras' : 'Ludic collection panel with figures'
    },
    {
      src: '/img5.png',
      title: lang === 'pt' ? 'Etapa 3: Palavras' : 'Step 3: Words',
      desc: lang === 'pt' ? 'Cronômetro em progresso nas etapas de leitura' : 'Timer in progress in reading stages'
    },
    {
      src: '/img4.png',
      title: lang === 'pt' ? 'Etapa 4: Texto' : 'Step 4: Text',
      desc: lang === 'pt' ? 'Fase final de avaliação textual de 60 segundos' : '60 seconds final textual reading assessment stage'
    },
    {
      src: '/img3.png',
      title: lang === 'pt' ? 'Etapa 5: Evolução' : 'Step 5: Evolution',
      desc: lang === 'pt' ? 'Painel de monitoramento e classificação de fluência' : 'Monitoring and grading panel of student fluency'
    }
  ];

  // Auto-rotate mini slides inside tooltip every 2 seconds when hover is active
  useEffect(() => {
    if (!isReadingHovered) {
      setMiniSlideIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setMiniSlideIndex((prev) => (prev + 1) % miniSlides.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isReadingHovered, miniSlides.length]);

  const mathSlidesList = [
    {
      src: '/math4.png',
      title: lang === 'pt' ? 'Etapa 1: Listagem da Turma' : 'Step 1: Class Listing',
      desc: lang === 'pt' ? 'Listagem e visualização da turma' : 'Class listing and view'
    },
    {
      src: '/math2.png',
      title: lang === 'pt' ? 'Etapa 2: Ajustes da Sessão' : 'Step 2: Session Adjustments',
      desc: lang === 'pt' ? 'Configurações de parâmetros da avaliação' : 'Assessment parameter configurations'
    },
    {
      src: '/math3.png',
      title: lang === 'pt' ? 'Etapa 3: Instruções de Áudio' : 'Step 3: Audio Instructions',
      desc: lang === 'pt' ? 'Instruções auditivas para os alunos' : 'Listening instructions for students'
    },
    {
      src: '/math5.png',
      title: lang === 'pt' ? 'Etapa 4: Teste Prático - Básico' : 'Step 4: Practice Test - Basic',
      desc: lang === 'pt' ? 'Exercícios iniciais de cálculo mental básico' : 'Initial basic mental calculation exercises'
    },
    {
      src: '/math6.png',
      title: lang === 'pt' ? 'Etapa 5: Teste Prático - Avançado' : 'Step 5: Practice Test - Advanced',
      desc: lang === 'pt' ? 'Problemas avançados e operações complexas' : 'Advanced problems and complex operations'
    },
    {
      src: '/math7.png',
      title: lang === 'pt' ? 'Etapa 6: Painel Analítico Final' : 'Step 6: Final Analytical Panel',
      desc: lang === 'pt' ? 'Relatórios detalhados e análise de proficiência' : 'Detailed reporting and proficiency analysis'
    }
  ];

  // Auto-rotate math slides inside tooltip every 2 seconds when hover is active
  useEffect(() => {
    if (!isMathHovered) {
      setMathSlideIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setMathSlideIndex((prev) => (prev + 1) % mathSlidesList.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isMathHovered, mathSlidesList.length]);

  const bilingualSlidesList = [
    {
      src: '/bil1.png',
      title: lang === 'pt' ? 'Etapa 1: Seleção de Idioma' : 'Step 1: Language Selection',
      desc: lang === 'pt' ? 'Interface inicial de seleção de idioma' : 'Initial language selection interface'
    },
    {
      src: '/bil2.png',
      title: lang === 'pt' ? 'Etapa 2: Configuração de Vocabulário' : 'Step 2: Vocabulary Settings',
      desc: lang === 'pt' ? 'Configuração e ajustes do vocabulário' : 'Vocabulary configuration and settings'
    },
    {
      src: '/bil6.png',
      title: lang === 'pt' ? 'Etapa 3: Texto Narrativo Avançado' : 'Step 3: Advanced Narrative Text',
      desc: lang === 'pt' ? 'Histórias e narrativas para leitura' : 'Stories and narratives for reading'
    },
    {
      src: '/bil3.png',
      title: lang === 'pt' ? 'Etapa 4: Módulo de Captação e Análise' : 'Step 4: Capture & Analysis Module',
      desc: lang === 'pt' ? 'Captação do áudio e análise de fluência' : 'Audio capture and fluency analysis'
    },
    {
      src: '/bil4.png',
      title: lang === 'pt' ? 'Etapa 5: Mapeamento Fonético Analisado' : 'Step 5: Phonetic Mapping',
      desc: lang === 'pt' ? 'Gráficos e feedback de fonemas' : 'Phoneme feedback and charts'
    },
    {
      src: '/bil7.png',
      title: lang === 'pt' ? 'Etapa 6: Módulo de Imagens NeuroSpot' : 'Step 6: NeuroSpot Images',
      desc: lang === 'pt' ? 'Avaliação baseada em figuras e nomeação' : 'Image-based assessment and naming'
    }
  ];

  // Auto-rotate bilingual slides inside tooltip every 2 seconds when hover is active
  useEffect(() => {
    if (!isBilingualHovered) {
      setBilingualSlideIndex(0);
      return;
    }
    const interval = setInterval(() => {
      setBilingualSlideIndex((prev) => (prev + 1) % bilingualSlidesList.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isBilingualHovered, bilingualSlidesList.length]);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // 1. Obrigatoriamente validar Nome, E-mail, Escola/Cidade
    const name = contactName.trim();
    const email = contactEmail.trim();
    const school = contactSchool.trim();
    const message = contactMessage.trim();

    if (!name || name.length < 2) {
      setSubmitError(lang === 'pt' ? 'Por favor, insira o nome do responsável.' : 'Please enter the contact person\'s name.');
      return;
    }

    // Validar formato de e-mail comercial
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      setSubmitError(lang === 'pt' ? 'Por favor, insira um formato de e-mail comercial válido.' : 'Please enter a valid commercial email format.');
      return;
    }

    if (!school || school.length < 2) {
      setSubmitError(lang === 'pt' ? 'Por favor, insira a escola ou cidade.' : 'Please enter the school or city.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          school,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Server error');
      }

      setContactSuccess(true);
      // Limpar campos de formulário após sucesso
      setContactName('');
      setContactEmail('');
      setContactSchool('');
      setContactMessage('');
    } catch (err: any) {
      console.error('Contact submission error:', err);
      setSubmitError(
        lang === 'pt'
          ? 'Não foi possível enviar sua solicitação. Tente novamente em alguns instantes.'
          : 'Could not send your request. Please try again in a few moments.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div id="lexium-landing-portal" className="min-h-screen bg-white text-[#08142e] flex flex-col antialiased font-sans relative">
      
      {/* ACCESSIBILITY & LOCALIZATION BAR (SOPHISTICATED SLIM DESIGN) */}
      <div className="w-full bg-[#050b18] text-white py-1 px-4 lg:px-10 border-b border-slate-950 flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] z-50 min-h-[26px]">
        <div className="font-medium text-slate-400 text-center sm:text-left select-none leading-none">
          {t[lang].accBarText}
          <a 
            href="#formulario-contato" 
            className="text-blue-400 hover:text-blue-300 underline underline-offset-2 font-bold transition-all ml-1"
          >
            {t[lang].accBarLink}
          </a>
        </div>
        
        {/* Controls container (Miniaturized for premium look) */}
        <div className="flex items-center gap-3 shrink-0">
          {/* PT/EN Language Selector */}
          <div className="flex items-center gap-1 border-r border-white/10 pr-3">
            <button
              onClick={() => setLang('pt')}
              className={`w-5 h-5 rounded-md text-[9px] font-black flex items-center justify-center border transition-all cursor-pointer ${
                lang === 'pt' 
                  ? 'bg-blue-600 border-blue-500 text-white shadow-xs' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
              title="Português"
            >
              PT
            </button>
            <button
              onClick={() => setLang('en')}
              className={`w-5 h-5 rounded-md text-[9px] font-black flex items-center justify-center border transition-all cursor-pointer ${
                lang === 'en' 
                  ? 'bg-blue-600 border-blue-500 text-white shadow-xs' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
              }`}
              title="English"
            >
              EN
            </button>
          </div>

          {/* High Contrast Toggle */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all cursor-pointer ${
              highContrast
                ? 'bg-yellow-400 border-yellow-400 text-black shadow-xs'
                : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
            title="Alto Contraste"
          >
            <Contrast className="w-3 h-3" />
          </button>

          {/* Font Sizing Buttons (A+ / A-) */}
          <div className="flex items-center gap-1 bg-white/5 rounded-md p-0.5 border border-white/10">
            <button
              onClick={() => setFontSizeOffset(prev => Math.min(3, prev + 1))}
              disabled={fontSizeOffset >= 3}
              className={`w-5 h-5 rounded-sm text-[8px] font-black flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                fontSizeOffset > 0 
                  ? 'bg-blue-600 border border-blue-500 text-white' 
                  : 'text-slate-300 hover:text-white'
              }`}
              title="Aumentar Fonte"
            >
              A+
            </button>
            <button
              onClick={() => setFontSizeOffset(prev => Math.max(0, prev - 1))}
              disabled={fontSizeOffset <= 0}
              className={`w-5 h-5 rounded-sm text-[8px] font-black flex items-center justify-center transition-all cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${
                fontSizeOffset > 0 
                  ? 'text-slate-200 hover:text-white' 
                  : 'text-slate-400'
              }`}
              title="Diminuir Fonte"
            >
              A-
            </button>
          </div>
        </div>
      </div>
      
      {/* 1. TOP HERO BRANDING LOGO ZONE */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 py-3 px-8 lg:px-16 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.03)]">
        {/* Eye-catching glowing Lexium logo */}
        <div className="flex items-center gap-6 select-none">
          <div className="relative group">
            {/* Pulsating glowing halo effect around main Lexium logo */}
            <div className="absolute inset-0 bg-blue-500/5 rounded-full blur-xl group-hover:bg-blue-500/15 transition duration-500 scale-125"></div>
            <img 
              src="/lexium.png" 
              alt="Lexium Hub Logo" 
              className="h-12 sm:h-14 w-auto object-contain relative z-10 transition-transform duration-300 hover:scale-[1.02]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Header Action Button to access portal - Enhanced Evidence */}
        <button 
          onClick={() => onEnterApp()}
          className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-700 hover:from-blue-700 hover:via-indigo-700 hover:to-violet-800 text-white rounded-full px-7 py-3 font-bold text-xs shadow-md shadow-blue-500/10 hover:shadow-xl hover:shadow-blue-500/20 hover:scale-[1.02] transition-all flex items-center gap-2 group outline-none cursor-pointer relative overflow-hidden"
        >
          {/* Subtle reflection overlay effect */}
          <div className="absolute inset-0 w-1/2 h-full bg-white/10 -skew-x-12 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          <span className="relative z-10">{t[lang].headerCta}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 duration-200 relative z-10" />
        </button>
      </header>

      {/* 2. MAIN HERO DECK WITH DYNAMIC SLIDESHOW CAROUSEL (INLINE INTEGRATED GRID DESIGN) */}
      <section className="relative bg-gradient-to-b from-white via-white to-slate-50/80 transition-all duration-500 py-12 px-4 md:px-10 w-full max-w-[100vw] grid grid-cols-1 lg:grid-cols-[1.1fr_1.9fr_1.4fr_1.1fr] gap-x-6 xl:gap-x-8 gap-y-8 items-start">
        {/* Background Decorative Blobs */}
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-blue-200/5 blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] rounded-full bg-purple-200/5 blur-[120px] pointer-events-none"></div>

        {/* COLUMN 1: LEFT SIDEBAR BANNER (Lexacolhe.png & lexmath.png stacked) */}
        <div className="flex flex-col gap-6 w-full select-none lg:col-start-1 lg:row-start-1 lg:row-span-3 order-3 lg:order-none">
          <div className="w-full bg-white border border-slate-100/80 rounded-[32px] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center">
            <img 
              src="/Lexacolhe.png" 
              alt="Inclusão e Diversidade" 
              className="w-full h-auto object-contain rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full bg-white border border-slate-100/80 rounded-[32px] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center">
            <img 
              src="/lexmath.png" 
              alt="Raciocínio Lógico" 
              className="w-full h-auto object-contain rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:sticky lg:top-28">
            <AIIntelligenceColumn side="left" lang={lang} globalCycleIndex={globalCycleIndex} />
          </div>
        </div>

        {/* CENTER COLUMN ROW 1: WEBSITE HERO TITLE & SUBTITLE */}
        <div className="col-span-1 lg:col-span-2 text-center space-y-6 lg:col-start-2 lg:row-start-1 flex flex-col items-center justify-center select-none pb-4 px-2 order-1 lg:order-none">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 border border-blue-100/50 text-blue-700 text-[10px] font-black tracking-widest uppercase px-4 py-2 rounded-full shadow-inner">
            <Sparkles className="w-4 h-4 animate-pulse text-blue-600" />
            <span>{t[lang].portalTagline}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.12] font-sans">
            {lang === 'pt' ? 'A Inteligência Artificial a serviço ' : 'Artificial Intelligence at the service '}
            <br className="hidden md:block" />
            <span className="font-normal text-slate-800">{lang === 'pt' ? 'da ' : 'of '}</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 font-extrabold">
              {lang === 'pt' ? 'Aprendizagem' : 'Learning'}
            </span>
          </h1>

          <p className="text-slate-500 text-xs sm:text-sm md:text-base leading-relaxed font-semibold max-w-xl mx-auto">
            {t[lang].heroDesc}
          </p>
        </div>

        {/* CENTER COLUMN ROW 2: NEW BOX.PNG IMAGE FULLY INTEGRATED */}
        <div className="col-span-1 lg:col-span-2 lg:col-start-2 lg:row-start-2 w-full flex items-center justify-center px-2 select-none order-2 lg:order-none">
          <div className="w-full bg-white border border-slate-100/80 rounded-[32px] p-3 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:scale-[1.005] transition-all duration-300">
            <img 
              src="/box.png" 
              alt="Lexium Box" 
              className="w-full h-auto object-contain rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* COLUMN 2: CENTER-LEFT TEXT HERO & PRODUCT GRID SELECTOR */}
        <div className="text-left space-y-6 relative z-10 w-full lg:col-start-2 lg:row-start-3 order-4 lg:order-none">
          <div className="inline-flex items-center gap-1.5 bg-blue-50/80 border border-blue-100 text-blue-700 text-[10px] font-black tracking-widest uppercase px-3.5 py-1.5 rounded-full shadow-inner">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-blue-600" style={{ animationDuration: '6s' }} />
            <span>{t[lang].solucoesTagline}</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-4xl sm:text-5xl lg:text-[44px] xl:text-[50px] font-extrabold text-slate-900 tracking-tight leading-[1.12] font-sans">
              {t[lang].solucoesTitle}
            </h1>
            <p className="text-lg sm:text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight font-sans">
              {t[lang].solucoesSubtitle}
            </p>
          </div>

          <p className="text-slate-500 text-sm md:text-base leading-relaxed font-medium max-w-2xl">
            {t[lang].solucoesDesc}
          </p>

          {/* Optimized modern navigation grid representing products with high-end cards */}
          <div className="pt-4 space-y-3 relative">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">{t[lang].featuredProducts}</span>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {slides.map((slide, idx) => {
                const Icon = slide.icon;
                return (
                  <button
                    key={slide.id}
                    onClick={() => setActiveSlide(idx)}
                    onMouseEnter={() => {
                      if (slide.id === 'reading') {
                        setIsReadingHovered(true);
                      } else if (slide.id === 'math') {
                        setIsMathHovered(true);
                      } else if (slide.id === 'bilingual') {
                        setIsBilingualHovered(true);
                      }
                    }}
                    onMouseLeave={() => {
                      if (slide.id === 'reading') {
                        setIsReadingHovered(false);
                      } else if (slide.id === 'math') {
                        setIsMathHovered(false);
                      } else if (slide.id === 'bilingual') {
                        setIsBilingualHovered(false);
                      }
                    }}
                    data-tooltip={(slide.id === 'reading' || slide.id === 'math' || slide.id === 'bilingual') ? undefined : slide.tagline}
                    className={`flex flex-col items-center justify-center p-5 rounded-[24px] border bg-white/70 backdrop-blur-md text-center transition-all duration-300 cursor-pointer relative group h-36 hover:-translate-y-1.5 hover:shadow-[0_12px_24px_-8px_rgba(0,0,0,0.06),0_0_20px_-3px_rgba(99,102,241,0.05)] ${
                      activeSlide === idx
                        ? slide.id === 'neurodivergent' ? 'border-purple-300 ring-4 ring-purple-100 shadow-[0_12px_30px_-5px_rgba(147,51,234,0.15)] bg-white/95' :
                          slide.id === 'reading' ? 'border-blue-300 ring-4 ring-blue-100 shadow-[0_12px_30px_-5px_rgba(37,99,235,0.15)] bg-white/95' :
                          slide.id === 'math' ? 'border-emerald-300 ring-4 ring-emerald-100 shadow-[0_12px_30px_-5px_rgba(16,185,129,0.15)] bg-white/95' :
                          'border-amber-300 ring-4 ring-amber-100 shadow-[0_12px_30px_-5px_rgba(245,158,11,0.15)] bg-white/95'
                        : 'border-slate-100/80 shadow-[0_4px_12px_-3px_rgba(0,0,0,0.02)]'
                    } ${
                      slide.id === 'neurodivergent' ? 'hover:border-purple-200' :
                      slide.id === 'reading' ? 'hover:border-blue-200' :
                      slide.id === 'math' ? 'hover:border-emerald-200' :
                      'hover:border-amber-200'
                    }`}
                  >
                    {slide.id === 'neurodivergent' && (
                      /* Tooltip Overlay (Prepares the ground & fully implements standard accessibility guidelines) */
                      <div className="absolute z-50 bottom-[105%] left-1/2 -translate-x-1/2 w-48 bg-slate-900 text-white text-[11px] font-medium py-2 px-3 rounded-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible translate-y-2 group-hover:translate-y-0 transition-all duration-200 pointer-events-none shadow-xl text-center leading-normal">
                        <span className="block font-black text-[9px] uppercase tracking-wider text-blue-400 mb-0.5">
                          {slide.name.replace('PIPA Voice AI • ', '')}
                        </span>
                        {slide.tagline}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900"></div>
                      </div>
                    )}

                    {/* 3D Isometric Styled Icon Container (Adopting identity colors dynamically) */}
                    <div className="relative w-10 h-10 shrink-0 transition-transform duration-300 group-hover:scale-110 mb-2">
                      <div className={`absolute inset-0 rounded-xl translate-y-1 translate-x-0.5 blur-[1px] opacity-25 ${
                        slide.id === 'neurodivergent' ? 'bg-purple-300' :
                        slide.id === 'reading' ? 'bg-blue-300' :
                        slide.id === 'math' ? 'bg-emerald-300' :
                        'bg-amber-300'
                      }`}></div>
                      
                      <div className={`absolute inset-0 rounded-xl border flex items-center justify-center shadow-sm transition-all ${
                        slide.id === 'neurodivergent' ? 'text-purple-600 border-purple-100 bg-purple-50/50 group-hover:bg-purple-100/60' :
                        slide.id === 'reading' ? 'text-sky-500 border-blue-100 bg-blue-50/50 group-hover:bg-blue-100/60' :
                        slide.id === 'math' ? 'text-emerald-500 border-emerald-100 bg-emerald-50/50 group-hover:bg-emerald-100/60' :
                        'text-amber-500 border-amber-100 bg-amber-50/50 group-hover:bg-amber-100/60'
                      }`}>
                        <Icon className="w-5 h-5" />
                      </div>
                    </div>
                    
                    {/* Product Name */}
                    <span className="text-xs font-semibold text-slate-700 tracking-tight leading-snug select-none text-center block max-w-full truncate-2-lines line-clamp-2 group-hover:text-slate-900">
                      {slide.name.replace('PIPA Voice AI • ', '')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* FLOATING HOVER CARD CENTERED IN THE BLOCK - READING */}
            <div 
              className={`absolute z-[100] left-1/2 top-1/2 w-[340px] sm:w-[460px] bg-white border border-slate-100/90 rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] p-5 transition-all duration-300 pointer-events-none ${
                isReadingHovered 
                  ? 'opacity-100 visible scale-100 -translate-x-1/2 -translate-y-1/2' 
                  : 'opacity-0 invisible scale-95 -translate-x-1/2 -translate-y-[45%]'
              }`}
            >
              {/* Slide Indicator & Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5 text-left">
                <span className="text-[11px] font-black text-blue-600 uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-md">
                  {miniSlides[miniSlideIndex].title}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {miniSlideIndex + 1} / 5
                </span>
              </div>

              {/* Image Container - Enlarged */}
              <div className="w-full h-[180px] sm:h-[220px] flex items-center justify-center overflow-hidden bg-slate-50 rounded-2xl p-2 border border-slate-100 relative">
                {miniSlides.map((mini, mIdx) => (
                  <img
                    key={mIdx}
                    src={mini.src}
                    alt={mini.title}
                    className={`absolute max-h-[170px] sm:max-h-[210px] max-w-[300px] sm:max-w-[400px] object-contain rounded-lg transition-all duration-500 ${
                      mIdx === miniSlideIndex
                        ? 'opacity-100 translate-x-0 scale-100'
                        : 'opacity-0 translate-x-4 scale-95 pointer-events-none'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>

              {/* Description */}
              <div className="mt-3 text-center">
                <p className="text-xs font-bold text-slate-700 leading-snug">
                  {miniSlides[miniSlideIndex].desc}
                </p>
              </div>

              {/* Dynamic Progress Dots */}
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {miniSlides.map((_, mIdx) => (
                  <div
                    key={mIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      mIdx === miniSlideIndex ? 'w-4 bg-blue-500' : 'w-1.5 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* FLOATING HOVER CARD CENTERED IN THE BLOCK - MATH */}
            <div 
              className={`absolute z-[100] left-1/2 top-1/2 w-[340px] sm:w-[460px] bg-white border border-slate-100/90 rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] p-5 transition-all duration-300 pointer-events-none ${
                isMathHovered 
                  ? 'opacity-100 visible scale-100 -translate-x-1/2 -translate-y-1/2' 
                  : 'opacity-0 invisible scale-95 -translate-x-1/2 -translate-y-[45%]'
              }`}
            >
              {/* Slide Indicator & Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5 text-left">
                <span className="text-[11px] font-black text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2.5 py-1 rounded-md">
                  {mathSlidesList[mathSlideIndex].title}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {mathSlideIndex + 1} / 6
                </span>
              </div>

              {/* Image Container - Enlarged */}
              <div className="w-full h-[180px] sm:h-[220px] flex items-center justify-center overflow-hidden bg-slate-50 rounded-2xl p-2 border border-slate-100 relative">
                {mathSlidesList.map((mini, mIdx) => (
                  <img
                    key={mIdx}
                    src={mini.src}
                    alt={mini.title}
                    className={`absolute max-h-[170px] sm:max-h-[210px] max-w-[300px] sm:max-w-[400px] object-contain rounded-lg transition-all duration-500 ${
                      mIdx === mathSlideIndex
                        ? 'opacity-100 translate-x-0 scale-100'
                        : 'opacity-0 translate-x-4 scale-95 pointer-events-none'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>

              {/* Description */}
              <div className="mt-3 text-center">
                <p className="text-xs font-bold text-slate-700 leading-snug">
                  {mathSlidesList[mathSlideIndex].desc}
                </p>
              </div>

              {/* Dynamic Progress Dots */}
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {mathSlidesList.map((_, mIdx) => (
                  <div
                    key={mIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      mIdx === mathSlideIndex ? 'w-4 bg-emerald-500' : 'w-1.5 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* FLOATING HOVER CARD CENTERED IN THE BLOCK - BILINGUAL */}
            <div 
              className={`absolute z-[100] left-1/2 top-1/2 w-[340px] sm:w-[460px] bg-white border border-slate-100/90 rounded-[28px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.15)] p-5 transition-all duration-300 pointer-events-none ${
                isBilingualHovered 
                  ? 'opacity-100 visible scale-100 -translate-x-1/2 -translate-y-1/2' 
                  : 'opacity-0 invisible scale-95 -translate-x-1/2 -translate-y-[45%]'
              }`}
            >
              {/* Slide Indicator & Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5 mb-2.5 text-left">
                <span className="text-[11px] font-black text-amber-600 uppercase tracking-wider bg-amber-50 px-2.5 py-1 rounded-md">
                  {bilingualSlidesList[bilingualSlideIndex].title}
                </span>
                <span className="text-[11px] font-bold text-slate-400">
                  {bilingualSlideIndex + 1} / 6
                </span>
              </div>

              {/* Image Container - Enlarged */}
              <div className="w-full h-[180px] sm:h-[220px] flex items-center justify-center overflow-hidden bg-slate-50 rounded-2xl p-2 border border-slate-100 relative">
                {bilingualSlidesList.map((mini, mIdx) => (
                  <img
                    key={mIdx}
                    src={mini.src}
                    alt={mini.title}
                    className={`absolute max-h-[170px] sm:max-h-[210px] max-w-[300px] sm:max-w-[400px] object-contain rounded-lg transition-all duration-500 ${
                      mIdx === bilingualSlideIndex
                        ? 'opacity-100 translate-x-0 scale-100'
                        : 'opacity-0 translate-x-4 scale-95 pointer-events-none'
                    }`}
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>

              {/* Description */}
              <div className="mt-3 text-center">
                <p className="text-xs font-bold text-slate-700 leading-snug">
                  {bilingualSlidesList[bilingualSlideIndex].desc}
                </p>
              </div>

              {/* Dynamic Progress Dots */}
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {bilingualSlidesList.map((_, mIdx) => (
                  <div
                    key={mIdx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      mIdx === bilingualSlideIndex ? 'w-4 bg-amber-500' : 'w-1.5 bg-slate-200'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* COLUMN 3: CENTER-RIGHT INTERACTIVE ACTIVE PRODUCT CARD */}
        <div className="relative flex items-center justify-center w-full transform scale-105 transition-all duration-300 z-20 drop-shadow-xl hover:scale-[1.07] lg:col-start-3 lg:row-start-3 order-5 lg:order-none">
          {slides.map((slide, idx) => {
              if (activeSlide !== idx) return null;
              const SlideIcon = slide.icon;
              return (
                <div
                  key={slide.id}
                  className="w-full relative p-[1.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 rounded-[32px] animate-slow-gradient bg-[length:200%_200%] shadow-[0_15px_40px_-10px_rgba(33,92,255,0.15)]"
                >
                  <div className="bg-white rounded-[31px] p-8 flex flex-col justify-between gap-5 relative overflow-hidden z-10">
                    
                    {/* Digital neural pattern background overlay */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-0">
                      <svg width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                          <pattern id="neural-mesh-card" width="30" height="30" patternUnits="userSpaceOnUse">
                            <circle cx="15" cy="15" r="1" fill="#4F46E5" />
                            <line x1="15" y1="15" x2="30" y2="15" stroke="#4F46E5" strokeWidth="0.5" />
                            <line x1="15" y1="15" x2="15" y2="30" stroke="#4F46E5" strokeWidth="0.5" />
                          </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#neural-mesh-card)" />
                      </svg>
                    </div>
                    
                    {/* Slide Header Info */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-2 border-b border-slate-50 relative z-10">
                      <div className="flex items-center gap-3.5 text-left">
                        <div className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${slide.color} text-white flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform duration-300`}>
                          <SlideIcon className="w-5.5 h-5.5" />
                        </div>
                        <div>
                          <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1.5">{slide.tagline}</p>
                          <h3 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight tracking-tight">{slide.name}</h3>
                        </div>
                      </div>
                      
                      <div className="bg-blue-50/80 text-blue-700 text-[9px] font-black px-3 py-1.5 rounded-full border border-blue-100/50 select-none shrink-0 self-start sm:self-center uppercase tracking-wider shadow-inner">
                        {lang === 'pt' ? `Slide ${idx + 1} de 4` : `Slide ${idx + 1} of 4`}
                      </div>
                    </div>
  
                    {/* Highlight/Explanation Text */}
                    <p className="text-xs text-slate-600 leading-relaxed font-semibold text-left border-l-4 border-indigo-500 pl-4 py-1.5 bg-slate-50/60 rounded-r-2xl relative z-10">
                      {slide.highlight}
                    </p>
  
                    {/* Key Benefits Bullets */}
                    <div className="space-y-3 text-left relative z-10">
                      <p className="text-[9.5px] font-black text-slate-400 uppercase tracking-wider">
                        {lang === 'pt' ? 'RECURSOS E IMPACTOS:' : 'RESOURCES AND IMPACTS:'}
                      </p>
                      <div className="grid grid-cols-1 gap-3">
                        {slide.bullets.map((bullet, bidx) => (
                          <div key={bidx} className="flex items-start gap-3">
                            <div className="w-5.5 h-5.5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 font-bold" />
                            </div>
                            <span className="text-[11px] font-semibold text-slate-700 leading-relaxed">{bullet}</span>
                          </div>
                        ))}
                      </div>
                    </div>
  
                    {/* Action button & organic dots indicator */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col gap-3.5 relative z-10">
                      <div className="flex items-center justify-between">
                        <span className="text-[9.5px] text-slate-400 font-bold uppercase tracking-wider">{t[lang].licensingType}</span>
                        
                        <div className="flex items-center gap-2">
                          {slides.map((_, dotIdx) => (
                            <button
                              key={dotIdx}
                              onClick={() => setActiveSlide(dotIdx)}
                              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                                activeSlide === dotIdx 
                                  ? 'w-5 bg-indigo-600 shadow-xs' 
                                  : 'w-1.5 bg-slate-200 hover:bg-slate-300'
                              }`}
                              aria-label={`Ir para slide ${dotIdx + 1}`}
                            />
                          ))}
                        </div>
                      </div>
  
                      <button
                        onClick={() => onEnterApp(slide.id)}
                        className={`w-full bg-gradient-to-r ${slide.color} text-white rounded-full py-3.5 px-6 font-black text-xs uppercase tracking-wider cursor-pointer shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 relative overflow-hidden animate-[pulse_4s_infinite] hover:animate-none group`}
                      >
                        {/* Hover shine effect */}
                        <div className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-12 -translate-x-full group-hover:animate-shimmer"></div>
                        <span className="relative z-10">{slide.ctaText}</span>
                        <ChevronRight className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-0.5" />
                      </button>
                    </div>
  
                  </div>
                </div>
              );
            })}
        </div>

        {/* COLUMN 4: FAR RIGHT SIDEBAR (Lexbilingueuk.png & ukesp.png stacked) */}
        <div className="flex flex-col gap-6 w-full select-none lg:col-start-4 lg:row-start-1 lg:row-span-3 order-6 lg:order-none">
          <div className="w-full bg-white border border-slate-100/80 rounded-[32px] p-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center">
            <img 
              src="/Lexbilingueuk.png" 
              alt="Linguagem Global" 
              className="w-full h-auto object-contain rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="w-full bg-white border border-slate-100/80 rounded-[32px] p-3.5 shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)] hover:scale-[1.01] transition-all duration-300 flex items-center justify-center">
            <img 
              src="/ukesp.png" 
              alt="Seleção de Idiomas" 
              className="w-full h-auto object-contain rounded-[24px]"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="lg:sticky lg:top-28">
            <AIIntelligenceColumn side="right" lang={lang} globalCycleIndex={globalCycleIndex} />
          </div>
        </div>
      </section>

      {/* IMPACT QUOTE / PREMIUM HIGHLIGHT STATEMENT */}
      <section className="w-full bg-[#FAFBFD] py-18 px-4 md:px-10 border-b border-slate-100/80 relative overflow-hidden">
        {/* Style definitions for high-fidelity micro-interactions and smooth infinite keyframes */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes slow-sheen {
            0% { transform: translateX(-150%) skewX(-15deg); }
            45%, 100% { transform: translateX(150%) skewX(-15deg); }
          }
          @keyframes gentle-glow-1 {
            0%, 100% { opacity: 0.12; transform: scale(1) translate(0px, 0px); }
            50% { opacity: 0.22; transform: scale(1.08) translate(10px, -10px); }
          }
          @keyframes gentle-glow-2 {
            0%, 100% { opacity: 0.12; transform: scale(1) translate(0px, 0px); }
            50% { opacity: 0.22; transform: scale(1.08) translate(-10px, 10px); }
          }
          @keyframes neural-pulse {
            0%, 100% { opacity: 0.05; transform: scale(1); }
            50% { opacity: 0.12; transform: scale(1.03); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
        `}} />

        {/* Global ambient background glows */}
        <div className="absolute -top-10 left-1/4 w-[500px] h-[500px] rounded-full bg-blue-100/15 blur-[120px] pointer-events-none" style={{ animation: 'gentle-glow-1 12s infinite ease-in-out' }} />
        <div className="absolute -bottom-10 right-1/4 w-[500px] h-[500px] rounded-full bg-purple-100/15 blur-[120px] pointer-events-none" style={{ animation: 'gentle-glow-2 12s infinite ease-in-out 4s' }} />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="group relative bg-white/[0.45] backdrop-blur-2xl border border-slate-200/40 rounded-[32px] p-8 md:p-14 lg:p-16 shadow-[0_8px_30px_rgb(0,0,0,0.015)] hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] hover:scale-[1.005] hover:-translate-y-0.5 transition-all duration-500 overflow-hidden flex flex-col justify-between min-h-[420px]">
            
            {/* 1. Left Vertical Stripe (Barra lateral) */}
            <div className="absolute left-0 top-0 bottom-0 w-[6px] bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500 rounded-l-[32px]" />

            {/* 2. Shine animation traversing the card slowly */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[32px]">
              <div 
                className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/[0.18] to-transparent"
                style={{ animation: 'slow-sheen 6s infinite ease-in-out' }}
              />
            </div>

            {/* 3. Extremely subtle graphics (neural nodes & fine lines) */}
            <svg className="absolute inset-0 w-full h-full text-slate-300/10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
              <pattern id="neural-nodes" width="120" height="120" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1.5" className="fill-blue-500/20" />
                <circle cx="80" cy="40" r="1.5" className="fill-purple-500/20" />
                <circle cx="100" cy="90" r="1.5" className="fill-cyan-500/20" />
                <circle cx="40" cy="80" r="1.5" className="fill-indigo-500/20" />
                <line x1="20" y1="20" x2="80" y2="40" className="stroke-slate-300/10 stroke-[0.5]" />
                <line x1="80" y1="40" x2="100" y2="90" className="stroke-slate-300/10 stroke-[0.5]" />
                <line x1="40" y1="80" x2="20" y2="20" className="stroke-slate-300/10 stroke-[0.5]" />
                <line x1="40" y1="80" x2="100" y2="90" className="stroke-slate-300/10 stroke-[0.5]" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#neural-nodes)" />
            </svg>

            {/* Subtle vector icons at low opacity */}
            <Brain className="absolute top-8 right-12 w-28 h-28 text-purple-600/5 pointer-events-none select-none transition-transform duration-700 group-hover:scale-105" style={{ animation: 'neural-pulse 8s infinite ease-in-out' }} />
            <Puzzle className="absolute bottom-10 right-28 w-24 h-24 text-blue-600/5 pointer-events-none select-none transition-transform duration-700 group-hover:scale-105" style={{ animation: 'neural-pulse 10s infinite ease-in-out 2s' }} />
            <Sparkles className="absolute bottom-20 right-10 w-16 h-16 text-cyan-600/5 pointer-events-none select-none transition-transform duration-700 group-hover:scale-105" style={{ animation: 'neural-pulse 7s infinite ease-in-out 4s' }} />

            {/* Glowing orbs on card hover */}
            <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-blue-500/5 blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-colors duration-500" />
            <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-purple-500/5 blur-3xl pointer-events-none group-hover:bg-purple-500/10 transition-colors duration-500" />

            <div className="relative z-10 space-y-10">
              {/* AREA 1: Badge superior (Left-aligned, uppercase, wide tracking) */}
              <div className="flex justify-start">
                <span className="inline-flex items-center gap-2 bg-slate-100/60 border border-slate-200/40 text-slate-700 text-[12px] font-black tracking-[0.18em] uppercase px-4 py-1.5 rounded-full shadow-2xs select-none backdrop-blur-md">
                  <span>🧠 {lang === 'pt' ? 'Educação Inclusiva • IA' : 'Inclusive Education • AI'}</span>
                </span>
              </div>

              {/* Core content block */}
              <div className="space-y-6 text-left max-w-4xl">
                {/* AREA 2: Frase principal (Tipografia maior, SemiBold, slightly negative tracking com efeito typing scroll-driven) */}
                <ScrollDrivenTypewriter 
                  textPt='"A verdadeira equidade na educação acontece quando adaptamos o caminho, e não a meta."'
                  textEn='"True equity in education happens when we adapt the path, not the goal."'
                  lang={lang}
                />

                {/* AREA 3: Texto complementar (Visually lighter, 18px regular Slate-600) */}
                <p className="text-[17px] sm:text-[18px] text-slate-600 font-normal leading-relaxed">
                  {lang === 'pt'
                    ? "Com a nossa tecnologia, garantir avaliações adaptadas para alunos neurodivergentes deixa de ser um desafio de gestão e se torna uma realidade simplificada: validamos o potencial de cada estudante, geramos dados seguros de evolução e entregamos a inclusão que o seu município precisa."
                    : "With our technology, ensuring customized assessments for neurodivergent students ceases to be a management challenge and becomes a simplified reality: we validate each student's potential, generate secure evolution data, and deliver the inclusion your municipality needs."
                  }
                </p>
              </div>
            </div>

            {/* AREA 4: Assinatura (Bottom, small letters uppercase tracking-widest) */}
            <div className="relative z-10 pt-8 border-t border-slate-200/20 mt-10 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[12px] font-black tracking-[0.2em] uppercase text-slate-800">
                  {lang === 'pt' ? 'LEXIUM HUB' : 'LEXIUM HUB'}
                </div>
                <div className="text-[11px] font-medium tracking-wide text-slate-400">
                  {lang === 'pt' ? 'Tecnologia para Educação Inclusiva' : 'Technology for Inclusive Education'}
                </div>
              </div>
              <div className="flex items-center gap-1 text-[11px] font-black tracking-widest text-blue-600/70 uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
                <span>{lang === 'pt' ? 'Impacto Real' : 'Real Impact'}</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* PREMIUM INCLUSION SECTION (EDUCATIONAL INCLUSION & NEURODIVERSITY FOCUS) */}
      <section className="w-full bg-white overflow-hidden border-b border-slate-100/80">
        <div className="w-full select-none">
          <img 
            src="/inclusaof.png" 
            alt="Inteligência Artificial para uma Educação Inclusiva" 
            className="w-full h-auto block"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 2.5 PREMIUM INSTITUTIONAL GOVERNANCE & CONSULTING SECTION: LEXIUM CONSILIUM */}
      <section className="w-full max-w-[100vw] px-4 md:px-12 py-16 bg-slate-50/60 border-b border-slate-100/80 relative overflow-hidden">
        {/* Subtle decorative background gradient */}
        <div className="absolute top-1/2 right-1/4 w-96 h-96 rounded-full bg-indigo-400/10 blur-[120px] pointer-events-none"></div>
        <div className="absolute -bottom-10 left-10 w-72 h-72 rounded-full bg-blue-300/5 blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Card 01 - Fluência Leitora */}
          <FloatingInsightCard
            category={{ pt: "RESULTADOS", en: "RESULTS" }}
            title={{ pt: "Mais alunos leitores fluentes.", en: "More fluent student readers." }}
            desc={{ 
              pt: "Avaliações inteligentes que aceleram a evolução da fluência leitora e apoiam intervenções pedagógicas eficazes.",
              en: "Smart assessments that accelerate reading fluency evolution and support effective teaching interventions."
            }}
            icon={BookOpen}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            barColor="bg-blue-500"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[-80px]"
            metricTag="+42%"
            aiInsight={{ pt: "Processamento de fonemas calibrado", en: "Phoneme processing calibrated" }}
          />

          {/* Card 02 - VAAR */}
          <FloatingInsightCard
            category={{ pt: "GESTÃO EDUCACIONAL", en: "EDUCATIONAL MANAGEMENT" }}
            title={{ pt: "Conformidade com o VAAR.", en: "Compliance with VAAR." }}
            desc={{ 
              pt: "Mapeamento completo das condicionalidades e indicadores para apoiar decisões estratégicas da rede.",
              en: "Complete mapping of requirements and indicators to support strategic network decisions."
            }}
            icon={Gauge}
            iconBg="bg-purple-50"
            iconColor="text-purple-600"
            barColor="bg-purple-500"
            lang={lang}
            positionClass="xl:right-[-250px] 2xl:right-[-290px] top-[-40px]"
            metricTag="100%"
            aiInsight={{ pt: "Indicadores em conformidade legal", en: "Compliance indicators verified" }}
          />

          {/* Card 03 - Neurociência */}
          <FloatingInsightCard
            category={{ pt: "NEUROCIÊNCIA", en: "NEUROSCIENCE" }}
            title={{ pt: "Cada estudante possui um ritmo único.", en: "Every student has a unique rhythm." }}
            desc={{ 
              pt: "Mapeamento neurocognitivo que identifica potencialidades e necessidades individuais.",
              en: "Neurocognitive mapping that identifies individual potential and needs."
            }}
            icon={Brain}
            iconBg="bg-violet-50"
            iconColor="text-violet-600"
            barColor="bg-violet-500"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[140px]"
            metricTag="360°"
            aiInsight={{ pt: "Ritmo cognitivo mapeado", en: "Cognitive pace mapped" }}
          />

          {/* Card 04 - Consultoria */}
          <FloatingInsightCard
            category={{ pt: "IMPLEMENTAÇÃO", en: "IMPLEMENTATION" }}
            title={{ pt: "Consultoria que acompanha toda a rede.", en: "Consulting that supports the network." }}
            desc={{ 
              pt: "Especialistas apoiam gestores desde a implantação até a análise dos resultados.",
              en: "Specialists support managers from implementation to results analysis."
            }}
            icon={Headphones}
            iconBg="bg-sky-50"
            iconColor="text-sky-600"
            barColor="bg-sky-400"
            lang={lang}
            positionClass="xl:right-[-250px] 2xl:right-[-290px] top-[180px]"
            metricTag="24/7"
            aiInsight={{ pt: "Suporte ativo e sincronizado", en: "Support active & synchronized" }}
          />

          {/* Card 05 - Simulados */}
          <FloatingInsightCard
            category={{ pt: "AVALIAÇÕES", en: "ASSESSMENTS" }}
            title={{ pt: "Simulados alinhados às avaliações oficiais.", en: "Mock exams aligned to official tests." }}
            desc={{ 
              pt: "Aplicações de Fluência Leitora, SAEB e SARESP com análises automáticas.",
              en: "Applications of Reading Fluency, SAEB, and SARESP with automatic analysis."
            }}
            icon={CheckCircle2}
            iconBg="bg-orange-50"
            iconColor="text-orange-600"
            barColor="bg-orange-500"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[360px]"
            metricTag="SAEB"
            aiInsight={{ pt: "Projeção de proficiência atualizada", en: "Proficiency projection updated" }}
          />
          
          {/* Centralized Lexium Consilium Sliding Visual Board */}
          <div className="col-span-1 lg:col-span-12 w-full flex items-center justify-center select-none z-10">
            <ConsilioSlider lang={lang} />
          </div>

        </div>
      </section>

      {/* 3. INTERACTIVE DETAILED GRID OF ALL PRODUCTS ("PÁGINA DE INTERNET CONVIDATIVA") */}
      <section className="bg-[#F9FAFB] border-y border-slate-100 py-18 px-4 md:px-10 w-full max-w-[100vw]">
        <div className="w-full relative max-w-5xl mx-auto flex flex-col gap-y-8 items-start">
          {/* Card 06 - Inteligência Artificial */}
          <FloatingInsightCard
            category={{ pt: "IA EDUCACIONAL", en: "EDUCATIONAL AI" }}
            title={{ pt: "A Inteligência Artificial trabalha por você.", en: "AI works for you." }}
            desc={{ 
              pt: "Automatização de análises, identificação de padrões e geração de recomendações pedagógicas.",
              en: "Automation of analysis, pattern identification, and generation of educational recommendations."
            }}
            icon={Sparkles}
            iconBg="bg-indigo-50"
            iconColor="text-indigo-600"
            barColor="bg-indigo-600"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[150px]"
            metricTag="Copilot"
            aiInsight={{ pt: "Análise pedagógica preditiva executada", en: "Predictive educational analysis done" }}
          />

          {/* Card 07 - Dados */}
          <FloatingInsightCard
            category={{ pt: "ANÁLISE DE DADOS", en: "DATA ANALYSIS" }}
            title={{ pt: "Dados que orientam decisões.", en: "Data that guides decisions." }}
            desc={{ 
              pt: "Painéis inteligentes apresentam indicadores claros para toda a rede educacional.",
              en: "Smart dashboards present clear indicators for the entire educational network."
            }}
            icon={LineChart}
            iconBg="bg-blue-50"
            iconColor="text-blue-600"
            barColor="bg-blue-500"
            lang={lang}
            positionClass="xl:right-[-250px] 2xl:right-[-290px] top-[220px]"
            metricTag="Painel"
            aiInsight={{ pt: "Métricas consolidadas na nuvem", en: "Metrics consolidated in the cloud" }}
          />

          {/* Card 08 - Inclusão */}
          <FloatingInsightCard
            category={{ pt: "EDUCAÇÃO INCLUSIVA", en: "INCLUSIVE EDUCATION" }}
            title={{ pt: "Avaliações adaptadas para todos.", en: "Adapted assessments for all." }}
            desc={{ 
              pt: "Cada estudante é avaliado conforme seu perfil e potencial de aprendizagem.",
              en: "Each student is evaluated according to their profile and learning potential."
            }}
            icon={Puzzle}
            iconBg="bg-pink-50"
            iconColor="text-pink-600"
            barColor="bg-pink-500"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[480px]"
            metricTag="Adaptativo"
            aiInsight={{ pt: "Matriz de acessibilidade aplicada", en: "Accessibility matrix applied" }}
          />

          {/* Card 09 - Evolução */}
          <FloatingInsightCard
            category={{ pt: "IMPACTO REAL", en: "REAL IMPACT" }}
            title={{ pt: "Evolução monitorada continuamente.", en: "Continuously monitored evolution." }}
            desc={{ 
              pt: "Relatórios inteligentes mostram o progresso de cada estudante ao longo do tempo.",
              en: "Smart reports show each student's progress over time."
            }}
            icon={TrendingUp}
            iconBg="bg-emerald-50"
            iconColor="text-emerald-600"
            barColor="bg-emerald-500"
            lang={lang}
            positionClass="xl:right-[-250px] 2xl:right-[-290px] top-[600px]"
            metricTag="+31%"
            aiInsight={{ pt: "Tendência de aprendizagem positiva", en: "Learning curve verified positive" }}
          />

          {/* Card 10 - Rede */}
          <FloatingInsightCard
            category={{ pt: "GESTÃO DA REDE", en: "NETWORK MANAGEMENT" }}
            title={{ pt: "Uma visão completa da educação municipal.", en: "A complete view of municipal education." }}
            desc={{ 
              pt: "Acompanhamento consolidado da rede para decisões rápidas e baseadas em evidências.",
              en: "Consolidated network monitoring for fast and evidence-based decisions."
            }}
            icon={Globe}
            iconBg="bg-teal-50"
            iconColor="text-teal-600"
            barColor="bg-[#005a70]"
            lang={lang}
            positionClass="xl:left-[-250px] 2xl:left-[-290px] top-[750px]"
            metricTag="Macro"
            aiInsight={{ pt: "Consolidação de evidências concluída", en: "Evidence consolidation complete" }}
          />
          
          {/* CENTRAL CORE BLOCK (Catálogo Completo) */}
          <div className="space-y-12 relative z-10 w-full">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              {t[lang].fullCatalog && (
                <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest block">{t[lang].fullCatalog}</span>
              )}
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-none font-sans">
                {t[lang].suiteTitle}
              </h2>
              <p className="text-sm text-slate-500 font-semibold leading-relaxed">
                {t[lang].suiteDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
              
              {/* Box 1: Teste Neurodivergente */}
              <div className="bg-white border border-slate-200/50 rounded-3xl p-7 hover:shadow-xl hover:border-slate-300/80 transition-all text-left flex flex-col justify-between group relative overflow-hidden">
                {/* Integrated light colored top strip header portion */}
                <div className="absolute top-0 inset-x-0 h-2 bg-purple-500/30"></div>
                
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100/60 flex items-center justify-center shadow-xs">
                      <Brain className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-purple-500 uppercase tracking-widest leading-none block mb-0.5">{t[lang].card1Category}</span>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{lang === 'pt' ? 'Teste Neurodivergente' : 'Neurodivergent Test'}</h4>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {lang === 'pt' 
                      ? 'Um sistema científico e structured para auxiliar psicopedagogos, coordenadores e professores no rastreamento de necessidades de aprendizagem. Avalia em detalhes funções como foco de atenção, velocidade de leitura, compreensão espacial e traços de comportamento.'
                      : 'A scientific and structured system to assist psychopedagogists, coordinators, and teachers in tracking learning needs. Evaluates in detail functions such as focus of attention, reading speed, spatial understanding, and behavior traits.'
                    }
                  </p>
                  
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Análise de eixos de processamento auditivo e sensorial' : 'Analysis of auditory and sensory processing axes'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-purple-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Plano de Ensino Individualizado (PEI) gerado por IA' : 'Individualized Education Plan (IEP) generated by AI'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">{t[lang].card1Footer}</span>
                  
                  {/* Outlined button that fills on hover */}
                  <button 
                    onClick={() => onEnterApp('neurodivergent')}
                    className="text-purple-600 border border-purple-200 bg-transparent hover:bg-purple-600 hover:text-white hover:border-purple-600 rounded-xl px-5 py-2.5 text-xs font-black cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <span>{t[lang].verDetalhes}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Box 2: PIPA Voice AI • Fluência Leitora */}
              <div className="bg-white border border-slate-200/50 rounded-3xl p-7 hover:shadow-xl hover:border-slate-300/80 transition-all text-left flex flex-col justify-between group relative overflow-hidden">
                {/* Integrated light colored top strip header portion */}
                <div className="absolute top-0 inset-x-0 h-2 bg-blue-500/30"></div>
                
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100/60 flex items-center justify-center shadow-xs">
                      <Mic className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest leading-none block mb-0.5">{t[lang].card2Category}</span>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{lang === 'pt' ? 'PIPA Voice AI • Fluência Leitora' : 'PIPA Voice AI • Reading Fluency'}</h4>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {lang === 'pt'
                      ? 'A ferramenta definitiva para o acompanhamento sistemático de alfabetização e fluência leitora. Através do áudio captado, nossa IA mapeia instantaneamente a velocidade (WCPM - palavras corretas lidas por minuto) e acurácia de leitura, permitindo testes rápidos de turmas inteiras.'
                      : 'The ultimate tool for systematic monitoring of literacy and reading fluency. Through the captured audio, our AI instantly maps reading speed (WCPM - words correct per minute) and reading accuracy, allowing quick testing of whole classrooms.'
                    }
                  </p>
                  
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Análise fonética inteligente com detecção de gagueira/hesitação' : 'Intelligent phonetic analysis with stuttering/hesitation detection'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Contador de erros integrado com acompanhamento do docente' : 'Integrated error counter with teacher tracking'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">{t[lang].card2Footer}</span>
                  
                  {/* Outlined button that fills on hover */}
                  <button 
                    onClick={() => onEnterApp('reading')}
                    className="text-blue-600 border border-blue-200 bg-transparent hover:bg-blue-600 hover:text-white hover:border-blue-600 rounded-xl px-5 py-2.5 text-xs font-black cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <span>{t[lang].verDetalhes}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Box 3: Fluência em Matemática */}
              <div className="bg-white border border-slate-200/50 rounded-3xl p-7 hover:shadow-xl hover:border-slate-300/80 transition-all text-left flex flex-col justify-between group relative overflow-hidden">
                {/* Integrated light colored top strip header portion */}
                <div className="absolute top-0 inset-x-0 h-2 bg-emerald-500/30"></div>
                
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100/60 flex items-center justify-center shadow-xs">
                      <Calculator className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-emerald-500 uppercase tracking-widest leading-none block mb-0.5">{t[lang].card3Category}</span>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{lang === 'pt' ? 'Fluência em Matemática' : 'Math Fluency'}</h4>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {lang === 'pt'
                      ? 'Desenvolva e avalie a agilidade matemática dos estudantes. Através de trilhas dinâmicas com tempo monitorado, os alunos constroem as bases da aritmética, cálculo rápido e resolução de operações de maneira divertida e recompensadora, sinalizando falhas de aprendizagem de base.'
                      : 'Develop and evaluate student mathematical agility. Through dynamic trails with monitored time, students build the foundations of arithmetic, quick calculation, and operations resolution in a fun and rewarding way, signaling foundational learning gaps.'
                    }
                  </p>
                  
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Detecção de bloqueios na transição do cálculo mental' : 'Detection of blocks in the transition of mental calculation'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Análise instantânea de proficiência por competência da BNCC' : 'Instant analysis of proficiency per BNCC standard'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">{t[lang].card3Footer}</span>
                  
                  {/* Outlined button that fills on hover */}
                  <button 
                    onClick={() => onEnterApp('math')}
                    className="text-emerald-600 border border-emerald-200 bg-transparent hover:bg-emerald-600 hover:text-white hover:border-emerald-600 rounded-xl px-5 py-2.5 text-xs font-black cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <span>{t[lang].verDetalhes}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Box 4: Fluência Bilíngue */}
              <div className="bg-white border border-slate-200/50 rounded-3xl p-7 hover:shadow-xl hover:border-slate-300/80 transition-all text-left flex flex-col justify-between group relative overflow-hidden">
                {/* Integrated light colored top strip header portion */}
                <div className="absolute top-0 inset-x-0 h-2 bg-amber-500/30"></div>
                
                <div className="space-y-5">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100/60 flex items-center justify-center shadow-xs">
                      <Globe className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest leading-none block mb-0.5">{t[lang].card4Category}</span>
                      <h4 className="text-lg font-black text-slate-900 leading-tight">{lang === 'pt' ? 'Fluência Bilíngue' : 'Bilingual Fluency'}</h4>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-600 leading-relaxed font-semibold">
                    {lang === 'pt'
                      ? 'Projetado para programas escolares bilíngues, este módulo oferece conversas e interações de voz em múltiplos idiomas. O assistente inteligente avalia a pronúncia, o vocabulário utilizado e a compreensão oral sob parâmetros do Quadro Europeu Comum (CEFR).'
                      : 'Designed for bilingual school programs, this module offers conversations and voice interactions in multiple languages. The intelligent assistant evaluates pronunciation, vocabulary used, and oral comprehension under CEFR parameters.'
                    }
                  </p>
                  
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Diálogos contextuais simulando situações cotidianas reais' : 'Contextual dialogues simulating real daily situations'}</span>
                    </div>
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-700">
                      <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0"></span>
                      <span>{lang === 'pt' ? 'Métricas precisas de pronúncia fonema a fonema' : 'Accurate pronunciation metrics phoneme by phoneme'}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-100 mt-6 flex justify-between items-center">
                  <span className="text-xs font-bold text-slate-400">{t[lang].card4Footer}</span>
                  
                  {/* Outlined button that fills on hover */}
                  <button 
                    onClick={() => onEnterApp('bilingual')}
                    className="text-amber-600 border border-amber-200 bg-transparent hover:bg-amber-600 hover:text-white hover:border-amber-600 rounded-xl px-5 py-2.5 text-xs font-black cursor-pointer transition-all flex items-center gap-1.5"
                  >
                    <span>{t[lang].verDetalhes}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US - VALUE PROPOSITIONS */}
      <section className="py-20 px-4 md:px-8 lg:px-12 xl:px-16 w-full text-center space-y-16 bg-white relative overflow-hidden">
        
        {/* TEXTOS INSTITUCIONAIS CENTRALIZADOS NO TOPO (Como em Educação Especial & IA) */}
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <span className="text-[11px] font-black text-blue-600 uppercase tracking-widest block">
            {t[lang].differentPreTitle}
          </span>
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 leading-tight tracking-tight">
            {t[lang].differentTitle}
          </h3>
          <p className="text-sm md:text-base text-slate-500 font-semibold leading-relaxed max-w-3xl mx-auto">
            {t[lang].differentDesc}
          </p>
          <div className="pt-2">
            <button
              onClick={() => onEnterApp()}
              className="bg-[#08142e] hover:bg-slate-800 text-white rounded-xl py-3.5 px-8 font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
            >
              {t[lang].differentBtn}
            </button>
          </div>
        </div>

        {/* PAINEL AMPLIADO EM FORMATO DE CRUZ OCUPANDO AS LATERAIS DA PÁGINA */}
        <div className="w-full max-w-[1536px] xl:max-w-[1680px] mx-auto relative p-6 sm:p-10 md:p-14 rounded-[40px] bg-slate-50/30 border border-slate-100 shadow-xs overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/3 via-blue-500/3 to-indigo-500/3 rounded-[40px] blur-3xl -z-10"></div>
          
          {/* Grid de 3 colunas para o formato perfeito de Cruz */}
          <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-cols-[1.1fr_2.2fr_1.1fr] xl:grid-cols-[1fr_880px_1fr] 2xl:grid-cols-[1fr_1020px_1fr] gap-6 relative z-10 items-center justify-items-center">
              
            {/* 1. Spacer superior esquerdo */}
            <div className="hidden lg:block order-1"></div>

            {/* 2. Segurança de Dados • LGPD (Topo Centro) */}
            <div className="order-2 lg:order-2 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 hover:shadow-md transition-shadow flex items-start gap-4 w-full max-w-md justify-self-center">
              <div className="relative w-12 h-12 shrink-0 transform rotate-6 hover:rotate-0 transition-all duration-300">
                <div className="absolute inset-0 bg-blue-800/10 rounded-xl translate-y-1.5 translate-x-1 blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-blue-600 to-indigo-800 rounded-xl border border-blue-400/30 flex items-center justify-center shadow-lg">
                  <Shield className="w-6 h-6 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="space-y-1 text-left">
                <h5 className="font-extrabold text-sm text-slate-900 leading-tight">
                  {t[lang].differentCard1Title}
                </h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                  {t[lang].differentCard1Desc}
                </p>
              </div>
            </div>

            {/* 3. Spacer superior direito */}
            <div className="hidden lg:block order-3"></div>

            {/* 4. Relatórios de Alta Resolução (Centro Esquerda) */}
            <div className="order-3 lg:order-4 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 hover:shadow-md transition-shadow flex items-start gap-4 w-full justify-center max-w-md justify-self-center lg:justify-self-end">
              <div className="relative w-12 h-12 shrink-0 transform rotate-12 hover:rotate-0 transition-all duration-300">
                <div className="absolute inset-0 bg-emerald-800/10 rounded-xl translate-y-1.5 translate-x-1 blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-400 via-teal-500 to-emerald-600 rounded-xl border border-emerald-300/30 flex items-center justify-center shadow-lg">
                  <LineChart className="w-6 h-6 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="space-y-1 text-left">
                <h5 className="font-extrabold text-sm text-slate-900 leading-tight">
                  {t[lang].differentCard3Title}
                </h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                  {t[lang].differentCard3Desc}
                </p>
              </div>
            </div>

            {/* 5. QUADRO DESLIZANTE CENTRAL SUPER EXPANDIDO (Centro Centro) */}
            <div className="order-4 lg:order-5 w-full h-72 sm:h-[380px] md:h-[480px] lg:h-[520px] xl:h-[600px] 2xl:h-[680px] rounded-3xl border border-slate-200 bg-white relative overflow-hidden flex items-center justify-center shadow-lg group">
              {/* Botão Anterior */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCompromiseIndex(prev => (prev - 1 + compromiseImages.length) % compromiseImages.length);
                }}
                className="absolute left-4 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 dark:bg-slate-900/85 hover:bg-white text-slate-800 dark:text-slate-100 flex items-center justify-center shadow-lg border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Botão Próximo */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setCompromiseIndex(prev => (prev + 1) % compromiseImages.length);
                }}
                className="absolute right-4 z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 dark:bg-slate-900/85 hover:bg-white text-slate-800 dark:text-slate-100 flex items-center justify-center shadow-lg border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer opacity-0 group-hover:opacity-100 focus:opacity-100"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              <div 
                className="flex w-full h-full transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${compromiseIndex * 100}%)` }}
              >
                {compromiseImages.map((imgSrc, i) => (
                  <div 
                    key={i} 
                    className="min-w-full h-full flex items-center justify-center bg-slate-50/40 p-5 sm:p-8"
                  >
                    <img 
                      src={imgSrc} 
                      alt={`Relatório ${i + 1}`} 
                      className="w-full h-full object-contain rounded-2xl shadow-sm border border-slate-100 bg-white"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                ))}
              </div>

              {/* Indicadores / Dots */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex gap-1.5 bg-slate-900/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                {compromiseImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setCompromiseIndex(i);
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      i === compromiseIndex 
                        ? 'bg-blue-400 w-4 shadow-[0_0_8px_rgba(96,165,250,0.6)]' 
                        : 'bg-white/50 hover:bg-white/80'
                    }`}
                    aria-label={`Ir para slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* 6. Apoio à Coordenação (Centro Direita) */}
            <div className="order-5 lg:order-6 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 hover:shadow-md transition-shadow flex items-start gap-4 w-full justify-center max-w-md justify-self-center lg:justify-self-start">
              <div className="relative w-12 h-12 shrink-0 transform -rotate-12 hover:rotate-0 transition-all duration-300">
                <div className="absolute inset-0 bg-amber-800/10 rounded-xl translate-y-1.5 translate-x-1 blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-orange-500 to-amber-600 rounded-xl border border-amber-300/30 flex items-center justify-center shadow-lg">
                  <FolderOpen className="w-5 h-5 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="space-y-1 text-left">
                <h5 className="font-extrabold text-sm text-slate-900 leading-tight">
                  {t[lang].differentCard4Title}
                </h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                  {t[lang].differentCard4Desc}
                </p>
              </div>
            </div>

            {/* 7. Spacer inferior esquerdo */}
            <div className="hidden lg:block order-7"></div>

            {/* 8. Decisões Rápidas (Base Centro) */}
            <div className="order-6 lg:order-8 bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-3 hover:shadow-md transition-shadow flex items-start gap-4 w-full max-w-md justify-self-center">
              <div className="relative w-12 h-12 shrink-0 transform -rotate-6 hover:rotate-0 transition-all duration-300">
                <div className="absolute inset-0 bg-purple-800/10 rounded-xl translate-y-1.5 translate-x-1 blur-[1px]"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500 via-purple-600 to-indigo-700 rounded-xl border border-purple-400/30 flex items-center justify-center shadow-lg">
                  <Gauge className="w-6 h-6 text-white drop-shadow-md" />
                </div>
              </div>
              <div className="space-y-1 text-left">
                <h5 className="font-extrabold text-sm text-slate-900 leading-tight">
                  {t[lang].differentCard2Title}
                </h5>
                <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                  {t[lang].differentCard2Desc}
                </p>
              </div>
            </div>

            {/* 9. Spacer inferior direito */}
            <div className="hidden lg:block order-9"></div>

          </div>
        </div>

        {/* BRANDS / SEALS SECTIONS IN TOTAL COMPLIANCE */}
        <div className="mt-12 pt-8 border-t border-slate-100/60 w-full text-center space-y-4">
          <p className="text-xs sm:text-sm font-bold text-slate-500 tracking-wide select-none">
            {lang === 'pt' 
              ? 'Plataforma em total conformidade com a BNCC e diretrizes do MEC' 
              : 'Platform in full compliance with BNCC and MEC guidelines'}
          </p>
          <div className="flex flex-wrap justify-center items-center gap-5 mt-4 select-none pb-2">
            {/* Seal 1 */}
            <div className="flex items-center gap-3 bg-white/85 border border-slate-100 shadow-xs rounded-xl px-4 py-2 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
              <img src="/lgpd.png" alt="LGPD Certified" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
              <span className="text-xs font-bold text-slate-700 tracking-wider uppercase">LGPD Certified</span>
            </div>
            {/* Seal 2 */}
            <div className="flex items-center gap-3 bg-white/85 border border-slate-100 shadow-xs rounded-xl px-4 py-2 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
              <img src="/mec.png" alt="MEC Logo" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
              <span className="text-sm font-semibold text-slate-700">
                {lang === 'pt' ? 'MEC - Ministério da Educação' : 'MEC - Ministry of Education'}
              </span>
            </div>
            {/* Seal 3 */}
            <div className="flex items-center gap-3 bg-white/85 border border-slate-100 shadow-xs rounded-xl px-4 py-2 hover:shadow-md hover:scale-[1.02] transition-all duration-300">
              <img src="/bncc.png" alt="BNCC Logo" className="h-8 w-auto object-contain" referrerPolicy="no-referrer" />
              <span className="text-sm font-semibold text-slate-700">
                {lang === 'pt' ? 'Produtos alinhados à BNCC' : 'Products aligned to BNCC'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONTACT INQUIRY CONVERTING PANEL (SOPHISTICATED DEEP RADIAL GRADIENT & GLASSMORPHISM) */}
      <section id="formulario-contato" className="bg-[#030a1c] bg-[radial-gradient(circle_at_center,_#0b1d44_0%,_#06112a_60%,_#020614_100%)] text-white py-12 md:py-16 px-6 lg:px-12 w-full relative overflow-hidden">
        
        {/* Glow particles */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-10 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[110px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/3 w-[250px] h-[250px] bg-purple-500/5 rounded-full blur-[80px] pointer-events-none"></div>

        {/* CONNECTIVITY LINES / MOLECULAR DESIGN SCHEMATICS */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 opacity-30">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 800" preserveAspectRatio="none">
            {/* Main connecting cable flow */}
            <path 
              d="M 150 180 C 350 80, 500 280, 750 160 C 1000 40, 1150 250, 1350 200" 
              fill="none" 
              stroke="url(#schematic-gradient-1)" 
              strokeWidth="2" 
              opacity="0.6" 
            />
            <path 
              d="M 120 220 C 300 350, 600 120, 850 280 C 1100 440, 1200 100, 1380 150" 
              fill="none" 
              stroke="url(#schematic-gradient-2)" 
              strokeWidth="1" 
              strokeDasharray="6 6" 
              opacity="0.4" 
            />

            {/* Micro nodes along the paths */}
            <circle cx="350" cy="140" r="4" fill="#00df89" className="animate-ping" style={{ animationDuration: '4s' }} />
            <circle cx="350" cy="140" r="3.5" fill="#00df89" />
            <circle cx="750" cy="160" r="5" fill="#3b82f6" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="750" cy="160" r="4" fill="#00c0f9" />
            <circle cx="1150" cy="205" r="4.5" fill="#8b5cf6" className="animate-ping" style={{ animationDuration: '5s' }} />
            <circle cx="1150" cy="205" r="3.5" fill="#8b5cf6" />
            <circle cx="530" cy="225" r="3" fill="#00df89" opacity="0.7" />
            <circle cx="980" cy="180" r="3" fill="#3b82f6" opacity="0.6" />

            {/* Definitions */}
            <defs>
              <linearGradient id="schematic-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00df89" />
                <stop offset="40%" stopColor="#00abec" />
                <stop offset="75%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
              <linearGradient id="schematic-gradient-2" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.1" />
                <stop offset="50%" stopColor="#00df89" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 text-left">
          
          {/* LEFT SIDE: Partner Info & Copywriting */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Reconstructed Altbit Logo in transparent glowing vector SVG */}
            <div className="space-y-1.5">
              <span className="text-[10px] sm:text-[11px] font-black text-slate-400 uppercase tracking-[0.25em] block leading-none select-none">
                {t[lang].partner}
              </span>
              
              <div className="relative flex flex-col items-start leading-none">
                {/* Glow behind the logo */}
                <div className="absolute -left-6 -top-6 w-32 h-32 bg-emerald-500/15 blur-2xl rounded-full opacity-80 pointer-events-none"></div>
                <div className="absolute left-20 -top-4 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full opacity-60 pointer-events-none"></div>

                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 110" className="h-16 sm:h-20 w-auto drop-shadow-[0_4px_15px_rgba(0,192,249,0.2)] select-none">
                  <defs>
                    <linearGradient id="logo-blue-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00c0f9" />
                      <stop offset="100%" stopColor="#008ecc" />
                    </linearGradient>
                    <linearGradient id="logo-green-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00df89" />
                      <stop offset="100%" stopColor="#009c5a" />
                    </linearGradient>
                    
                    {/* Gooey Filter to merge circles into an organic metaball/blob */}
                    <filter id="gooey-logo" colorInterpolationFilters="sRGB">
                      <feGaussianBlur in="SourceGraphic" stdDeviation="5.5" result="blur" />
                      <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="goo" />
                      <feBlend in="SourceGraphic" in2="goo" />
                    </filter>
                  </defs>

                  {/* Green organic blob group (rendered behind the text) */}
                  <g filter="url(#gooey-logo)">
                    {/* Central body under 'bit' */}
                    <circle cx="172" cy="46" r="24" fill="url(#logo-green-grad)" />
                    {/* Protruding nodes to replicate the original molecular shape */}
                    <circle cx="146" cy="30" r="15" fill="url(#logo-green-grad)" />
                    <circle cx="204" cy="24" r="16" fill="url(#logo-green-grad)" />
                    <circle cx="212" cy="72" r="16" fill="url(#logo-green-grad)" />
                    <circle cx="178" cy="74" r="14" fill="url(#logo-green-grad)" />
                    <circle cx="220" cy="46" r="12" fill="url(#logo-green-grad)" />
                  </g>

                  {/* Separate floating green dots on the right */}
                  <circle cx="242" cy="42" r="6" fill="url(#logo-green-grad)" />
                  <circle cx="238" cy="58" r="4.5" fill="url(#logo-green-grad)" />

                  {/* The "Altbit" Text */}
                  <text x="18" y="58" fontFamily="'Inter', 'Segoe UI', system-ui, sans-serif" fontWeight="900" fontSize="44" letterSpacing="-1.5">
                    <tspan fill="url(#logo-blue-grad)">Alt</tspan>
                    <tspan fill="#ffffff">bit</tspan>
                  </text>
                  
                  {/* "Locação de Tecnologia" Text */}
                  <text x="20" y="86" fontFamily="'Inter', 'Segoe UI', system-ui, sans-serif" fontWeight="400" fontSize="12" letterSpacing="2" fill="#ffffff" opacity="0.9">
                    {lang === 'pt' ? 'Locação de Tecnologia' : 'Technology Leasing'}
                  </text>
                </svg>
              </div>
            </div>

            {/* Title Block with high-contrast text and dropshadows */}
            <div className="space-y-2.5">
              <span className="text-xs sm:text-sm font-black text-[#00c0f9] uppercase tracking-[0.2em] block leading-none select-none">
                {t[lang].contactPreTitle}
              </span>
              
              <h4 className="text-3xl sm:text-4xl lg:text-4.5xl font-black tracking-tight leading-[1.1] text-white">
                Solicite uma <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00c0f9] via-blue-400 to-purple-500 filter drop-shadow-[0_0_15px_rgba(0,192,249,0.35)] block my-0.5">
                  Demonstração
                </span>
                e Orçamento
              </h4>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium max-w-xl">
                {t[lang].contactDesc}
              </p>
            </div>
            
            {/* Elegant physical-looking cards for contact information */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 max-w-xl pt-1">
              {/* Licensing Card */}
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/8 rounded-xl p-3 hover:bg-white/[0.05] hover:border-white/12 transition-all duration-300 group shadow-md">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 shadow-inner group-hover:bg-blue-500/15 group-hover:scale-105 transition-all">
                  <User className="w-5 h-5 text-[#00c0f9]" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t[lang].licensingLabel}</p>
                  <p className="text-xs font-semibold text-slate-200 leading-none">{t[lang].licensingSub}</p>
                </div>
              </div>
              
              {/* Contact Email Card */}
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/8 rounded-xl p-3 hover:bg-white/[0.05] hover:border-white/12 transition-all duration-300 group shadow-md">
                <div className="w-9 h-9 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 shadow-inner group-hover:bg-blue-500/15 group-hover:scale-105 transition-all">
                  <Mail className="w-5 h-5 text-[#00c0f9]" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{t[lang].emailLabel}</p>
                  <p className="text-xs font-bold text-slate-100 leading-none selection:bg-blue-800">educacional@altbit.com.br</p>
                </div>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: Gorgeous Glassmorphism Lead Form */}
          <div className="lg:col-span-6 relative">
            {/* Ambient colorful backdrop glows behind card */}
            <div className="absolute -inset-2 bg-gradient-to-r from-blue-500/15 via-indigo-500/20 to-purple-500/15 rounded-[28px] blur-2xl opacity-80 pointer-events-none -z-10"></div>
            <div className="absolute -top-10 -right-10 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10"></div>
            
            <div className="bg-[#0a1631]/45 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-7 text-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden">
              
              {/* Top ambient dot decorative graphics inside the card */}
              <div className="absolute top-4 right-6 flex gap-1 pointer-events-none">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400/20"></div>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/20 animate-pulse"></div>
              </div>

              <form onSubmit={handleContactSubmit} className="space-y-4">
                {contactSuccess ? (
                  <div className="bg-emerald-950/40 backdrop-blur-md border border-emerald-500/30 rounded-2xl p-6 text-center space-y-3 animate-fade-in my-2 shadow-lg">
                    <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto shadow-inner mb-2">
                      <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                    </div>
                    <h5 className="font-extrabold text-base text-emerald-300 leading-tight tracking-tight flex items-center justify-center gap-1.5">
                      ✔ {lang === 'pt' ? 'Solicitação enviada com sucesso.' : 'Request sent successfully.'}
                    </h5>
                    <p className="text-xs text-slate-300 leading-relaxed font-semibold">
                      {lang === 'pt' ? 'Nossa equipe comercial entrará em contato em breve.' : 'Our sales team will get in touch shortly.'}
                    </p>
                    <button 
                      type="button"
                      onClick={() => setContactSuccess(false)}
                      className="mt-2 text-[10px] text-slate-400 hover:text-white font-bold underline cursor-pointer transition-colors"
                    >
                      {lang === 'pt' ? 'Enviar outra solicitação' : 'Send another request'}
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Form Header */}
                    <div className="flex items-center gap-3 pb-3 border-b border-white/10 mb-1">
                      <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0 shadow-[0_0_15px_rgba(59,130,246,0.15)]">
                        <svg className="w-5.5 h-5.5 text-blue-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                      </div>
                      <div className="text-left space-y-0.5">
                        <h5 className="font-extrabold text-white text-base tracking-tight leading-none">
                          {t[lang].contactCardTitle}
                        </h5>
                        <p className="text-[10px] text-slate-400 font-bold">
                          {t[lang].contactCardSub}
                        </p>
                      </div>
                    </div>
                    
                    {/* Name Input */}
                    <div className="space-y-1 text-left group">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                        {t[lang].nameLabel}
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-blue-400/80 absolute left-3 top-1/2 -translate-y-1/2 group-focus-within:text-blue-400 transition-colors" />
                        <input
                          required
                          disabled={isSubmitting}
                          type="text"
                          placeholder={lang === 'pt' ? 'Ex: Ana Souza' : 'e.g. Jane Doe'}
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          className="w-full bg-[#07112a]/50 border border-white/10 rounded-xl pl-9 pr-9 py-2 text-xs font-semibold text-white outline-none focus:border-blue-500 focus:bg-[#07112a]/80 transition-all shadow-inner focus:shadow-[0_0_15px_rgba(59,130,246,0.15)] disabled:opacity-50"
                        />
                        {contactName.trim().length > 2 && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 absolute right-3 top-1/2 -translate-y-1/2 animate-fade-in" />
                        )}
                      </div>
                    </div>
 
                    {/* Email and School row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Email Input */}
                      <div className="space-y-1 text-left group">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                          {t[lang].emailInputLabel}
                        </label>
                        <div className="relative">
                          <input
                            required
                            disabled={isSubmitting}
                            type="email"
                            placeholder={lang === 'pt' ? 'Ex: ana@escola.com' : 'e.g. jane@school.com'}
                            value={contactEmail}
                            onChange={(e) => setContactEmail(e.target.value)}
                            className="w-full bg-[#07112a]/50 border border-white/10 rounded-xl px-3 pr-9 py-2 text-xs font-semibold text-white outline-none focus:border-blue-500 focus:bg-[#07112a]/80 transition-all shadow-inner focus:shadow-[0_0_15px_rgba(59,130,246,0.15)] disabled:opacity-50"
                          />
                          {contactEmail.trim().includes('@') && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 absolute right-3 top-1/2 -translate-y-1/2 animate-fade-in" />
                          )}
                        </div>
                      </div>
                      
                      {/* School / City Input */}
                      <div className="space-y-1 text-left group">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                          {t[lang].schoolLabel}
                        </label>
                        <div className="relative">
                          <input
                            required
                            disabled={isSubmitting}
                            type="text"
                            placeholder={lang === 'pt' ? 'Ex: Colégio Sol • SP' : 'e.g. Sunshine College • NY'}
                            value={contactSchool}
                            onChange={(e) => setContactSchool(e.target.value)}
                            className="w-full bg-[#07112a]/50 border border-white/10 rounded-xl px-3 pr-9 py-2 text-xs font-semibold text-white outline-none focus:border-blue-500 focus:bg-[#07112a]/80 transition-all shadow-inner focus:shadow-[0_0_15px_rgba(59,130,246,0.15)] disabled:opacity-50"
                          />
                          {contactSchool.trim().length > 3 && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 absolute right-3 top-1/2 -translate-y-1/2 animate-fade-in" />
                          )}
                        </div>
                      </div>
                    </div>
 
                    {/* Message Area */}
                    <div className="space-y-1 text-left group">
                      <label className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                        {t[lang].messageLabel}
                      </label>
                      <textarea
                        disabled={isSubmitting}
                        rows={2}
                        placeholder={lang === 'pt' ? 'Quero saber mais sobre os planos e licenciamentos...' : 'I would like to learn more about licensing and plans...'}
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        className="w-full bg-[#07112a]/50 border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white outline-none focus:border-blue-500 focus:bg-[#07112a]/80 transition-all shadow-inner focus:shadow-[0_0_15px_rgba(59,130,246,0.15)] resize-none disabled:opacity-50"
                      />
                    </div>
 
                    {/* Friendly Error Notice */}
                    {submitError && (
                      <div className="p-3.5 rounded-xl bg-red-950/40 border border-red-500/35 text-red-200 text-xs font-semibold leading-relaxed text-left animate-fade-in my-1.5">
                        {submitError}
                      </div>
                    )}

                    {/* Sophisticated dual-line Submit button with gradient animation */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white py-2.5 px-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-300 shadow-[0_4px_15px_rgba(79,70,229,0.25)] hover:shadow-[0_4px_20px_rgba(79,70,229,0.45)] cursor-pointer hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed disabled:scale-100 disabled:hover:from-blue-600 disabled:hover:to-purple-600"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-5 h-5 shrink-0 text-white animate-spin" />
                      ) : (
                        <Calendar className="w-5 h-5 shrink-0 text-white animate-pulse" />
                      )}
                      <div className="text-left leading-tight">
                        <span className="block text-xs font-extrabold uppercase tracking-wider">
                          {isSubmitting 
                            ? (lang === 'pt' ? 'Enviando solicitação...' : 'Sending request...') 
                            : t[lang].sendBtn}
                        </span>
                        <span className="block text-[9.5px] text-white/70 font-semibold mt-0.5">
                          {isSubmitting 
                            ? (lang === 'pt' ? 'Processando dados...' : 'Processing data...') 
                            : (lang === 'pt' ? 'Nossa equipe entrará em contato' : 'Our team will get in touch')}
                        </span>
                      </div>
                    </button>
                    
                    {/* Security Lock Notice */}
                    <div className="pt-1.5">
                      <span className="text-[10px] text-slate-400 font-semibold flex items-center justify-center gap-1.5 select-none">
                        <Lock className="w-3 h-3 text-slate-400" />
                        {lang === 'pt' ? 'Seus dados estão protegidos.' : 'Your data is protected.'}
                      </span>
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* 6. REFINED CENTERED FOOTER */}
      <footer className="w-full bg-[#020614] text-slate-400 py-10 px-6 lg:px-12 border-t border-slate-900/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div className="space-y-1">
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-300">
              {t[lang].developedBy}
            </p>
            <p className="text-[9.5px] font-bold text-slate-500 uppercase tracking-wider">
              © 2026 LEXIUM & Altbit. {lang === 'pt' ? 'Todos os direitos reservados.' : 'All rights reserved.'}
            </p>
          </div>
          
          {/* Secondary links */}
          <div className="flex items-center gap-6 text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">
            <a href="#privacy" className="hover:text-blue-400 transition-colors">{t[lang].privacyPolicy}</a>
            <span className="text-slate-700 select-none">•</span>
            <a href="#terms" className="hover:text-blue-400 transition-colors">{t[lang].termsOfUse}</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
