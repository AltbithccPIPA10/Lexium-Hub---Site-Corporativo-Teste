import { Student, ClassGroup, Assessment, Application } from './types';

export const APPLICATIONS: Application[] = [
  {
    id: 'neurodivergent',
    name: 'Teste Neurodivergente',
    icon: '🧩',
    description: 'Avaliação multidimensional para identificar indicadores de TEA, TDAH, Dislexia, e dobras de processamento cognitivo ou sensorial.',
    color: '#6627e8',
    bgColor: '#f3e8ff'
  },
  {
    id: 'reading',
    name: 'Fluência Leitora',
    icon: '📖',
    description: 'Mapeamento de velocidade (WCPM), precisão e expressividade de leitura em tempo real com contador de erros interativo.',
    color: '#10b981',
    bgColor: '#dcfce7',
    link: 'https://lexium-voice-ai-2026-t-1.vercel.app/'
  },
  {
    id: 'math',
    name: 'Fluência em Matemática',
    icon: '🧮',
    description: 'Diagnóstico de raciocínio lógico e velocidade de cálculo (OPM - Operações por Minuto) para as 4 operações básicas.',
    color: '#1765ff',
    bgColor: '#dbeafe',
    link: 'https://lexium-math-lex-hub-2026-v-1.vercel.app/'
  },
  {
    id: 'bilingual',
    name: 'Fluência Bilíngue',
    icon: '🌐',
    description: 'Avaliação comparativa de compreensão leitora e proficiência em língua inglesa e portuguesa com pareamento semântico.',
    color: '#ff6a00',
    bgColor: '#ffedd5',
    link: 'https://ais-pre-2ljmb3ab2pwg6hgjeafqg2-600245796289.us-east1.run.app/'
  }
];

export const INITIAL_CLASSES: ClassGroup[] = [
  { id: 'c1', name: '3º Ano A - Fundamental I', schoolName: 'Colégio Dom Bosco' },
  { id: 'c2', name: '4º Ano B - Fundamental I', schoolName: 'Colégio Dom Bosco' },
  { id: 'c3', name: '5º Ano C - Fundamental I', schoolName: 'Escola Modelo Ayrton Senna' }
];

export const INITIAL_STUDENTS: Student[] = [
  { id: 's1', name: 'Arthur Silva Ramos', classId: 'c1', school: 'Colégio Dom Bosco', birthDate: '2017-04-12', gender: 'Masculino' },
  { id: 's2', name: 'Beatriz Costa Marinho', classId: 'c1', school: 'Colégio Dom Bosco', birthDate: '2017-09-18', gender: 'Feminino' },
  { id: 's3', name: 'Cauã Oliveira Santos', classId: 'c2', school: 'Colégio Dom Bosco', birthDate: '2016-01-25', gender: 'Masculino' },
  { id: 's4', name: 'Daniela Ferreira Lima', classId: 'c2', school: 'Colégio Dom Bosco', birthDate: '2016-07-06', gender: 'Feminino' },
  { id: 's5', name: 'Enzo Rodrigues Souza', classId: 'c3', school: 'Escola Modelo Ayrton Senna', birthDate: '2015-05-15', gender: 'Masculino' }
];

export const INITIAL_ASSESSMENTS: Assessment[] = [
  {
    id: 'a1',
    studentId: 's1',
    appId: 'reading',
    date: '2026-05-10',
    score: 84,
    scoreLabel: '84 WCPM',
    status: 'Intermediário',
    details: {
      totalWords: 95,
      errors: 11,
      timeInSeconds: 60,
      accuracy: 88,
      passageName: 'O Gato e o Rato',
      errorWords: ['correndo', 'telha', 'assustado']
    },
    aiInsight: 'O aluno apresenta boa fluidez inicial, porém tropeça em palavras polissílabas. Recomenda-se treino direcionado com leitura compartilhada de palavras complexas e acompanhamento de silabação.'
  },
  {
    id: 'a2',
    studentId: 's2',
    appId: 'reading',
    date: '2026-05-12',
    score: 115,
    scoreLabel: '115 WCPM',
    status: 'Avançado',
    details: {
      totalWords: 120,
      errors: 5,
      timeInSeconds: 60,
      accuracy: 95,
      passageName: 'A Floresta Mágica',
      errorWords: ['estranho', 'orvalho']
    },
    aiInsight: 'Fluência leitora excelente, muito acima da média para a idade. Ritmo, prosódia e entonação adequados. Sugere-se desafios com livros mais longos para expandir vocabulário figurado.'
  },
  {
    id: 'a3',
    studentId: 's3',
    appId: 'math',
    date: '2026-05-14',
    score: 24,
    scoreLabel: '24 OPM',
    status: 'Iniciante',
    details: {
      correct: 24,
      attempted: 35,
      accuracy: 68,
      difficulty: 'Médio',
      category: 'Adição/Subtração'
    },
    aiInsight: 'O aluno hesita nas contas de subtração com reserva. Demonstra compreensão do algoritmo básico, mas a sobrecarga cognitiva indica falta de automatização dos fatos numéricos básicos. Praticar jogos matemáticos de fixação rápida.'
  },
  {
    id: 'a4',
    studentId: 's1',
    appId: 'neurodivergent',
    date: '2026-05-15',
    score: 72,
    scoreLabel: '72% Indicativo',
    status: 'Alerta',
    details: {
      scores: {
        foco: 78,
        sensorial: 85,
        socializacao: 50,
        fala: 30,
        coordenacao: 60
      },
      answersPercent: 72,
      recommendation: 'Encaminhar para triagem clínica.'
    },
    aiInsight: 'O Arthur apresenta escores de alta sensibilidade sensorial (85/100) e dificuldades moderadas de socialização espontânea. Demonstrada grande seletividade com ruídos e contato visual flutuante. Indicada adaptação pedagógica com abafadores de som para momentos de avaliação e apoio socioemocional estruturado.'
  },
  {
    id: 'a5',
    studentId: 's5',
    appId: 'bilingual',
    date: '2026-05-16',
    score: 45,
    scoreLabel: '45 OPM (Bilingue)',
    status: 'Intermediário',
    details: {
      englishWords: 18,
      portugueseWords: 27,
      totalMatched: 45,
      accuracy: 90,
      timeInSeconds: 60
    },
    aiInsight: 'O aluno demonstra boa correlação semântica entre termos comuns em inglês e português. Dificuldade mínima com falsos amigos. Sugere-se introduzir sentenças curtas e expressões idiomáticas de uso cotidiano.'
  }
];

export const LEITURA_TEXTS = [
  {
    title: 'O Gato e o Rato (Fácil - 86 palavras)',
    content: 'O gato da tia Sofia é muito esperto. Seu nome é Mimado. Ele adora dormir no quentinho do tapete da sala. Um dia, um pequeno rato cinzento entrou pela fresta da porta. Mimado abriu um olho, depois o outro, e deu um espirro. O rato ficou com medo e correu para debaixo do sofá grande. Mimado fingiu que não viu, mas ficou vigiando de rabo de olho. O rato achou que o gato era preguiçoso e tentou escapar. Que susto!'
  },
  {
    title: 'A Floresta Encantada (Médio - 118 palavras)',
    content: 'No coração da floresta encantada crescia uma árvore gigante chamada Carvalho Protetor. Suas folhas brilhavam com uma luz dourada quando o sol se punha. Os pequenos esquilos costumavam brincar em seus galhos e contar histórias sobre terras distantes. Um dia, a coruja sábia alertou os animais sobre um vento forte que vinha do norte. Todos se uniram para proteger os ninhos e as tocas. Eles trabalharam com coragem e determinação. No final da tarde, quando o vento finalmente soprou, a floresta permaneceu segura e em paz, provando que a união faz a força.'
  },
  {
    title: 'O Mistério da Estrela Desaparecida (Avançado - 148 palavras)',
    content: 'A luneta astronômica do professor Antunes estava apontada diretamente para a constelação de Órion. Naquela noite estrelada e fria de inverno, um fenômeno inexplicável tirava a tranquilidade do cientista. Uma das estrelas mais brilhantes do hemisfério sul parecia ter sumido do mapa celeste abruptamente. Sem hesitar, ele reuniu seus diários de observação e começou a folhear as anotações acumuladas ao longo de décadas de trabalho dedicado. Seus assistentes vasculhavam os computadores em busca de interferências atmosféricas ou falhas mecânicas no telescópio principal. De repente, uma pequena nuvem de poeira cósmica foi detectada flutuando na órbita terrestre. Tratava-se de um eclipse parcial raríssimo, ocultando temporariamente o astro brilhante e resolvendo de forma lógica o mistério que tanto preocupara a equipe científica do observatório.'
  }
];

export const VOCABULARIO_BILINGUE = [
  { en: 'Book', pt: 'Livro' },
  { en: 'School', pt: 'Escola' },
  { en: 'Teacher', pt: 'Professor' },
  { en: 'Student', pt: 'Aluno' },
  { en: 'Classroom', pt: 'Sala de Aula' },
  { en: 'Friend', pt: 'Amigo' },
  { en: 'Apple', pt: 'Maçã' },
  { en: 'Water', pt: 'Água' },
  { en: 'Table', pt: 'Mesa' },
  { en: 'Chair', pt: 'Cadeira' },
  { en: 'House', pt: 'Casa' },
  { en: 'Cat', pt: 'Gato' },
  { en: 'Dog', pt: 'Cachorro' },
  { en: 'Family', pt: 'Família' },
  { en: 'Summer', pt: 'Verão' },
  { en: 'Winter', pt: 'Inverno' }
];
