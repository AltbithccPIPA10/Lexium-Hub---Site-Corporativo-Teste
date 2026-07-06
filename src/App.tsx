import React, { useState, useEffect, useRef } from 'react';
import { Student, ClassGroup, Assessment, Application } from './types';
import Sidebar from './components/Sidebar';
import AppCard from './components/AppCard';
import NeurodivergenteSimulator from './components/NeurodivergenteSimulator';
import FluenciaLeitoraSimulator from './components/FluenciaLeitoraSimulator';
import FluenciaMatematicaSimulator from './components/FluenciaMatematicaSimulator';
import FluenciaBilingueSimulator from './components/FluenciaBilingueSimulator';
import RelatoriosView from './components/RelatoriosView';
import AlunosView from './components/AlunosView';
import LoginModal from './components/LoginModal';
import SimuladoInteligenteModal from './components/SimuladoInteligenteModal';
import LandingPage from './components/LandingPage';
import { APPLICATIONS, INITIAL_CLASSES, INITIAL_STUDENTS, INITIAL_ASSESSMENTS } from './data';
import { 
  ArrowRight, Sparkles, Bell, Search, Bot, Send, X, 
  MessageSquare, Brain, Target, Shield, BookOpen, Layers, Zap, Landmark,
  Cpu, TrendingUp, LineChart, Award, BookMarked, Rocket, Lock, Cloud
} from 'lucide-react';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
}

export default function App() {
  const [viewMode, setViewMode] = useState<'landing' | 'app'>('landing');
  const [currentTab, setCurrentTab] = useState('inicio');
  const [activeAppId, setActiveAppId] = useState<string | null>(null);

  // States
  const [students, setStudents] = useState<Student[]>([]);
  const [classes, setClasses] = useState<ClassGroup[]>([]);
  const [assessments, setAssessments] = useState<Assessment[]>([]);

  // Auth States
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(null);

  // Search input state on header
  const [headerSearch, setHeaderSearch] = useState('');

  // AI Assistant Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isSimuladoModalOpen, setIsSimuladoModalOpen] = useState(false);
  const [activeSimuladoTab, setActiveSimuladoTab] = useState<'desempenho' | 'habilidades' | 'analise' | 'nucleo'>('desempenho');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { sender: 'ai', text: 'Olá! Sou o Assistente Lexium IA. Posso te dar ideias de adaptações curriculares, orientações de atendimento especializado (AEE) ou dicas pedagógicas para seus alunos baseados em evidências. Como posso te auxiliar hoje?' }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Special login states for specific modules
  const [specialLoginOpen, setSpecialLoginOpen] = useState(false);
  const [specialLoginType, setSpecialLoginType] = useState<'reading' | 'math' | 'saresp_saeb' | 'bilingual' | null>(null);
  const [specialUsername, setSpecialUsername] = useState('');
  const [specialPassword, setSpecialPassword] = useState('');
  const [specialLoginError, setSpecialLoginError] = useState('');

  const SPECIAL_APPS = {
    reading: {
      title: 'Lira Voice Ai',
      expectedUser: 'LiraVoiceAi',
      expectedPass: 'Lira@123',
      targetUrl: 'https://lexium-voice-ai-2026-t-1.vercel.app/',
      description: 'Fluência Leitora'
    },
    bilingual: {
      title: 'Lexium Fluência Bilíngue',
      expectedUser: 'LiraVoiceAi',
      expectedPass: 'Lira@123',
      targetUrl: 'https://ais-pre-2ljmb3ab2pwg6hgjeafqg2-600245796289.us-east1.run.app/',
      description: 'Fluência Bilíngue'
    },
    math: {
      title: 'LEX Math AI Portal',
      expectedUser: 'LexMathAi',
      expectedPass: 'Lex@Math',
      targetUrl: 'https://lexium-math-lex-hub-2026-v-1.vercel.app/',
      description: 'Fluência em Matemática'
    },
    saresp_saeb: {
      title: 'PRUVO SARESP & SAEB Portal',
      expectedUser: 'PruvoSareB',
      expectedPass: 'PruvoSarEB',
      targetUrl: 'https://lexium-pruvo-v-1.vercel.app/',
      description: 'Aba Pruvo SARESP & SAEB'
    }
  };

  const handleOpenSpecialApp = (type: 'reading' | 'math' | 'saresp_saeb' | 'bilingual') => {
    setSpecialLoginType(type);
    setSpecialUsername('');
    setSpecialPassword('');
    setSpecialLoginError('');
    setSpecialLoginOpen(true);
  };

  const handleSpecialLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!specialLoginType) return;
    
    const appDetails = SPECIAL_APPS[specialLoginType];
    if (specialUsername.trim() === appDetails.expectedUser && specialPassword.trim() === appDetails.expectedPass) {
      window.open(appDetails.targetUrl, '_blank', 'noopener,noreferrer');
      setSpecialLoginOpen(false);
      setSpecialUsername('');
      setSpecialPassword('');
      setSpecialLoginError('');
    } else {
      setSpecialLoginError('Usuário ou senha incorretos para este portal.');
    }
  };

  // Load from localStorage on startup
  useEffect(() => {
    const localStudents = localStorage.getItem('lexium_students');
    const localClasses = localStorage.getItem('lexium_classes');
    const localAssessments = localStorage.getItem('lexium_assessments');
    const localUser = localStorage.getItem('lexium_user');

    if (localStudents) setStudents(JSON.parse(localStudents));
    else {
      setStudents(INITIAL_STUDENTS);
      localStorage.setItem('lexium_students', JSON.stringify(INITIAL_STUDENTS));
    }

    if (localClasses) setClasses(JSON.parse(localClasses));
    else {
      setClasses(INITIAL_CLASSES);
      localStorage.setItem('lexium_classes', JSON.stringify(INITIAL_CLASSES));
    }

    if (localAssessments) setAssessments(JSON.parse(localAssessments));
    else {
      setAssessments(INITIAL_ASSESSMENTS);
      localStorage.setItem('lexium_assessments', JSON.stringify(INITIAL_ASSESSMENTS));
    }

    if (localUser) setCurrentUser(JSON.parse(localUser));
  }, []);

  // Update autoscroll for chat assistant
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isTyping]);

  // Handler events
  const handleAddStudent = (student: Student) => {
    const updated = [student, ...students];
    setStudents(updated);
    localStorage.setItem('lexium_students', JSON.stringify(updated));
  };

  const handleDeleteStudent = (id: string) => {
    if (window.confirm('Tem certeza que deseja remover este estudante e suas avaliações correspondentes?')) {
      const updatedStudents = students.filter(s => s.id !== id);
      setStudents(updatedStudents);
      localStorage.setItem('lexium_students', JSON.stringify(updatedStudents));

      const updatedAssessments = assessments.filter(a => a.studentId !== id);
      setAssessments(updatedAssessments);
      localStorage.setItem('lexium_assessments', JSON.stringify(updatedAssessments));
    }
  };

  const handleAddClass = (cls: ClassGroup) => {
    const updated = [cls, ...classes];
    setClasses(updated);
    localStorage.setItem('lexium_classes', JSON.stringify(updated));
  };

  const handleSaveAssessment = (assessment: Assessment) => {
    const updated = [assessment, ...assessments];
    setAssessments(updated);
    localStorage.setItem('lexium_assessments', JSON.stringify(updated));
    setCurrentTab('relatorios'); // Navigate to history immediately
  };

  const handleDeleteAssessment = (id: string) => {
    if (window.confirm('Excluir este relatório do histórico permanentemente?')) {
      const updated = assessments.filter(a => a.id !== id);
      setAssessments(updated);
      localStorage.setItem('lexium_assessments', JSON.stringify(updated));
    }
  };

  const handleLoginSuccess = (name: string, email: string) => {
    const userObj = { name, email };
    setCurrentUser(userObj);
    localStorage.setItem('lexium_user', JSON.stringify(userObj));
    setIsLoginOpen(false);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('lexium_user');
  };

  const handleEnterApp = (targetAppId?: string) => {
    setViewMode('app');
    if (targetAppId) {
      handleOpenApp(targetAppId);
    }
  };

  const handleOpenApp = (appId: string) => {
    if (appId === 'reading') {
      handleOpenSpecialApp('reading');
      return;
    }
    if (appId === 'bilingual') {
      handleOpenSpecialApp('bilingual');
      return;
    }
    if (appId === 'math') {
      handleOpenSpecialApp('math');
      return;
    }
    const app = APPLICATIONS.find(a => a.id === appId);
    if (app && app.link) {
      window.open(app.link, '_blank', 'noopener,noreferrer');
      return;
    }
    setActiveAppId(appId);
    setCurrentTab('aplicativos');
  };

  // Chat message submission
  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMsg,
          history: chatMessages.slice(-6).map(m => ({
            role: m.sender === 'user' ? 'user' : 'model',
            parts: [{ text: m.text }]
          }))
        })
      });

      const data = await response.json();
      if (response.ok) {
        setChatMessages(prev => [...prev, { sender: 'ai', text: data.text }]);
      } else {
        // Fallback response with beautiful helpful advice
        setChatMessages(prev => [...prev, { 
          sender: 'ai', 
          text: `[Dica Pedagógica] Entendido. Para o desenvolvimento escolar de alunos neurodivergentes de TEA ou dislexia, adapte feedbacks imediatos com recursos de multi-estimulação e reduza o volume de escrita textual densa. (O servidor respondeu com um erro, certifique-se de preencher a chave GEMINI_API_KEY no painel do AI Studio para respostas profundas integradas): "${data.error || 'Serviço temporariamente offline'}"` 
        }]);
      }
    } catch (err) {
      setChatMessages(prev => [...prev, { 
        sender: 'ai', 
        text: 'Desculpe, meu canal de comunicação falhou neste instante. Ofereço essa estimativa: no plano pedagógico, tente segmentar tarefas em blocos de até 15 minutos de foco máximo.' 
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  // Compute stats metrics dynamically
  const uniqueEvaluated = new Set(assessments.map(a => a.studentId)).size;
  const averageAccuracy = assessments.length > 0
    ? Math.round(
        assessments.reduce((sum, ass) => {
          if (ass.appId === 'neurodivergent') return sum + (100 - ass.score); // sensibilidade reversa
          if (ass.appId === 'math' || ass.appId === 'bilingual' || ass.appId === 'reading') {
            return sum + (ass.details?.accuracy || 85);
          }
          return sum + 80;
        }, 0) / assessments.length
      )
    : 0;

  // Filter application list by header search
  const filteredAppsByHeader = headerSearch.trim()
    ? APPLICATIONS.filter(app => app.name.toLowerCase().includes(headerSearch.toLowerCase()) || app.description.toLowerCase().includes(headerSearch.toLowerCase()))
    : APPLICATIONS;

  if (viewMode === 'landing') {
    return <LandingPage onEnterApp={handleEnterApp} />;
  }

  return (
    <div className="min-h-screen flex font-sans bg-[#f8fbff] text-lexium-navy relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-lexium-blue/5 to-lexium-purple/4 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10vw] left-[15vw] w-[30vw] h-[30vw] rounded-full bg-gradient-to-tr from-lexium-cyan/4 to-transparent blur-[100px] pointer-events-none" />

      {/* Left Sidebar navigation */}
      <Sidebar
        currentTab={currentTab}
        onChangeTab={(tab) => {
          setCurrentTab(tab);
          if (tab !== 'aplicativos') {
            setActiveAppId(null);
          }
        }}
        onOpenLogin={() => setIsLoginOpen(true)}
        isLoggedIn={!!currentUser}
        username={currentUser?.name || ''}
        userEmail={currentUser?.email || ''}
        onLogout={handleLogout}
        onOpenAIChat={() => setIsChatOpen(true)}
        onBackToPortal={() => setViewMode('landing')}
      />

      {/* Main Content Area */}
      <div className="flex-1 ml-[290px] min-h-screen p-8 lg:p-10 pb-16 flex flex-col gap-6.5 relative z-10 overflow-x-hidden">
        
        {/* Topbar Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0 pb-5 border-b border-[#e2e8f0]">
          <div>
            <div className="flex items-center gap-1 bg-lexium-blue/8 px-2.5 py-1 rounded-full text-lexium-blue text-[9.5px] font-bold uppercase tracking-widest max-w-fit mb-2">
              <Sparkles className="w-3.5 h-3.5 text-lexium-blue fill-lexium-blue animate-pulse" />
              <span>LEXIUM HUB • INTELIGÊNCIA PEDAGÓGICA</span>
            </div>
            <h1 className="text-2.5xl lg:text-3xl font-extrabold tracking-tight text-lexium-navy flex items-center gap-2">
              {currentUser ? (
                <span>Bem-vinda de volta, <span className="text-transparent bg-clip-text bg-gradient-to-r from-lexium-blue to-lexium-purple">{currentUser.name.split(' ')[0]}</span></span>
              ) : (
                <span>Espaço do <span className="text-transparent bg-clip-text bg-gradient-to-r from-lexium-blue to-lexium-purple">Educador</span></span>
              )}
            </h1>
          </div>

          <div className="flex items-center gap-4 w-full md:w-auto self-end md:self-center justify-end">
            {/* Header Search Input */}
            <div className="relative w-full md:w-64">
              <Search className="w-4 h-4 text-lexium-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar recursos, cadernos..."
                value={headerSearch}
                onChange={(e) => setHeaderSearch(e.target.value)}
                className="w-full bg-white border border-[#edf2f7] rounded-xl pl-9 pr-3.5 py-2 text-xs font-semibold text-lexium-navy placeholder:text-lexium-muted outline-none hover:border-[#cbd5e1] focus:border-lexium-blue focus:ring-1 focus:ring-lexium-blue/15 transition-all text-[#08142e] shadow-sm"
              />
              {headerSearch && (
                <button onClick={() => setHeaderSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-lexium-muted hover:text-lexium-navy border-0 bg-transparent cursor-pointer">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Notification Bell Badge */}
            <div className="relative p-2.5 bg-white border border-[#edf2f7] rounded-xl shadow-sm hover:border-lexium-blue cursor-pointer transition-colors group">
              <Bell className="w-4.5 h-4.5 text-lexium-navy group-hover:text-lexium-blue transition-colors" />
              <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-[#ef4444] text-[9px] font-bold text-white flex items-center justify-center border-2 border-white">
                3
              </span>
            </div>

            {/* Micro login display state */}
            {currentUser ? (
              <div className="flex items-center gap-2.5 bg-white border border-[#edf2f7] p-1.5 pr-4 rounded-xl shadow-sm select-none">
                <div className="w-7 h-7 bg-[#cb3cff]/10 text-lexium-purple rounded-lg flex items-center justify-center text-xs font-black">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <div className="text-left hidden lg:block">
                  <p className="text-[10.5px] font-bold text-lexium-navy leading-none mb-0.5">{currentUser.name.split(' ')[0]}</p>
                  <p className="text-[9px] font-semibold text-lexium-green flex items-center gap-0.5 leading-none">
                    <span className="inline-block w-1 h-1 rounded-full bg-lexium-green"></span>
                    Educador
                  </p>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsLoginOpen(true)}
                className="bg-lexium-blue/5 hover:bg-lexium-blue hover:text-white text-lexium-blue text-xs font-extrabold px-4.5 py-2.5 rounded-xl border-0 cursor-pointer shadow-sm transition-all duration-200"
              >
                Fazer Login
              </button>
            )}
          </div>
        </header>

        {/* TAB 1: INÍCIO (DASHBOARD HOME) & TAB 2: CADERNOS DE AVALIAÇÃO */}
        {(currentTab === 'inicio' || currentTab === 'cadernos') && (
          <div className="animate-fade-in flex flex-col gap-8">
            
            {/* HERO & SARESP PART: Side-by-side on xl (e.g., 2 columns or grid-cols-1 lg:grid-cols-12 gap-8) */}
            {currentTab === 'inicio' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
                {/* 1. ESPAÇO DO EDUCADOR (Hero banner) taking 8 columns */}
                <div className="lg:col-span-8 flex">
                  <section className="w-full bg-gradient-to-br from-[#0c1e4c] via-[#08142e] to-[#040c15] text-white rounded-[28px] p-8 lg:p-10 flex flex-col lg:flex-row justify-between items-center gap-8 relative overflow-hidden border border-white/5 shadow-2xl shadow-lexium-navy/35 group">
                    {/* Glowing circular backdrop inside hero banner */}
                    <div className="absolute -left-[5vw] -top-[5vw] w-[20vw] h-[20vw] rounded-full bg-gradient-to-br from-lexium-purple/20 to-transparent blur-[80px] pointer-events-none animate-pulse"></div>
                    <div className="absolute right-[5vw] -bottom-[5vw] w-[25vw] h-[25vw] rounded-full bg-gradient-to-tr from-[#215cff]/15 to-[#00d4ff]/10 blur-[90px] pointer-events-none"></div>

                    {/* Left text core */}
                    <div className="space-y-4 max-w-lg z-10 w-full text-left">
                      <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-lexium-blue/50 to-lexium-purple/40 border border-white/10 text-lexium-cyan text-[9.5px] font-bold tracking-widest uppercase px-3.5 py-1.5 rounded-full select-none shadow-inner">
                        <span className="w-1.5 h-1.5 rounded-full bg-lexium-cyan animate-ping"></span>
                        <span>IA EDUCACIONAL INTEGRADA</span>
                      </div>
                      <h2 className="text-3xl lg:text-3.8xl font-black text-white tracking-tight leading-tight">
                        Espaço do <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-lexium-cyan via-lexium-blue to-[#a855f7] drop-shadow-sm">Educador</span>
                      </h2>
                      <p className="text-[13px] text-white/80 leading-relaxed font-medium">
                        Transforme dados em decisões. Avalie, compreenda e impulsione aprendizagens com inteligência artificial, obtendo triagens psicopedagógicas refinadas de forma ágil e segura.
                      </p>

                      {/* Floating Micro Badge lists */}
                      <div className="flex flex-wrap gap-2.5 pt-2 select-none">
                        <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[10.5px] font-semibold text-white">
                          <Brain className="w-3.5 h-3.5 text-lexium-purple fill-lexium-purple/30" />
                          <span>Dados que fazem sentido</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[10.5px] font-semibold text-white">
                          <Sparkles className="w-3.5 h-3.5 text-lexium-cyan" />
                          <span>Inteligência que orienta</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-[10.5px] font-semibold text-white">
                          <Target className="w-3.5 h-3.5 text-lexium-orange" />
                          <span>Aprendizagem que transforma</span>
                        </div>
                      </div>

                      <div className="pt-4 flex select-none">
                        <button
                          onClick={() => setCurrentTab('aplicativos')}
                          className="border-0 bg-gradient-to-r from-lexium-blue to-lexium-purple hover:from-[#1d4ed8] hover:to-[#6366f1] text-white rounded-xl py-3 px-6 font-bold text-xs cursor-pointer shadow-lg shadow-lexium-blue/20 transition-all flex items-center gap-2 group outline-none animate-pulse hover:animate-none"
                        >
                          <span>Explorar Cadernos de Avaliação</span>
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5 duration-200" />
                        </button>
                      </div>
                    </div>

                    {/* RIGHT SIDE GRAPHICS: Stylized glowing 3D open book emitting light to a neural digital brain */}
                    <div className="relative w-80 h-72 shrink-0 hidden lg:flex items-center justify-center select-none z-10">
                      {/* Interactive floating dashboards behind brain */}
                      <div className="absolute -top-1 -left-4 w-28 p-2.5 bg-white/8 rounded-xl border border-white/10 backdrop-blur-md shadow-lg animate-[bounce_8s_ease-in-out_infinite]">
                        <div className="flex gap-1 mb-1">
                          <div className="w-1.5 h-1.5 bg-[#ef4444] rounded-full"></div>
                          <div className="w-1.5 h-1.5 bg-[#eab308] rounded-full"></div>
                        </div>
                        <span className="text-[8.5px] text-[#00d4ff] font-bold block mb-1">IA ANALYTICS</span>
                        <div className="h-2 bg-[#00d4ff]/40 rounded w-full animate-pulse mb-1"></div>
                        <div className="h-1 bg-[#215cff]/30 rounded w-[80%]"></div>
                      </div>

                      <div className="absolute top-12 -right-4 w-24 p-2 bg-white/8 rounded-xl border border-white/10 backdrop-blur-md shadow-lg animate-[bounce_6s_ease-in-out_infinite_1s]">
                        <span className="text-[8.5px] text-white/40 block">SCORES</span>
                        <span className="text-[14px] font-bold text-lexium-cyan">94%</span>
                      </div>

                      <div className="absolute inset-0 flex items-center justify-center">
                        <svg viewBox="0 0 200 200" className="w-full h-full filter drop-shadow-[0_12px_36px_rgba(0,212,255,0.4)]">
                          {/* Book glowing rays rays */}
                          <line x1="100" y1="140" x2="60" y2="60" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                          <line x1="100" y1="140" x2="100" y2="40" stroke="#00d4ff" strokeWidth="1.5" strokeDasharray="4,4" className="animate-pulse" />
                          <line x1="100" y1="140" x2="140" y2="60" stroke="#00d4ff" strokeWidth="1" strokeDasharray="3,3" opacity="0.4" />
                          
                          {/* Animated particle sparks */}
                          <circle cx="75" cy="85" r="2" fill="#7b4dff" className="animate-ping" />
                          <circle cx="125" cy="74" r="2.5" fill="#00d4ff" className="animate-ping" style={{ animationDelay: '1.2s' }} />
                          <circle cx="100" cy="55" r="1.5" fill="#ffffff" />

                          {/* 3D HOLOGRAPHIC BRAIN */}
                          <g className="animate-[bounce_5s_ease-in-out_infinite] origin-center shadow-lg transform -translate-y-2">
                            {/* Brain glowing background shield */}
                            <circle cx="100" cy="70" r="38" fill="url(#brainGlowGrad)" opacity="0.30" />
                            
                            {/* Left Hemisphere pathways (Neon Purple/Ciano) */}
                            <path d="M100,60 Q75,45 65,60 T75,85 T90,95 Q98,95 100,75 Z" fill="none" stroke="#7b4dff" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M100,50 Q80,35 60,50 T70,75 T85,85" fill="none" stroke="#215cff" strokeWidth="2" strokeLinecap="round" />
                            
                            {/* Right Hemisphere pathways */}
                            <path d="M100,60 Q125,45 135,60 T125,85 T110,95 Q102,95 100,75 Z" fill="none" stroke="#00d4ff" strokeWidth="2.5" strokeLinecap="round" />
                            <path d="M100,50 Q120,35 140,50 T130,75 T115,85" fill="none" stroke="#7b4dff" strokeWidth="2" strokeLinecap="round" />
                            
                            {/* Connected Nodes / Neural dots */}
                            <circle cx="65" cy="60" r="4.5" fill="#7b4dff" className="animate-pulse" />
                            <circle cx="75" cy="85" r="3.5" fill="#215cff" />
                            <circle cx="135" cy="60" r="4.5" fill="#00d4ff" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
                            <circle cx="125" cy="85" r="3.5" fill="#7b4dff" />
                            <circle cx="100" cy="45" r="5" fill="#ffffff" className="animate-pulse" />
                            <circle cx="100" cy="95" r="4" fill="#00d4ff" />
                            <circle cx="100" cy="70" r="5.5" fill="#7b4dff" />
                          </g>

                          {/* 3D OPEN HOLO BOOK */}
                          <g>
                            {/* Hologram base light field */}
                            <ellipse cx="100" cy="145" rx="55" ry="12" fill="url(#bookLightGrad)" opacity="0.75" />
                            
                            {/* Left page sheets */}
                            <path d="M100,140 C65,130 40,145 35,145 L35,125 C40,125 65,110 100,120 Z" fill="#215cff" opacity="0.25" />
                            <path d="M100,140 C65,130 40,145 35,145 L35,125 C40,125 65,114 100,123 Z" fill="none" stroke="#00d4ff" strokeWidth="2" strokeLinecap="round" />
                            
                            {/* Right page sheets */}
                            <path d="M100,140 C135,130 160,145 165,145 L165,125 C160,125 135,110 100,120 Z" fill="#7b4dff" opacity="0.25" />
                            <path d="M100,140 C135,130 160,145 165,145 L165,125 C160,125 135,114 100,123 Z" fill="none" stroke="#7b4dff" strokeWidth="2" strokeLinecap="round" />
                            
                            {/* Primary hardcover base line */}
                            <path d="M34,146 Q100,128 166,146" fill="none" stroke="#215cff" strokeWidth="3" strokeLinecap="round" />
                            
                            {/* Floating key symbol on page */}
                            <circle cx="65" cy="132" r="1.5" fill="#00d4ff" opacity="0.7" />
                            <rect x="125" y="131" width="12" height="1.5" rx="1" fill="#7b4dff" opacity="0.7" />
                          </g>

                          <defs>
                            <radialGradient id="brainGlowGrad" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#00d4ff" />
                              <stop offset="60%" stopColor="#7b4dff" />
                              <stop offset="100%" stopColor="#08142e" stopOpacity="0" />
                            </radialGradient>
                            <radialGradient id="bookLightGrad" cx="50%" cy="50%" r="50%">
                              <stop offset="0%" stopColor="#00d4ff" />
                              <stop offset="100%" stopColor="#08142e" stopOpacity="0" />
                            </radialGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                  </section>
                </div>

                {/* 2. SARESP & SAEB (Pruvo Card) taking 4 columns */}
                <div className="lg:col-span-4 flex">
                  <div className="relative w-full overflow-hidden rounded-[28px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-[#e2e8f0]/40 transition-all duration-300 hover:shadow-lg hover:scale-[1.01] group bg-white flex flex-col justify-center min-h-full">
                    <img 
                      src="/pruvook.png" 
                      alt="SARESP & SAEB" 
                      className="w-full h-auto block select-none object-contain" 
                      referrerPolicy="no-referrer"
                    />
                    {/* Invisible Hotspot Overlay matching "Acessar Plataforma" Button inside the high-res image */}
                    <button 
                      onClick={() => handleOpenSpecialApp('saresp_saeb')}
                      className="absolute bottom-[4.5%] left-[5%] right-[5%] h-[9.5%] cursor-pointer bg-transparent hover:bg-white/5 active:bg-white/10 rounded-xl border-0 outline-none transition-all duration-200 z-10 w-[90%]"
                      title="Acessar Plataforma"
                      aria-label="Acessar Plataforma"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: CADERNOS DE AVALIAÇÃO WELCOME TEXT */}
            {currentTab === 'cadernos' && (
              <div className="pb-2">
                <h2 className="text-2xl font-extrabold text-[#08142e] tracking-tight mb-2 flex items-center gap-2">
                  <Layers className="w-5.5 h-5.5 text-lexium-blue" />
                  <span>Cadernos de Avaliação Especializada</span>
                </h2>
                <p className="text-[13px] text-lexium-muted font-medium">
                  Estude métricas e conduza triagens clínicas nos cadernos direcionados de neurodivergência e de fluências infantil.
                </p>
              </div>
            )}

            {/* METRICS CARDS ROW (Spanning full width) */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Metric 1 */}
              <div className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 flex items-center justify-between shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:shadow-md hover:border-[#cbd5e1] hover:scale-[1.01] transition-all duration-200">
                <div className="flex items-center gap-4">
                  {/* 3D Glassmorphism styled sphere */}
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7b4dff]/12 to-[#7b4dff]/2 text-[#7b4dff] flex items-center justify-center text-xl shrink-0 border border-[#7b4dff]/15">
                    👥
                  </div>
                  <div>
                    <strong className="block text-2.5xl font-extrabold tracking-tight text-lexium-navy leading-none mb-1.5">{uniqueEvaluated}</strong>
                    <span className="text-[11px] font-bold text-lexium-muted uppercase tracking-wider block">Alunos Diagnosticados</span>
                  </div>
                </div>
                {/* Rising SVG Sparkline */}
                <svg viewBox="0 0 100 30" className="w-16 h-8 text-[#7b4dff] opacity-85 shrink-0 hidden sm:block">
                  <path d="M 0 25 Q 20 20 40 28 T 80 8 T 100 4" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>

              {/* Metric 2 */}
              <div className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 flex items-center justify-between shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:shadow-md hover:border-[#cbd5e1] hover:scale-[1.01] transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#10b981]/12 to-[#10b981]/2 text-[#10b981] flex items-center justify-center text-xl shrink-0 border border-[#10b981]/15">
                    📋
                  </div>
                  <div>
                    <strong className="block text-2.5xl font-extrabold tracking-tight text-lexium-navy leading-none mb-1.5">{assessments.length}</strong>
                    <span className="text-[11px] font-bold text-lexium-muted uppercase tracking-wider block">Triagens Efetuadas</span>
                  </div>
                </div>
                {/* Sparkline */}
                <svg viewBox="0 0 100 30" className="w-16 h-8 text-[#10b981] opacity-85 shrink-0 hidden sm:block">
                  <path d="M 0 20 Q 25 5 50 15 T 100 2" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>

              {/* Metric 3 */}
              <div className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 flex items-center justify-between shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:shadow-md hover:border-[#cbd5e1] hover:scale-[1.01] transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#215cff]/12 to-[#215cff]/2 text-[#215cff] flex items-center justify-center text-xl shrink-0 border border-[#215cff]/15">
                    🎯
                  </div>
                  <div>
                    <strong className="block text-2.5xl font-extrabold tracking-tight text-lexium-navy leading-none mb-1.5">{averageAccuracy}%</strong>
                    <span className="text-[11px] font-bold text-lexium-muted uppercase tracking-wider block">Acerto Médio Geral</span>
                  </div>
                </div>
                {/* Sparkline */}
                <svg viewBox="0 0 100 30" className="w-16 h-8 text-[#215cff] opacity-85 shrink-0 hidden sm:block">
                  <path d="M 0 28 Q 30 15 60 18 T 100 3" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>

              {/* Metric 4 */}
              <div className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 flex items-center justify-between shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:shadow-md hover:border-[#cbd5e1] hover:scale-[1.01] transition-all duration-200">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#ff6a00]/12 to-[#ff6a00]/2 text-[#ff6a00] flex items-center justify-center text-xl shrink-0 border border-[#ff6a00]/15">
                    🏫
                  </div>
                  <div>
                    <strong className="block text-2.5xl font-extrabold tracking-tight text-lexium-navy leading-none mb-1.5">
                      {new Set(students.map(s => s.school)).size}
                    </strong>
                    <span className="text-[11px] font-bold text-lexium-muted uppercase tracking-wider block">Escolas Ativas</span>
                  </div>
                </div>
                {/* Sparkline */}
                <svg viewBox="0 0 100 30" className="w-16 h-8 text-[#ff6a00] opacity-85 shrink-0 hidden sm:block">
                  <path d="M 0 25 Q 25 22 50 12 T 100 1" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
            </section>

            {/* WORKBOOKS TRIAGE GRID SECTION (Spanning full width) */}
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-2.5 border-b border-[#e2e8f0] shrink-0">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-lexium-purple animate-pulse"></div>
                  <h3 className="text-lg font-extrabold text-[#08142e] tracking-tight">Cadernos de Triagem Ativos</h3>
                </div>
                {currentTab === 'inicio' && (
                  <button 
                    onClick={() => setCurrentTab('cadernos')}
                    className="text-lexium-blue bg-transparent hover:text-lexium-purple text-xs font-extrabold uppercase tracking-wider border-0 cursor-pointer flex items-center gap-1 transition-colors select-none"
                  >
                    <span>Ver todos os cadernos</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              
              {filteredAppsByHeader.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredAppsByHeader.map((app) => (
                    <AppCard key={app.id} app={app} onOpenApp={handleOpenApp} />
                  ))}
                </div>
              ) : (
                <div className="bg-white border rounded-2xl p-12 text-center text-lexium-muted font-medium text-xs shadow-sm w-full">
                  Nenhum caderno de triagem coincide com sua busca "{headerSearch}".
                </div>
              )}
            </div>

            {/* HORIZONTAL PREMIUM FEATURES FOOTER (Spanning full width) */}
            <footer className="pt-6 border-t border-[#e2e8f0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 text-xs text-lexium-muted select-none w-full">
              <div className="bg-white/60 border border-[#e2e8f0] p-4.5 rounded-[18px] hover:border-lexium-blue/20 hover:bg-white hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-1.5 text-lexium-blue font-bold mb-2">
                  <Bot className="w-4 h-4 text-lexium-blue shrink-0" />
                  <span className="font-extrabold tracking-tight">Lexium IA com Gemini</span>
                </div>
                <p className="text-[11.5px] text-lexium-muted leading-relaxed font-semibold">Recomendações e PEI automáticos orientados por evidências clínicas.</p>
              </div>

              <div className="bg-white/60 border border-[#e2e8f0] p-4.5 rounded-[18px] hover:border-lexium-purple/20 hover:bg-white hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-1.5 text-lexium-purple font-bold mb-2">
                  <Layers className="w-4 h-4 text-lexium-purple shrink-0" />
                  <span className="font-extrabold tracking-tight">Relatórios Inteligentes</span>
                </div>
                <p className="text-[11.5px] text-lexium-muted leading-relaxed font-semibold">Painel de evolução e laudos psicopedagógicos para impressão rápida.</p>
              </div>

              <div className="bg-white/60 border border-[#e2e8f0] p-4.5 rounded-[18px] hover:border-lexium-green/20 hover:bg-white hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-1.5 text-lexium-green font-bold mb-2">
                  <Target className="w-4 h-4 text-lexium-green shrink-0" />
                  <span className="font-extrabold tracking-tight">Decisões em Evidências</span>
                </div>
                <p className="text-[11.5px] text-lexium-muted leading-relaxed font-semibold">Substitua palpites por dados estruturados e acompanhamento concreto.</p>
              </div>

              <div className="bg-white/60 border border-[#e2e8f0] p-4.5 rounded-[18px] hover:border-[#00d4ff]/25 hover:bg-white hover:shadow-xs transition-all duration-200">
                <div className="flex items-center gap-1.5 text-sky-500 font-bold mb-2">
                  <Shield className="w-4 h-4 text-sky-500 shrink-0" />
                  <span className="font-extrabold tracking-tight">Segurança & Privacidade</span>
                </div>
                <p className="text-[11.5px] text-lexium-muted leading-relaxed font-semibold">Adequação jurídica total de ponta a ponta em conformidade com a LGPD.</p>
              </div>

              <div className="bg-white/60 border border-[#e2e8f0] p-4.5 rounded-[18px] hover:border-lexium-orange/20 hover:bg-white hover:shadow-xs transition-all duration-200 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-1.5 text-[#ff6a00] font-bold mb-2">
                  <Zap className="w-4 h-4 text-[#ff6a00] fill-[#ff6a00]/10 shrink-0" />
                  <span className="font-extrabold tracking-tight">Resultados de Sucesso</span>
                </div>
                <p className="text-[11.5px] text-lexium-muted leading-relaxed font-semibold">Transformamos vidas impulsionando o aprendizado com inclusão.</p>
              </div>
            </footer>

            {/* PARTNERS & DEVELOPEL LOWER SECTION */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[#e2e8f0]">
              {/* 1. Nossos Parceiros (Altbit Card) */}
              <article className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:border-[#cbd5e1] hover:shadow-xs transition-all duration-200 flex flex-col sm:flex-row items-center gap-5">
                <div className="shrink-0 select-none">
                  <img 
                    src="/logoaltbit.jpeg" 
                    alt="Altbit" 
                    className="h-11 w-auto max-w-full object-contain filter drop-shadow-[0_1px_4px_rgba(8,20,46,0.02)]" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 text-left">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-lexium-muted block mb-1.5">NOSSOS PARCEIROS</span>
                  <p className="text-xs text-lexium-muted font-semibold leading-relaxed">
                    Tecnologia ponta a ponta que potencializa e impulsiona aprendizagens com excelência corporativa.
                  </p>
                </div>
              </article>

              {/* 2. Desenvolvido por (logo_empresa.png Card) */}
              <article className="bg-white border border-[#e2e8f0] rounded-[22px] p-5.5 shadow-[0_4px_20px_rgba(8,20,46,0.01)] hover:border-[#cbd5e1] hover:shadow-xs transition-all duration-200 select-none flex flex-col sm:flex-row items-center gap-5">
                <div className="shrink-0 py-2 px-4 flex items-center justify-center bg-gradient-to-r from-slate-50 to-[#edf2f7] border border-[#e2e8f0] rounded-xl overflow-hidden shadow-inner">
                  <img 
                    src="/logo_empresa.png" 
                    alt="Desenvolvido por Altbit" 
                    className="h-9 w-auto max-w-full object-contain filter drop-shadow-[0_1px_4px_rgba(8,20,46,0.02)]" 
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="min-w-0 text-left flex-grow">
                  <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#94a3b8] block mb-1.5">DESENVOLVIDO POR</span>
                  <p className="text-xs text-lexium-muted font-semibold leading-relaxed">
                    Soluções de Inteligência Artificial e Desenvolvimento de Software de última geração desenvolvidos sob medida.
                  </p>
                </div>
              </article>
            </div>

          </div>
        )}

        {/* TAB 2: APLICATIVOS (ACTIVE SIMULATORS SANDBOX) & TEST RATING WORKOUTS */}
        {currentTab === 'aplicativos' && (
          <div className="animate-fade-in flex-grow flex flex-col gap-6">
            {!activeAppId ? (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-lexium-navy tracking-tight mb-2">Selecione o Aplicativo de Escolha</h2>
                  <p className="text-sm text-lexium-muted">Selecione uma das soluções pedagógicas imediatas abaixo para iniciar as avaliações oral ou de triagem cognitiva.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {APPLICATIONS.map((app) => (
                    <AppCard key={app.id} app={app} onOpenApp={handleOpenApp} />
                  ))}
                </div>
              </div>
            ) : (
              /* Inline specific simulator load */
              <div className="bg-white border select-none border-lexium-line rounded-[24px] p-6 shadow-sm">
                {activeAppId === 'neurodivergent' && (
                  <NeurodivergenteSimulator
                    students={students}
                    onBack={() => setActiveAppId(null)}
                    onSaveAssessment={handleSaveAssessment}
                    isLoggedIn={!!currentUser}
                    onOpenLogin={() => setIsLoginOpen(true)}
                  />
                )}
                {activeAppId === 'reading' && (
                  <FluenciaLeitoraSimulator
                    students={students}
                    onBack={() => setActiveAppId(null)}
                    onSaveAssessment={handleSaveAssessment}
                    isLoggedIn={!!currentUser}
                    onOpenLogin={() => setIsLoginOpen(true)}
                  />
                )}
                {activeAppId === 'math' && (
                  <FluenciaMatematicaSimulator
                    students={students}
                    onBack={() => setActiveAppId(null)}
                    onSaveAssessment={handleSaveAssessment}
                    isLoggedIn={!!currentUser}
                    onOpenLogin={() => setIsLoginOpen(true)}
                  />
                )}
                {activeAppId === 'bilingual' && (
                  <FluenciaBilingueSimulator
                    students={students}
                    onBack={() => setActiveAppId(null)}
                    onSaveAssessment={handleSaveAssessment}
                    isLoggedIn={!!currentUser}
                    onOpenLogin={() => setIsLoginOpen(true)}
                  />
                )}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: RELATÓRIOS & ANALYTICS DATA INSIGHTS */}
        {currentTab === 'relatorios' && (
          <div className="animate-fade-in flex-grow">
            <RelatoriosView
              assessments={assessments}
              students={students}
              onDeleteAssessment={handleDeleteAssessment}
              isLoggedIn={!!currentUser}
              onOpenLogin={() => setIsLoginOpen(true)}
            />
          </div>
        )}

        {/* TAB 4: GERENCIAR ALUNOS AND CLASS CRUD DEck */}
        {currentTab === 'alunos' && (
          <div className="animate-fade-in flex-grow">
            <AlunosView
              students={students}
              onAddStudent={handleAddStudent}
              onDeleteStudent={handleDeleteStudent}
              classes={classes}
              onAddClass={handleAddClass}
            />
          </div>
        )}

      </div>

      {/* FLOATING CHAT DRAWER AS ASSISTENTE LEXIUM IA */}
      {isChatOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm animate-fade-in">
          {/* Dismiss Click Block */}
          <div className="flex-1 cursor-pointer" onClick={() => setIsChatOpen(false)} />
          
          {/* Chat Sliding drawer */}
          <div className="w-full max-w-[480px] bg-white h-screen flex flex-col shadow-2xl relative animate-slide-in p-0 text-lexium-navy">
            {/* Drawer Header */}
            <div className="bg-gradient-to-r from-lexium-navy to-[#0c1e4c] text-white p-5 flex items-center justify-between shrink-0 border-b border-white/10 select-none">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-lexium-cyan/10 border border-lexium-cyan/30 flex items-center justify-center shrink-0">
                  {/* Miniature robot face SVG */}
                  <svg viewBox="0 0 100 100" className="w-[32px] h-[32px]">
                    <rect x="15" y="32" width="70" height="42" rx="14" fill="#334155" />
                    <rect x="22" y="38" width="56" height="30" rx="8" fill="#0f172a" />
                    <circle cx="38" cy="53" r="4.5" fill="#00d4ff" />
                    <circle cx="62" cy="53" r="4.5" fill="#00d4ff" />
                    <path d="M44 60 Q50 63 56 60" stroke="#00d4ff" strokeWidth="2.5" fill="none" />
                    <rect x="47" y="16" width="6" height="16" fill="#64748b" />
                    <circle cx="50" cy="14" r="5" fill="#7b4dff" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-extrabold text-sm tracking-tight leading-tight flex items-center gap-1.5">
                    Assistente Lexium IA
                    <span className="text-[7.5px] font-black bg-[#215cff] text-white px-1.5 py-0.5 rounded">ONLINE</span>
                  </h4>
                  <p className="text-[10px] text-lexium-cyan font-mono tracking-wider leading-none mt-0.5">Gemini Educational Specialist</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)} 
                className="p-2 border-0 bg-white/10 hover:bg-white/20 text-white rounded-xl cursor-pointer transition-colors"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Chat message timeline */}
            <div className="flex-grow p-5 overflow-y-auto space-y-4 bg-slate-50">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-start gap-2.5`}>
                  {msg.sender === 'ai' && (
                    <div className="w-8 h-8 rounded-lg bg-lexium-navy text-white text-[10px] flex items-center justify-center shrink-0 shadow-sm font-bold">
                      IA
                    </div>
                  )}
                  <div 
                    className={`max-w-[78%] p-3.5 rounded-2xl text-[12.5px] leading-relaxed shadow-sm block break-words
                      ${msg.sender === 'user' 
                        ? 'bg-gradient-to-r from-lexium-blue to-[#1e40af] text-white rounded-tr-none' 
                        : 'bg-white border border-[#e2e8f0] text-[#08142e] rounded-tl-none'
                      }`}
                  >
                    {msg.text.split('\n').map((line, lidx) => (
                      <p key={lidx} className={line.startsWith('-') || line.startsWith('•') ? 'pl-2 py-0.5' : 'mb-1 last:mb-0'}>
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-lexium-navy text-white text-[10px] flex items-center justify-center shrink-0 shadow-sm font-bold">
                    IA
                  </div>
                  <div className="bg-white border border-[#e2e8f0] p-3 px-4 rounded-xl rounded-tl-none shadow-sm flex items-center gap-1.5 scroll-smooth">
                    <span className="w-1.5 h-1.5 rounded-full bg-lexium-blue animate-bounce"></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-lexium-blue animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-1.5 h-1.5 rounded-full bg-lexium-blue animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Message input drawer form */}
            <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-[#edf2f7] flex items-center gap-2 shrink-0">
              <input
                type="text"
                placeholder="Pergunte sobre PEI, TEA, fluência ou didática..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-grow bg-[#f8fbff] focus:bg-white border border-[#edf2f7] focus:border-lexium-blue rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy placeholder:text-lexium-muted outline-none transition-all shadow-inner"
              />
              <button 
                type="submit" 
                disabled={!chatInput.trim()}
                className="p-3 border-0 bg-lexium-blue hover:bg-[#1d4ed8] text-white rounded-xl shadow-md shadow-lexium-blue/25 flex items-center justify-center cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* LOGIN MODAL OVERLAY */}
      {isLoginOpen && (
        <LoginModal
          onClose={() => setIsLoginOpen(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* SARESP & SAEB SIMULADOS INTELIGENTES IA MODAL OVERLAY */}
      {isSimuladoModalOpen && (
        <SimuladoInteligenteModal
          onClose={() => setIsSimuladoModalOpen(false)}
        />
      )}

      {/* SPECIAL CORRIDOR LOGIN MODAL OVERLAY */}
      {specialLoginOpen && specialLoginType && (
        <div className="fixed inset-0 bg-[#08142e]/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fade-in shadow-2xl">
          <div className="max-w-md w-full bg-white rounded-[40px] p-10 md:p-12 border border-slate-200/60 shadow-xl flex flex-col items-center gap-6 relative overflow-hidden">
            
            {/* Top gradient strip */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#5A5A40] via-teal-100 to-slate-900"></div>
            
            {/* Close Button */}
            <button 
              onClick={() => {
                setSpecialLoginOpen(false);
                setSpecialUsername('');
                setSpecialPassword('');
                setSpecialLoginError('');
              }}
              className="absolute top-4 right-5 p-2 rounded-full hover:bg-slate-100/80 text-slate-400 hover:text-slate-700 transition"
              aria-label="Minimizar login"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Logo and title */}
            <div className="flex flex-col items-center gap-3 text-center">
              <img 
                alt="Lexium Logo" 
                className="h-20 w-auto object-contain transition-all hover:scale-105" 
                referrerPolicy="no-referrer" 
                src="/lexium.png"
              />
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">
                {SPECIAL_APPS[specialLoginType].title}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSpecialLoginSubmit} className="w-full space-y-5">
              {specialLoginError && (
                <div className="bg-rose-50 border border-rose-200 text-rose-600 text-xs font-bold rounded-2xl p-3.5 text-center leading-relaxed antialiased">
                  {specialLoginError}
                </div>
              )}
              
              <div className="space-y-2 text-left">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest block font-bold">
                  Usuário / Login
                </label>
                <input 
                  required
                  placeholder="" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-[#5A5A40]/10 focus:border-[#5A5A40] transition-all" 
                  type="text" 
                  value={specialUsername}
                  onChange={(e) => setSpecialUsername(e.target.value)}
                />
              </div>

              <div className="space-y-2 text-left">
                <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest block font-bold">
                  Senha / Password
                </label>
                <input 
                  required
                  placeholder="" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-[#5A5A40]/10 focus:border-[#5A5A40] transition-all" 
                  type="password" 
                  value={specialPassword}
                  onChange={(e) => setSpecialPassword(e.target.value)}
                />
              </div>

              <button 
                type="submit" 
                className="w-full py-4 bg-[#5A5A40] text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-[#5A5A40]/20 hover:bg-[#4E4E37] hover:shadow-xl hover:shadow-[#5A5A40]/30 transition-all cursor-pointer"
              >
                Acessar Sistema
              </button>
            </form>

            <footer className="text-center mt-2">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-[0.25em]">
                Developed by HENRIQUE MORAIS © 2026
              </span>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
}
