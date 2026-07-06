import React, { useState } from 'react';
import { Student, ClassGroup } from '../types';
import { Trash2, Users, School, GraduationCap } from 'lucide-react';

interface AlunosViewProps {
  students: Student[];
  onAddStudent: (student: Student) => void;
  onDeleteStudent: (id: string) => void;
  classes: ClassGroup[];
  onAddClass: (cls: ClassGroup) => void;
}

export default function AlunosView({
  students,
  onAddStudent,
  onDeleteStudent,
  classes,
  onAddClass
}: AlunosViewProps) {
  const [studentName, setStudentName] = useState('');
  const [selectedClassId, setSelectedClassId] = useState('');
  const [studentGender, setStudentGender] = useState('Masculino');
  const [studentBirthDate, setStudentBirthDate] = useState('2017-01-01');

  const [className, setClassName] = useState('');
  const [schoolName, setSchoolName] = useState('');

  const [activeForm, setActiveForm] = useState<'student' | 'class'>('student');

  const handleSubmitStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName || !selectedClassId) return;

    const matchedClass = classes.find(c => c.id === selectedClassId);
    if (!matchedClass) return;

    const newStudent: Student = {
      id: 'student_' + Date.now(),
      name: studentName,
      classId: selectedClassId,
      school: matchedClass.schoolName,
      gender: studentGender,
      birthDate: studentBirthDate,
      className: matchedClass.name
    };

    onAddStudent(newStudent);
    setStudentName('');
    alert('Estudante matriculado com sucesso no sistema!');
  };

  const handleSubmitClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!className || !schoolName) return;

    const newClass: ClassGroup = {
      id: 'class_' + Date.now(),
      name: className,
      schoolName: schoolName
    };

    onAddClass(newClass);
    setClassName('');
    setSchoolName('');
    alert('Nova turma cadastrada com sucesso!');
  };

  return (
    <div className="space-y-6">
      {/* Structural Header */}
      <div>
        <h2 className="text-2xl font-extrabold text-lexium-navy tracking-tight mb-1.5 flex items-center gap-2">
          <span>Administração Acadêmica</span>
        </h2>
        <p className="text-xs text-lexium-muted font-medium leading-relaxed">Mature o cadastro de suas escolas, turmas de ensino fundamental, e gerencie fichas de estudantes ativos.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6.5">
        
        {/* Left column: Add Form (Student or Class) */}
        <div className="bg-white border border-[#e2e8f0] rounded-[24px] p-6.5 shadow-sm flex flex-col gap-5.5">
          <div className="flex border-b border-[#f1f5f9] shrink-0 select-none">
            <button
              onClick={() => setActiveForm('student')}
              className={`flex-1 text-center pb-3.5 text-xs font-bold uppercase tracking-wider bg-transparent border-0 border-b-2 cursor-pointer transition-all outline-none
                ${activeForm === 'student' 
                  ? 'border-lexium-blue text-lexium-blue' 
                  : 'border-transparent text-lexium-muted hover:text-lexium-navy'
                }`}
            >
              Matricular Aluno
            </button>
            <button
              onClick={() => setActiveForm('class')}
              className={`flex-1 text-center pb-3.5 text-xs font-bold uppercase tracking-wider bg-transparent border-0 border-b-2 cursor-pointer transition-all outline-none
                ${activeForm === 'class' 
                  ? 'border-lexium-blue text-lexium-blue' 
                  : 'border-transparent text-lexium-muted hover:text-lexium-navy'
                }`}
            >
              Criar Turma
            </button>
          </div>

          {activeForm === 'student' ? (
            /* Student Form */
            <form onSubmit={handleSubmitStudent} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Nome Completo do Aluno</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Gabriel Souza Santos"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy placeholder:text-lexium-muted outline-none focus:border-lexium-blue transition-all"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Vincular à Turma</label>
                <select
                  value={selectedClassId}
                  onChange={(e) => setSelectedClassId(e.target.value)}
                  required
                  className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy outline-none focus:border-lexium-blue transition-all cursor-pointer"
                >
                  <option value="" className="text-lexium-muted font-semibold">-- Selecione uma turma --</option>
                  {classes.map(c => (
                    <option key={c.id} value={c.id} className="text-lexium-navy font-semibold">{c.name} ({c.schoolName})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Gênero</label>
                  <select
                    value={studentGender}
                    onChange={(e) => setStudentGender(e.target.value)}
                    className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy outline-none focus:border-lexium-blue transition-all cursor-pointer"
                  >
                    <option value="Masculino">Masculino</option>
                    <option value="Feminino">Feminino</option>
                    <option value="Outro">Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Nascimento</label>
                  <input
                    type="date"
                    required
                    value={studentBirthDate}
                    onChange={(e) => setStudentBirthDate(e.target.value)}
                    className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-2.5 text-xs font-semibold text-lexium-navy outline-none focus:border-lexium-blue transition-all"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-3 border-0 bg-gradient-to-r from-lexium-blue to-lexium-purple hover:opacity-95 text-white rounded-xl py-3.5 font-bold text-xs uppercase tracking-wide cursor-pointer shadow-md shadow-lexium-blue/15 transition-all outline-none"
              >
                Matricular Estudante
              </button>
            </form>
          ) : (
            /* Class Form */
            <form onSubmit={handleSubmitClass} className="flex flex-col gap-4">
              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Identificação da Turma</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: 4º Ano A - Fundamental I"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy placeholder:text-lexium-muted outline-none focus:border-lexium-blue transition-all"
                />
              </div>

              <div>
                <label className="block text-[10.5px] font-bold uppercase tracking-wide text-lexium-navy mb-2">Nome do Estabelecimento / Escola</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Escola Municipal Altbit"
                  value={schoolName}
                  onChange={(e) => setSchoolName(e.target.value)}
                  className="w-full bg-[#f8fbff] focus:bg-white border border-[#edf2f7] hover:border-[#cbd5e1] rounded-xl px-4 py-3 text-xs font-semibold text-lexium-navy placeholder:text-lexium-muted outline-none focus:border-lexium-blue transition-all"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-3 border-0 bg-gradient-to-r from-lexium-blue to-lexium-purple hover:opacity-95 text-white rounded-xl py-3.5 font-bold text-xs uppercase tracking-wide cursor-pointer shadow-md shadow-lexium-blue/15 transition-all outline-none"
              >
                Cadastrar Turma
              </button>
            </form>
          )}
        </div>

        {/* Right column: Students List & Tables (Large screen spans 2 columns) */}
        <div className="lg:col-span-2 bg-white border border-[#e2e8f0] rounded-[24px] p-6 shadow-sm overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-5 shrink-0 select-none">
              <h3 className="text-[15.5px] font-extrabold text-[#08142e] flex items-center gap-2">
                <Users className="w-5 h-5 text-lexium-purple" />
                <span>Estudantes Ativos</span>
              </h3>
              <span className="bg-[#f8fbff] text-lexium-blue border border-[#e2e8f0] text-[11px] font-extrabold px-3 py-1 rounded-xl">
                {students.length} matriculados
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[#e2e8f0] text-[10.5px] font-black uppercase text-lexium-muted tracking-wider pb-3.5">
                    <th className="pb-3 text-left">Estudante</th>
                    <th className="pb-3 text-left">Escola / Local</th>
                    <th className="pb-3 text-left">Turma Associada</th>
                    <th className="pb-3 text-right">Controle</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f1f5f9] text-xs font-semibold text-[#08142e]">
                  {students.map(student => {
                    const matchedClass = classes.find(c => c.id === student.classId);
                    return (
                      <tr key={student.id} className="hover:bg-[#f8fbff]/40 transition-colors">
                        <td className="py-3.5 font-extrabold">
                          <div>
                            <p className="font-extrabold text-lexium-navy text-[13px]">{student.name}</p>
                            <p className="text-[10px] text-lexium-muted font-bold mt-0.5">{student.gender || 'N/A'} • {student.birthDate ? new Date(student.birthDate).toLocaleDateString('pt-BR') : 'N/A'}</p>
                          </div>
                        </td>
                        <td className="py-3.5 text-lexium-navy/80 font-medium">
                          <div className="flex items-center gap-1">
                            <School className="w-3.5 h-3.5 text-slate-400" />
                            <span>{student.school}</span>
                          </div>
                        </td>
                        <td className="py-3.5">
                          <span className="bg-[#215cff]/6 text-lexium-blue px-2.5 py-1 rounded-lg text-[10px] font-black border border-lexium-blue/5 inline-flex items-center gap-1.5 uppercase tracking-wide">
                            <GraduationCap className="w-3.5 h-3.5 text-lexium-blue" />
                            <span>{matchedClass ? matchedClass.name : 'Turma Removida'}</span>
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          <button
                            onClick={() => onDeleteStudent(student.id)}
                            className="p-1 px-2 border-0 bg-transparent hover:text-red-600 text-lexium-muted rounded-lg cursor-pointer transition-colors outline-none"
                            title="Remover Matrícula"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                  {students.length === 0 && (
                    <tr>
                      <td colSpan={4} className="text-center py-16 text-lexium-muted font-bold italic text-xs">
                        Nenhum aluno matriculado ainda no painel. Use o cadastro seletivo à esquerda para matricular.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
