import React, { useState, useEffect, useRef } from 'react';
import { Student, Assessment } from '../types';
import { ArrowLeft, Sparkles, CheckCircle, Play, Square, RotateCcw, Printer, FileText, Lock } from 'lucide-react';
import { VOCABULARIO_BILINGUE } from '../data';

interface FluenciaBilingueSimulatorProps {
  students: Student[];
  onBack: () => void;
  onSaveAssessment: (assessment: Assessment) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

interface MatchNode {
  id: string;
  word: string;
  type: 'en' | 'pt';
  matchId: string;
}

export default function FluenciaBilingueSimulator({
  students,
  onBack,
  onSaveAssessment,
  isLoggedIn,
  onOpenLogin
}: FluenciaBilingueSimulatorProps) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [phase, setPhase] = useState<'selection' | 'test' | 'results'>('selection');

  // Simulator states
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [leftWords, setLeftWords] = useState<MatchNode[]>([]);
  const [rightWords, setRightWords] = useState<MatchNode[]>([]);
  const [selectedLeft, setSelectedLeft] = useState<MatchNode | null>(null);
  const [selectedRight, setSelectedRight] = useState<MatchNode | null>(null);
  const [matchesCount, setMatchesCount] = useState(0);
  const [errorsCount, setErrorsCount] = useState(0);
  
  // Completed matches for visual feedback
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});

  // AI report states
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [aiReport, setAiReport] = useState('');
  const [generationError, setGenerationError] = useState('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const selectedStudent = students.find(s => s.id === selectedStudentId);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleEndTest();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Load a batch of vocabulary words (e.g. 5 random pairs)
  const loadVocabBatch = () => {
    const shuffled = [...VOCABULARIO_BILINGUE].sort(() => 0.5 - Math.random());
    const batch = shuffled.slice(0, 5);

    const left = batch.map((item, idx) => ({
      id: `en_${idx}_${Date.now()}`,
      word: item.en,
      type: 'en' as const,
      matchId: item.en // match identification
    })).sort(() => 0.5 - Math.random());

    const right = batch.map((item, idx) => ({
      id: `pt_${idx}_${Date.now()}`,
      word: item.pt,
      type: 'pt' as const,
      matchId: item.en // match identification
    })).sort(() => 0.5 - Math.random());

    setLeftWords(left);
    setRightWords(right);
    setSelectedLeft(null);
    setSelectedRight(null);
  };

  const handleStartTest = () => {
    if (!selectedStudentId) return;
    setMatchesCount(0);
    setErrorsCount(0);
    setTimeLeft(60);
    setMatchedIds({});
    loadVocabBatch();
    setIsPlaying(true);
    setPhase('test');
    setAiReport('');
    setGenerationError('');
  };

  const handleEndTest = () => {
    setIsPlaying(false);
    setPhase('results');
  };

  const handleNodeClick = (node: MatchNode) => {
    if (!isPlaying || matchedIds[node.matchId]) return;

    if (node.type === 'en') {
      setSelectedLeft(node);
      // check match if right is already selected
      if (selectedRight) {
        checkMatch(node, selectedRight);
      }
    } else {
      setSelectedRight(node);
      // check match if left is already selected
      if (selectedLeft) {
        checkMatch(selectedLeft, node);
      }
    }
  };

  const checkMatch = (left: MatchNode, right: MatchNode) => {
    const isCorrect = left.matchId === right.matchId;

    if (isCorrect) {
      setMatchesCount(prev => prev + 1);
      setMatchedIds(prev => ({ ...prev, [left.matchId]: true }));
      
      // Clear selection
      setSelectedLeft(null);
      setSelectedRight(null);

      // Check if all 5 words of current batch are matched, then load next
      const currentMatchedCount = Object.keys(matchedIds).length + 1; // plus current one
      if (currentMatchedCount % 5 === 0) {
        loadVocabBatch();
      }
    } else {
      setErrorsCount(prev => prev + 1);
      // Reset selection on failure with quick flash (optionally handles state)
      setSelectedLeft(null);
      setSelectedRight(null);
    }
  };

  const handleSaveResult = () => {
    if (!selectedStudent) return;

    const totalAttempts = matchesCount + errorsCount;
    const accuracy = totalAttempts > 0 ? Math.round((matchesCount / totalAttempts) * 100) : 0;

    const resultDetails = {
      englishWords: Math.round(matchesCount * 0.4),
      portugueseWords: Math.round(matchesCount * 0.6),
      totalMatched: matchesCount,
      accuracy: accuracy,
      timeInSeconds: 60 - timeLeft
    };

    const status = matchesCount >= 25 ? 'Avançado' : matchesCount >= 10 ? 'Intermediário' : 'Iniciante';

    const newAssessment: Assessment = {
      id: 'bilingual_' + Date.now(),
      studentId: selectedStudent.id,
      appId: 'bilingual',
      date: new Date().toISOString().split('T')[0],
      score: matchesCount,
      scoreLabel: `${matchesCount} Pareamentos/Min`,
      status: status === 'Iniciante' ? 'Alerta' : 'Normal',
      details: resultDetails,
      aiInsight: aiReport ? aiReport : undefined
    };

    onSaveAssessment(newAssessment);
    alert('Avaliação de Fluência Bilíngue salva com sucesso!');
  };

  const handleGenerateAIReport = async () => {
    if (!selectedStudent) return;
    setIsGeneratingReport(true);
    setGenerationError('');
    setAiReport('');

    const totalAttempts = matchesCount + errorsCount;
    const accuracy = totalAttempts > 0 ? Math.round((matchesCount / totalAttempts) * 100) : 0;
    const status = matchesCount >= 25 ? 'Leitor Bilíngue Fluente' : matchesCount >= 10 ? 'Leitor Bilíngue Intermediário' : 'Indicativo de Dificuldade de Transição de Idioma';

    try {
      const response = await fetch('/api/gemini/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          appName: 'Fluência Bilíngue',
          scoreLabel: `${matchesCount} Correspondências por Minuto`,
          status: status,
          details: {
            englishWords: Math.round(matchesCount * 0.4),
            portugueseWords: Math.round(matchesCount * 0.6),
            totalMatched: matchesCount,
            accuracy: accuracy,
            timeInSeconds: 60
          }
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setAiReport(data.text);
      } else {
        setGenerationError(data.error || 'Erro inesperado.');
      }
    } catch (err) {
      setGenerationError('Não foi possível conectar ao servidor para obter recomendações.');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const totalAttempts = matchesCount + errorsCount;
  const accuracyPercent = totalAttempts > 0 ? Math.round((matchesCount / totalAttempts) * 100) : 0;

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 border border-lexium-line shadow-[0_16px_40px_rgba(15,23,42,0.06)] min-h-[500px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-8 pb-4 border-b border-lexium-line">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-lexium-navy hover:text-lexium-purple font-bold border-0 bg-transparent cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar ao Hub</span>
        </button>
        <span className="bg-lexium-purple/10 text-lexium-purple px-4 py-1.5 rounded-full text-xs font-black tracking-wide uppercase">
          Simulador Fluência Bilíngue
        </span>
      </div>

      {/* PHASE 1: SELECTION */}
      {phase === 'selection' && (
        <div className="max-w-xl mx-auto py-6">
          <div className="text-center mb-8">
            <span className="text-[52px] block mb-4 select-none">🌐</span>
            <h2 className="text-2xl font-black text-lexium-navy tracking-tight mb-2">Avaliação de Fluência Bilíngue</h2>
            <p className="text-lexium-muted leading-relaxed">
              Meça o tempo de transição linguística através de um jogo interativo de pareamento de vocabulário inglês-português, mapeando velocidade cognitiva de correlação semântica.
            </p>
          </div>

          <div className="bg-lexium-line/30 p-6 rounded-2xl border border-lexium-line/50 flex flex-col gap-5">
            <div>
              <label className="block text-xs font-black text-lexium-navy uppercase tracking-wider mb-2">Aluno avaliado</label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full bg-white border border-lexium-line rounded-xl px-4 py-3.5 font-medium text-lexium-navy shadow-sm outline-none focus:border-lexium-purple"
              >
                <option value="">-- Escolha um aluno --</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>{student.name} ({student.school})</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleStartTest}
              disabled={!selectedStudentId}
              className="w-full border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-4 font-black transition-all shadow-[0_12px_22px_rgba(23,101,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Iniciar Pareamento Bilíngue
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2: MATCHING QUIZ */}
      {phase === 'test' && selectedStudent && (
        <div className="max-w-2xl mx-auto py-2">
          {/* Top Info Bar */}
          <div className="flex justify-between items-center bg-[#06172f] text-white rounded-2xl p-4 mb-8">
            <div>
              <p className="text-xs text-white/50">Avaliação Bilíngue</p>
              <h4 className="font-extrabold text-sm text-lexium-cyan">{selectedStudent.name}</h4>
            </div>

            <div className="flex items-center gap-6">
              <span className="text-sm font-bold text-lexium-green">Pares: {matchesCount}</span>
              <span className="text-sm font-bold text-lexium-orange">Erros: {errorsCount}</span>
              <div className="h-8 w-px bg-white/20"></div>
              <span className="text-xl font-bold font-mono text-white">{timeLeft}s</span>
            </div>
          </div>

          {/* Interactive grid */}
          <div className="grid grid-cols-2 gap-8 bg-lexium-line/20 border border-lexium-line rounded-3xl p-8 min-h-[340px]">
            {/* English column (Left) */}
            <div className="flex flex-col gap-4">
              <span className="text-center text-xs font-black uppercase text-lexium-purple tracking-widest mb-2">Inglês</span>
              {leftWords.map(node => {
                const isMatched = matchedIds[node.matchId];
                const isSelected = selectedLeft?.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => handleNodeClick(node)}
                    disabled={isMatched}
                    className={`border text-center py-4 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer outline-none active:scale-[0.98]
                      ${isMatched 
                        ? 'bg-lexium-purple/10 border-transparent text-lexium-purple/35 cursor-not-allowed line-through' 
                        : isSelected 
                          ? 'bg-lexium-purple border-lexium-purple text-white shadow-md'
                          : 'bg-white border-lexium-line text-lexium-navy hover:border-lexium-purple hover:bg-lexium-purple/[0.02]'
                      }`}
                  >
                    {node.word}
                  </button>
                );
              })}
            </div>

            {/* Portuguese column (Right) */}
            <div className="flex flex-col gap-4">
              <span className="text-center text-xs font-black uppercase text-lexium-blue tracking-widest mb-2">Português</span>
              {rightWords.map(node => {
                const isMatched = matchedIds[node.matchId];
                const isSelected = selectedRight?.id === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => handleNodeClick(node)}
                    disabled={isMatched}
                    className={`border text-center py-4 rounded-xl font-bold text-sm transition-all duration-150 cursor-pointer outline-none active:scale-[0.98]
                      ${isMatched 
                        ? 'bg-lexium-blue/10 border-transparent text-lexium-blue/35 cursor-not-allowed line-through' 
                        : isSelected 
                          ? 'bg-lexium-blue border-lexium-blue text-white shadow-md'
                          : 'bg-white border-lexium-line text-lexium-navy hover:border-lexium-blue hover:bg-lexium-blue/[0.02]'
                      }`}
                  >
                    {node.word}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: RESULTS CARD & AI GENERATION */}
      {phase === 'results' && selectedStudent && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start py-2">
          {/* Stats card */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#020b18] to-lexium-navy text-white rounded-3xl p-7 flex flex-col gap-6 relative overflow-hidden shadow-xl shadow-lexium-navy/15">
              <div>
                <p className="text-xs text-white/50 font-semibold tracking-wider uppercase">Fim de Jogo • Resultados</p>
                <h3 className="text-2xl font-black text-lexium-cyan mt-1">{selectedStudent.name}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Taxa de Pareamento</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{matchesCount}</span>
                    <span className="text-xs text-lexium-cyan font-bold">Pares/Min</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Precisão Léxica</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{accuracyPercent}%</span>
                    <span className="text-xs text-lexium-cyan font-bold">acertos</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Palavras Corretas</span>
                  <span className="text-xl font-bold text-white">{matchesCount * 2} palavras</span>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Total de Erros</span>
                  <span className="text-xl font-bold text-lexium-orange">{errorsCount}</span>
                </div>
              </div>

              {/* Status Classification */}
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-xs">
                <CheckCircle className={`w-5 h-5 shrink-0 ${matchesCount >= 15 ? 'text-lexium-green' : 'text-lexium-orange'}`} />
                <p className="leading-normal text-white/80">
                  A velocidade de transição semântica e vocabulário bilíngue é classificada como <strong className="text-white">{matchesCount >= 25 ? 'Fluência Avançada' : matchesCount >= 10 ? 'Intermediária / Adequada' : 'Baixo tempo de resposta / Alerta'}</strong>.
                </p>
              </div>
            </div>

            {/* Quick Actions (Save & Reset) */}
            <div className="flex gap-4">
              <button
                onClick={handleSaveResult}
                className="flex-1 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white hover:opacity-95 border-0 rounded-xl py-4 font-black text-sm cursor-pointer active:scale-95 transition-all text-center flex items-center justify-center gap-2 shadow-md"
              >
                <CheckCircle className="w-5 h-5 text-lexium-cyan" />
                <span>Salvar Avaliação</span>
              </button>
              <button
                onClick={() => setPhase('selection')}
                className="border border-lexium-line text-lexium-navy bg-white hover:bg-lexium-line/10 rounded-xl py-4 px-6 font-bold text-sm cursor-pointer active:scale-95 transition-all"
              >
                Nova Triagem
              </button>
            </div>
          </div>

          {/* AI Pedagogical Insights (Gemini) */}
          <div className="space-y-6">
            <div className="bg-gradient-to-tr from-lexium-navy to-[#0b213f] text-white rounded-3xl p-6 shadow-xl shadow-lexium-navy/15 min-h-[415px] flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-lexium-cyan animate-pulse" />
                  <h3 className="font-extrabold text-lg">Pedagogical Insights AI</h3>
                </div>
                <span className="bg-white/10 text-lexium-cyan text-[10px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase">
                  Powered by Gemini-3.5
                </span>
              </div>

              {aiReport ? (
                /* Markdown Result */
                <div className="flex-grow flex flex-col justify-between">
                  <div className="max-h-[350px] overflow-y-auto text-sm text-slate-100/90 leading-relaxed pr-2 space-y-4 mb-5">
                    {aiReport.split('\n').map((line, idx) => {
                      if (line.startsWith('##')) {
                        return <h4 key={idx} className="font-extrabold text-base text-lexium-cyan mt-4 mb-2">{line.replace('##', '').trim()}</h4>;
                      }
                      if (line.startsWith('**') || line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') || line.startsWith('4.')) {
                        return <p key={idx} className="font-bold text-white mt-2">{line}</p>;
                      }
                      return <p key={idx}>{line}</p>;
                    })}
                  </div>
                  <button 
                    onClick={() => {
                      const printWindow = window.open('', '_blank');
                      if (printWindow) {
                        printWindow.document.write(`
                          <html>
                            <head>
                              <title>Velocidade de Fluência Bilíngue - Lexium</title>
                              <style>
                                body { font-family: sans-serif; padding: 40px; color: #06172f; line-height: 1.6; }
                                h1 { color: #ff6a00; border-bottom: 2px solid #ff6a00; padding-bottom: 10px; }
                                h2, h3 { color: #1765ff; margin-top: 25px; }
                                p { text-align: justify; }
                                .meta { margin-bottom: 30px; background: #ffedd5; padding: 15px; border-radius: 8px; }
                              </style>
                            </head>
                            <body>
                              <h1>Lexium Hub Educacional</h1>
                              <div class="meta">
                                <strong>Aluno:</strong> ${selectedStudent.name}<br/>
                                <strong>Triagem:</strong> Fluência Bilíngue (Termos por Minuto)<br/>
                                <strong>Escore:</strong> ${matchesCount} Correspondências (Precisão de ${accuracyPercent}%)<br/>
                                <strong>Data de Emissão:</strong> ${new Date().toLocaleDateString('pt-BR')}
                              </div>
                              <div>
                                ${aiReport.replace(/\n/g, '<br/>').replace(/##(.*)/g, '<h2>$1</h2>')}
                              </div>
                            </body>
                          </html>
                        `);
                        printWindow.document.close();
                        printWindow.print();
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 bg-white/10 hover:bg-white/15 text-white font-extrabold rounded-xl text-xs border-0 cursor-pointer transition-all"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Imprimir Relatório</span>
                  </button>
                </div>
              ) : isLoggedIn ? (
                /* Trigger report generation */
                <div className="flex-grow flex flex-col justify-center items-center text-center p-6">
                  {isGeneratingReport ? (
                    <div className="space-y-4">
                      <div className="w-10 h-10 border-4 border-lexium-cyan border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <p className="font-bold text-sm">Gerando Plano Pedagógico Bilíngue...</p>
                      <p className="text-xs text-white/50 animate-pulse">Cruzando dados de transição mental no Gemini...</p>
                    </div>
                  ) : (
                    <>
                      <FileText className="w-12 h-12 text-lexium-cyan mb-4 opacity-80" />
                      <h4 className="font-bold text-base mb-2">Relatório Inteligente IA</h4>
                      <p className="text-xs text-white/70 max-w-[280px] mb-6">
                        Produza uma análise abrangente das forças e lacunas de transição de linguagem, com recomendações de imersão leve domiciliar e estratégias para a Escola.
                      </p>
                      <button
                        onClick={handleGenerateAIReport}
                        className="border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-3.5 px-6 font-black text-xs cursor-pointer shadow-lg shadow-lexium-purple/20 hover:opacity-95 active:scale-95 transition-all flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Gerar Relatório Bilíngue</span>
                      </button>
                      {generationError && (
                        <p className="text-xs text-red-400 mt-4 max-w-xs">{generationError}</p>
                      )}
                    </>
                  )}
                </div>
              ) : (
                /* Login Required */
                <div className="flex-grow flex flex-col justify-center items-center text-center p-6">
                  <Lock className="w-12 h-12 text-lexium-cyan mb-4 opacity-60" />
                  <h4 className="font-bold text-base mb-2">Recurso Premium Bloqueado</h4>
                  <p className="text-xs text-white/70 max-w-[280px] mb-6">
                    A análise de transição cognitiva bilíngue está disponível apenas para usuários autenticados.
                  </p>
                  <button
                    onClick={onOpenLogin}
                    className="border-0 bg-white text-lexium-navy font-bold rounded-xl py-3 px-6 text-xs cursor-pointer hover:bg-slate-100 transition-colors"
                  >
                    Fazer Login Agora
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
