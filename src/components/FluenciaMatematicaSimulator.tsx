import React, { useState, useEffect, useRef } from 'react';
import { Student, Assessment } from '../types';
import { ArrowLeft, Sparkles, CheckCircle, Play, Square, RotateCcw, Printer, FileText, Lock } from 'lucide-react';

interface FluenciaMatematicaSimulatorProps {
  students: Student[];
  onBack: () => void;
  onSaveAssessment: (assessment: Assessment) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

interface MathProblem {
  num1: number;
  num2: number;
  operation: '+' | '-' | '*';
  answer: number;
}

export default function FluenciaMatematicaSimulator({
  students,
  onBack,
  onSaveAssessment,
  isLoggedIn,
  onOpenLogin
}: FluenciaMatematicaSimulatorProps) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [phase, setPhase] = useState<'selection' | 'test' | 'results'>('selection');

  // Test states
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [currentProblem, setCurrentProblem] = useState<MathProblem | null>(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptedCount, setAttemptedCount] = useState(0);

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

  const generateProblem = (): MathProblem => {
    const ops: ('+' | '-' | '*')[] = ['+', '-', '*'];
    const operation = ops[Math.floor(Math.random() * ops.length)];
    let num1 = 0;
    let num2 = 0;
    let answer = 0;

    if (operation === '+') {
      num1 = Math.floor(Math.random() * 50) + 1;
      num2 = Math.floor(Math.random() * 50) + 1;
      answer = num1 + num2;
    } else if (operation === '-') {
      num1 = Math.floor(Math.random() * 80) + 20;
      num2 = Math.floor(Math.random() * num1) + 1; // ensure positive results
      answer = num1 - num2;
    } else {
      num1 = Math.floor(Math.random() * 10) + 1;
      num2 = Math.floor(Math.random() * 10) + 1;
      answer = num1 * num2;
    }

    return { num1, num2, operation, answer };
  };

  const handleStartTest = () => {
    if (!selectedStudentId) return;
    setCorrectCount(0);
    setAttemptedCount(0);
    setTimeLeft(60);
    setUserAnswer('');
    setCurrentProblem(generateProblem());
    setIsPlaying(true);
    setPhase('test');
    setAiReport('');
    setGenerationError('');
  };

  const handleEndTest = () => {
    setIsPlaying(false);
    setPhase('results');
  };

  const handleAnswerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProblem || userAnswer === '') return;

    const parsedAns = parseInt(userAnswer);
    const isCorrect = parsedAns === currentProblem.answer;

    if (isCorrect) {
      setCorrectCount(prev => prev + 1);
    }
    setAttemptedCount(prev => prev + 1);
    setUserAnswer('');
    setCurrentProblem(generateProblem());
  };

  const handleSaveResult = () => {
    if (!selectedStudent) return;

    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
    const resultDetails = {
      correct: correctCount,
      attempted: attemptedCount,
      accuracy: accuracy,
      difficulty: 'Misto',
      category: 'Operações Básicas (Soma/Subtração/Mult)'
    };

    const status = correctCount >= 40 ? 'Avançado' : correctCount >= 20 ? 'Intermediário' : 'Iniciante';

    const newAssessment: Assessment = {
      id: 'math_' + Date.now(),
      studentId: selectedStudent.id,
      appId: 'math',
      date: new Date().toISOString().split('T')[0],
      score: correctCount,
      scoreLabel: `${correctCount} OPM`,
      status: status === 'Iniciante' ? 'Alerta' : 'Normal',
      details: resultDetails,
      aiInsight: aiReport ? aiReport : undefined
    };

    onSaveAssessment(newAssessment);
    alert('Avaliação de Fluência Matemática salva com sucesso!');
  };

  const handleGenerateAIReport = async () => {
    if (!selectedStudent) return;
    setIsGeneratingReport(true);
    setGenerationError('');
    setAiReport('');

    const accuracy = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;
    const status = correctCount >= 40 ? 'Excelente / Avançado' : correctCount >= 20 ? 'Moderado / Intermediário' : 'Insuficiente / Dificuldade Severa de Automação';

    try {
      const response = await fetch('/api/gemini/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          appName: 'Fluência em Matemática',
          scoreLabel: `${correctCount} OPM (Operações Corretas por Minuto)`,
          status: status,
          details: {
            correct: correctCount,
            attempted: attemptedCount,
            accuracy: accuracy,
            difficulty: 'Misto',
            category: 'Cálculo Mental e Operações Básicas'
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

  const accuracyPercent = attemptedCount > 0 ? Math.round((correctCount / attemptedCount) * 100) : 0;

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
          Simulador Fluência Matemática
        </span>
      </div>

      {/* PHASE 1: SELECTION */}
      {phase === 'selection' && (
        <div className="max-w-xl mx-auto py-6">
          <div className="text-center mb-8">
            <span className="text-[52px] block mb-4 select-none">🧮</span>
            <h2 className="text-2xl font-black text-lexium-navy tracking-tight mb-2">Avaliação de Fluência Matemática</h2>
            <p className="text-lexium-muted leading-relaxed">
              Mapeie a velocidade de processamento aritmético (OPM - Operações por Minuto) e a precisão de cálculo mental do estudante em operações básicas mistas sob o tempo de 60 segundos.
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
              Iniciar Desafio de Cálculo
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2: CALCULATOR TEST */}
      {phase === 'test' && selectedStudent && currentProblem && (
        <div className="max-w-xl mx-auto py-2">
          {/* Top Panel */}
          <div className="flex justify-between items-center bg-lexium-navy text-white rounded-2xl p-4 mb-8">
            <div className="text-xs">
              <p className="text-white/50">Aluno: <strong className="text-white">{selectedStudent.name}</strong></p>
              <p className="text-[#06d6c9] font-bold mt-0.5">Corretas: {correctCount} / {attemptedCount}</p>
            </div>

            <div className="text-right">
              <p className="text-[10px] text-white/50 uppercase font-black tracking-widest">Tempo Restante</p>
              <p className="text-xl font-bold font-mono text-lexium-orange animate-pulse">{timeLeft} Segundos</p>
            </div>
          </div>

          {/* Equation box & Form input */}
          <div className="bg-gradient-to-tr from-white to-lexium-line/20 border border-lexium-line rounded-3xl p-8 text-center shadow-lg shadow-lexium-purple/5">
            <div className="text-5xl font-extrabold text-lexium-navy tracking-normal mb-8 flex justify-center items-center gap-4 select-none">
              <span>{currentProblem.num1}</span>
              <span className="text-lexium-purple">{currentProblem.operation === '*' ? '×' : currentProblem.operation}</span>
              <span>{currentProblem.num2}</span>
              <span className="text-lexium-muted">=</span>
            </div>

            <form onSubmit={handleAnswerSubmit} className="flex flex-col gap-4">
              <input
                type="number"
                pattern="[0-9]*"
                inputMode="numeric"
                autoFocus
                required
                placeholder="?"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full bg-slate-50 border-2 border-lexium-line text-center text-4xl font-extrabold text-lexium-navy tracking-wider py-4 rounded-2xl outline-none focus:border-lexium-blue focus:bg-white focus:ring-1 focus:ring-lexium-blue"
              />
              <button
                type="submit"
                className="w-full border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-3.5 font-bold text-sm tracking-wide cursor-pointer hover:opacity-95"
              >
                Responder / Avançar ↵
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PHASE 3: RESULTS PANEL AND AI REPORT */}
      {phase === 'results' && selectedStudent && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start py-2">
          {/* Stats Card */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-[#020b18] to-lexium-navy text-white rounded-3xl p-7 flex flex-col gap-6 relative overflow-hidden shadow-xl shadow-lexium-navy/15">
              <div>
                <p className="text-xs text-white/50 font-semibold tracking-wider uppercase">Fim de Jogo • Resultado</p>
                <h3 className="text-2xl font-black text-lexium-cyan mt-1">{selectedStudent.name}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Cálculo Rápido</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{correctCount}</span>
                    <span className="text-xs text-lexium-cyan font-bold">OPM</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Taxa de Precisão</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{accuracyPercent}%</span>
                    <span className="text-xs text-lexium-cyan font-bold">acertos</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4 col-span-2 flex items-center justify-between">
                  <span className="text-white/70 text-xs font-semibold">Operações Respondidas:</span>
                  <span className="font-mono font-bold text-lg text-white">{correctCount} corretas de {attemptedCount}</span>
                </div>
              </div>

              {/* Status Classification */}
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-xs">
                <CheckCircle className={`w-5 h-5 shrink-0 ${correctCount >= 20 ? 'text-lexium-green' : 'text-lexium-orange'}`} />
                <p className="leading-normal text-white/80">
                  Desempenho classificado como <strong className="text-white">{correctCount >= 40 ? 'Avançado / Excelente' : correctCount >= 20 ? 'Intermediário / Adequado' : 'Abaixo da Média / Alerta'}</strong>.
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
                Novo Teste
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
                              <title>Velocidade de Fluência Matemática - Lexium</title>
                              <style>
                                body { font-family: sans-serif; padding: 40px; color: #06172f; line-height: 1.6; }
                                h1 { color: #1765ff; border-bottom: 2px solid #1765ff; padding-bottom: 10px; }
                                h2, h3 { color: #6627e8; margin-top: 25px; }
                                p { text-align: justify; }
                                .meta { margin-bottom: 30px; background: #eef4ff; padding: 15px; border-radius: 8px; }
                              </style>
                            </head>
                            <body>
                              <h1>Lexium Hub Educacional</h1>
                              <div class="meta">
                                <strong>Aluno:</strong> ${selectedStudent.name}<br/>
                                <strong>Triagem:</strong> Fluência em Matemática (OPM)<br/>
                                <strong>Escore:</strong> ${correctCount} OPM (Precisão de ${accuracyPercent}%)<br/>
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
                      <p className="font-bold text-sm">Gerando Plano Pedagógico de Matemática...</p>
                      <p className="text-xs text-white/50 animate-pulse">Computando velocidade operacional no Gemini...</p>
                    </div>
                  ) : (
                    <>
                      <FileText className="w-12 h-12 text-lexium-cyan mb-4 opacity-80" />
                      <h4 className="font-bold text-base mb-2">Relatório Inteligente IA</h4>
                      <p className="text-xs text-white/70 max-w-[280px] mb-6">
                        Gere análises detalhadas de dyscalculia, velocidade operacional de cálculo, e planos individuais de automatização numérica direcionados para a sala de aula.
                      </p>
                      <button
                        onClick={handleGenerateAIReport}
                        className="border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-3.5 px-6 font-black text-xs cursor-pointer shadow-lg shadow-lexium-purple/20 hover:opacity-95 active:scale-95 transition-all flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Gerar Relatório de Matemática</span>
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
                    A geração de relatórios de raciocínio numérico e planos domiciliares está disponível apenas para usuários autenticados.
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
