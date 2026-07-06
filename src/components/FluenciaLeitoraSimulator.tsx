import React, { useState, useEffect, useRef } from 'react';
import { Student, Assessment } from '../types';
import { ArrowLeft, Sparkles, CheckCircle, Play, Square, RotateCcw, Printer, FileText, Lock } from 'lucide-react';
import { LEITURA_TEXTS } from '../data';

interface FluenciaLeitoraSimulatorProps {
  students: Student[];
  onBack: () => void;
  onSaveAssessment: (assessment: Assessment) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

export default function FluenciaLeitoraSimulator({
  students,
  onBack,
  onSaveAssessment,
  isLoggedIn,
  onOpenLogin
}: FluenciaLeitoraSimulatorProps) {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedTextIdx, setSelectedTextIdx] = useState(0);
  const [phase, setPhase] = useState<'selection' | 'reading' | 'results'>('selection');

  // Reading states
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [clickedErrorWords, setClickedErrorWords] = useState<Record<number, boolean>>({});
  const [lastReadWordIdx, setLastReadWordIdx] = useState(-1); // To support finishing the assessment early

  // Final statistics states
  const [wcpm, setWcpm] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [totalReadCount, setTotalReadCount] = useState(0);
  const [errorsCount, setErrorsCount] = useState(0);

  // AI report states
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [aiReport, setAiReport] = useState('');
  const [generationError, setGenerationError] = useState('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const selectedText = LEITURA_TEXTS[selectedTextIdx];
  const wordsList = selectedText.content.split(/\s+/);

  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setTimeElapsed(prev => {
          if (prev >= 60) {
            handleStopReading();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  const handleStartReading = () => {
    if (!selectedStudentId) return;
    setClickedErrorWords({});
    setLastReadWordIdx(-1);
    setTimeElapsed(0);
    setIsPlaying(true);
    setPhase('reading');
    setAiReport('');
    setGenerationError('');
  };

  const handleStopReading = () => {
    setIsPlaying(false);
    
    // Calculate statistics
    const finalTime = timeElapsed || 1; // avoid division by 0
    const finalWordIdx = lastReadWordIdx === -1 ? wordsList.length - 1 : lastReadWordIdx;
    const totalWordsRead = finalWordIdx + 1;
    setTotalReadCount(totalWordsRead);

    // Count clicked error words up to the point of reading
    let errors = 0;
    const missedList: string[] = [];
    Object.keys(clickedErrorWords).forEach(key => {
      const idx = parseInt(key);
      if (idx <= finalWordIdx && clickedErrorWords[idx]) {
        errors++;
        missedList.push(wordsList[idx].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""));
      }
    });
    setErrorsCount(errors);

    const calculatedWcpm = Math.round(((totalWordsRead - errors) / finalTime) * 60);
    setWcpm(calculatedWcpm < 0 ? 0 : calculatedWcpm);

    const calculatedAccuracy = Math.round(((totalWordsRead - errors) / totalWordsRead) * 100);
    setAccuracy(calculatedAccuracy < 0 ? 0 : calculatedAccuracy);

    setPhase('results');
  };

  const handleSaveResult = () => {
    if (!selectedStudent) return;

    const missedList: string[] = [];
    const finalWordIdx = lastReadWordIdx === -1 ? wordsList.length - 1 : lastReadWordIdx;
    Object.keys(clickedErrorWords).forEach(key => {
      const idx = parseInt(key);
      if (idx <= finalWordIdx && clickedErrorWords[idx]) {
        missedList.push(wordsList[idx].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""));
      }
    });

    const resultDetails = {
      passageName: selectedText.title,
      totalWords: totalReadCount,
      errors: errorsCount,
      timeInSeconds: timeElapsed || 60,
      accuracy: accuracy,
      errorWords: missedList
    };

    let status: 'Iniciante' | 'Intermediário' | 'Avançado' = 'Iniciante';
    if (wcpm >= 90) status = 'Avançado';
    else if (wcpm >= 50) status = 'Intermediário';

    const newAssessment: Assessment = {
      id: 'read_' + Date.now(),
      studentId: selectedStudent.id,
      appId: 'reading',
      date: new Date().toISOString().split('T')[0],
      score: wcpm,
      scoreLabel: `${wcpm} WCPM`,
      status: status,
      details: resultDetails,
      aiInsight: aiReport ? aiReport : undefined
    };

    onSaveAssessment(newAssessment);
    alert('Avaliação de Fluência Leitora salva com sucesso!');
  };

  const handleGenerateAIReport = async () => {
    if (!selectedStudent) return;
    setIsGeneratingReport(true);
    setGenerationError('');
    setAiReport('');

    const missedList: string[] = [];
    const finalWordIdx = lastReadWordIdx === -1 ? wordsList.length - 1 : lastReadWordIdx;
    Object.keys(clickedErrorWords).forEach(key => {
      const idx = parseInt(key);
      if (idx <= finalWordIdx && clickedErrorWords[idx]) {
        missedList.push(wordsList[idx].replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g, ""));
      }
    });

    let status = 'Iniciante';
    if (wcpm >= 90) status = 'Leitor Avançado';
    else if (wcpm >= 55) status = 'Leitor Intermediário';

    try {
      const response = await fetch('/api/gemini/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: selectedStudent.name,
          appName: 'Fluência Leitora',
          scoreLabel: `${wcpm} WCPM (Palavras Corretas Por Minuto)`,
          status: status,
          details: {
            passageName: selectedText.title,
            totalWords: totalReadCount,
            errors: errorsCount,
            timeInSeconds: timeElapsed || 60,
            accuracy: accuracy,
            errorWords: missedList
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

  const toggleWordError = (idx: number) => {
    if (!isPlaying) return;
    setClickedErrorWords(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const setReadingLimit = (idx: number) => {
    if (!isPlaying) return;
    setLastReadWordIdx(idx);
  };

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
          Simulador Fluência Leitora
        </span>
      </div>

      {/* PHASE 1: SELECTION */}
      {phase === 'selection' && (
        <div className="max-w-xl mx-auto py-6">
          <div className="text-center mb-8">
            <span className="text-[52px] block mb-4 select-none">📖</span>
            <h2 className="text-2xl font-black text-lexium-navy tracking-tight mb-2">Avaliação de Fluência Leitora</h2>
            <p className="text-lexium-muted leading-relaxed">
              Mapeie o índice WCPM (Palavras Corretas Por Minuto) de leitura oral imediata do aluno de forma objetiva, identificando erros gramaticais e pausas desreguladas.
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

            <div>
              <label className="block text-xs font-black text-lexium-navy uppercase tracking-wider mb-2">Texto de Avaliação</label>
              <select
                value={selectedTextIdx}
                onChange={(e) => setSelectedTextIdx(parseInt(e.target.value))}
                className="w-full bg-white border border-lexium-line rounded-xl px-4 py-3.5 font-medium text-lexium-navy shadow-sm outline-none focus:border-lexium-purple"
              >
                {LEITURA_TEXTS.map((text, idx) => (
                  <option key={idx} value={idx}>{text.title}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleStartReading}
              disabled={!selectedStudentId}
              className="w-full border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-4 font-black transition-all shadow-[0_12px_22px_rgba(23,101,255,0.15)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              Iniciar Avaliação Oral
            </button>
          </div>
        </div>
      )}

      {/* PHASE 2: INTERACTIVE READING */}
      {phase === 'reading' && selectedStudent && (
        <div className="max-w-3xl mx-auto py-2">
          {/* Controls Bar */}
          <div className="flex justify-between items-center bg-lexium-navy text-white rounded-2xl p-5 mb-8 shadow-md">
            <div>
              <p className="text-xs text-white/60 font-medium">Lendo Text: <strong className="text-white">{selectedText.title.split('(')[0]}</strong></p>
              <h4 className="font-extrabold text-sm text-lexium-cyan mt-1">Leitor: {selectedStudent.name}</h4>
            </div>

            <div className="flex items-center gap-6">
              {/* Timer */}
              <div className="flex flex-col items-end">
                <span className="text-xs text-white/50 uppercase font-black tracking-wider">Cronômetro</span>
                <span className="text-2xl font-mono font-bold text-white tracking-widest">{timeElapsed}s <span className="text-xs text-white/40">/ 60s</span></span>
              </div>

              {/* Stop button */}
              <button
                onClick={handleStopReading}
                className="bg-lexium-orange hover:bg-lexium-orange/90 text-white border-0 p-4 rounded-xl flex items-center gap-2 cursor-pointer font-black transition-all shadow-md shadow-lexium-orange/10"
              >
                <Square className="w-4 h-4 fill-white" />
                <span>Encerrar Teste</span>
              </button>
            </div>
          </div>

          {/* Guidelines info */}
          <div className="mb-4 bg-lexium-blue/5 border border-lexium-blue/20 rounded-xl p-4 flex gap-3 text-xs text-lexium-blue leading-normal">
            <span>💡</span>
            <p>
              <strong>Como Avaliar:</strong> Conforme o aluno lê em voz alta, <strong>clique nas palavras pronunciadas incorretamente</strong> (elas ficarão vermelhas). 
              Dê um <strong>clique duplo</strong> na última palavra lida pelo aluno se ele não terminar todo o texto em 60 segundos para definir o ponto de parada do teste.
            </p>
          </div>

          {/* Readout Pad */}
          <div className="bg-white border border-lexium-line rounded-[32px] p-8 min-h-[300px] leading-loose text-lg text-lexium-navy tracking-normal shadow-[0_16px_50px_rgba(23,101,255,0.03)] selection:bg-lexium-purple/20">
            <div className="flex flex-wrap gap-x-2.5 gap-y-4">
              {wordsList.map((word, idx) => {
                const isIncorrect = clickedErrorWords[idx];
                const isBeyondLimit = lastReadWordIdx !== -1 && idx > lastReadWordIdx;
                return (
                  <span
                    key={idx}
                    onClick={() => toggleWordError(idx)}
                    onDoubleClick={() => setReadingLimit(idx)}
                    className={`px-1.5 py-0.5 rounded-lg font-medium cursor-pointer transition-all border select-none
                      ${isBeyondLimit ? 'opacity-25 bg-slate-100 line-through border-transparent' : 'border-transparent'}
                      ${isIncorrect 
                        ? 'bg-red-500 text-white border-red-500 shadow-sm line-through' 
                        : isBeyondLimit 
                          ? 'text-lexium-muted' 
                          : 'hover:bg-slate-100 hover:border-slate-300'
                      }`}
                    title="Clique simples: errada. Clique duplo: ponto de parada do aluno."
                  >
                    {word}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PHASE 3: RESULTS & DIAGNOSTIC CARD */}
      {phase === 'results' && selectedStudent && (
        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start py-2">
          {/* Stat panel */}
          <div className="space-y-6">
            <div className="bg-lexium-navy text-white rounded-3xl p-7 flex flex-col gap-6 relative overflow-hidden shadow-xl shadow-lexium-navy/15">
              {/* Background gradient decor */}
              <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-lexium-blue/20 blur-2xl"></div>

              <div>
                <p className="text-xs text-white/50 font-semibold tracking-wider uppercase">Resultado da Leitura Oral</p>
                <h3 className="text-2xl font-black text-lexium-cyan mt-1">{selectedStudent.name}</h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Velocidade Fluência</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{wcpm}</span>
                    <span className="text-xs text-lexium-cyan font-bold">WCPM</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Precisão da Leitura</span>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-3xl font-black text-white">{accuracy}%</span>
                    <span className="text-xs text-lexium-cyan font-bold">de acertos</span>
                  </div>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Palavras Lidas</span>
                  <span className="text-xl font-bold text-white">{totalReadCount} / {wordsList.length}</span>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                  <span className="block text-white/50 text-[11px] font-black uppercase mb-1">Total de Erros</span>
                  <span className="text-xl font-bold text-lexium-orange">{errorsCount}</span>
                </div>
              </div>

              {/* Status Classification */}
              <div className="flex items-center gap-3 bg-white/[0.03] border border-white/10 rounded-2xl p-4 text-xs">
                <CheckCircle className={`w-5 h-5 shrink-0 ${wcpm >= 90 ? 'text-lexium-green' : 'text-lexium-orange'}`} />
                <p className="leading-normal text-white/80">
                  O desempenho leitor do aluno é classificado como <strong className="text-white">{wcpm >= 90 ? 'Leitor Fluente / Avançado' : wcpm >= 50 ? 'Leitor Intermediário' : 'Iniciante / Necessita de Apoio'}</strong>.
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
                Nova Leitura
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
                              <title>Acompanhamento de Fluência Leitora - Lexium</title>
                              <style>
                                body { font-family: sans-serif; padding: 40px; color: #06172f; line-height: 1.6; }
                                h1 { color: #10b981; border-bottom: 2px solid #10b981; padding-bottom: 10px; }
                                h2, h3 { color: #1765ff; margin-top: 25px; }
                                p { text-align: justify; }
                                .meta { margin-bottom: 30px; background: #dcfce7; padding: 15px; border-radius: 8px; }
                              </style>
                            </head>
                            <body>
                              <h1>Lexium Hub Educacional</h1>
                              <div class="meta">
                                <strong>Aluno:</strong> ${selectedStudent.name}<br/>
                                <strong>Triagem:</strong> Fluência Leitora (WCPM)<br/>
                                <strong>Escore:</strong> ${wcpm} WCPM (Precisão de ${accuracy}%)<br/>
                                <strong>Erros:</strong> ${errorsCount} em ${totalReadCount} palavras lidas<br/>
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
                      <p className="font-bold text-sm">Gerando Plano Pedagógico de Leitura...</p>
                      <p className="text-xs text-white/50 animate-pulse">Cruzando erros fonológicos e WCPM no Gemini...</p>
                    </div>
                  ) : (
                    <>
                      <FileText className="w-12 h-12 text-lexium-cyan mb-4 opacity-80" />
                      <h4 className="font-bold text-base mb-2">Relatório Inteligente IA</h4>
                      <p className="text-xs text-white/70 max-w-[280px] mb-6">
                        Use o poder da inteligência artificial para produzir recomendações psicopedagógicas, planos de alfabetização acelerada e correções de prosódia.
                      </p>
                      <button
                        onClick={handleGenerateAIReport}
                        className="border-0 bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-3.5 px-6 font-black text-xs cursor-pointer shadow-lg shadow-lexium-purple/20 hover:opacity-95 active:scale-95 transition-all flex items-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Gerar Relatório de Fluência</span>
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
                    A geração de relatórios de fluência com IA e planos domiciliares está disponível apenas para usuários autenticados.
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
