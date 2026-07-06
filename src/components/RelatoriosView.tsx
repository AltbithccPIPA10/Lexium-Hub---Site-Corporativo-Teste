import React, { useState } from 'react';
import { Assessment, Student } from '../types';
import { APPLICATIONS } from '../data';
import { Search, Trash2, Printer, ArrowLeft, RefreshCw, Sparkles, LineChart as LineIcon, PieChart as PieIcon } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface RelatoriosViewProps {
  assessments: Assessment[];
  students: Student[];
  onDeleteAssessment: (id: string) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

export default function RelatoriosView({
  assessments,
  students,
  onDeleteAssessment,
  isLoggedIn,
  onOpenLogin
}: RelatoriosViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAppFilter, setSelectedAppFilter] = useState<string>('all');
  const [inspectedAssessmentId, setInspectedAssessmentId] = useState<string | null>(null);

  // States for regenerating or writing manual AI updates
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [regenerateError, setRegenerateError] = useState('');

  // Filtering assessments
  const filteredAssessments = assessments.filter(ass => {
    const student = students.find(s => s.id === ass.studentId);
    const matchesSearch = student ? student.name.toLowerCase().includes(searchTerm.toLowerCase()) : false;
    const matchesApp = selectedAppFilter === 'all' || ass.appId === selectedAppFilter;
    return matchesSearch && matchesApp;
  });

  // Calculate stats for charts
  const getAppDistributionData = () => {
    const counts = { neurodivergent: 0, reading: 0, math: 0, bilingual: 0 };
    assessments.forEach(ass => {
      if (counts[ass.appId] !== undefined) {
        counts[ass.appId]++;
      }
    });

    return [
      { name: 'Neurodivergente', value: counts.neurodivergent, color: '#7b4dff' },
      { name: 'Fluência Leitora', value: counts.reading, color: '#10b981' },
      { name: 'Fluência Matemática', value: counts.math, color: '#215cff' },
      { name: 'Fluência Bilíngue', value: counts.bilingual, color: '#ff6a00' },
    ].filter(item => item.value > 0);
  };

  const getRecentPerformanceTrendData = () => {
    return [...assessments]
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(-6)
      .map(ass => {
        const student = students.find(s => s.id === ass.studentId);
        return {
          name: student ? student.name.split(' ')[0] : 'N/A',
          escore: ass.score,
          app: ass.appId === 'reading' ? 'Leitura' : ass.appId === 'math' ? 'Matemática' : ass.appId === 'bilingual' ? 'Bilingue' : 'Neuro'
        };
      });
  };

  const handleInspectAssessment = (id: string) => {
    setInspectedAssessmentId(id);
    setRegenerateError('');
  };

  const handleRegenerateAIReport = async (ass: Assessment) => {
    setIsRegenerating(true);
    setRegenerateError('');

    const student = students.find(s => s.id === ass.studentId);
    if (!student) return;

    try {
      const response = await fetch('/api/gemini/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: student.name,
          appName: APPLICATIONS.find(app => app.id === ass.appId)?.name || ass.appId,
          scoreLabel: ass.scoreLabel,
          status: ass.status,
          details: ass.details
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        ass.aiInsight = data.text;
        setInspectedAssessmentId(null);
        setTimeout(() => setInspectedAssessmentId(ass.id), 50);
      } else {
        setRegenerateError(data.error || 'Falha ao reprocessar relatório de AEE.');
      }
    } catch (err) {
      setRegenerateError('Erro de conexão ao servidor de Inteligência.');
    } finally {
      setIsRegenerating(false);
    }
  };

  const inspectedAssessment = assessments.find(a => a.id === inspectedAssessmentId);
  const inspectedStudent = inspectedAssessment ? students.find(s => s.id === inspectedAssessment.studentId) : null;
  const inspectedApp = inspectedAssessment ? APPLICATIONS.find(a => a.id === inspectedAssessment.appId) : null;

  return (
    <div className="space-y-6">
      {/* Overview Header */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-extrabold text-lexium-navy tracking-tight mb-1.5 flex items-center gap-2">
            <span>Relatórios & Insights de IA</span>
          </h2>
          <p className="text-xs text-lexium-muted font-medium">Histórico de triagens psicológicas, evoluções de fluência e recomendações curriculares automáticas.</p>
        </div>
      </div>

      {inspectedAssessment && inspectedStudent && inspectedApp ? (
        /* INSPECTED ASSESSMENT DETAIL VIEW */
        <div className="bg-white border border-[#e2e8f0] rounded-[24px] p-6 lg:p-8 flex flex-col gap-6 shadow-sm animate-fade-in relative overflow-hidden">
          {/* subtle decorative background gradient to give it ultra prestige */}
          <div className="absolute top-0 right-0 w-44 h-44 rounded-full bg-gradient-to-tr from-lexium-blue/5 to-lexium-purple/5 blur-3xl pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-5 border-b border-[#f1f5f9] shrink-0 gap-4">
            <button
              onClick={() => setInspectedAssessmentId(null)}
              className="flex items-center gap-1.5 text-lexium-blue hover:text-lexium-purple font-bold text-xs border-0 bg-transparent cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar ao Histórico</span>
            </button>
            <div className="flex flex-wrap gap-2 w-full sm:w-auto">
              {/* Print styled report */}
              <button
                onClick={() => {
                  const printWindow = window.open('', '_blank');
                  if (printWindow) {
                    printWindow.document.write(`
                      <html>
                        <head>
                          <title>Relatório Especializado Lexium - ${inspectedStudent.name}</title>
                          <style>
                            @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
                            body { font-family: 'Plus Jakarta Sans', sans-serif; padding: 50px; color: #08142e; line-height: 1.6; background-color: #ffffff; }
                            .header { border-bottom: 3px solid #215cff; padding-bottom: 12px; margin-bottom: 30px; display: flex; justify-content: space-between; align-items: center; }
                            h1 { font-size: 24px; font-weight: 800; color: #08142e; margin: 0; }
                            .brand { text-transform: uppercase; letter-spacing: 2px; color: #215cff; font-size: 11px; font-weight: 700; }
                            h2 { color: #7b4dff; font-size: 18px; margin-top: 30px; border-left: 4px solid #7b4dff; padding-left: 10px; }
                            p { text-align: justify; font-size: 13.5px; color: #1e293b; }
                            .meta { margin-bottom: 30px; background: #f8fbff; padding: 25px; border-radius: 16px; border: 1px solid #edf2f7; display: grid; grid-template-columns: 1fr 1fr; gap: 15px; }
                            .meta-item { font-size: 12.5px; }
                            .meta-item strong { color: #08142e; }
                            .content-section { background: #white; }
                          </style>
                        </head>
                        <body>
                          <div class="header">
                            <div>
                              <span class="brand">Lexium Hub • Sistema de Avaliação</span>
                              <h1>LAUDO EXECUTIVO PEDAGÓGICO</h1>
                            </div>
                            <div style="font-weight: 800; color: #215cff; font-size: 16px;">LEXIUM HUB</div>
                          </div>
                          <div class="meta">
                            <div class="meta-item"><strong>Aluno avaliado:</strong> ${inspectedStudent.name}</div>
                            <div class="meta-item"><strong>Escola / Local:</strong> ${inspectedStudent.school}</div>
                            <div class="meta-item"><strong>Caderno de Avaliação:</strong> ${inspectedApp.name}</div>
                            <div class="meta-item"><strong>Diagnóstico Escore:</strong> ${inspectedAssessment.scoreLabel} (${inspectedAssessment.status})</div>
                            <div class="meta-item"><strong>Data da Aplicação:</strong> ${new Date(inspectedAssessment.date).toLocaleDateString('pt-BR')}</div>
                            <div class="meta-item"><strong>Escore Numérico:</strong> ${inspectedAssessment.score}/100</div>
                          </div>
                          <div class="content-section">
                            ${inspectedAssessment.aiInsight ? inspectedAssessment.aiInsight.replace(/\n/g, '<br/>').replace(/##(.*)/g, '<h2>$1</h2>') : '<p>Insights de Inteligência Artificial indisponíveis para este histórico.</p>'}
                          </div>
                          <div style="margin-top: 50px; border-t: 1px solid #edf2f7; padding-top: 20px; text-align: center; font-size: 10px; color: #5d6b82;">
                            Documento gerado eletronicamente no ecossistema de dados integrados do educador Lexium Hub com tecnologia de Inteligência Artificial.
                          </div>
                        </body>
                      </html>
                    `);
                    printWindow.document.close();
                    printWindow.print();
                  }
                }}
                className="flex items-center gap-1.5 py-2.5 px-4 bg-white border border-[#e2e8f0] text-lexium-navy hover:text-lexium-blue hover:border-lexium-blue font-bold text-xs rounded-xl cursor-pointer transition-all"
              >
                <Printer className="w-4 h-4 text-lexium-blue" />
                <span>Imprimir Relatório</span>
              </button>

              {isLoggedIn && (
                <button
                  onClick={() => handleRegenerateAIReport(inspectedAssessment)}
                  disabled={isRegenerating}
                  className="flex items-center gap-1.5 py-2.5 px-4 bg-lexium-blue hover:bg-[#1d4ed8] text-white rounded-xl font-bold text-xs cursor-pointer border-0 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md shadow-lexium-blue/20"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isRegenerating ? 'animate-spin' : ''}`} />
                  <span>Gerar Novas Orientações</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5">
            {/* Left box: student stats metadata */}
            <div className="bg-[#f8fbff] border border-[#edf2f7] rounded-2xl p-5.5 space-y-4">
              <span className="text-[10px] uppercase tracking-widest text-[#7b4dff] font-extrabold block mb-1">DADOS CADASTRAIS</span>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-lexium-muted font-bold">Estudante</p>
                <p className="text-sm font-extrabold text-lexium-navy">{inspectedStudent.name}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-lexium-muted font-bold">Instituição de Ensino</p>
                <p className="text-xs font-bold text-lexium-navy/90">{inspectedStudent.school}</p>
                <span className="text-[10px] bg-slate-200 text-slate-700 px-2 py-0.5 rounded-full inline-block mt-1 font-bold">Classe: {inspectedStudent.className}</span>
              </div>
              <div className="pt-4 border-t border-[#e2e8f0]">
                <p className="text-[10px] uppercase tracking-wider text-lexium-muted font-bold">Avaliação Praticada</p>
                <p className="text-xs font-black mt-1 text-lexium-blue uppercase">{inspectedApp.name}</p>
                <div className="flex items-baseline gap-1.5 mt-2.5">
                  <span className="text-3xl font-black text-lexium-navy tracking-tight">{inspectedAssessment.score}/100</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-lexium-muted font-bold">Score</span>
                </div>
                <div className="mt-3">
                  <span className="text-xs font-extrabold bg-gradient-to-r from-lexium-blue/10 to-lexium-purple/10 text-lexium-blue px-3.5 py-1.5 rounded-lg border border-lexium-blue/15 shadow-sm block text-center uppercase tracking-wide">
                    {inspectedAssessment.scoreLabel}
                  </span>
                </div>
              </div>
            </div>

            {/* Right block: AI report or manual details */}
            <div className="md:col-span-2 space-y-4 bg-[#f8fbff]/30 p-5 rounded-2xl border border-dotted border-[#cbd5e1]">
              <div className="flex items-center gap-1.5 pb-2.5 border-b border-[#e2e8f0]">
                <Sparkles className="w-4 h-4 text-lexium-purple fill-lexium-purple/20 animate-pulse" />
                <h4 className="font-extrabold text-xs uppercase tracking-wider text-lexium-navy">Plano de Atendimento Educacional Especializado (AEE)</h4>
              </div>

              {isRegenerating ? (
                <div className="py-24 flex flex-col items-center justify-center text-center gap-3">
                  <div className="w-9 h-9 border-3 border-lexium-purple border-t-transparent rounded-full animate-spin"></div>
                  <p className="font-bold text-xs tracking-wide text-lexium-purple animate-pulse">Sincronizando orientações via Gemini...</p>
                </div>
              ) : inspectedAssessment.aiInsight ? (
                <div className="text-[13px] text-lexium-navy leading-relaxed space-y-4 max-h-[460px] overflow-y-auto pr-2 font-medium">
                  {inspectedAssessment.aiInsight.split('\n').map((line, idx) => {
                    if (line.trim().startsWith('##')) {
                      return (
                        <h4 key={idx} className="font-extrabold text-[13.5px] uppercase tracking-wide text-lexium-purple mt-5.5 mb-1.5">
                          {line.replace('##', '').trim()}
                        </h4>
                      );
                    }
                    if (line.trim().startsWith('###')) {
                      return (
                        <h5 key={idx} className="font-bold text-xs text-lexium-navy mt-4 mb-1">
                          {line.replace('###', '').trim()}
                        </h5>
                      );
                    }
                    if (line.startsWith('**') || line.startsWith('1.') || line.startsWith('2.') || line.startsWith('3.') || line.startsWith('4.')) {
                      return <p key={idx} className="font-bold text-[#08142e] mt-2 block">{line}</p>;
                    }
                    return <p key={idx} className="text-[#334155]">{line}</p>;
                  })}
                </div>
              ) : (
                <div className="text-center py-20 bg-white border border-dashed rounded-2xl p-6">
                  <Sparkles className="w-8 h-8 text-lexium-purple/60 mx-auto mb-3 animate-bounce" />
                  <p className="mb-4 text-xs font-bold text-lexium-muted">Este diagnóstico não possui orientações estruturadas de Inteligência Artificial integradas.</p>
                  {isLoggedIn ? (
                    <button
                      onClick={() => handleRegenerateAIReport(inspectedAssessment)}
                      className="border-0 bg-gradient-to-r from-lexium-blue to-lexium-purple hover:opacity-95 text-white rounded-xl py-3 px-6 font-bold text-xs cursor-pointer shadow shadow-lexium-blue/20 transition-all inline-flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Gerar Relatório de Orientação Agora</span>
                    </button>
                  ) : (
                    <button
                      onClick={onOpenLogin}
                      className="border border-[#e2e8f0] hover:border-lexium-blue hover:text-white hover:bg-lexium-blue bg-white text-lexium-blue rounded-xl py-3 px-6 font-bold text-xs cursor-pointer transition-all inline-flex items-center gap-1.5"
                    >
                      <span>Fazer Login para Habilitar Orientações por IA</span>
                    </button>
                  )}
                </div>
              )}
              {regenerateError && <p className="text-xs font-semibold text-red-500">{regenerateError}</p>}
            </div>
          </div>
        </div>
      ) : (
        /* REPORTS DASHBOARD & SEARCH LIST */
        <div className="space-y-6">
          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 shrink-0">
            {/* Area or Line chart of recent trends */}
            <div className="bg-white border border-[#e2e8f0] rounded-[24px] p-5.5 shadow-[0_4px_22px_rgba(8,20,46,0.01)] hover:border-[#cbd5e1] transition-all duration-200">
              <h3 className="font-extrabold text-[14.5px] text-lexium-navy flex items-center gap-2 mb-5">
                <LineIcon className="w-4.5 h-4.5 text-lexium-blue" />
                <span>Evolução Geral Histórica de Triagens</span>
              </h3>
              <div className="h-[210px] w-full">
                {assessments.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={getRecentPerformanceTrendData()} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#215cff" stopOpacity={0.15} />
                          <stop offset="95%" stopColor="#7b4dff" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(8,20,46,0.05)" />
                      <XAxis dataKey="name" tick={{ fontSize: 9.5, fontWeight: 700, fill: '#5d6b82' }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fontSize: 9.5, fontWeight: 700, fill: '#5d6b82' }} axisLine={false} />
                      <Tooltip contentStyle={{ borderRadius: '14px', background: '#08142e', border: '0', color: '#fff', fontSize: '11px', fontWeight: 'bold' }} />
                      <Area type="monotone" dataKey="escore" stroke="#215cff" strokeWidth={3} fillOpacity={1} fill="url(#colorScore)" />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-lexium-muted font-bold italic">
                    Nenhuma avaliação concluída para gerar mapas históricos de evolução.
                  </div>
                )}
              </div>
            </div>

            {/* Pie chart of app distribution */}
            <div className="bg-white border border-[#e2e8f0] rounded-[24px] p-5.5 shadow-[0_4px_22px_rgba(8,20,46,0.01)] hover:border-[#cbd5e1] transition-all duration-200">
              <h3 className="font-extrabold text-[14.5px] text-lexium-navy flex items-center gap-2 mb-5">
                <PieIcon className="w-4.5 h-4.5 text-lexium-purple" />
                <span>Distribuição de Cadernos em Atividade</span>
              </h3>
              <div className="h-[210px] w-full flex items-center justify-between">
                <div className="h-full w-[52%]">
                  {assessments.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={getAppDistributionData()}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={75}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {getAppDistributionData().map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '11px' }} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="h-full flex items-center justify-center text-xs text-lexium-muted font-bold italic">
                      Aguardando dados...
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2.5 w-[46%] text-[10.5px] font-bold">
                  {getAppDistributionData().map((item, index) => (
                    <div key={index} className="flex items-center gap-2 truncate">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }}></div>
                      <span className="truncate text-lexium-navy/80">{item.name}: <strong className="text-lexium-navy">{item.value}</strong></span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* List Section */}
          <div className="bg-white border border-[#e2e8f0] rounded-[24px] p-5.5 shadow-sm">
            {/* Filter and Search controls */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-6 shrink-0">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 text-lexium-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Buscar pelo nome do aluno..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] focus:border-lexium-blue rounded-xl pl-10 pr-4 py-2 text-xs font-semibold text-lexium-navy outline-none transition-all"
                />
              </div>

              <div className="flex gap-1.5 w-full md:w-auto overflow-x-auto pb-1 select-none">
                <button
                  onClick={() => setSelectedAppFilter('all')}
                  className={`border px-4 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider cursor-pointer transition-all shrink-0 border-0 outline-none
                    ${selectedAppFilter === 'all' 
                      ? 'bg-lexium-navy text-white' 
                      : 'bg-[#f8fbff] text-lexium-muted hover:bg-[#edf2f7]'
                    }`}
                >
                  Todos
                </button>
                {APPLICATIONS.map(app => (
                  <button
                    key={app.id}
                    onClick={() => setSelectedAppFilter(app.id)}
                    className={`border px-3 py-2 rounded-xl text-[10px] font-extrabold uppercase tracking-wider cursor-pointer transition-all shrink-0 border-0 outline-none
                      ${selectedAppFilter === app.id
                        ? 'border-transparent text-white' 
                        : 'bg-[#f8fbff] text-lexium-muted hover:bg-[#edf2f7]'
                      }`}
                    style={selectedAppFilter === app.id ? { backgroundColor: app.color } : {}}
                  >
                    {app.name.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Assessments Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#e2e8f0] text-[10px] font-black uppercase text-lexium-muted tracking-wider pb-3">
                    <th className="pb-3 text-left">Estudante</th>
                    <th className="pb-3 text-left">Nome do Caderno</th>
                    <th className="pb-3 text-left">Diagnóstico Escore</th>
                    <th className="pb-3 text-left font-sans">Data Aplicação</th>
                    <th className="pb-3 text-center">Ações de Laudo</th>
                    <th className="pb-3 text-right">Controle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-xs font-semibold text-lexium-navy">
                  {filteredAssessments.map(ass => {
                    const student = students.find(s => s.id === ass.studentId);
                    const app = APPLICATIONS.find(a => a.id === ass.appId);
                    return (
                      <tr key={ass.id} className="hover:bg-[#f8fbff]/50 transition-colors">
                        <td className="py-3.5 font-extrabold text-lexium-navy">
                          {student ? student.name : 'Aluno Removido'}
                        </td>
                        <td className="py-3.5">
                          <span 
                            className="px-2.5 py-1 text-[9.5px] font-extrabold uppercase tracking-wider rounded-lg"
                            style={{ 
                              color: app?.color, 
                              backgroundColor: `${app?.color}11`,
                            }}
                          >
                            {app ? app.name : ass.appId}
                          </span>
                        </td>
                        <td className="py-3.5 text-lexium-navy">
                          <span className="font-bold text-[10px] uppercase bg-slate-100 text-[#08142e] border border-[#e2e8f0] px-2.5 py-1 rounded-lg">
                            {ass.scoreLabel}
                          </span>
                        </td>
                        <td className="py-3.5 text-xs text-lexium-muted">
                          {new Date(ass.date).toLocaleDateString('pt-BR')}
                        </td>
                        <td className="py-3.5 text-center">
                          <button
                            onClick={() => handleInspectAssessment(ass.id)}
                            className="bg-lexium-blue hover:bg-[#1d4ed8] text-white border-0 text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg cursor-pointer flex items-center gap-1 mx-auto transition-all shadow-sm shadow-lexium-blue/15 active:scale-95"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-lexium-cyan animate-pulse fill-lexium-cyan/50" />
                            <span>Laudo Pedagógico</span>
                          </button>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            onClick={() => onDeleteAssessment(ass.id)}
                            className="p-1 px-2 border-0 bg-transparent hover:text-red-600 text-lexium-muted rounded-lg cursor-pointer transition-colors outline-none"
                            title="Excluir Avaliação"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredAssessments.length === 0 && (
                    <tr>
                      <td colSpan={6} className="text-center py-16 text-lexium-muted font-bold italic text-xs">
                        Nenhum relatório ou laudo ativo sob este filtro. Aplique um teste na aba "Aplicativos" para ver resultados instantâneos!
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
