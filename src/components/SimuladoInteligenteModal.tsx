import React, { useState, useEffect } from 'react';
import { 
  X, Sparkles, Brain, Target, Award, Cpu, LineChart, TrendingUp, 
  Check, AlertTriangle, BookOpen, Settings, Info, RefreshCw, BarChart2
} from 'lucide-react';

interface SimuladoInteligenteModalProps {
  onClose: () => void;
}

type MatrixType = 'SAEB' | 'SARESP';
type GradeType = '2º Ano' | '5º Ano';
type SubjectType = 'Língua Portuguesa' | 'Matemática';
type FocusType = 'Suporte VAAR 3' | 'Vulnerabilidades Críticas' | 'Proficiência Avançada';

// Pre-defined high-level mock questions matching matricial descriptors
const QUESTION_DATABASE = {
  SAEB: {
    '2º Ano': {
      'Língua Portuguesa': [
        {
          id: 1,
          descriptor: 'D1 - Localizar informações explícitas em textos literários',
          heading: 'Leia o texto abaixo com atenção:',
          text: 'O gato Mimi subiu no telhado para pegar uma borboleta azul. Mimi deu um pulo bem alto, mas a borboleta voou e escapou. Mimi escorregou e caiu em cima de uma almofada macia que estava no jardim.',
          question: 'Onde o gatinho Mimi caiu depois de escorregar?',
          options: [
            { key: 'A', text: 'No telhado da casa.' },
            { key: 'B', text: 'Em uma almofada macia no jardim.' },
            { key: 'C', text: 'Atrás da borboleta azul.' },
            { key: 'D', text: 'Na escada da cozinha.' }
          ],
          correct: 'B',
          pedagogy: 'A habilidade de localizar informação explícita é basilar no 2º ano do Ensino Fundamental para consolidar a fluência leitora e proficiência do SAEB.'
        },
        {
          id: 2,
          descriptor: 'D3 - Inferir o sentido de uma palavra a partir do contexto',
          heading: 'Leia a frase abaixo:',
          text: 'A floresta estava tão silenciosa que dava para ouvir o sussurrar do vento entre as folhas das árvores majestosas.',
          question: 'Na frase, a palavra "silenciosa" significa que a floresta estava:',
          options: [
            { key: 'A', text: 'Muito barulhenta e animada.' },
            { key: 'B', text: 'Cheia de animais cantando.' },
            { key: 'C', text: 'Calma e sem nenhum barulho.' },
            { key: 'D', text: 'Muito escura e perigosa.' }
          ],
          correct: 'C',
          pedagogy: 'Este descritor avalia se o aluno infere significados semânticos a partir de pistas textuais contextuais.'
        }
      ],
      'Matemática': [
        {
          id: 1,
          descriptor: 'D11 - Estimar e comparar quantidades de objetos de duas coleções',
          heading: 'Observe a imagem conceitual das coleções de brinquedos da escola:',
          text: 'A turma do 2º Ano A arrecadou 14 carrinhos. A turma do 2º Ano B arrecadou o dobro dessa quantidade para a brinquedoteca pedagógica.',
          question: 'Quantos carrinhos a turma do 2º Ano B arrecadou?',
          options: [
            { key: 'A', text: '14 carrinhos' },
            { key: 'B', text: '28 carrinhos' },
            { key: 'C', text: '7 carrinhos' },
            { key: 'D', text: '16 carrinhos' }
          ],
          correct: 'B',
          pedagogy: 'Identificação de dobro, metade e estimativas numéricas elementares. Essencial aos indicadores de cálculo mental rápido (OPM).'
        }
      ]
    },
    '5º Ano': {
      'Língua Portuguesa': [
        {
          id: 1,
          descriptor: 'D5 - Interpretar texto que articula elementos verbais e não-verbais',
          heading: 'Análise Crítica Literária:',
          text: 'Um cartoon mostra várias crianças conectadas em tablets sob uma árvore frondosa. Um pássaro canta energeticamente num galho acima e diz: "Se as redes sociais deles caírem, será que eles escutam meu concerto de graça?"',
          question: 'O humor e a reflexão central do cartoon se constroem através:',
          options: [
            { key: 'A', text: 'Do incentivo ao uso irrestrito de tablets educacionais na natureza.' },
            { key: 'B', text: 'Da ironia sobre a dependência tecnológica dificultar o contato com o meio ambiente imediato.' },
            { key: 'C', text: 'Do fato do passarinho cobrar ingressos para o seu show na floresta.' },
            { key: 'D', text: 'Da falta de internet de banda larga em florestas públicas regulamentadas.' }
          ],
          correct: 'B',
          pedagogy: 'Integração de mídias mistas e inferência complexa de humor/ironia de nível intermediário a avançado na escala SAEB.'
        }
      ],
      'Matemática': [
        {
          id: 1,
          descriptor: 'D19 - Resolver problema usando porcentagem (25%, 50%, 100%)',
          heading: 'Indicador de Vulnerabilidade Escolar:',
          text: 'Em uma avaliação diagnóstica simulando o SAEB do 5º Ano, uma sala de 40 alunos obteve 75% de proficiência aceitável no bloco de álgebra.',
          question: 'Quantos alunos obtiveram proficiência satisfatória de acordo com essa porcentagem?',
          options: [
            { key: 'A', text: '10 alunos' },
            { key: 'B', text: '20 alunos' },
            { key: 'C', text: '30 alunos' },
            { key: 'D', text: '15 alunos' }
          ],
          correct: 'C',
          pedagogy: 'Cálculo de frações elementares e correspondência direta com taxas percentuais de ampla aplicação pedagógica.'
        }
      ]
    }
  },
  SARESP: {
    '2º Ano': {
      'Língua Portuguesa': [
        {
          id: 1,
          descriptor: 'H1.5 - Ler palavras de estrutura silábica complexa associando à imagem',
          heading: 'Avaliação Alfabetização Inicial - SARESP:',
          text: 'A professora escreveu a palavra "PLANETA" no quadro negro digital e pediu para as crianças encontrarem a figura correspondente no livro Lexium de Ciências Integradas.',
          question: 'Quais são as consoantes que formam o encontro consonantal na palavra PLANETA?',
          options: [
            { key: 'A', text: 'P e N' },
            { key: 'B', text: 'P e L' },
            { key: 'C', text: 'L e T' },
            { key: 'D', text: 'N e T' }
          ],
          correct: 'B',
          pedagogy: 'Foco na compreensão e mapeamento sistemático de estruturas fonológicas silábicas não canônicas.'
        }
      ],
      'Matemática': [
        {
          id: 1,
          descriptor: 'H4 - Reconhecer cédulas e moedas do sistema monetário brasileiro',
          heading: 'Situação de Compra Prática:',
          text: 'Marcos comprou um caderno pedagógico que custava R$ 12,00. Ele pagou a compra usando uma cédula de R$ 20,00 reais completos.',
          question: 'Qual o valor exato que Marcos deve receber de troco na quitanda?',
          options: [
            { key: 'A', text: 'Uma cédula de R$ 5,00 e duas moedas de R$ 1,00.' },
            { key: 'B', text: 'Uma cédula de R$ 10,00 reais.' },
            { key: 'C', text: 'Duas moedas de R$ 1,00 apenas.' },
            { key: 'D', text: 'Uma cédula de R$ 8,00 reais virtuais.' }
          ],
          correct: 'A',
          pedagogy: 'Uso contextual de valores monetários nacionais, cálculo elementar de subtração escolar.'
        }
      ]
    },
    '5º Ano': {
      'Língua Portuguesa': [
        {
          id: 1,
          descriptor: 'H11 - Reconhecer as relações de causa e efeito em crônicas narrativas',
          heading: 'Narrativa Curta:',
          text: 'Como choveu forte durante toda a manhã, a quadra da escola ficou alagada. Por essa razão, o torneio interclasses de vôlei adaptado acabou adiado para a semana seguinte. Os estudantes ficaram chateados.',
          question: 'Qual foi o motivo direto para o adiamento do torneio interclasses?',
          options: [
            { key: 'A', text: 'A indisposição súbita dos alunos da quinta série.' },
            { key: 'B', text: 'O alagamento da quadra provocado pelas fortes chuvas.' },
            { key: 'C', text: 'A falta de rede ou bola de vôlei utilizável.' },
            { key: 'D', text: 'A preferência por usar tablets cognitivos na sala interna.' }
          ],
          correct: 'B',
          pedagogy: 'Habilidade crítica de encadeamento causal e articulação sintática no SARESP de 5º Ano.'
        }
      ],
      'Matemática': [
        {
          id: 1,
          descriptor: 'H29 - Calcular área de figuras planas desenhadas em malha quadriculada',
          heading: 'Geometria Prática:',
          text: 'Uma figura em forma de L ocupa exatamente 18 quadradinhos inteiros dentro de uma malha quadriculada. Cada quadradinho representa 1 metro quadrado de área real.',
          question: 'Qual é a área total ocupada por essa figura na planta do laboratório digital?',
          options: [
            { key: 'A', text: '9 metros quadrados.' },
            { key: 'B', text: '18 metros quadrados.' },
            { key: 'C', text: '36 metros quadrados.' },
            { key: 'D', text: '20 metros quadrados.' }
          ],
          correct: 'B',
          pedagogy: 'Medições e contagem bidimensional de área em matrizes quadriculadas oficiais do SARESP.'
        }
      ]
    }
  }
};

export default function SimuladoInteligenteModal({ onClose }: SimuladoInteligenteModalProps) {
  // Config state
  const [matrix, setMatrix] = useState<MatrixType>('SAEB');
  const [grade, setGrade] = useState<GradeType>('5º Ano');
  const [subject, setSubject] = useState<SubjectType>('Língua Portuguesa');
  const [focus, setFocus] = useState<FocusType>('Suporte VAAR 3');

  // Flow State: 'setup' | 'loading' | 'dashboard' | 'completed'
  const [flow, setFlow] = useState<'setup' | 'loading' | 'dashboard' | 'completed'>('setup');
  const [loadingStep, setLoadingStep] = useState(0);

  // Active Simulated Assessment Data
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [activeQuestionIdx, setActiveQuestionIdx] = useState(0);
  const [scoreSimulated, setScoreSimulated] = useState<number | null>(null);

  const loadingPhrases = [
    'Carregando diretrizes curriculares e matrizes de habilidades homologadas...',
    `Mapeando descritores de vulnerabilidade do ${grade} para ${subject}...`,
    'Calculando conformidade com as metas e condicionalidades da VAAR 3...',
    'Integrando bancos de dados de avaliações nacionais e estaduais históricas...',
    'IA elaborando simulações personalizadas e relatórios de vulnerabilidades...'
  ];

  useEffect(() => {
    let timer: any;
    if (flow === 'loading') {
      if (loadingStep < loadingPhrases.length) {
        timer = setTimeout(() => {
          setLoadingStep(prev => prev + 1);
        }, 1200);
      } else {
        setFlow('dashboard');
      }
    }
    return () => clearTimeout(timer);
  }, [flow, loadingStep]);

  const handleStartGeneration = () => {
    setLoadingStep(0);
    setFlow('loading');
  };

  const getActiveArray = () => {
    const questions = QUESTION_DATABASE[matrix]?.[grade]?.[subject] || [];
    return questions;
  };

  const handleSelectAnswer = (qId: number, optionKey: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qId]: optionKey
    }));
  };

  const calculateScore = () => {
    const list = getActiveArray();
    if (list.length === 0) return;
    let correctCount = 0;
    list.forEach(q => {
      if (selectedAnswers[q.id] === q.correct) {
        correctCount++;
      }
    });
    setScoreSimulated(Math.round((correctCount / list.length) * 100));
    setFlow('completed');
  };

  const handleRestart = () => {
    setSelectedAnswers({});
    setActiveQuestionIdx(0);
    setScoreSimulated(null);
    setFlow('setup');
  };

  const currentQuestions = getActiveArray();

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
      <div 
        id="simulado-inteligente-modal-panel"
        className="w-full max-w-4xl bg-[#091129] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl relative text-zinc-100 flex flex-col my-8 max-h-[90vh]"
      >
        {/* Glowing Ambient */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-cyan-600/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-purple-600/10 blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between relative z-10 bg-slate-900/40 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/10">
              <Cpu className="w-5.5 h-5.5 animate-pulse" />
            </div>
            <div>
              <h2 className="font-extrabold text-lg text-white leading-none tracking-tight flex items-center gap-2">
                Simulados Inteligentes SAEB & SARESP
                <span className="text-[9px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded uppercase font-mono tracking-widest">IA Engine</span>
              </h2>
              <p className="text-[11px] text-zinc-400 font-medium leading-none mt-1">Geração de matrizes pedagógicas e alinhamento à condicionalidade VAAR 3</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 ml-auto cursor-pointer border-0 bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white rounded-xl transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Container */}
        <div className="flex-grow overflow-y-auto relative z-10 p-6 md:p-8">
          
          {/* FLOW STEP 1: SETUP CONSOLE */}
          {flow === 'setup' && (
            <div className="space-y-6">
              
              {/* Introduction Card */}
              <div id="intro-setup-box" className="p-5.5 bg-gradient-to-br from-[#0c1837] to-[#122452] border border-white/15 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-5">
                <div className="w-12 h-12 rounded-xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 flex items-center justify-center shrink-0">
                  <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '6s' }} />
                </div>
                <div className="space-y-1 text-center md:text-left">
                  <h3 className="text-[14.5px] font-extrabold text-white tracking-tight leading-snug">
                    Assistente de Planejamento e Estruturação de Cadernos Pedagógicos
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-2xl">
                    Configure os parâmetros escolares abaixo. A Inteligência Artificial irá formular questões calibradas com base nos microdados de proficiência de sua rede escolar corporativa, mapeando defasagens e preenchendo requisitos da condicionalidade <strong>VAAR 3</strong>.
                  </p>
                </div>
              </div>

              {/* Configurations Matrix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Seleção de Matriz Homologada */}
                <div className="space-y-2.5">
                  <label className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono block">1. Matriz de Avaliação</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setMatrix('SAEB')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2.5 transition-all outline-none cursor-pointer
                        ${matrix === 'SAEB' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <Target className={`w-4 h-4 ${matrix === 'SAEB' ? 'text-cyan-400' : 'text-zinc-500'}`} />
                      <div className="text-left">
                        <div className="leading-none text-[12.5px]">SAEB Nacional</div>
                        <span className="text-[8px] opacity-60 font-mono tracking-wider">Educação Básica</span>
                      </div>
                    </button>
                    <button
                      onClick={() => setMatrix('SARESP')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2.5 transition-all outline-none cursor-pointer
                        ${matrix === 'SARESP' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <BookOpen className={`w-4 h-4 ${matrix === 'SARESP' ? 'text-cyan-400' : 'text-zinc-500'}`} />
                      <div className="text-left">
                        <div className="leading-none text-[12.5px]">SARESP Paulista</div>
                        <span className="text-[8px] opacity-60 font-mono tracking-wider">Rendimento Escolar</span>
                      </div>
                    </button>
                  </div>
                </div>

                {/* 2. Seleção de Segmento / Ano */}
                <div className="space-y-2.5">
                  <label className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono block">2. Ano Escolar Alvo Target</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setGrade('2º Ano')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all outline-none cursor-pointer
                        ${grade === '2º Ano' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <span>2º Ano Ensino Fundamental</span>
                    </button>
                    <button
                      onClick={() => setGrade('5º Ano')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all outline-none cursor-pointer
                        ${grade === '5º Ano' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <span>5º Ano Ensino Fundamental</span>
                    </button>
                  </div>
                </div>

                {/* 3. Componente Curricular */}
                <div className="space-y-2.5">
                  <label className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono block">3. Componente Curricular</label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setSubject('Língua Portuguesa')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all outline-none cursor-pointer
                        ${subject === 'Língua Portuguesa' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <Brain className={`w-4 h-4 ${subject === 'Língua Portuguesa' ? 'text-amber-400' : 'text-zinc-500'}`} />
                      <span>Língua Portuguesa</span>
                    </button>
                    <button
                      onClick={() => setSubject('Matemática')}
                      className={`py-3.5 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all outline-none cursor-pointer
                        ${subject === 'Matemática' 
                          ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                          : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                        }`}
                    >
                      <Award className={`w-4 h-4 ${subject === 'Matemática' ? 'text-orange-400' : 'text-zinc-500'}`} />
                      <span>Matemática</span>
                    </button>
                  </div>
                </div>

                {/* 4. Foco da IA de Nivelamento */}
                <div className="space-y-2.5">
                  <label className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono block">4. Filtro Regulatório / Foco Pedagógico</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['Suporte VAAR 3', 'Vulnerabilidades Críticas', 'Proficiência Avançada'].map((f) => (
                      <button
                        key={f}
                        onClick={() => setFocus(f as FocusType)}
                        className={`py-3.5 px-2 rounded-xl border font-bold text-[10px] text-center transition-all outline-none cursor-pointer leading-tight
                          ${focus === f 
                            ? 'bg-cyan-500/15 border-cyan-400 text-white shadow-[0_0_12px_rgba(34,211,238,0.15)]' 
                            : 'bg-slate-900/40 border-slate-800 text-zinc-400 hover:border-slate-700 hover:bg-slate-900/60'
                          }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Information Footnote */}
              <div className="p-4 bg-slate-900/60 border border-white/5 rounded-xl space-y-1.5 font-sans">
                <div className="flex items-center gap-2 text-zinc-300 font-bold text-xs">
                  <Info className="w-4.5 h-4.5 text-cyan-400" />
                  <span>Requisitos de Condicionalidade Atendidos</span>
                </div>
                <p className="text-[11px] text-zinc-400 leading-relaxed">
                  A aferição e as simulações baseadas nesta plataforma cobrem o <strong>Art. 14 da Lei do FUNDEB</strong>, em especial o monitoramento constante das taxas de participação das escolas e mapeamento de proficiência (atendimento à condicionalidade do Valor Aluno Ano por Resultado - VAAR).
                </p>
              </div>

              {/* CTA Action button */}
              <button
                onClick={handleStartGeneration}
                className="w-full py-4 text-sm font-extrabold tracking-wide uppercase text-white bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600 hover:from-cyan-300 hover:via-indigo-400 hover:to-purple-500 rounded-2xl shadow-xl shadow-cyan-500/10 hover:shadow-cyan-400/20 active:scale-98 cursor-pointer border-0 outline-none flex items-center justify-center gap-2 transition-all duration-300"
              >
                <Cpu className="w-4.5 h-4.5" />
                <span>Gerar Simulado Pedagógico Inteligente com IA</span>
              </button>

            </div>
          )}

          {/* FLOW STEP 2: FUTURISTIC IA TIMELINE LOADER */}
          {flow === 'loading' && (
            <div className="py-12 flex flex-col items-center justify-center max-w-lg mx-auto space-y-8">
              
              {/* Spinning high-tech holo */}
              <div className="relative w-28 h-28 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-cyan-500/10 border-t-cyan-400 animate-spin" />
                <div className="absolute inset-2 rounded-full border-4 border-purple-500/10 border-b-purple-400 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '3s' }} />
                <div className="absolute inset-4 rounded-full border-2 border-dashed border-white/11 animate-pulse" />
                <Cpu className="w-9 h-9 text-cyan-400 animate-bounce" />
              </div>

              {/* Progress Text Block */}
              <div className="text-center space-y-3">
                <span className="text-[10px] tracking-widest uppercase font-black px-2.5 py-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 rounded">Lexium IA Compilando</span>
                <h3 className="text-base font-extrabold text-white">Consolidando Caderno de Simulados</h3>
                <p className="text-xs text-zinc-400 leading-relaxed min-h-[3rem] px-4 font-medium italic">
                  "{loadingPhrases[Math.min(loadingStep, loadingPhrases.length - 1)]}"
                </p>
              </div>

              {/* Steps timeline indicators */}
              <div className="w-full flex justify-between gap-1.5 px-4">
                {loadingPhrases.map((_, i) => (
                  <div 
                    key={i} 
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300
                      ${i < loadingStep 
                        ? 'bg-gradient-to-r from-cyan-400 to-indigo-500' 
                        : i === loadingStep 
                          ? 'bg-cyan-500/30 animate-pulse' 
                          : 'bg-white/10'
                      }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* FLOW STEP 3: INTERACTIVE EXAM / DIAGNOSTIC SIMULATOR */}
          {flow === 'dashboard' && currentQuestions.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Question card board column */}
              <div className="lg:col-span-2 space-y-5">
                
                {/* Header Information */}
                <div className="bg-slate-900/40 border border-white/5 p-4 rounded-xl flex justify-between items-center text-xs">
                  <div className="flex items-center gap-2">
                    <span className="bg-cyan-500/10 text-cyan-400 font-bold px-2.5 py-1 rounded">Questão {activeQuestionIdx + 1} de {currentQuestions.length}</span>
                    <span className="text-zinc-400">|</span>
                    <span className="text-indigo-300 font-semibold">{currentQuestions[activeQuestionIdx].descriptor.split(' - ')[0]}</span>
                  </div>
                  <span className="font-mono text-zinc-400 font-bold tracking-wider">{matrix} Matrix ({grade})</span>
                </div>

                {/* Sub-Card representing the exam paper */}
                <div className="bg-white text-slate-900 rounded-2xl p-6 border border-slate-200 shadow-md space-y-5 font-sans relative">
                  <div className="absolute top-0 right-0 p-3 flex gap-2">
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-500 px-2.5 py-1 rounded-md uppercase font-mono tracking-widest">Matricular</span>
                  </div>

                  <div className="space-y-2 mt-4">
                    <span className="text-[11px] font-black tracking-widest text-[#1e3a8a] bg-[#dbeafe] text-xs px-2.5 py-0.5 rounded uppercase font-mono block w-fit">
                      {currentQuestions[activeQuestionIdx].descriptor.split(' - ')[0]}
                    </span>
                    <h5 className="font-bold text-xs text-slate-500 leading-snug">
                      {currentQuestions[activeQuestionIdx].heading}
                    </h5>
                  </div>

                  {/* Reading prompt text box */}
                  <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl text-[12.5px] leading-relaxed text-slate-700 italic font-medium whitespace-pre-wrap">
                    {currentQuestions[activeQuestionIdx].text}
                  </div>

                  <h4 className="font-extrabold text-[14px] text-slate-900 leading-snug">
                    {currentQuestions[activeQuestionIdx].question}
                  </h4>

                  {/* Multi-choice options block */}
                  <div className="space-y-3 pt-2">
                    {currentQuestions[activeQuestionIdx].options.map((option) => {
                      const isSelected = selectedAnswers[currentQuestions[activeQuestionIdx].id] === option.key;
                      return (
                        <button
                          key={option.key}
                          onClick={() => handleSelectAnswer(currentQuestions[activeQuestionIdx].id, option.key)}
                          className={`w-full text-left p-3.5 rounded-xl border font-sans text-xs flex items-center gap-3 transition-all outline-none cursor-pointer
                            ${isSelected 
                              ? 'bg-blue-50 border-blue-400 text-blue-900 font-bold shadow-sm' 
                              : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                            }`}
                        >
                          <div 
                            className={`w-6 h-6 rounded-lg font-mono font-bold flex items-center justify-center shrink-0 border transition-colors
                              ${isSelected 
                                ? 'bg-blue-600 text-white border-blue-600' 
                                : 'bg-slate-100 text-slate-500 border-slate-300'
                              }`}
                          >
                            {option.key}
                          </div>
                          <span className="text-[12.5px] leading-snug">{option.text}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Exam Pagination navigation */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <button
                    onClick={() => setActiveQuestionIdx(prev => Math.max(0, prev - 1))}
                    disabled={activeQuestionIdx === 0}
                    className="px-4 py-2 bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-white/5 border border-white/5 disabled:cursor-not-allowed text-xs font-bold text-white rounded-xl transition-all outline-none cursor-pointer"
                  >
                    Anterior
                  </button>

                  <div className="flex gap-1.5">
                    {currentQuestions.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveQuestionIdx(idx)}
                        className={`w-7 py-1.5 rounded-lg text-xs font-bold transition-all border-0 cursor-pointer
                          ${activeQuestionIdx === idx 
                            ? 'bg-cyan-500 text-slate-950 font-black' 
                            : selectedAnswers[currentQuestions[idx].id] 
                              ? 'bg-slate-800 text-cyan-400 border border-cyan-500/20' 
                              : 'bg-slate-900 text-zinc-500'
                          }`}
                      >
                        {idx + 1}
                      </button>
                    ))}
                  </div>

                  {activeQuestionIdx < currentQuestions.length - 1 ? (
                    <button
                      onClick={() => setActiveQuestionIdx(prev => Math.min(currentQuestions.length - 1, prev + 1))}
                      className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-indigo-500 border-0 text-slate-950 font-black text-xs rounded-xl transition-all outline-none cursor-pointer"
                    >
                      Próxima
                    </button>
                  ) : (
                    <button
                      onClick={calculateScore}
                      disabled={Object.keys(selectedAnswers).length < currentQuestions.length}
                      className="px-5 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 border-0 disabled:opacity-40 disabled:cursor-not-allowed py-2 text-white font-bold text-xs rounded-xl hover:shadow-[0_0_12px_rgba(16,185,129,0.3)] transition-all outline-none cursor-pointer"
                    >
                      Finalizar Caderno
                    </button>
                  )}
                </div>

              </div>

              {/* Sidebar AI Pedagogical Assistant context advisor */}
              <div className="space-y-6">
                
                {/* 1. Descritor Pedagógico Panel */}
                <div className="p-5 bg-slate-900/50 border border-white/10 rounded-2xl space-y-3 text-xs leading-relaxed">
                  <div className="flex items-center gap-2 text-cyan-400 font-bold">
                    <BookOpen className="w-4 h-4" />
                    <span className="uppercase tracking-wider font-semibold">Análise de Matriz</span>
                  </div>
                  <div className="space-y-1.5 text-zinc-200">
                    <div className="font-extrabold text-[12.5px] leading-tight text-white mb-2">
                      {currentQuestions[activeQuestionIdx].descriptor}
                    </div>
                    <p className="text-zinc-300 text-[11px] leading-relaxed select-text">
                      {currentQuestions[activeQuestionIdx].pedagogy}
                    </p>
                  </div>
                </div>

                {/* 2. VAAR 3/VAAR Compliance Metas Indicator widget */}
                <div className="p-5 bg-gradient-to-br from-[#0a1023] to-[#121c40] border border-slate-800 shadow-md rounded-2xl space-y-3 text-xs">
                  <div className="flex items-center gap-2 text-purple-400 font-bold uppercase tracking-wider font-mono">
                    <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                    <span>Indicador VAAR 3</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-[11px] font-semibold text-zinc-300">
                      <span>Status da Condicionalidade</span>
                      <span className="text-emerald-400">Regularizada (Lexium Hub)</span>
                    </div>
                    {/* Fake analytics bar */}
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400" style={{ width: '84%' }} />
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-normal select-text">
                      O monitoramento de lacunas por descritor auxilia prefeituras a justificarem a distribuição de incentivos financeiros e cumprimento das metas do FUNDEB.
                    </p>
                  </div>
                </div>

                {/* Action quick help widget */}
                <div className="p-5 bg-slate-950/40 border border-white/5 rounded-2xl text-[11px] text-zinc-400 leading-relaxed text-center font-medium">
                  Todos os gabaritos e matrizes são ajustados em tempo real às portarias mais recentes do INEP e Saresp de São Paulo.
                </div>

              </div>

            </div>
          )}

          {/* FLOW STEP 4: COMPLETED SCORECARD & STATS PEDAGOGY REPORT */}
          {flow === 'completed' && (
            <div className="space-y-6">
              
              {/* Scorecard Hero card */}
              <div className="p-7 bg-[#0f1d3e]/80 border border-white/10 rounded-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-6">
                
                {/* Score Dial conceptually rendered visually */}
                <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-95">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                    <circle 
                      cx="50" cy="50" r="40" fill="none" 
                      stroke="url(#scoreGrad)" 
                      strokeWidth="10" 
                      strokeDasharray={`${2 * Math.PI * 40}`}
                      strokeDashoffset={`${2 * Math.PI * 40 * (1 - (scoreSimulated || 0) / 100)}`}
                      strokeLinecap="round"
                    />
                    <defs>
                      <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#22d3ee" />
                        <stop offset="100%" stopColor="#a855f7" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center font-sans">
                    <span className="text-3xl font-black text-white leading-none tracking-tighter">{scoreSimulated}%</span>
                    <span className="text-[9px] text-[#22d3ee] font-mono tracking-widest font-black uppercase mt-1">Acertos</span>
                  </div>
                </div>

                {/* Pedagogy outcome feedback */}
                <div className="space-y-1.5 text-center md:text-left">
                  <div className="flex items-center justify-center md:justify-start gap-2">
                    <span className="text-[9.5px] uppercase font-black px-2.5 py-1 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20 tracking-wider">Simulação Bem-Sucedida</span>
                    <span className="text-zinc-500 text-xs">•</span>
                    <span className="text-zinc-400 font-semibold text-xs">{matrix} Matriz ({grade})</span>
                  </div>
                  <h3 className="text-base md:text-lg font-extrabold text-white tracking-tight leading-snug">
                    Relatório Diagnóstico Emitido com Inteligência Artificial
                  </h3>
                  <p className="text-xs text-zinc-300 leading-relaxed max-w-xl">
                    Os dados deste simulado sugerem que sua turma de {grade} apresenta ótimo nível inicial nos descritores avaliados de {subject}. Algumas lacunas localizadas merecem atenção na matriz curricular.
                  </p>
                </div>
              </div>

              {/* Detailed Vulnerability matrix tables */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Mapeamento por Descritores/Habilidades */}
                <div className="p-5.5 bg-slate-900/40 border border-white/5 rounded-2xl space-y-4">
                  <h4 className="text-xs font-black text-cyan-400 tracking-wider uppercase font-mono flex items-center gap-2">
                    <BarChart2 className="w-4.5 h-4.5" />
                    <span>Habilidades & Acertos por Descritor</span>
                  </h4>
                  
                  <div className="space-y-3.5">
                    {currentQuestions.map((q, idx) => {
                      const ans = selectedAnswers[q.id];
                      const isCorrect = ans === q.correct;
                      return (
                        <div key={q.id} className="p-3 bg-[#0d1c3a]/50 border border-slate-800 rounded-xl flex justify-between items-center gap-4 text-xs">
                          <div className="space-y-1">
                            <span className="text-[10px] bg-slate-800 text-zinc-400 font-bold px-2 py-0.5 rounded font-mono">Q{idx + 1} - Descritor</span>
                            <div className="text-[11.5px] font-semibold text-white leading-none truncate max-w-[200px] md:max-w-[280px]">
                              {q.descriptor}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] text-zinc-400 font-semibold">Gabarito: <strong>{q.correct}</strong> (Você: {ans})</span>
                            <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shadow-sm
                              ${isCorrect ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                              {isCorrect ? '✓' : '✗'}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Plano de Remediação Pedagógica (Actionable Insights) focused on VAAR 3 */}
                <div className="p-5.5 bg-[#12142e]/60 border border-white/10 rounded-2xl space-y-4">
                  <h4 className="text-xs font-black text-purple-400 tracking-wider uppercase font-mono flex items-center gap-2">
                    <Brain className="w-4.5 h-4.5" />
                    <span>Plano de Remediação Pedagógica (VAAR 3)</span>
                  </h4>

                  <div className="space-y-3 text-xs text-zinc-300 leading-relaxed">
                    <p className="select-text">
                      O algoritmo Lexium IA recomenda para as próximas semanas:
                    </p>
                    <ul className="space-y-2.5 pl-4 list-disc select-text font-medium text-[11.5px]">
                      <li>Intensificar o uso do <strong>Lexium Hub</strong> com foco nos alunos mapeados em zonas críticas.</li>
                      <li>Reforçar a identificação e interpretação de recursos não verbais durante as atividades diárias de Língua Portuguesa.</li>
                      <li>Utilizar o <strong>Gabaritador Instantâneo do Simulador</strong> para diminuir o tempo de correção de semanas para menos de 10 segundos.</li>
                    </ul>
                    <div className="p-3.5 bg-purple-500/5 border border-purple-500/20 rounded-xl flex items-start gap-2.5 mt-2">
                      <AlertTriangle className="w-4.5 h-4.5 text-purple-400 shrink-0 mt-0.5" />
                      <p className="text-[11px] text-purple-300 leading-normal select-text">
                        <strong>Nota Técnica:</strong> Este relatório de vulnerabilidades cumpre as diretrizes regulatórias estaduais e federais de assessoria técnica continuada.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

              {/* Action operations row footer buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  onClick={handleRestart}
                  className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 text-zinc-300 hover:text-white rounded-xl text-xs font-bold transition-all outline-none cursor-pointer flex items-center justify-center gap-2"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Realizar Novo Simulado</span>
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-400 to-indigo-500 hover:shadow-lg border-0 text-slate-950 font-black text-xs rounded-xl transition-all outline-none cursor-pointer"
                >
                  Confirmar e Sincronizar Relatórios Educacionais
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
