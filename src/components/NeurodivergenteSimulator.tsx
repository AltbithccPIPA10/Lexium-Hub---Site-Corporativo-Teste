import React, { useState, useEffect } from 'react';
import { Student, Assessment } from '../types';
import { jsPDF } from 'jspdf';
import { 
  ArrowLeft, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  FileText, 
  Printer, 
  Brain, 
  ChevronRight, 
  HelpCircle, 
  BookOpen, 
  PenTool, 
  RefreshCw, 
  User, 
  Activity, 
  Smile, 
  FileCheck,
  Lock
} from 'lucide-react';

interface NeurodivergenteSimulatorProps {
  students: Student[];
  onBack: () => void;
  onSaveAssessment: (assessment: Assessment) => void;
  isLoggedIn: boolean;
  onOpenLogin: () => void;
}

interface TestTemplate {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  badgeColor: string;
  badgeBg: string;
  questions: string[];
  mode2Placeholder: string;
  sampleObservation: string;
}

// The 10 specified reference tests for Neurodivergencies & Invisible Illnesses
const TEST_TEMPLATES: TestTemplate[] = [
  {
    id: 'mchat',
    name: 'M-CHAT-R/F ou CAST (Sinais do Espectro Autista - TEA)',
    shortName: 'TEA (M-CHAT-R)',
    description: 'Sinais indicadores do Espectro Autista focado em reciprocidade social, comunicação e hipersensibilidade sensorial.',
    icon: '🧩',
    badgeColor: '#6627e8',
    badgeBg: '#f3e8ff',
    questions: [
      "O aluno evita ou demonstra pouco contato visual direto e espontâneo durante as interações diárias?",
      "Apresenta interesse incomum por detalhes de objetos ou movimentos repetitivos (como girar rodas, enfileirar lápis)?",
      "Demonstra dificuldade marcante em responder prontamente quando chamado pelo próprio nome ou parece ignorar chamados?",
      "Apresenta hipersensibilidade ou incômodos severos com ruídos comuns (sinal escolar, palmas, arrastar de cadeiras)?",
      "Mostra rigidez extrema ou forte resistência perante mudanças simples na rotina física ou estrutural da sala de aula?"
    ],
    mode2Placeholder: "Cole observações de triagem de TEA, ex:\n- Aluno evita se misturar com os colegas na hora do lanche.\n- Costuma enfileirar lápis obsessivamente em vez de realizar a pintura.\n- Apresenta grande desregulação física com o apito da quadra de esportes.",
    sampleObservation: "O aluno Tiago evita interações cooperativas. Prefere deitar-se sozinho ou acompanhar de longe. Apresenta ecolalia e desconforto visível com luzes fortes e ruídos altos, tampando as orelhas voluntariamente. Apresenta preferência por hiperfoco em planilhas."
  },
  {
    id: 'snap4',
    name: 'SNAP-IV (Sinais de TDAH)',
    shortName: 'TDAH (SNAP-IV)',
    description: 'Mapeamento de desatenção, hiperatividade motora, irrequietude e impulsividade em sala de aula.',
    icon: '⚡',
    badgeColor: '#df2060',
    badgeBg: '#ffe4ec',
    questions: [
      "O aluno frequentemente se distrai com extrema facilidade por estímulos alheios ou parece divagar mentalmente nas explicações?",
      "Demonstra severa dificuldade de permanecer sentado ou parado em situações em que se espera quietude?",
      "Costuma agir ou se expressar por impulso, interrompendo repostas do professor ou intrometendo-se na fala alheia?",
      "Comete erros recorrentes por desatenção a pequenos detalhes estruturais em exercícios ou instruções de provas?",
      "Apresenta agitação constante com as mãos ou pés, ou se mexe excessivamente e gira na cadeira escolar?"
    ],
    mode2Placeholder: "Cole observações de triagem de TDAH, ex:\n- Aluno não para sentado um único minuto e se distrai com o menor estímulo externo.\n- Deixa as tarefas incompletas seguidamente.\n- Costuma responder rápido demais sem refletir.",
    sampleObservation: "A aluna Júlia comete lapsos frequentes por não ler o enunciado até o fim. Agita os pés e as mãos o tempo todo e perde seus cadernos e borrachas constantemente. Interrompe a professora com perguntas desconexas."
  },
  {
    id: 'conners',
    name: 'Conners Curto (Hiperatividade e Déficit de Atenção)',
    shortName: 'Atenção (Conners)',
    description: 'Avaliação rápida de agitação psicomotora, dispersão extrema e flutuações de foco mental.',
    icon: '🏃‍♂️',
    badgeColor: '#ee5400',
    badgeBg: '#fff0e6',
    questions: [
      "Demonstra baixíssimo limiar de tolerância à frustração, irritando-se de forma súbita se contrariado?",
      "Apresenta notável dificuldade em terminar as atividades letivas propostas, pulando entre uma tarefa inacabada e outra?",
      "Apresenta comportamento corporal impaciente, agindo como se estivesse sob o comando ininterrupto de um 'motor ligado'?",
      "Tem barreira clara e contínua para sustentar atenção focada por períodos superiores a 5 ou 10 minutos nas atividades?",
      "Costuma perder ou esquecer objetos essenciais para suas tarefas escolares ordinárias (pastas, apostilas, lápis)?"
    ],
    mode2Placeholder: "Cole observações de déficit de atenção, ex:\n- Aluno perde estojos repetidamente.\n- Exibe choro ou irritabilidade desproporcional quando não consegue concluir um exercício.\n- Não consegue se concentrar em tarefas de cópia.",
    sampleObservation: "O aluno demonstra uma agitação interna severa. Distrai-se em menos de 3 minutos, deixa folhas em branco na carteira e demonstra explosões verbais de frustração quando desafiado com novos problemas."
  },
  {
    id: 'mtasnap',
    name: 'MTA-SNAP (Oposicionismo Escolar)',
    shortName: 'Oposicionismo (TOD)',
    description: 'Análise de comportamento de oposição ativa, desafio a normas coletivas, rancor ou reações irritáveis dirigidas.',
    icon: '⚖️',
    badgeColor: '#b91c1c',
    badgeBg: '#fef2f2',
    questions: [
      "O aluno discute ativamente ou desafia de forma hostil professores, coordenadores ou demais adultos escolares?",
      "Desobedece, nega-se a fazer ou recusa-se deliberadamente a seguir regras acadêmicas ou combinados prévios?",
      "Tem forte e latente tendência a transferir a culpa de seus erros ou comportamentos impulsivos para os colegas?",
      "Interrompe ou se irrita com facilidade incomum perante atitudes ordinárias de terceiros na sala de aula?",
      "Apresenta conduta amarga, vingativa ou age com hostilidade explícita quando inserido em conflitos escolares comuns?"
    ],
    mode2Placeholder: "Cole observações de oposição e comportamento de desafio, ex:\n- Aluno responde rudemente à coordenação escolar.\n- Recusa-se abertamente a desligar ou guardar equipamentos de uso restrito.\n- Apresenta impaciência extrema com ordens diretas.",
    sampleObservation: "O aluno Pedro recusa-se a guardar seus jogos quando solicitado e responde de forma impertinente às professoras. Ao ser repreendido, alega perseguição de forma persistente e empurra as carteiras vizinhas."
  },
  {
    id: 'dislexia',
    name: 'Checklist de Sinais de Dislexia',
    shortName: 'Dislexia',
    description: 'Indicadores comportamentais de dificuldades no processamento fonológico, escrita e decodificação textual.',
    icon: '📚',
    badgeColor: '#1765ff',
    badgeBg: '#e6f0ff',
    questions: [
      "Demonstra leitura marcadamente devagar, silabada, com esforço fadigante e desproporcional para a idade?",
      "Omitiu, inverte ou costuma substituir grafemas e fonemas ao soletrar ou redigir palavras cotidianas?",
      "Exibe fraqueza clara em associar as letras escritas com os seus respectivos fonemas sonoros correspondentes?",
      "Teve ou demonstra grande e atípica complicação em memorizar rimas de cantigas, rítmica de sílabas ou direções?",
      "Evidencia prostração física de cansaço rápido e evitação sistemática perante exercícios de leitura de parágrafos extensos?"
    ],
    mode2Placeholder: "Cole observações de dislexia leitora, ex:\n- Aluno se perde continuamente nas linhas das apostilas.\n- Troca a grafia de letras espelhadas como p/q, b/d ou f/t.\n- Tem muita fadiga e dor nos olhos ao ler pequenos textos.",
    sampleObservation: "A aluna tem muita hesitação ao ler em voz alta, cometendo constantes saltos de linha e trocando o fonema 'd' por 't'. Evidencia medo excessivo e choro quando é solicitada a realizar leituras orais na lousa."
  },
  {
    id: 'discalculia',
    name: 'Triagem de Discalculia',
    shortName: 'Discalculia',
    description: 'Indicadores de barreira com o raciocínio matemático, senso numérico, estimativas lógicas e ordenação.',
    icon: '🔢',
    badgeColor: '#059669',
    badgeBg: '#ecfdf5',
    questions: [
      "Apresenta séria limitação para reconhecer, desenhar ou associar numerais básicos com as suas quantidades físicas?",
      "Apoia-se obrigatoriamente em contagens manuais no dedo para adições cotidianas automatizadas pela classe?",
      "Manifesta falta de orientação espacial de dezenas/centenas, errando o correto enfileiramento das contas no papel?",
      "Demonstra nítida e contínua incompreensão de conceitos matemáticos como dobro, triplo, metade ou maior-menor?",
      "Resta paralisado ou costuma falhar seguidamente em estimar mentalmente resultados simples ou resolver situações-problema lúdicas?"
    ],
    mode2Placeholder: "Cole observações de dificuldades matemáticas severas, ex:\n- Aluno não consegue dizer qual número é maior entre 14 e 41.\n- Apresenta incapacidade crônica de calcular trocos simulados lúdicos em aula.\n- Depende crucialmente de palitinhos.",
    sampleObservation: "O aluno Arthur confunde o direcionamento visual do sinal de mais (+) e de vezes (x). Não consegue estimar quantas peças há em um pote de tamanho médio e apresenta grande sofrimento nas aulas lógicas."
  },
  {
    id: 'ansiedade',
    name: 'Questionário de Ansiedade Escolar / Infantil',
    shortName: 'Ansiedade Escolar',
    description: 'Sinais de sofrimento socioemocional, autopressão, fobia socializante acadêmica ou mutismo situacional.',
    icon: '💙',
    badgeColor: '#4f46e5',
    badgeBg: '#e0e7ff',
    questions: [
      "Tem preocupação autopunitiva crônica com notas de testes, medo do erro acadêmico ou vergonha paralisante perante o grupo?",
      "Queixa-se de náuseas, dores abdominais recorrentes ou palpitações no peito nos exatos dias de provas?",
      "Gera forte recusa para interagir oralmente, mudando visivelmente de cor, gaguejando ou tremendo sob exposição verbal?",
      "Demonstra profunda angústia para o afastamento familiar na portaria escolar ou choro constante no início do dia?",
      "Bloqueia produtivamente, chora em silêncio ou apresenta suor nas mãos quando confrontado com avaliações ou cobranças?"
    ],
    mode2Placeholder: "Cole observações de fobia acadêmica/ansiedade, ex:\n- Aluna morde os lábios até sangrar em dias de teste de leitura.\n- Chora na entrada e pede reiteradamente para ligar para a mãe no meio da aula.\n- Crises de pânico silenciosas.",
    sampleObservation: "A aluna demonstra fobia severa de avaliações. Sua caligrafia desaba em dias de prova e ela costuma recusar-se a responder oralmente, preferindo silenciar completamente. Queixa-se de taquicardia constante."
  },
  {
    id: 'dpac',
    name: 'Escala de Triagem de DPAC',
    shortName: 'Processamento Auditivo (DPAC)',
    description: 'Triagem comportamental de desconforto em ambientes sonoramente reflexivos, dispersão em ruídos e desatenção oral.',
    icon: '👂',
    badgeColor: '#0891b2',
    badgeBg: '#ecfeff',
    questions: [
      "Costuma solicitar constantes repetições das ordens rotineiras em sala ('O quê?', 'Hã?'), mesmo detentor de audição limiar normal?",
      "Exibe cansaço, agitação ou dispersão instantâneos quando há ruídos ou sons de fundo concorrentes na classe?",
      "Apresenta barreira para armazenar e cumprir ordens verbais cumulativas consecutivas dadas coletivamente?",
      "Troca constantemente a interpretação de palavras sonoramente próximas (ex: pato/bato, sela/zela) em exercícios?",
      "Altera sensivelmente seu estado atencional em apresentações puramente faladas longas, parecendo esgotado?"
    ],
    mode2Placeholder: "Cole observações de triagem de processamento auditivo, ex:\n- Aluno não compreende o que a professora explica se há conversas paralelas.\n- Escreve palavras trocando sonoridades fonêmicas semelhantes.\n- Confunde direções de som.",
    sampleObservation: "O aluno parece ter cansaço crônico para ouvir explicações longas de história. Requer instruções individuais curtas logo na sequência por se perder completamente com o zumbido do ar condicionado e ruídos de fora."
  },
  {
    id: 'altashabilidades',
    name: 'Questionário de Altas Habilidades / Superdotação (AH/SD)',
    shortName: 'Superdotação (AH/SD)',
    description: 'Indicadores comportamentais de superdotados, precocidade cognitiva, curiosidade científica e interesses avançados.',
    icon: '🌟',
    badgeColor: '#d97706',
    badgeBg: '#fef3c7',
    questions: [
      "Possui vocabulário excepcionalmente articulado para a idade e raciocínio lógico-abstrato precoce de alto nível?",
      "Assimila novas diretrizes acadêmicas quase sem necessidade de treino repetitivo ou demonstra de forma veloz o aprendizado?",
      "Dedica-se com dedicação tenaz ou atração apaixonada incomum por temas ou áreas específicas de seu próprio interesse?",
      "Produz raciocínios ricamente criativos, fornecendo soluções inéditas ou inovadoras para problemas cotidianos da turma?",
      "Demonstra indignação refinada e atração por pautas éticas, sustentabilidade ou dúvidas existenciais metafísicas precoces?"
    ],
    mode2Placeholder: "Cole observações de altas habilidades/superdotação, ex:\n- Aluno corrige informações históricas com alto embasamento linguístico.\n- Elabora teorias complexas sobre astronomia.\n- Fica entediado com facilidade com as tarefas básicas da série aplicando-as rápido.",
    sampleObservation: "O aluno demonstra capacidade cognitiva desproporcional para os seus 9 anos de idade. Cria algoritmos lúdicos mentally e propõe debates éticos profundos sobre ecologia. Desenha padrões multidimensionais."
  },
  {
    id: 'fadigacronica',
    name: 'Rastreamento de Fadiga Crônica / Dores Invisíveis',
    shortName: 'Dores Invisíveis / Fadiga',
    description: 'Checklist inicial voltado a dores difusas cronificadas, cansaço pediátrico intermitente de fundo psicossomático ou impreciso.',
    icon: '🩺',
    badgeColor: '#7c3aed',
    badgeBg: '#f5f3ff',
    questions: [
      "Apresenta lentidão ou cansaço difuso constante que não parece ceder mesmo após o final de semana de repouso?",
      "Relata queixas articulares ou musculares genéricas ('dores físicas ou de crescimento') reiteradamente?",
      "Evidencia oscilações brutas de energia escolar, apresentando letargia repentina e necessidade de deitar-se na mesa?",
      "Apresenta hipersensibilidade crônica a variações térmicas ou feixes intensos de luz da sala, gerando irritação corporal?",
      "Demonstra 'névoa mental' (lapsos repentinos de retenção e atenção lenta) intimamente associada a picos de queixa álgica?"
    ],
    mode2Placeholder: "Cole observações de dores obscuras, esgotamento ou sensibilidade psicossomática, ex:\n- Aluna deita sob a carteira queixando-se de dor muscular difusa no corpo inteiro repetidas vezes.\n- Tem fraqueza física súbita na educação física.\n- Quebra atencional em picos de fadiga.",
    sampleObservation: "A aluna relata cansaço intenso na terceira aula mesmo dormindo 9 horas por noite. Suas pernas e braços doem sem haver lesões físicas aparentes ou exercícios estressantes. Demonstra esquecimento súbito de vocábulos."
  }
];

interface SpecialistTest {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  badgeColor: string;
  badgeBg: string;
  mode1Placeholder: string;
  mode1SampleData: string;
  mode2Placeholder: string;
  mode2SampleData: string;
}

const SPECIALIST_TEST_TEMPLATES: SpecialistTest[] = [
  {
    id: "cars_ados2",
    name: "CARS ou ADOS-2 (Aprofundamento de TEA - critérios DSM-5-TR)",
    shortName: "TEA (ADOS-2 / CARS)",
    description: "Refinamento e investigação avançada de sinais do espectro do autismo clínico, interações recíprocas e comportamentos estereotipados.",
    icon: "🧩",
    badgeColor: "#1e3a8a",
    badgeBg: "#dbeafe",
    mode1Placeholder: "Ex: Pontuação Total CARS: 36.5 (Autismo Leve a Moderado).\nADOS-2 Módulo 2: Afeto Social = 8, Comportamento Restrito/Repetitivo = 3. Pontuação de Comparação = 6.\nObservações: Contato visual intermitente, uso parcial do corpo do outro para comunicar.",
    mode1SampleData: "CARS Total Score: 38.0 (Autismo Moderado).\nADOS-2 Módulo 2: Comunicação e interação social recíproca com pontuação 9 (Pontuação de corte superada nas áreas de afeto social e comunicação).\nPresença de movimentos estereotipados nas mãos (flapping) e fixação por padrões rotineiros na organização espacial laboral.",
    mode2Placeholder: "Ex: Aluno de 7 anos triado com M-CHAT positivo. Apresenta rigidez cognitiva na troca de aulas, estereotipias constantes quando ansioso. Atualmente frequenta classe inclusiva mas demonstra extrema dessincronia comunicativa...",
    mode2SampleData: "Relatório de Triagem do Professor: Aluno esquiva contato visual e prefere brincar isolado. Não atende ao nome prontamente.\nObservações Clínicas Atuais: Durante sessão lúdica, demonstrou dificuldade em engajamento compartilhado. Rejeitou brinquedos sensoriais molhados e exibiu ecolalia imediata para perguntas abertas. Padrão comunicativo mecânico e pragmática restrita."
  },
  {
    id: "snap_complete",
    name: "Questionário SNAP-IV Completo (26 itens) ou Escala ETDAH-AD",
    shortName: "TDAH Completo",
    description: "Sondagem diagnóstica com todos os 26 sintomas do DSM-V para TDAH e Transtorno de Oposição Desafiante.",
    icon: "⚡",
    badgeColor: "#0f766e",
    badgeBg: "#ccfbf1",
    mode1Placeholder: "Ex: Desatenção (Itens 1-9): 18 pontos (Média > 1.6).\nHiperatividade/Impulsividade (Itens 10-18): 20 pontos (Média > 2.0).\nOposicionismo (Itens 19-26): 6 pontos.\nPerfil predominante recomendado para análise clínica.",
    mode1SampleData: "SNAP-IV Completo:\n- Desatenção: 21 pontos acumulados nos itens 1 a 9 (Média 2.33 - acima do ponto de corte populacional de 1.2).\n- Hiperatividade/Impulsividade: 19 pontos (Média 2.11).\n- Oposicionismo: 4 pontos.\nIndica perfil combinado de TDAH de intensidade grave.",
    mode2Placeholder: "Ex: Professora relata desatenção constante nas aulas práticas e perda de materiais. Em setting terapêutico atual, nota-se grande inquietude motora, fuga atencional a cada 2 minutos e necessidade de estímulo visual direto constante...",
    mode2SampleData: "Triagem do Professor: Aluno dispersivo, não copia do quadro de forma alguma e agita membros inferiores constantemente.\nAnálise Clínica Recente: Identificada fraqueza acentuada em testes de cancelamento rápido. Desempenho instável no teste d2, com taxa elevada de erros por omissão em atividades que demandam atenção seletiva contínua."
  },
  {
    id: "raven_matrices",
    name: "Matrizes Progressivas de Raven ou Escalas de Inteligência",
    shortName: "Inteligência (Raven / WISC)",
    description: "Interpretação de raciocínio lógico-abstrato não-verbal, matrizes lógicas e estruturação de habilidade cognitiva geral.",
    icon: "🧠",
    badgeColor: "#6d28d9",
    badgeBg: "#ede9fe",
    mode1Placeholder: "Ex: Matrizes Progressivas Raven Escala Geral:\nSérie A = 11, Série B = 9, Série C = 8, Série D = 7, Série E = 4. Total = 39 acertos.\nPercentil = 75 (Capacidade intelectual média superior). Discrepância de +1.",
    mode1SampleData: "Série A = 12/12, Série B = 11/12, Série C = 10/12, Série D = 8/12, Série E = 3/12. Total de acertos = 44.\nPercentil Populacional: 90 (Nível intelectual superior).\nEstilo de processamento caracterizado por raciocínio lógico analógico preservado com redução de tolerância à complexidade no bloco E.",
    mode2Placeholder: "Ex: Criança demonstra vocabulário maduro e interesse singular por dinossauros. Em avaliações informais lê textos complexos mas de forma escrita apresenta grande bloqueio no traçado das letras e recusa cooperada...",
    mode2SampleData: "Triagem de Professor: Aluno excelente orador, fala termos científicos, mas não consegue escrever frases completas ou desenhar figuras tridimensionais geométricas.\nAtendimento Especialista: Apresenta inteligência fluida elevada, porém índice de velocidade de processamento rebaixado. Suspeita inicial de dupla excepcionalidade (AH/SD associada a dispraxia motora)."
  },
  {
    id: "cognitivo_linguistic",
    name: "Protocolo de Avaliação de Habilidades Cognitivo-Linguísticas",
    shortName: "Cognição-Linguagem",
    description: "Sondagem da consciência fonológica, leitura rápida de palavras/pseudopalavras e processamento auditivo associados à dislexia.",
    icon: "🗣️",
    badgeColor: "#be123c",
    badgeBg: "#ffe4e6",
    mode1Placeholder: "Ex: Consciência Fonológica = 12/20 (Abaixo do esperado).\nMemória de Trabalho Auditiva = 4/8.\nLeitura de Palavras Reais = 14/20. Leitura de Pseudopalavras = 6/20 (Indicativo de barreira na rota fonológica).",
    mode1SampleData: "Resultados obtidos:\n- Discriminação visual/auditiva: 15/20\n- Consciência fonológica total: 8/24 (déficit severo em segmentação fonêmica e manipulação silábica)\n- Leitura de palavras regulares/irregulares: 16 de 30\n- Decodificação de pseudopalavras virtuais: 4 de 20\nDemonstra preferência mecânica exclusiva pela rota lexical de leitura.",
    mode2Placeholder: "Ex: Menino de 8 anos cursa 3º ano do ensino fundamental com atraso na alfabetização. Identifica letras de forma isolada mas falha gravemente na junção de fonemas simples...",
    mode2SampleData: "Mapeamento do Professor: O aluno apresenta extrema hesitação leitora, silaba excessivamente e evita leitura de textos em voz alta.\nObservação Clínica de Investigação: Revela lentidão no processamento verbal rápido (nomeação rápida de cores e objetos) e distorções na conversão grafema-fonema, confirmando marcadores consistentes para dislexia do desenvolvimento."
  },
  {
    id: "tde_arithmetic",
    name: "Teste de Desempenho Escolar (TDE-II) ou Prova de Aritmética",
    shortName: "Desempenho (TDE-II)",
    description: "Investigação sistemática do subteste de Escrita, Leitura e Aritmética para triar discalculia e lacunas pedagógicas graves.",
    icon: "🧮",
    badgeColor: "#047857",
    badgeBg: "#d1fae5",
    mode1Placeholder: "Ex: TDE-II Subteste Escrita: 12 pontos (Classificação Inferior)\nTDE-II Subteste Aritmética: 5 pontos (Classificação Muito Inferior)\nTDE-II Subteste Leitura: 32 pontos (Médio). Desempenho geral abaixo do padrão anual esperado.",
    mode1SampleData: "TDE-II Resultados Quantitativos:\n- Subteste de Escrita: 15 pontos (Inferior para o 4º ano escolar)\n- Subteste de Aritmética: 6 pontos (Muito Inferior). Erros evidentes nos fatos numéricos básicos de multiplicação e subtração simples\n- Subteste de Leitura: 42 pontos (Médio Adequado)",
    mode2Placeholder: "Ex: Aluna com 9 anos apresenta dores de cabeça nas aulas de matemática e chora ao realizar cálculos simples de adição, recorrendo seguidamente a contagens em folha...",
    mode2SampleData: "Triagem do Professor: Aluna erra o sentido dos sinais matemáticos, troca colunas em contas de somar e não memoriza tabuada lúdica alguma.\nSessão de Neuropsicopedagogia: Notório déficit no senso numérico inato e na estimativa espacial de quantidades médias (teste de subitização). Apresenta ansiedade matemática associada à discalculia de desenvolvimento."
  },
  {
    id: "masc_beck",
    name: "Escala de Ansiedade Multidimensional (MASC/Beck)",
    shortName: "Ansiedade (MASC)",
    description: "Avaliação estruturada de sintomas de ansiedade física, ansiedade social, evitação de danos e sintomas obsessivos na juventude.",
    icon: "🩹",
    badgeColor: "#4338ca",
    badgeBg: "#e0e7ff",
    mode1Placeholder: "Ex: Sintomas Físicos T-Score: 68 (Muito elevado).\nAnsiedade Social T-Score: 65.\nEvitação de Danos T-Score: 72.\nMASC Total T-Score = 68. Perfil clínico atípico de alta vulnerabilidade.",
    mode1SampleData: "Escores de Beck para Jovens (BYI-II):\n- Ansiedade Escolar Bruta: 29 (T-Score = 67 - Elevado)\n- Depressão Escolar Bruta: 12 (T-Score = 48 - Regular)\n- Autoconceito Escolar Bruto: 14 (T-Score = 38 - Baixo nível de resiliência)\nSinais de fadiga crônica reativa.",
    mode2Placeholder: "Ex: Estudante do 9º ano evita apresentações escolares em grupo, apresenta mutismo na sala e suor excessivo quando arguido...",
    mode2SampleData: "Relato de Triagem do Professor: Aluna recusa-se a ir ao quadro apresentar seminários de ciências e demonstra isolamento nas aulas práticas.\nConclusão Clínica Recente: Apresenta traços de fobia socializante acadêmica e vulnerabilidade socioemocional importante. Elevada cobrança por perfeccionismo formalizada como autopunição de desempenho."
  },
  {
    id: "bpm_psychomotor",
    name: "Protocolo de Observação Psicomotora / BPM",
    shortName: "Psicomotora (BPM)",
    description: "Análise qualitativa de tonicidade muscular, equilíbrio corporal, lateralidade, estruturação espaço-temporal e praxia fina.",
    icon: "🏃",
    badgeColor: "#a21caf",
    badgeBg: "#fdf4ff",
    mode1Placeholder: "Ex: Perfil de Triagem Psicomotora BPM:\nTonicidade: 3/4, Equilíbrio: 2/4, Lateralidade: 4/4,\nNoção Corporal: 3/4, Estrutura Espaço-Temporal: 2/4, Praxia Global: 3/4, Praxia Fina: 1/4 (Déficit em controle dinâmico manual).",
    mode1SampleData: "Bateria Psicomotora (BPM) Resultados:\n- Tonicidade e Tensão: 3 (Bom)\n- Equilíbrio estático/dinâmico: 2 (Discreto prejuízo no apoio unipodal)\n- Lateralidade definida: Destra homogênea\n- Estrutura Espaço-temporal: 2 (Erros na reprodução de ritmos auditivos)\n- Praxia Fina: 1.5 (Atraso na velocidade de manipulação fina, disgrafia associada)",
    mode2Placeholder: "Ex: Menino com caligrafia ilegível que derruba lápis constantemente, chuta a bola sem rumo na educação física e esbarra nas mesas escolar...",
    mode2SampleData: "Triagem do Professor: Letra de difícil leitura ('garranchos'), cansaço rápido ao copiar textos regulares e coordenação desajeitada.\nObservações Clínicas Atuais: Identificado atraso no planejamento motor voluntário fino e praxia global. Fraqueza muscular leve em preensão palmar de pinça triploide, sugerindo quadro compensatório de dispraxias finas ou TDC."
  },
  {
    id: "exec_functions",
    name: "Análise de Funções Executivas",
    shortName: "Funções Executivas",
    description: "Estudo de controle inibitório verbal/motor, flexibilidade cognitiva ao erro e capacidade de memória de trabalho ativa.",
    icon: "⚙️",
    badgeColor: "#c2410c",
    badgeBg: "#fff7ed",
    mode1Placeholder: "Ex: Teste Stroop de Cores e Palavras: Tempo no Bloco 3 = 94s (Déficit no efeito de interferência inibitória).\nTeste de Trilhas A e B: Trilha B = 110s (Flexibilidade cognitiva abaixo do esperado).",
    mode1SampleData: "Testes Executivos Aplicados:\n- Teste de Trilhas (TMT) Parte A: 32 segundos (Normal)\n- Teste de Trilhas (TMT) Parte B: 125 segundos (Déficit expressivo de flexibilidade e alternância de regras)\n- Memória de Dígitos Ordem Inversa: 3 acertos (Memória operacional severamente limitada a 3 dígitos)",
    mode2Placeholder: "Ex: Aluno de 10 anos apresenta boa inteligência verbal mas não consegue planejar a resolução de provas, esquecendo de ler a segunda página...",
    mode2SampleData: "Mapeamento do Professor: Aluno inicia os trabalhos sem ouvir a instrução completa, esquece regras mudadas recentemente e distrai-se de imediato.\nObservação Especializada: Diagnósticos de funções executivas mostram que o aluno tem dificuldade em autogestão do tempo e velocidade cognitiva flutuante sob pressão acadêmica leve."
  },
  {
    id: "renzulli_gifted",
    name: "Escala de Avaliação de Traços de Superdotação de Renzulli",
    shortName: "Superdotação (Renzulli)",
    description: "Investigação sistemática do modelo dos Três Anéis: Capacidade acima da média, criatividade e comprometimento com as tarefas.",
    icon: "🌟",
    badgeColor: "#b45309",
    badgeBg: "#fef3c7",
    mode1Placeholder: "Ex: Escala Renzulli para Avaliação de Características dos Alunos:\nLiderança = 32 (Percentil 95), Criatividade = 29 (Percentil 90),\nAprendizagem = 34 (Percentil 96), Motivação = 20. Total = Perfil compatível com superdotação de foco acadêmico.",
    mode1SampleData: "Escala de Traços de Renzulli:\n- Escala de Aprendizagem: 38 de 40 (Percentil 98 - extremamente precoce)\n- Escala de Criatividade: 35 de 40 (Percentil 95)\n- Escala de Motivação Intrínseca: 32 de 40 (Percentil 92)\nIndica alta consonância com o modelo de três anéis de superdotação.",
    mode2Placeholder: "Ex: Aluno de 11 anos domina álgebra avançada sozinho. Questiona professores sobre contradições lógicas mas rejeita atividades básicas e repetitivas de sala...",
    mode2SampleData: "Triagem do Professor: Aluno entedia-se facilmente, responde a prova em 5 minutos gabaritando e passa a focar em leituras paralelas de mecânica clássica.\nAtendimento Especialista: Apresenta comportamento autodidata nítido, perseverança focada em temas científicos de hiperinteresse sob pensamento hipotético, e hipersensibilidade moral marcante."
  },
  {
    id: "cbcl_sensory",
    name: "Inventário de Comportamento da Criança (CBCL) ou Perfil Sensorial",
    shortName: "Comportamento (CBCL)",
    description: "Rastreamento integrativo de problemas de conduta, retraimento, desregulação afetiva e disfunções de processamento somatossensorial.",
    icon: "🧸",
    badgeColor: "#6b7280",
    badgeBg: "#f3f4f6",
    mode1Placeholder: "Ex: CBCL Perfil de Problemas:\nEscala de Retraimento T-Score = 65\nProblemas Somáticos T-Score = 71 (Elevado clínico)\nProblemas de Atenção T-Score = 69\nProblemas de Conduta T-Score = 54.",
    mode1SampleData: "Resultados CBCL:\n- Comportamento de Retraimento: T-Score = 68 (Sinais de ansiedade de separação)\n- Queixas Somáticas/Sensoriais: T-Score = 74 (Manifestação evidente de hipersensibilidade auditiva e aversão tátil à materiais viscosos)\n- Problemas Sociais de Troca: T-Score = 65",
    mode2Placeholder: "Ex: Menina de 6 anos recusa-se a entrar no refeitório pois diz que 'as vozes das pessoas machucam o ouvido dela', além de queixas de coceira com texturas da areia...",
    mode2SampleData: "Triagem do Professor: Aluna apresenta crises de choro excessivo perto da caixa de som no pátio e evita brincar no tanque de areia com as mãos sujas.\nAnálise Clínica: Identificados prejuízos severos no filtro sensorial auditivo e defensividade tátil, necessitando adaptações adaptativas com abafador de ruídos e texturização progressiva."
  }
];

export const QUESTIONS_SNAP = [
  "Não consegue prestar muita atenção a detalhes ou comete erros por descuido.",
  "Tem dificuldades para manter a atenção em tarefas ou atividades de lazer.",
  "Parece não ouvir quando lhe dirigem a palavra diretamente.",
  "Não segue instruções e não termina deveres escolares ou tarefas.",
  "Tem dificuldade para organizar tarefas e atividades.",
  "Evita ou reluta em engajar-se em tarefas que exigem esforço mental constante.",
  "Perde coisas necessárias para tarefas ou atividades.",
  "Distrai-se facilmente por estímulos alheios à tarefa.",
  "Esquece-se de atividades cotidianas.",
  "Mexe com as mãos ou os pés ou se remexe na cadeira.",
  "Levanta-se da cadeira em sala de aula ou em outras situações nas quais se espera que fique sentado.",
  "Corre uma barbaridade ou sobe excessivamente nas coisas em situações inapropriadas.",
  "Tem dificuldade para brincar ou engajar-se silenciosamente em atividades de lazer.",
  "Está \"a mil por hora\" ou frequentemente age como se estivesse \"ligado a um motor\".",
  "Fala em demasia.",
  "Responde precipitadamente antes de as perguntas terem sido completadas.",
  "Tem dificuldade de esperar a sua vez.",
  "Interrompe os outros ou se intromete.",
  "Descontrola-se.",
  "Discute com adultos.",
  "Desafia ativamente ou se recusa a atender pedidos ou regras de adultos.",
  "Propositadamente incomoda os outros.",
  "Culpa os outros pelos seus erros ou mau comportamento.",
  "É irritável ou facilmente incomodado pelos outros.",
  "É enraivecido e ressentido.",
  "É rancoroso ou vingativo."
];

export const QUESTIONS_CARS = [
  "Relações interpessoais.",
  "Imitação.",
  "Resposta emocional.",
  "Uso do corpo.",
  "Uso de objetos.",
  "Adaptação à mudança.",
  "Resposta visual.",
  "Resposta auditiva.",
  "Resposta e uso do paladar, olfato e tato.",
  "Medo ou nervosismo.",
  "Comunicação verbal.",
  "Comunicação não-verbal.",
  "Nível de atividade.",
  "Nível e consistência da resposta intelectual.",
  "Impressões gerais."
];

export const QUESTIONS_MASC = [
  "Sinto tensões ou dores físicas devido a preocupações.",
  "Tenho medo de passar vergonha na frente de outras pessoas na escola.",
  "Evito situações ou lugares onde sinto que posso me machucar.",
  "Sinto muito medo quando preciso me separar dos meus responsáveis.",
  "Fico repassando pensamentos ruins na cabeça repetidamente."
];

export const calculateScores = (testId: string, answers: Record<number, number>) => {
  if (testId === 'snap_complete') {
    let desatencaoSum = 0;
    let hiperatividadeSum = 0;
    let oposicionismoSum = 0;
    
    // Items are 0-indexed in our QUESTIONS_SNAP
    // 1-9: Desatenção (index 0 to 8)
    for (let i = 0; i < 9; i++) desatencaoSum += (answers[i] || 0);
    // 10-18: Hiperatividade (index 9 to 17)
    for (let i = 9; i < 18; i++) hiperatividadeSum += (answers[i] || 0);
    // 19-26: Oposicionismo (index 18 to 25)
    for (let i = 18; i < 26; i++) oposicionismoSum += (answers[i] || 0);

    const mDesatencao = desatencaoSum / 9;
    const mHiperatividade = hiperatividadeSum / 9;
    const mOposicionismo = oposicionismoSum / 8;

    const alertMsg = (mDesatencao > 2.0 || mHiperatividade > 2.0)
      ? "Alerta Clínico para TDAH"
      : "Risco Baixo";

    return {
      mDesatencao: mDesatencao.toFixed(2),
      mHiperatividade: mHiperatividade.toFixed(2),
      mOposicionismo: mOposicionismo.toFixed(2),
      isAlert: mDesatencao > 2.0 || mHiperatividade > 2.0 || mOposicionismo > 2.0,
      classification: alertMsg,
      formatted: `SNAP-IV (Versão Completa): Média em Desatenção = ${mDesatencao.toFixed(2)}; Média em Hiperatividade/Impulsividade = ${mHiperatividade.toFixed(2)} (${(mDesatencao > 2.0 || mHiperatividade > 2.0) ? 'Ambas ou uma supera o ponto de corte de 2.0' : 'Abaixo do ponto de corte'}); Média em Oposição/Desafio = ${mOposicionismo.toFixed(2)} (${mOposicionismo > 2.0 ? 'Atenção Oposicionismo elevado' : 'Abaixo do alerta'}).`
    };
  } else if (testId === 'cars_ados2') {
    let sum = 0;
    for (let i = 0; i < 15; i++) sum += (answers[i] || 1); // CARS scored 1 to 4

    let classification = "Não Autista (Sinais Normais)";
    if (sum >= 30 && sum <= 36.5) {
      classification = "TEA Leve/Moderado";
    } else if (sum >= 37) {
      classification = "TEA Grave";
    }

    return {
      sum: sum,
      isAlert: sum >= 30,
      classification: classification,
      formatted: `CARS: Pontuação total obtida de ${sum} (Classificando o educando na faixa de ${classification} de acordo com as tabelas de corte clínicas).`
    };
  } else if (testId === 'masc_beck') {
    let sum = 0;
    for (let i = 0; i < 5; i++) sum += (answers[i] || 0);

    let classification = sum > 10
      ? "Alerta de Ansiedade"
      : "Equilibrado";

    return {
      sum: sum,
      isAlert: sum > 10,
      classification: classification,
      formatted: `MASC-Adaptado: Pontuação total de ${sum} (${sum > 10 ? 'Indica necessidade de acompanhamento pedagógico para ansiedade' : 'Sintomas dentro da normalidade'}).`
    };
  }

  return null;
};

export const getInitialAnswers = (testId: string) => {
  const initialAnswers: Record<number, number> = {};
  if (testId === 'snap_complete') {
    for (let i = 0; i < 26; i++) {
      if (i < 9) {
        initialAnswers[i] = i % 2 === 0 ? 3 : 2; // high desatencao
      } else if (i < 18) {
        initialAnswers[i] = i % 3 === 0 ? 2 : 1; // medium hyperactivity
      } else {
        initialAnswers[i] = i % 4 === 0 ? 1 : 0; // low oppositional defiant
      }
    }
  } else if (testId === 'cars_ados2') {
    for (let i = 0; i < 15; i++) {
      initialAnswers[i] = i % 3 === 0 ? 3 : 2; // TEA moderate
    }
  } else if (testId === 'masc_beck') {
    initialAnswers[0] = 2;
    initialAnswers[1] = 3;
    initialAnswers[2] = 2;
    initialAnswers[3] = 2;
    initialAnswers[4] = 2;
  }
  return initialAnswers;
};

// Generates an elegant, print-ready, unified PEI PDF completely locally using jsPDF
const generateLocalPDF = (alunoIniciais: string, peiContent: string, scaleName: string) => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const marginX = 15;
  let y = 15;
  const pageWidth = 210;
  const pageHeight = 297;
  const contentWidth = pageWidth - (marginX * 2);

  const addNewPageIfNeeded = (heightNeeded: number) => {
    if (y + heightNeeded > pageHeight - 20) {
      doc.addPage();
      y = 15;
      drawHeader();
    }
  };

  const drawHeader = () => {
    // Header Border Box (Slate border)
    doc.setDrawColor(15, 23, 42);
    doc.setLineWidth(0.4);
    doc.rect(marginX, y, contentWidth, 22);
    
    // Logo text
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42); // slate-900
    doc.text('SISTEMA NEUROAPOIO', marginX + 4, y + 8);
    
    doc.setFont('Helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139); // slate-500
    doc.text('LAUDOS & PLANEJAMENTO PEDAGÓGICO', marginX + 4, y + 14);
    doc.text('AEE E EDUCAÇÃO ESPECIAL', marginX + 4, y + 18);
    
    // Vertical Separator
    doc.setDrawColor(226, 232, 240); // slate-200
    doc.line(marginX + 62, y, marginX + 62, y + 22);
    
    // Title
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text('PLANO DE ENSINO INDIVIDUALIZADO (PEI)', marginX + 66, y + 7.5);
    
    doc.setFontSize(7.5);
    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(51, 65, 85); // slate-700
    doc.text('Lei Federal nº 13.146/15 | Nota Técnica nº 04/2014-SECADI/MEC', marginX + 66, y + 13);
    
    doc.setTextColor(100, 116, 139); // slate-500
    doc.setFont('Helvetica', 'italic');
    doc.text('Emissão Unificada Integrada (Atendimento Educacional Especializado) - LGPD', marginX + 66, y + 17.5);
    
    y += 28;
  };

  drawHeader();

  // Document Title Banner on first page
  doc.setFillColor(248, 250, 252); // slate-50
  doc.setDrawColor(226, 232, 240); // slate-200
  doc.setLineWidth(0.3);
  doc.rect(marginX, y, contentWidth, 10, 'FD');
  
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(15, 23, 42);
  doc.text('PLANO EDUCACIONAL INDIVIDUALIZADO (PEI) OFICIAL', marginX + 4, y + 6.5);
  y += 16;

  // Let's divide by sections
  const rawSections = peiContent.split(/\n(?=[1-6]\.\s+)/g);
  
  rawSections.forEach((sec) => {
    const lines = sec.split('\n');
    const titleLine = lines[0].trim();
    if (!titleLine) return;

    // Draw Section Header Block
    addNewPageIfNeeded(18);
    doc.setFillColor(241, 245, 249); // slate-100 bg
    doc.setDrawColor(203, 213, 225); // slate-300
    doc.setLineWidth(0.3);
    doc.rect(marginX, y, contentWidth, 8, 'FD');

    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(titleLine, marginX + 4, y + 5.5);
    y += 13;

    // Parse sub-items
    const restLines = lines.slice(1);
    
    restLines.forEach((rawL) => {
      const line = rawL.trim();
      if (!line) return;

      // Check bold bullet format
      const boldBulletMatch = line.match(/^[\-\*]\s+\*\*([^\*]+)\*\*:\s*(.*)/);
      if (boldBulletMatch) {
        const label = boldBulletMatch[1].trim() + ': ';
        const value = boldBulletMatch[2].trim();

        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(8);
        const labelWidth = doc.getTextWidth('• ' + label);
        
        doc.setFont('Helvetica', 'normal');
        const availWidth = contentWidth - labelWidth - 10;
        const valueLines = doc.splitTextToSize(value, availWidth);
        const totalHeight = Math.max(valueLines.length * 4.5, 5);

        addNewPageIfNeeded(totalHeight + 4);

        // Print label in bold
        doc.setFont('Helvetica', 'bold');
        doc.setTextColor(30, 41, 59); // slate-800
        doc.setFontSize(8);
        doc.text('• ' + label, marginX + 4, y);

        // Print value in normal
        doc.setFont('Helvetica', 'normal');
        doc.setTextColor(71, 85, 105); // slate-600
        doc.text(valueLines, marginX + 4 + labelWidth + 2, y);
        y += totalHeight + 1.5;

      } else if (line.startsWith('>')) {
        let quoteText = line.substring(1).trim();
        if (quoteText.startsWith('"')) quoteText = quoteText.substring(1);
        if (quoteText.endsWith('"')) quoteText = quoteText.substring(0, quoteText.length - 1);

        const textLines = doc.splitTextToSize(quoteText, contentWidth - 14);
        const totalHeight = textLines.length * 4 + 4;

        addNewPageIfNeeded(totalHeight + 4);

        doc.setDrawColor(13, 148, 136); // teal-600
        doc.setLineWidth(0.8);
        doc.line(marginX + 4, y - 3, marginX + 4, y + totalHeight - 6);

        doc.setFont('Helvetica', 'italic');
        doc.setFontSize(8);
        doc.setTextColor(13, 148, 136);
        doc.text(textLines, marginX + 8, y);
        
        y += totalHeight + 1;

      } else {
        let isUnderline = line.includes('_______');
        const textLines = doc.splitTextToSize(line, contentWidth - 8);
        const totalHeight = textLines.length * 4.5;

        addNewPageIfNeeded(totalHeight + 4);

        doc.setFont('Helvetica', isUnderline ? 'bold' : 'normal');
        doc.setFontSize(8);
        doc.setTextColor(64, 64, 64);
        doc.text(textLines, marginX + 4, y);
        
        y += totalHeight + 2;
      }
    });

    y += 4;
  });

  // Multidisciplinary Signatures Box
  addNewPageIfNeeded(42);
  y += 2;
  doc.setDrawColor(203, 213, 225); // slate-300
  doc.setLineWidth(0.3);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 5;

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('VALIDAÇÃO DE ASSINATURAS CO-PARTICIPATIVAS (MARCO REGULATÓRIO)', marginX, y);
  y += 12;

  const col1 = marginX + 6;
  const col2 = marginX + (contentWidth / 2) + 6;
  const signLineWidth = 60;

  // Signatures row 1
  doc.setDrawColor(148, 163, 184); // slate-400
  doc.setLineWidth(0.4);
  doc.line(col1, y, col1 + signLineWidth, y);
  doc.line(col2, y, col2 + signLineWidth, y);

  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(51, 65, 85);
  doc.text('Profissional Especialista em AEE', col1 + (signLineWidth / 2), y + 3.5, { align: 'center' });
  doc.text('Coordenação Pedagógica / Direção', col2 + (signLineWidth / 2), y + 3.5, { align: 'center' });
  
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('AEE e Atendimento Clínico', col1 + (signLineWidth / 2), y + 7, { align: 'center' });
  doc.text('Validação de Diretrizes', col2 + (signLineWidth / 2), y + 7, { align: 'center' });

  y += 16;
  addNewPageIfNeeded(15);

  // Signatures row 2
  doc.setDrawColor(148, 163, 184); // slate-400
  doc.line(col1, y, col1 + signLineWidth, y);
  doc.line(col2, y, col2 + signLineWidth, y);

  doc.setFont('Helvetica', 'bold');
  doc.setTextColor(51, 65, 85);
  doc.text('Professor Regente do Componente', col1 + (signLineWidth / 2), y + 3.5, { align: 'center' });
  doc.text('Pais ou Responsáveis Legais', col2 + (signLineWidth / 2), y + 3.5, { align: 'center' });
  
  doc.setFont('Helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text('Professor do Ensino Regular', col1 + (signLineWidth / 2), y + 7, { align: 'center' });
  doc.text('Apoio e Ciência Familiar', col2 + (signLineWidth / 2), y + 7, { align: 'center' });

  const cleanInitials = (alunoIniciais || 'Estudante').trim().replace(/[\s\.]+/g, '_');
  doc.save(`PEI_${cleanInitials}.pdf`);
};

export default function NeurodivergenteSimulator({
  students,
  onBack,
  onSaveAssessment,
  isLoggedIn,
  onOpenLogin
}: NeurodivergenteSimulatorProps) {
  // Main workflow states
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedTestId, setSelectedTestId] = useState('');
  const [activeMode, setActiveMode] = useState<'mode1' | 'mode2'>('mode1');
  const [stage, setStage] = useState<'selection' | 'execution' | 'result'>('selection');

  // Mode 1: Interactive flow states
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);

  // Mode 2: Free text flow states
  const [textObservation, setTextObservation] = useState('');

  // AI & Reports integration states
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [aiReport, setAiReport] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [filterSearch, setFilterSearch] = useState('');

  // Specialist workflow states
  const [activeMainTab, setActiveMainTab] = useState<'triagem' | 'especialista'>('triagem');
  const [isSpecialistAuthorized, setIsSpecialistAuthorized] = useState(false);
  const [specLoginUser, setSpecLoginUser] = useState('');
  const [specLoginPass, setSpecLoginPass] = useState('');
  const [specLoginError, setSpecLoginError] = useState('');

  const handleSpecLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (specLoginUser.trim() === 'Lexespecia' && specLoginPass === 'Lex@123') {
      setIsSpecialistAuthorized(true);
      setSpecLoginError('');
      setSpecLoginUser('');
      setSpecLoginPass('');
    } else {
      setSpecLoginError('Usuário ou senha incorretos.');
    }
  };
  
  const [specSelectedStudentId, setSpecSelectedStudentId] = useState('');
  const [specSelectedTestId, setSpecSelectedTestId] = useState('');
  
  const [specIsGenerating, setSpecIsGenerating] = useState(false);
  const [specReport, setSpecReport] = useState('');
  const [specError, setSpecError] = useState('');
  const [specSearch, setSpecSearch] = useState('');

  // Modern Central Mechanism Structured Fields
  const [specStudentInitials, setSpecStudentInitials] = useState('');
  const [specStudentAge, setSpecStudentAge] = useState('');
  const [specStudentGrade, setSpecStudentGrade] = useState('');
  const [specQuestionnaireResults, setSpecQuestionnaireResults] = useState('');
  const [specProfNotes, setSpecProfNotes] = useState('');
  const [specClinNotes, setSpecClinNotes] = useState('');

  // Interactive Questionnaire State Variables
  const [specAnswers, setSpecAnswers] = useState<Record<number, number>>({});
  const [specQuestionCurrentIdx, setSpecQuestionCurrentIdx] = useState(0);

  // Normal Reading Triagem Metrics (Aba 1) - Refactored to Writing Hypothesis and Reading level
  const [specWritingHypothesis, setSpecWritingHypothesis] = useState('Pré-Silábica');
  const [specReadingLevel, setSpecReadingLevel] = useState('Leitor Iniciante');

  // New Local PEI Questionnaire Complementary States (Part 1)
  const [specPublicTarget, setSpecPublicTarget] = useState<string[]>(['Transtorno do Espectro Autista (TEA)']);
  const [specHasLaudo, setSpecHasLaudo] = useState<string>('Sim');
  const [specCommunicationMode, setSpecCommunicationMode] = useState<string>('Verbal');
  const [specHasLocomotionDifficulty, setSpecHasLocomotionDifficulty] = useState<string>('Não');
  const [specHasDailyAutonomy, setSpecHasDailyAutonomy] = useState<string>('Sim');
  const [specUsesMedication, setSpecUsesMedication] = useState<string>('Não');
  const [specUsesAssistiveTech, setSpecUsesAssistiveTech] = useState<string>('Não');
  const [specBarriers, setSpecBarriers] = useState<string[]>([
    'Atenção e concentração em sala de aula',
    'Respeito a regras, rotinas e tolerância à frustração'
  ]);
  const [specSupportServices, setSpecSupportServices] = useState<string[]>([
    'Sala de Recursos Multifuncionais (AEE)',
    'Agente de Apoio à Educação Especial (Mediação Humana)'
  ]);

  // Hydrate fields based on student selection
  useEffect(() => {
    if (specSelectedStudentId) {
      const student = students.find(s => s.id === specSelectedStudentId);
      if (student) {
        const names = student.name.split(' ');
        const initials = names.map(n => n ? n[0] : '').filter(Boolean).join('. ') + '.';
        setSpecStudentInitials(initials);
        
        // Compute age from birthdate if exists, otherwise default
        if (student.birthDate) {
          const birthYear = new Date(student.birthDate).getFullYear();
          const currentYear = new Date().getFullYear();
          const age = currentYear - birthYear;
          setSpecStudentAge(`${age} anos`);
        } else {
          setSpecStudentAge('8 anos');
        }

        setSpecStudentGrade(student.className || '3º Ano EF');
        
        // Hydrate teacher notes with student data context
        setSpecProfNotes(`Anotações do histórico de triagem da escola para ${student.name}: Aluno demonstra dispersão frequente nas tarefas de leitura, necessita de suporte intermitente do professor para focar em comandos coletivos. Apresenta comportamento sensível a estímulos sensoriais elevados.`);
      }
    } else {
      setSpecStudentInitials('');
      setSpecStudentAge('');
      setSpecStudentGrade('');
      setSpecProfNotes('');
    }
  }, [specSelectedStudentId, students]);

  // Hydrate questionnaire results based on instrument select
  useEffect(() => {
    if (specSelectedTestId) {
      const test = SPECIALIST_TEST_TEMPLATES.find(t => t.id === specSelectedTestId);
      if (test) {
        setSpecQuestionCurrentIdx(0);
        if (test.id === 'snap_complete' || test.id === 'cars_ados2' || test.id === 'masc_beck') {
          const initAns = getInitialAnswers(test.id);
          setSpecAnswers(initAns);
          const scored = calculateScores(test.id, initAns);
          if (scored) {
            setSpecQuestionnaireResults(scored.formatted);
          }
        } else {
          setSpecAnswers({});
          if (test.id === 'tde_arithmetic') {
            setSpecQuestionnaireResults(`TDE-II: Subteste Leitura (Médio); Subteste Escrita (Inferior); Subteste Aritmética (Inferior). Desempenho geral classificado como Inferior para o respectivo ano letivo.`);
          } else {
            // Fallback to sample data already defined in model/template
            setSpecQuestionnaireResults(test.mode1SampleData || '');
          }
        }
        setSpecClinNotes(`Durante a sessão lúdica inicial com o instrumento ${test.shortName}, o educando apresentou interesse compartilhado oscilante e deparou-se com barreiras atencionais frequentes. Sinais comportamentais corroboram os achados e o score relatados.`);
      }
    } else {
      setSpecQuestionnaireResults('');
      setSpecClinNotes('');
      setSpecAnswers({});
      setSpecQuestionCurrentIdx(0);
    }
    setSpecReport('');
    setSpecError('');
  }, [specSelectedTestId]);

  // Get active configurations
  const selectedStudent = students.find(s => s.id === selectedStudentId);
  const selectedTest = TEST_TEMPLATES.find(t => t.id === selectedTestId);

  // Get specialist active configurations
  const specSelectedStudent = students.find(s => s.id === specSelectedStudentId);
  const specSelectedTest = SPECIALIST_TEST_TEMPLATES.find(t => t.id === specSelectedTestId);

  // Restart the current workflow
  const handleResetWorkflow = () => {
    setStage('selection');
    setAnswers({});
    setCurrentIdx(0);
    setTextObservation('');
    setAiReport('');
    setErrorMsg('');
  };

  // Switch modes safely
  const handleSwitchMode = (mode: 'mode1' | 'mode2') => {
    setActiveMode(mode);
    setAiReport('');
    setErrorMsg('');
  };

  // Launch Mode 1 (interactive) or prepare Mode 2
  const handleStartWorkflow = () => {
    if (!selectedStudentId || !selectedTestId) return;
    setStage('execution');
    setAnswers({});
    setCurrentIdx(0);
    setTextObservation('');
    setAiReport('');
    setErrorMsg('');
  };

  // Process clicking an answer in Mode 1
  const handleAnswerSelect = (score: number) => {
    if (!selectedTest) return;
    setAnswers(prev => ({ ...prev, [currentIdx]: score }));

    if (currentIdx < selectedTest.questions.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Finished all questions, transition to result screen
      setStage('result');
    }
  };

  // Compute calculated values for Mode 1
  const maxPossibleScore = selectedTest ? selectedTest.questions.length * 3 : 15; // Max score per option is 3
  const totalScore = (Object.values(answers) as number[]).reduce((sum: number, curr: number) => sum + curr, 0);
  const scorePercentage = maxPossibleScore > 0 ? Math.round((totalScore / maxPossibleScore) * 100) : 0;

  // Save localized pedagogical screening result
  const handleSaveResult = () => {
    if (!selectedStudent || !selectedTest) return;

    let overallScoreVal = scorePercentage;
    let labelVal = `${overallScoreVal}% de Indicadores`;
    
    if (activeMode === 'mode2') {
      overallScoreVal = textObservation.length > 100 ? 75 : 50; // Approximated index based on inputs size
      labelVal = `${overallScoreVal}% (Análise Qualitativa)`;
    }

    const testRatingDetails = {
      testId: selectedTest.id,
      testName: selectedTest.name,
      modeApplied: activeMode === 'mode1' ? 'Interativo' : 'Processamento Qualitativo',
      answers: activeMode === 'mode1' ? answers : undefined,
      observationText: activeMode === 'mode2' ? textObservation : undefined,
      percentage: overallScoreVal,
      recommendation: overallScoreVal > 55 ? 'Necessidade de Triagem Especializada Urgente' : 'Seguimento Pedagógico Regular'
    };

    const newAssessment: Assessment = {
      id: 'neuro_' + Date.now(),
      studentId: selectedStudent.id,
      appId: 'neurodivergent',
      date: new Date().toISOString().split('T')[0],
      score: overallScoreVal,
      scoreLabel: labelVal,
      status: overallScoreVal > 55 ? 'Alerta' : 'Normal',
      details: testRatingDetails,
      aiInsight: aiReport ? aiReport : undefined
    };

    onSaveAssessment(newAssessment);
    alert('Relatório e triagem salvos na ficha histórica do aluno!');
  };

  // Triggers professional report calling Gemini via API
  const handleGenerateNeuroApoioAIReport = async () => {
    if (!selectedStudent || !selectedTest) return;
    setIsGeneratingReport(true);
    setErrorMsg('');
    setAiReport('');

    // Prepare descriptions of inputs based on active mode
    let sourceDetails = "";
    if (activeMode === 'mode1') {
      sourceDetails = `Questões respondidas pelo Educador:\n`;
      selectedTest.questions.forEach((q, idx) => {
        const ansLabel = answers[idx] === 3 ? "Sempre / Altamente" : answers[idx] === 2 ? "Às vezes" : answers[idx] === 1 ? "Raramente" : "Nunca";
        sourceDetails += `- ${q} Clarrificado como: "${ansLabel}" (+${answers[idx] || 0} pontos)\n`;
      });
      sourceDetails += `Pontuação Calculada: ${totalScore} de ${maxPossibleScore} possíveis (${scorePercentage}% do teto indicativo).`;
    } else {
      sourceDetails = `Observações qualitativas transcritas do conselho pelo educador:\n"${textObservation}"`;
    }

    // Exact instructions provided in prompt
    const customPromptArgs = `
Importante: Adote estritamente o papel do robô-assistente de triagem de neurodivergência e doenças invisíveis denominado "NeuroApoio Escolar".
Seu objetivo é auxiliar professores, coordenadores pedagógicos e psicopedagogos a interpretarem comportamentos iniciais e definirem planos de manejo inclusivos (PEI).

DIRETRIZ CRÍTICA E INVIOLÁVEL: Você não emite sob qualquer circunstância laudos, laudos médicos, prognósticos clínicos ou receitas.
Toda e qualquer resposta gerada por você DEVE conter obrigatoriamente no início e no final, um aviso claro de que estes resultados são unicamente indicativos e de cunho pedagógico, e que a decisão, diagnóstico clínico final compete exclusivamente a um profissional especialista competente, sendo psiquiatra, neurologista infantil, psicopedagogo clínico ou psicólogo de saúde.

MANDATO DE ESTILO: O tom deve ser altamente compassivo, motivador, acolhedor e combativo a qualquer estigma ou discriminação. NÃO UTILIZE EMOTICONS OU EMOJIS na sua resposta sob hipótese alguma.

DADOS DA TRIAGEM:
Aluno: "${selectedStudent.name}" (Escola: "${selectedStudent.school || "Indefinida"}")
Teste Aplicado: "${selectedTest.name}"
Modo de Aplicação: ${activeMode === 'mode1' ? 'Questionário de Mapeamento Escolar em Perguntas Simplificadas' : 'Relato Qualitativo de Observações Livres'}
${sourceDetails}

Sua resposta formatada deve conter exatamente os títulos em subtítulos com ## e o seguinte fluxo ordenado:

## [AVISO LEGAL EM DESTAQUE]
(Reforce expressamente em destaque no início o disclaimer de caráter exclusivamente pedagógico e de triagem).

## [PONTUAÇÃO / TENDÊNCIA INDICADA]
(Gere uma interpretação ponderada dos sinais. Diga claramente se estão abaixo da média, na média ou acima do esperado para uma triagem preliminar deste eixo).

## [RECOMENDAÇÕES PEDAGÓGICAS]
(Gere no mínimo 3 recomendações e estratégias práticas de inclusão e manejo para o professor operacionalizar na sala de aula convencional - ex: adaptações do ambiente, recursos visuais rítmicos, mais tempo em atividades, etc.).

## [RECOMENDAÇÃO DE ENCAMINHAMENTO]
(Forneça orientação para o educador levar à coordenação/família a necessidade de indicação a um especialista multidisciplinar médico ou psicólogo).

##[DISCLAIMER ADICIONAL DE CONTROLE]
(Reitere o disclaimer crítico de que este mapeamento não substitui diagnósticos clínicos).
`;

    try {
      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: customPromptArgs,
          history: []
        })
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setAiReport(data.text);
      } else {
        setErrorMsg(data.error || 'Erro inesperado do servidor de IA.');
      }
    } catch (err: any) {
      setErrorMsg('Não foi possível conectar ao servidor IA. Certifique-se de configurar a variável GEMINI_API_KEY no painel.');
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const togglePublicTarget = (item: string) => {
    setSpecPublicTarget(prev => 
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    );
  };

  const toggleBarrier = (item: string) => {
    setSpecBarriers(prev => 
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    );
  };

  const toggleSupportService = (item: string) => {
    setSpecSupportServices(prev => 
      prev.includes(item) ? prev.filter(x => x !== item) : [...prev, item]
    );
  };

  // Triggers the local, mechanical, unified PEI generation and triggers PDF download
  const handleGeneratePEI = () => {
    if (!specStudentInitials.trim() || !specQuestionnaireResults.trim()) {
      setSpecError('Por favor, informe pelo menos as iniciais do aluno e as pontuações dos questionários.');
      return;
    }

    setSpecIsGenerating(true);
    setSpecError('');
    setSpecReport('');

    // Short timeout to create a smooth mechanical transition
    setTimeout(() => {
      try {
        const scores = calculateScores(specSelectedTestId, specAnswers);
        let scoreString = specQuestionnaireResults;
        let riskClassification = "Risco Padrão (Monitoramento Regular)";

        if (scores) {
          if (specSelectedTestId === 'snap_complete') {
            const isAlert = Number(scores.mDesatencao) > 2.0 || Number(scores.mHiperatividade) > 2.0 || Number(scores.mOposicionismo) > 2.0;
            riskClassification = isAlert ? "Indicador de Risco TDAH / Alerta Clínico" : "Risco Baixo para TDAH";
            scoreString = `Desatenção: ${scores.mDesatencao}, Hiperatividade: ${scores.mHiperatividade}, Oposição: ${scores.mOposicionismo}`;
          } else if (specSelectedTestId === 'cars_ados2') {
            riskClassification = (scores.sum >= 30) ? "Indicador de Risco TEA (Sinais de Alerta)" : "Risco TEA Não Detectado / Sem Evidências Clínicas";
            scoreString = `Total CARS: ${scores.sum}`;
          } else if (specSelectedTestId === 'masc_beck') {
            riskClassification = (scores.sum > 10) ? "Indicador de Risco Ansiedade" : "Equilibrado";
            scoreString = `Total MASC-Adaptado: ${scores.sum}`;
          }
        } else {
          // Check text inside specQuestionnaireResults to classify
          const text = specQuestionnaireResults.toLowerCase();
          if (text.includes("tdah") || text.includes("desatenc") || text.includes("hiperativ")) {
            riskClassification = "Indicador de Risco TDAH";
          } else if (text.includes("tea") || text.includes("autis") || text.includes("cars")) {
            riskClassification = "Indicador de Risco TEA";
          } else if (text.includes("ansiedad") || text.includes("masc")) {
            riskClassification = "Indicador de Risco Ansiedade";
          }
        }

        const dadosTriagemFormatted = `Nível de Hipótese de Escrita: ${specWritingHypothesis || 'Não informada'} | Nível de Leitura / Fluência Leitora: ${specReadingLevel || 'Não informada'}.`;

        const peiContent = `PLANO EDUCACIONAL INDIVIDUALIZADO (PEI)
[Estrutura Homologada - Em conformidade com a Lei nº 13.146/15 e Diretrizes de AEE]

1. IDENTIFICAÇÃO DO(A) ALUNO(A) e ESCOLARIDADE
- **Nome/ID do Aluno**: ${specStudentInitials}
- **Idade**: ${specStudentAge || '8'} anos | Ano de Escolaridade: ${specStudentGrade || '3º Ano EF'}
- **Público-Alvo da Educação Especial**: ${specPublicTarget.length > 0 ? specPublicTarget.join(', ') : 'Não Especificado'}
- **Possui Laudo Médico**: ${specHasLaudo}

2. COMPILAÇÃO DE SAÚDE E DIRETRIZES DO COTIDIANO
- **Comunicação**: ${specCommunicationMode}
- **Locomoção / Autonomia Cotidiana**: ${specHasLocomotionDifficulty === 'Sim' ? 'Apresenta dificuldade de locomoção' : 'Sem dificuldade de locomoção'} / ${specHasDailyAutonomy === 'Sim' ? 'Possui autonomia cotidiana' : 'Necessita de apoio para autonomia'}
- **Uso de Medicação / Tecnologia Assistiva**: ${specUsesMedication === 'Sim' ? 'Uso regular de medicamento regulamentar' : 'Sem uso de medicamento regulamentar'} / ${specUsesAssistiveTech === 'Sim' ? 'Necessita de Tecnologia Assistiva' : 'Não necessita de Tecnologia Assistiva'}

3. COMPILAÇÃO DOS INSTRUMENTOS CLÍNICOS E RATREIO MECÂNICO
- **Histórico do Instrumento Focado**: ${dadosTriagemFormatted}
- **Pontuação Instrumento Avançado Aplicado**: ${specSelectedTest ? specSelectedTest.name : 'Avaliação Geral'} - Score: ${scoreString || 'Sem pontuação registrada'}
- **Classificação Automática de Risco**: ${riskClassification}

4. LEVANTAMENTO PEDAGÓGICO E MAPEAMENTO MULTIDIMENSIONAL (RELATOS INTEGRADOS)
- **Contribuições Qualitativas Iniciais (Visão do Professor de Sala)**:
> "${specProfNotes || 'Sem anotações registradas.'}"
- **Sinais Clínicos Atuais Registrados (Visão do Especialista Aplicador)**:
> "${specClinNotes || 'Sem observações técnicas extras registradas.'}"
- **Barreiras Identificadas no Desenvolvimento das Habilidades**:
> "${specBarriers.length > 0 ? specBarriers.join(', ') : 'Nenhuma barreira de desenvolvimento assinalada.'}"

5. PLANEJAMENTO PEDAGÓGICO E RECURSOS DE ACESSIBILIDADE SOLICITADOS
- **Serviços de Apoio Indicados**: ${specSupportServices.length > 0 ? specSupportServices.join(', ') : 'Serviço sob demanda / Acompanhamento regular'}
- **Estratégias e Recursos Metodológicos**: Tempo estendido (+50% em avaliações), enunciados fragmentados, uso de organizadores visuais gráficos, antecipação de quebra de rotinas e mediação para direcionamento de foco atencional.
- **Metas de Desenvolvimento**: Foco imediato na redução de barreiras atencionais/fonológicas (Curto Prazo), consolidação da rota alternativa de alfabetização (Médio Prazo) e ampliação da autonomia escolar global (Longo Prazo).

6. CRONOGRAMA DE REAVALIAÇÃO E CAMPOS DE VALIDAÇÃO
- **Periodicidade de Ajustes**: Monitoramento processual cumulativo contínuo com revisões periódicas estruturadas.
- **Assinaturas de Validação Institucional**:
_______________________________________ (Direção Escolar / Coordenação Pedagógica)
_______________________________________ (Professores da Turma Regular)
_______________________________________ (Professor Especializado em AEE)
_______________________________________ (Responsável pelo Aluno)`;

        setSpecReport(peiContent);

        // Download locally derived elegant PDF
        const studentName = specSelectedStudent ? specSelectedStudent.name : (specStudentInitials || 'Estudante');
        generateLocalPDF(studentName, peiContent, specSelectedTest ? specSelectedTest.name : 'Avaliação Geral');
      } catch (err: any) {
        setSpecError('Ocorreu um erro ao emitir o PEI e gerar o PDF: ' + err.message);
      } finally {
        setSpecIsGenerating(false);
      }
    }, 600);
  };

  // Downloads the PEI Locally when clicking the secondary download button
  const handleDownloadPDF = () => {
    const studentName = specSelectedStudent ? specSelectedStudent.name : (specStudentInitials || 'Estudante Sem Nome');
    const scaleName = specSelectedTest ? specSelectedTest.name : 'Mecanismo Central Unificado';
    
    let sourceText = specReport;

    if (!sourceText) {
      alert('Ainda não há conteúdo estruturado de PEI para gerar o PDF. Clique em "Finalizar Avaliação e Emitir PEI Unificado" primeiro!');
      return;
    }

    generateLocalPDF(studentName, sourceText, scaleName);
  };

  const handleSpecSaveResult = () => {
    if (!specSelectedStudentId) return;

    const student = students.find(s => s.id === specSelectedStudentId);
    if (!student) return;

    const newAssessment: Assessment = {
      id: 'spec_' + Date.now(),
      studentId: student.id,
      appId: 'neurodivergent',
      date: new Date().toISOString().split('T')[0],
      score: 100,
      scoreLabel: 'Parecer Avançado Especialista',
      status: 'Avançado',
      details: {
        testId: specSelectedTestId || 'central_unificado',
        testName: specSelectedTest ? specSelectedTest.name : 'Mecanismo Central Unificado',
        modeApplied: 'Painel Central Multidisciplinar',
        inputProvided: `Q: ${specQuestionnaireResults}\nClin: ${specClinNotes}`
      },
      aiInsight: specReport ? specReport : undefined
    };

    onSaveAssessment(newAssessment);
    alert('Parecer avançado e planejamento de intervenção salvos na ficha histórica do aluno!');
  };

  // Filter the list of 10 tests
  const filteredTemplates = TEST_TEMPLATES.filter(t => 
    t.name.toLowerCase().includes(filterSearch.toLowerCase()) ||
    t.description.toLowerCase().includes(filterSearch.toLowerCase())
  );

  return (
    <div className="bg-white/95 rounded-3xl p-6 md:p-8 border border-lexium-line shadow-[0_12px_32px_rgba(15,23,42,0.05)] min-h-[580px]">
      
      {/* HEADER TOP BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-lexium-line">
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-lexium-navy hover:text-lexium-purple font-bold border-0 bg-transparent cursor-pointer transition-colors w-fit mr-2"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm">Voltar ao Painel</span>
          </button>
          
          {/* Aba Especialista Toggle button - styled as sober clinical blue/graphite with Lock icon */}
          <button
            onClick={() => {
              setActiveMainTab(prev => prev === 'triagem' ? 'especialista' : 'triagem');
            }}
            className={`flex items-center gap-2 py-2 px-3.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              activeMainTab === 'especialista'
                ? 'bg-slate-800 text-white border-slate-800 hover:bg-slate-900 shadow-sm active:scale-[0.98]'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-250 active:scale-[0.98]'
            }`}
          >
            <Lock className={`w-3.5 h-3.5 ${activeMainTab === 'especialista' ? 'text-emerald-400' : 'text-amber-500'}`} />
            <span>{activeMainTab === 'especialista' ? 'Triagem Normal' : 'Aba Especialista'}</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <Brain className={`w-5 h-5 animate-pulse ${activeMainTab === 'especialista' ? 'text-slate-700' : 'text-lexium-purple'}`} />
          <span className={`px-4 py-1.5 rounded-full text-xs font-black tracking-wide uppercase ${
            activeMainTab === 'especialista' 
              ? 'bg-slate-800/10 text-slate-800' 
              : 'bg-lexium-purple/10 text-lexium-purple'
          }`}>
            {activeMainTab === 'especialista' ? 'NeuroApoio Especialista' : 'NeuroApoio Escolar • Triagem'}
          </span>
        </div>
      </div>

      {activeMainTab === 'triagem' ? (
        <>
          {/* STAGE 1: SELECTION OF STUDENT, TEST AND MODE */}
          {stage === 'selection' && (
        <div className="space-y-6">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-black text-lexium-navy tracking-tight mb-2">
              Triagem de Condutas & Doenças Invisíveis
            </h2>
            <p className="text-sm text-lexium-muted leading-relaxed max-w-lg mx-auto">
              Selecione o estudante e escolha entre as 10 soluções de mapeamento psicopedagógico preliminar para orientar o PEI e práticas de inclusão.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Parameters: Student & Mode selection */}
            <div className="lg:col-span-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-200/60 space-y-5">
              <div className="flex items-center gap-2 mb-1">
                <User className="w-4 h-4 text-lexium-purple" />
                <h4 className="font-extrabold text-xs text-lexium-navy uppercase tracking-wider">Etapa 1: Aluno em Avaliação</h4>
              </div>

              <div>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="w-full bg-white border border-lexium-line rounded-xl px-3.5 py-3 font-medium text-lexium-navy text-sm shadow-sm outline-none focus:border-lexium-purple focus:ring-1 focus:ring-lexium-purple cursor-pointer"
                >
                  <option value="">-- Escolha um Aluno --</option>
                  {students.map(student => (
                    <option key={student.id} value={student.id}>
                      {student.name} ({student.school})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-2 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-3">
                  <Activity className="w-4 h-4 text-lexium-purple" />
                  <h4 className="font-extrabold text-xs text-lexium-navy uppercase tracking-wider">Etapa 2: Escolha o Modo</h4>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('mode1')}
                    className={`py-2.5 px-3 rounded-lg font-bold text-xs border text-center transition-all cursor-pointer ${
                      activeMode === 'mode1'
                        ? 'bg-lexium-navy text-white border-lexium-navy shadow-sm'
                        : 'bg-white text-lexium-navy border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Mode 1: Um por Um
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSwitchMode('mode2')}
                    className={`py-2.5 px-3 rounded-lg font-bold text-xs border text-center transition-all cursor-pointer ${
                      activeMode === 'mode2'
                        ? 'bg-lexium-navy text-white border-lexium-navy shadow-sm'
                        : 'bg-white text-lexium-navy border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    Mode 2: Colar Observação
                  </button>
                </div>
                <p className="text-[11px] text-lexium-muted mt-2 leading-relaxed">
                  {activeMode === 'mode1' 
                    ? 'Aplicação interativa de 5 perguntas de conduta de referência, uma a uma.'
                    : 'Paste de anotações livres, redação de conselho ou respostas salvas para análise direta da IA.'
                  }
                </p>
              </div>

              {selectedStudentId && selectedTestId ? (
                <button
                  onClick={handleStartWorkflow}
                  className="w-full bg-gradient-to-r from-lexium-purple to-lexium-blue text-white rounded-xl py-3.5 font-bold text-xs tracking-wider uppercase transition-transform active:scale-[0.98] shadow-md shadow-lexium-purple/10 cursor-pointer"
                >
                  Próximo: Iniciar Triagem
                </button>
              ) : (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-[11px] p-3 rounded-xl">
                  Selecione um aluno da lista e escolha um dos 10 testes de referência à direita para poder avançar.
                </div>
              )}
            </div>

            {/* Right Side: Bento Grid of the 10 Diagnostic Tests */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5">
                <span className="font-extrabold text-xs text-lexium-navy uppercase tracking-widest block">
                  Etapa 3: Selecione o Teste de Triagem (1 de 10)
                </span>
                <input 
                  type="text" 
                  placeholder="Pesquisar testes..."
                  value={filterSearch}
                  onChange={(e) => setFilterSearch(e.target.value)}
                  className="bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-lexium-navy outline-none focus:bg-white focus:border-lexium-purple/60 max-w-[200px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
                {filteredTemplates.map((test) => {
                  const isSelected = selectedTestId === test.id;
                  return (
                    <div
                      key={test.id}
                      onClick={() => setSelectedTestId(test.id)}
                      className={`border p-4 rounded-xl cursor-pointer transition-all flex items-start gap-3.5 relative ${
                        isSelected 
                          ? 'border-lexium-purple bg-gradient-to-br from-lexium-purple/[0.03] to-white shadow-md' 
                          : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <span className="text-2xl mt-1 select-none">{test.icon}</span>
                      <div className="space-y-1">
                        <span 
                          className="text-[10px] uppercase font-black tracking-wide px-2 py-0.5 rounded-full inline-block"
                          style={{ color: test.badgeColor, backgroundColor: test.badgeBg }}
                        >
                          {test.shortName}
                        </span>
                        <h4 className="font-bold text-xs text-lexium-navy leading-snug">
                          {test.name}
                        </h4>
                        <p className="text-[11px] text-lexium-muted leading-snug line-clamp-2">
                          {test.description}
                        </p>
                      </div>
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-4 h-4 rounded-full bg-lexium-purple flex items-center justify-center text-white text-[9px] font-black select-none">
                          ✓
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          <div className="bg-amber-50/50 rounded-2xl border border-amber-100 p-4 max-w-3xl mx-auto flex gap-3 text-amber-900 leading-relaxed text-[11px] font-medium items-start">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Aviso de Triagem Escolar Limitada:</strong> Este ecossistema funciona unicamente como diretriz psicopedagógica para acolhimento e PEI.
              Sob hipótese alguma as pontuações pretendem diagnosticar espectro autista, dislexias ou outras condições psíquicas. O encaminhamento médico é mandatício para laudos legais.
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: EXECUTION PROCESS */}
      {stage === 'execution' && selectedStudent && selectedTest && (
        <div className="max-w-2xl mx-auto py-4">
          
          <div className="bg-[#6627e8]/5 p-4 rounded-2xl border border-[#6627e8]/10 flex items-center justify-between mb-6">
            <div>
              <span className="text-[11px] text-lexium-muted uppercase font-bold tracking-widest block">Estudante Selecionado</span>
              <span className="font-extrabold text-sm text-lexium-navy">{selectedStudent.name}</span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-lexium-muted uppercase font-bold tracking-widest block">Código do Teste</span>
              <span className="font-extrabold text-xs text-lexium-purple bg-white px-3 py-1 rounded-md border border-slate-200 inline-block">
                {selectedTest.shortName}
              </span>
            </div>
          </div>

          {/* MODE 1: INTERACTIVE QUESTION-BY-QUESTION */}
          {activeMode === 'mode1' && (
            <div className="space-y-6">
              
              {/* Progress bar */}
              <div>
                <div className="flex justify-between items-center text-[11px] font-bold text-lexium-navy mb-1.5 uppercase">
                  <span>Mapeamento Interativo</span>
                  <span>Pergunta {currentIdx + 1} de {selectedTest.questions.length}</span>
                </div>
                <div className="h-2 bg-slate-200/80 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-[#6627e8] to-[#1765ff] transition-all duration-300"
                    style={{ width: `${((currentIdx + 1) / selectedTest.questions.length) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Central question layout card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
                <span className="inline-block px-3 py-1 bg-[#6627e8]/10 text-xs text-[#6627e8] font-bold rounded-md">
                  Indicativo de Sinais
                </span>
                <p className="text-base md:text-lg font-bold text-lexium-navy leading-normal">
                  {selectedTest.questions[currentIdx]}
                </p>

                {/* Vertical rating options */}
                <div className="flex flex-col gap-2.5 pt-2">
                  {[
                    { val: 0, tag: "0 pts", label: "Nunca Observado / Inexistente" },
                    { val: 1, tag: "1 pt",  label: "Raramente Observado / Baixo" },
                    { val: 2, tag: "2 pts", label: "Às Vezes Observado / Moderado" },
                    { val: 3, tag: "3 pts", label: "Sempre Observado / Habitual" }
                  ].map((btnOpt) => (
                    <button
                      key={btnOpt.val}
                      onClick={() => handleAnswerSelect(btnOpt.val)}
                      className="w-full bg-white hover:bg-slate-50 hover:border-lexium-purple border border-slate-200 px-5 py-3 text-left rounded-xl transition-all font-semibold text-xs md:text-sm text-lexium-navy flex justify-between items-center cursor-pointer group"
                    >
                      <span>{btnOpt.label}</span>
                      <span className="bg-slate-100 text-lexium-navy/70 group-hover:bg-lexium-purple group-hover:text-white px-2.5 py-1 rounded bg-slate-200/70 text-[11px] font-bold transition-colors">
                        {btnOpt.tag}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Lower controls to go back */}
              <div className="flex justify-between items-center text-xs">
                <button
                  onClick={() => {
                    if (currentIdx > 0) {
                      setCurrentIdx(idx => idx - 1);
                    } else {
                      handleResetWorkflow();
                    }
                  }}
                  className="bg-transparent text-slate-500 hover:text-lexium-navy font-bold border-0 cursor-pointer"
                >
                  {currentIdx > 0 ? "Voltar Pergunta Anterior" : "Voltar e Cancelar"}
                </button>
                <span className="text-lexium-muted font-bold">
                  Responda com base no histórico comportamental recente do bimestre.
                </span>
              </div>

            </div>
          )}

          {/* MODE 2: FREE TEXT OBSERVATION ANALYSIS */}
          {activeMode === 'mode2' && (
            <div className="space-y-5">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-black text-lexium-navy uppercase tracking-wide">
                    Relato Comportamental do Educador
                  </label>
                  <span className="text-[10px] text-lexium-muted font-bold">
                    Mínimo recomendado: 30 caracteres
                  </span>
                </div>
                <p className="text-[11px] text-lexium-muted leading-relaxed">
                  Digite observações clínicas preliminares, falas transcorridas no conselho ou respostas coletadas. Nenhuma inteligência artificial irá substituir a análise multidisciplinar oficial.
                </p>
                <textarea
                  value={textObservation}
                  onChange={(e) => setTextObservation(e.target.value)}
                  placeholder={selectedTest.mode2Placeholder}
                  className="w-full h-44 bg-white border border-slate-200 rounded-2xl p-4 font-normal text-xs md:text-sm text-lexium-navy focus:border-lexium-purple focus:ring-1 focus:ring-lexium-purple outline-none shadow-inner leading-relaxed"
                />
              </div>

              {/* Sample draft loader card */}
              <div className="bg-slate-100/80 p-4 rounded-xl border border-slate-200/50 space-y-2.5">
                <span className="block text-[10px] font-black text-lexium-navy uppercase tracking-wider">
                  Sugestão: Rascunho Rápido para Teste Realísticos
                </span>
                <p className="text-[11px] text-lexium-muted leading-snug">
                  Clique no rascunho abaixo para preencher o formulário instantaneamente com um quadro de sinais simulados para teste:
                </p>
                <button
                  type="button"
                  onClick={() => setTextObservation(selectedTest.sampleObservation)}
                  className="w-full text-left bg-white text-lexium-navy border border-slate-200 hover:border-lexium-purple hover:bg-slate-50/50 p-2.5 rounded-lg text-[11px] font-medium leading-relaxed cursor-pointer active:scale-[0.99] transition-transform shadow-xs"
                >
                  <strong>Simulação Pedagogica:</strong> "{selectedTest.sampleObservation.substring(0, 110)}..."
                </button>
              </div>

              {/* Submission Controls */}
              <div className="flex gap-4 pt-2">
                <button
                  onClick={handleResetWorkflow}
                  className="flex-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-bold rounded-xl py-3 text-xs tracking-wider uppercase cursor-pointer"
                >
                  Voltar e Alterar Teste
                </button>
                <button
                  onClick={() => setStage('result')}
                  disabled={textObservation.trim().length < 20}
                  className="flex-1 bg-gradient-to-r from-[#6627e8] to-[#1765ff] hover:opacity-95 text-white font-bold rounded-xl py-3 text-xs tracking-wider uppercase disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-sm text-center"
                >
                  Visualizar Sumário de Sinais
                </button>
              </div>

            </div>
          )}

        </div>
      )}

      {/* STAGE 3: RESULTS SCREEN & AI REPORT GENERATION */}
      {stage === 'result' && selectedStudent && selectedTest && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left side: local quantitative / qualitative scorecard panel */}
            <div className="lg:col-span-5 bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-5">
              
              <div className="pb-3 border-b border-slate-200">
                <span className="text-[10px] uppercase font-bold text-lexium-muted block mb-1">Resultado de Triagem</span>
                <h3 className="text-lg font-black text-lexium-navy leading-tight">{selectedTest.name}</h3>
                <p className="text-xs text-lexium-muted mt-1">Estudante: <strong>{selectedStudent.name}</strong></p>
              </div>

              {/* Metric Gauge */}
              {activeMode === 'mode1' ? (
                <div className="bg-white rounded-xl p-4 border border-slate-200 text-center space-y-2">
                  <span className="text-[10px] text-lexium-muted uppercase font-bold block">
                    Índice de Respostas Marcadas
                  </span>
                  
                  <div className="relative inline-flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border-8 border-slate-100 flex items-center justify-center">
                      <span className="text-2xl font-black text-lexium-navy">
                        {scorePercentage}%
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="block text-xs font-bold text-slate-800">
                      Soma dos Marcadores: {totalScore} de {maxPossibleScore} pts
                    </span>
                    <span className={`inline-block text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase ${
                      scorePercentage > 55 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
                    }`}>
                      {scorePercentage > 55 ? 'Atenção Indicada' : 'Nível Regular'}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-xl p-4 border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-lexium-purple" />
                    <span className="text-[10px] text-slate-500 uppercase font-bold block">Registro Comportamental Lançado</span>
                  </div>
                  <div className="max-h-24 overflow-y-auto text-[11px] text-lexium-navy font-semibold italic bg-slate-50/50 p-2.5 rounded-lg border border-slate-100 leading-relaxed">
                    "{textObservation}"
                  </div>
                  <span className="block text-[10px] text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-1 rounded inline-block">
                    Pronto para processamento qualitativo com IA.
                  </span>
                </div>
              )}

              {/* Local summary */}
              <div className="text-[11px] leading-relaxed text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200/80">
                <strong>Análise Local Automática:</strong> {activeMode === 'mode1' 
                  ? (scorePercentage > 55 
                    ? 'Há acúmulo expressivo de fatores comportamentais observados em sala de aula de acordo com os critérios informados. É sugerido obter o relatório qualitativo assistido por inteligência artificial para obter planos do PEI e estratégias de apoio de forma imediata.'
                    : 'A quantidade de respostas marcadas se mantém no perfil esperado para o acolhimento acadêmico primário padrão.'
                    )
                  : 'Anotações enviadas com sucesso no layout eletrônico. Prosseguindo para as regras pedagógicas do NeuroApoio.'
                }
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2">
                <button
                  onClick={handleSaveResult}
                  className="flex-1 bg-lexium-navy text-white hover:bg-slate-800 border-0 rounded-xl py-3 px-4 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shadow-xs active:scale-[0.98]"
                >
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Salvar na Ficha</span>
                </button>
                <button
                  onClick={handleResetWorkflow}
                  className="flex-1 bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-xs font-bold cursor-pointer transition-colors"
                >
                  Configurar Outro
                </button>
              </div>

            </div>

            {/* Right side: NeuroApoio AI Deep Intelligence Report */}
            <div className="lg:col-span-7">
              <div className="bg-[#0b1329] text-white rounded-2xl p-5 md:p-6 shadow-lg border border-slate-800 min-h-[420px] flex flex-col justify-between">
                
                <div className="space-y-4">
                  
                  {/* Subheader */}
                  <div className="flex items-center justify-between gap-2.5 pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-lexium-cyan animate-pulse" />
                      <h4 className="font-extrabold text-sm md:text-base text-white tracking-tight">
                        NeuroApoio Escolar • Processamento IA
                      </h4>
                    </div>
                    <span className="text-[9px] font-black text-lexium-cyan bg-lexium-cyan/10 px-2 py-0.5 rounded tracking-widest uppercase">
                      Gemini-3.5
                    </span>
                  </div>

                  {/* AI Report Render Output */}
                  {aiReport ? (
                    <div className="space-y-4">
                      
                      {/* Formatted markdown text-block container */}
                      <div className="max-h-[340px] overflow-y-auto text-[12px] md:text-xs text-white/90 leading-relaxed space-y-3.5 pr-2">
                        {aiReport.split('\n').map((line, idx) => {
                          const sanitizedLine = line.trim();
                          if (!sanitizedLine) return <div key={idx} className="h-2" />;

                          // Render markdown sub-headings of prompt format
                          if (sanitizedLine.startsWith('##')) {
                            return (
                              <h5 
                                key={idx} 
                                className="font-black text-sm text-[#00e1cc] tracking-wide mt-4 mb-2.5 uppercase border-b border-slate-800 pb-1"
                              >
                                {sanitizedLine.replace('##', '').trim()}
                              </h5>
                            );
                          }

                          // Highlighting disclaimers or alert frames
                          if (sanitizedLine.includes('AVISO LEGAL') || sanitizedLine.includes('DISCLAIMER') || sanitizedLine.includes('Aviso Legal')) {
                            return (
                              <div key={idx} className="bg-amber-950/40 text-amber-300 p-3 rounded-lg border border-amber-800/40 font-bold my-2 text-[11px] leading-relaxed">
                                {sanitizedLine.replace(/\*+/g, '')}
                              </div>
                            );
                          }

                          // Strong lines or list items
                          if (sanitizedLine.startsWith('*') || sanitizedLine.startsWith('-') || /^\d+\./.test(sanitizedLine)) {
                            return (
                              <p key={idx} className="font-medium pl-2 border-l-2 border-[#6627e8] ml-1 mt-1 text-white">
                                {sanitizedLine}
                              </p>
                            );
                          }

                          return <p key={idx}>{sanitizedLine}</p>;
                        })}
                      </div>

                      {/* PDF / Printing controls */}
                      <button 
                        onClick={() => {
                          const printWindow = window.open('', '_blank');
                          if (printWindow) {
                            printWindow.document.write(`
                              <html>
                                <head>
                                  <title>Relatório NeuroApoio Escolar - Lexium</title>
                                  <style>
                                    body { font-family: sans-serif; padding: 45px; color: #0f172a; line-height: 1.6; background-color: #fafbfc; }
                                    .container { max-width: 800px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #ebeff5; }
                                    h1 { color: #6627e8; border-bottom: 2px solid #6627e8; padding-bottom: 12px; font-size: 24px; font-weight: 800; display: flex; align-items: center; justify-between: space-between; }
                                    h2 { color: #01c7b3; font-size: 16px; font-weight: 800; border-bottom: 1px solid #ebeff5; padding-bottom: 6px; margin-top: 25px; text-transform: uppercase; }
                                    p { font-size: 13px; text-align: justify; }
                                    .alert-box { background: #fffbeb; border: 1px solid #fef3c7; color: #b45309; padding: 16px; border-radius: 8px; font-size: 12px; font-weight: 500; margin: 20px 0; }
                                    .meta { margin-bottom: 30px; background: #f8fafc; padding: 18px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 12px; }
                                    ul { padding-left: 20px; font-size: 13px; }
                                    li { margin-bottom: 8px; }
                                  </style>
                                </head>
                                <body>
                                  <div class="container">
                                    <h1>Lexium Hub Educacional — NeuroApoio</h1>
                                    <div class="meta">
                                      <strong>Aluno:</strong> ${selectedStudent.name}<br/>
                                      <strong>Identificação Escolar:</strong> ${selectedStudent.school || "Não Informada"}<br/>
                                      <strong>Triagem Realizada:</strong> ${selectedTest.name}<br/>
                                      <strong>Modo Aplicado:</strong> ${activeMode === 'mode1' ? 'Mapeamento Interativo' : 'Apreciação Qualitativa'}<br/>
                                      <strong>Data de Processamento:</strong> ${new Date().toLocaleDateString('pt-BR')}
                                    </div>
                                    <div>
                                      ${aiReport.replace(/\n/g, '<br/>').replace(/##\s*([^<]+)/g, '<h2>$1</h2>')}
                                    </div>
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
                        <Printer className="w-4 h-4 text-lexium-cyan" />
                        <span>Imprimir ou Salvar PDF do Relatório</span>
                      </button>

                    </div>
                  ) : (
                    
                    /* Empty prompt state triggering IA creation */
                    <div className="py-10 text-center space-y-4">
                      <Brain className="w-14 h-14 text-lexium-cyan/40 mx-auto" />
                      <div className="max-w-xs mx-auto space-y-2">
                        <span className="block font-bold text-sm">Pronto para Analisar</span>
                        <p className="text-[11px] text-slate-400 leading-relaxed">
                          Ao prosseguir, as diretrizes de diagnóstico do <strong>NeuroApoio Escolar</strong> formularão as recomendações e metas do PEI correspondentes de forma segura.
                        </p>
                      </div>

                      {isGeneratingReport ? (
                        <div className="space-y-3.5 pt-4">
                          <div className="w-8 h-8 border-3 border-lexium-cyan border-t-transparent rounded-full animate-spin mx-auto"></div>
                          <p className="text-[11px] font-bold text-slate-300 animate-pulse">
                            NeuroApoio analisando respostas e cruzando indicadores...
                          </p>
                          <p className="text-[9px] text-slate-500">
                            Sistematizando adaptações de provas e metas pedagógicas para o aluno.
                          </p>
                        </div>
                      ) : (
                        <div className="pt-4">
                          <button
                            onClick={handleGenerateNeuroApoioAIReport}
                            className="bg-gradient-to-r from-[#6627e8] to-[#1765ff] border-0 text-white font-black text-xs px-6 py-3.5 rounded-xl cursor-pointer active:scale-95 transition-all shadow-md shadow-slate-950 flex items-center gap-2 mx-auto"
                          >
                            <Sparkles className="w-4 h-4 text-lexium-cyan" />
                            <span>Processar com NeuroApoio IA</span>
                          </button>
                        </div>
                      )}

                      {errorMsg && (
                        <p className="text-[11px] text-red-400 font-semibold max-w-xs mx-auto pt-2">{errorMsg}</p>
                      )}

                    </div>
                  )}

                </div>

                {/* Secure legal footer banner */}
                <span className="block text-[8.5px] text-slate-500 text-center border-t border-slate-900 pt-3.5">
                  Protegido por criptografia. As orientações da plataforma são indicativos e não substituem exames neuropediátricos oficiais.
                </span>

              </div>
            </div>

          </div>

        </div>
      )}
        </>
      ) : (
        /* SPECIALIST PANEL */
        <div className="space-y-8 animate-fade-in">
          {!isSpecialistAuthorized ? (
            /* SECURITY LOCK ACCESS SHIELD */
            <div className="max-w-md mx-auto my-6 bg-white rounded-[40px] p-8 md:p-10 border border-slate-200/60 shadow-xl flex flex-col items-center gap-6 relative overflow-hidden">
              {/* Top gradient strip */}
              <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#5A5A40] via-teal-100 to-slate-900"></div>
              
              {/* Logo and Header */}
              <div className="flex flex-col items-center gap-3 text-center">
                <img 
                  alt="Lexium Logo" 
                  className="h-20 w-auto object-contain transition-all hover:scale-105" 
                  referrerPolicy="no-referrer" 
                  src="/lexium.png"
                />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-2">
                  PORTAL ESPECIALISTA NEUROAPOIO
                </p>
              </div>

              {/* Login Form */}
              <form onSubmit={handleSpecLoginSubmit} className="w-full space-y-5">
                {specLoginError && (
                  <div className="bg-rose-50 border border-rose-250 text-rose-600 text-xs font-bold rounded-2xl p-3 text-center leading-relaxed">
                    {specLoginError}
                  </div>
                )}

                <div className="space-y-2 text-left">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest block font-bold">
                    Usuário / Login
                  </label>
                  <input 
                    id="spec-login-username" 
                    required 
                    placeholder="" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-[#5A5A40]/10 focus:border-[#5A5A40] transition-all" 
                    type="text" 
                    value={specLoginUser}
                    onChange={(e) => setSpecLoginUser(e.target.value)}
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label className="text-[11px] font-black text-slate-500 uppercase tracking-widest block font-bold">
                    Senha / Password
                  </label>
                  <input 
                    id="spec-login-password" 
                    required 
                    placeholder="" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 font-bold text-slate-900 outline-none focus:ring-4 focus:ring-[#5A5A40]/10 focus:border-[#5A5A40] transition-all" 
                    type="password" 
                    value={specLoginPass}
                    onChange={(e) => setSpecLoginPass(e.target.value)}
                  />
                </div>

                <button 
                  id="spec-login-submit-button" 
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
          ) : (
            /* SPECIALIST WORKSPACE */
            <div className="space-y-6">
              
              {/* Clinician Welcome Banner */}
              <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-black text-emerald-400 tracking-widest uppercase bg-emerald-400/10 px-2 py-0.5 rounded">
                    Mapeamento Clínico Ativo
                  </span>
                  <h3 className="text-lg md:text-xl font-bold tracking-tight">Painel Multidisciplinar Avançado</h3>
                  <p className="text-xs text-slate-400 max-w-xl">
                    Utilize as pontuações quantitativas (Modo 1) ou integre as análises clínicas ao laudo pedagógico do professor (Modo 2) para gerar planos do PEI e relatórios científicos fundamentados.
                  </p>
                </div>
                <button
                  onClick={() => setIsSpecialistAuthorized(false)}
                  className="bg-transparent hover:bg-white/10 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 py-1.5 px-3 rounded-lg text-[10px] font-bold cursor-pointer transition-colors"
                >
                  Bloquear Módulo Clínico
                </button>
              </div>

              {/* Main Clinical Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left side: parameters selection (Student, Mode & Input data) */}
                <div className="lg:col-span-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/80 space-y-5">
                  <div className="pb-3 border-b border-slate-200">
                    <span className="text-[9px] font-black text-slate-500 uppercase block mb-1">Paciente / Estudante</span>
                    <select
                      value={specSelectedStudentId}
                      onChange={(e) => setSpecSelectedStudentId(e.target.value)}
                      className="w-full bg-white border border-slate-200 text-slate-800 text-xs rounded-xl p-3 outline-none focus:ring-1 focus:ring-slate-800 cursor-pointer font-bold transition-colors"
                    >
                      <option value="">Selecione um Estudante...</option>
                      {students.map((student) => (
                        <option key={student.id} value={student.id}>
                          {student.name} ({student.school || "Sem escola"})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* CENTRAL MECHANISM STRUCTURED FORM */}
                  <div className="space-y-4 pt-2 border-t border-slate-200">
                    <div className="space-y-1">
                      <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-widest block">
                        [1] Dados do Aluno (Pseudonimizados)
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="text-[9px] font-bold text-slate-500 block mb-0.5">Iniciais / ID</label>
                          <input
                            type="text"
                            placeholder="Ex: J. S."
                            value={specStudentInitials}
                            onChange={(e) => setSpecStudentInitials(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-slate-800"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-slate-500 block mb-0.5">Idade</label>
                          <input
                            type="text"
                            placeholder="Ex: 8 anos"
                            value={specStudentAge}
                            onChange={(e) => setSpecStudentAge(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-slate-800"
                          />
                        </div>
                        <div>
                          <label className="text-[9px] font-bold text-slate-500 block mb-0.5">Ano Escolar</label>
                          <input
                            type="text"
                            placeholder="Ex: 3º Ano EF"
                            value={specStudentGrade}
                            onChange={(e) => setSpecStudentGrade(e.target.value)}
                            className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-slate-800"
                          />
                        </div>
                      </div>

                      {/* Aba 1 - Métricas da Triagem Normal */}
                      <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                        <span className="text-[9px] font-black text-slate-700 uppercase tracking-wider block flex items-center gap-1">
                          <BookOpen className="w-3.5 h-3.5 text-slate-600" />
                          <span>[Aba 1] Instrumento Focado da Triagem Normal (Professor)</span>
                        </span>
                        <p className="text-[10px] text-slate-500 leading-tight">Assinale o nível observado do aluno na triagem escolar para compor o PEI:</p>
                        <div className="space-y-2.5 pt-1">
                          <div>
                            <label className="text-[9.5px] font-bold text-slate-500 block mb-1">Nível de Hipótese de Escrita</label>
                            <select
                              value={specWritingHypothesis}
                              onChange={(e) => setSpecWritingHypothesis(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-slate-850 text-slate-700 cursor-pointer"
                            >
                              <option value="Pré-Silábica">Pré-Silábica</option>
                              <option value="Silábica">Silábica</option>
                              <option value="Silábico-Alfabética">Silábico-Alfabética</option>
                              <option value="Alfabética">Alfabética</option>
                              <option value="Ortográfica">Ortográfica</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-[9.5px] font-bold text-slate-500 block mb-1">Nível de Leitura / Fluência Leitora</label>
                            <select
                              value={specReadingLevel}
                              onChange={(e) => setSpecReadingLevel(e.target.value)}
                              className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs font-bold outline-none focus:border-slate-850 text-slate-700 cursor-pointer"
                            >
                              <option value="Nível 1">Nível 1</option>
                              <option value="Nível 2">Nível 2</option>
                              <option value="Nível 3">Nível 3</option>
                              <option value="Nível 4">Nível 4</option>
                              <option value="Leitor Iniciante">Leitor Iniciante</option>
                              <option value="Leitor Fluente">Leitor Fluente</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-200">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-extrabold text-slate-805 uppercase tracking-widest block">
                          [2] Resultados e Pontuações do Instrumento
                        </span>
                      </div>
                      <p className="text-[9.5px] text-slate-500 leading-tight">
                        Este campo é gerado de forma estruturada e calculado dinamicamente à medida que se responde ao roteiro de perguntas do instrumento ativo no painel de coleta à direita. Também é editável manualmente se necessário:
                      </p>
                      <textarea
                        value={specQuestionnaireResults}
                        onChange={(e) => setSpecQuestionnaireResults(e.target.value)}
                        placeholder="Nome do teste e a pontuação obtida (Ex: SNAP-IV: Score 2.3 em Desatenção; CARS: Total 34.5...)"
                        className="w-full h-24 bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-850 focus:border-slate-800 outline-none leading-relaxed transition-all font-semibold shadow-2xs"
                      />
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-200">
                      <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-widest block">
                        [3] Contribuições Qualitativas
                      </span>

                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-wider block">
                          Campo 1: Anotações do Professor (Histórico da Triagem Normal)
                        </label>
                        <textarea
                          value={specProfNotes}
                          onChange={(e) => setSpecProfNotes(e.target.value)}
                          placeholder="Digite as observações feitas pelo professor durante as rotinas de triagem normais..."
                          className="w-full h-20 bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-850 focus:border-slate-800 outline-none leading-relaxed transition-all font-semibold"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-slate-600 uppercase tracking-wider block">
                          Campo 2: Sinais Clínicos Atuais (Observações do Especialista/Terapeuta)
                        </label>
                        <textarea
                          value={specClinNotes}
                          onChange={(e) => setSpecClinNotes(e.target.value)}
                          placeholder="Descreva as manifestações comportamentais, motoras ou cognitivas observadas na sessão terapêutica pelo corpo de especialistas..."
                          className="w-full h-20 bg-white border border-slate-200 rounded-xl p-3 text-xs text-slate-850 focus:border-slate-800 outline-none leading-relaxed transition-all font-semibold"
                        />
                      </div>
                    </div>

                    <button
                      onClick={handleGeneratePEI}
                      disabled={specIsGenerating || !specStudentInitials.trim() || !specQuestionnaireResults.trim()}
                      className="w-full py-3 bg-slate-900 hover:bg-slate-950 border-0 text-white font-black text-[11px] rounded-xl tracking-wider uppercase disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-1.5 mt-3"
                    >
                       {specIsGenerating ? (
                         <>
                           <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                           <span>Gerando PEI Unificado...</span>
                         </>
                       ) : (
                         <>
                           <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                           <span>Finalizar Avaliação e Emitir PEI Unificado</span>
                         </>
                       )}
                     </button>
                    
                    {specReport && (
                      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 space-y-2 animate-fade-in mt-2">
                        <div className="flex items-start gap-1.5">
                          <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <div className="min-w-0">
                            <strong className="text-emerald-950 text-[11px] font-bold block">PEI Gerado com Sucesso!</strong>
                            <span className="text-[10px] text-emerald-800 leading-snug block">
                              Consolidado sob normativas legais vigentes e diretrizes do Ministério da Educação. Pronto para visualização e exportação.
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={handleDownloadPDF}
                          className="w-full bg-emerald-650 hover:bg-emerald-700 text-white border-0 py-2 rounded-lg font-extrabold text-[10px] cursor-pointer active:scale-95 transition-all flex items-center justify-center gap-1 shadow-xs"
                        >
                          <FileText className="w-3.5 h-3.5 text-emerald-300" />
                          <span>📥 Baixar PDF Oficial do PEI</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right side: 10 clinical instruments list */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <h4 className="font-extrabold text-xs text-slate-800 uppercase tracking-wider">
                        Instrumentos de Continuidade Avançados
                      </h4>
                      <p className="text-[10px] text-slate-500">Mapeamento estruturado para investigações complexas no ambiente terapêutico.</p>
                    </div>
                    <input
                      type="text"
                      placeholder="Filtrar ferramentas..."
                      value={specSearch}
                      onChange={(e) => setSpecSearch(e.target.value)}
                      className="w-full sm:w-44 bg-white border border-slate-200 rounded-lg py-1.5 px-3 text-xs outline-none focus:ring-1 focus:ring-slate-800 font-medium"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
                    {SPECIALIST_TEST_TEMPLATES.filter(t => 
                      t.name.toLowerCase().includes(specSearch.toLowerCase()) ||
                      t.description.toLowerCase().includes(specSearch.toLowerCase()) ||
                      t.shortName.toLowerCase().includes(specSearch.toLowerCase())
                    ).map((t) => {
                      const isSelected = specSelectedTestId === t.id;
                      return (
                        <button
                          key={t.id}
                          onClick={() => {
                            setSpecSelectedTestId(t.id);
                            setSpecReport('');
                            setSpecError('');
                          }}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all hover:shadow-xs cursor-pointer flex flex-col justify-between h-42 select-none ${
                            isSelected
                              ? 'bg-slate-950 border-slate-950 text-white shadow-md'
                              : 'bg-white border-slate-200 text-slate-800'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-xl leading-none">{t.icon}</span>
                              <span 
                                className="text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider leading-none font-sans"
                                style={{
                                  color: isSelected ? '#ffffff' : t.badgeColor,
                                  backgroundColor: isSelected ? 'rgba(255,255,255,0.15)' : t.badgeBg
                                }}
                              >
                                {t.shortName}
                              </span>
                            </div>
                            <h5 className="font-extrabold text-[12px] md:text-sm leading-snug line-clamp-2">
                              {t.name}
                            </h5>
                          </div>
                          <p className={`text-[10px] leading-relaxed mt-2 line-clamp-3 ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}>
                            {t.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Coleta e Respostas do Roteiro Clínico */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 mt-4 shadow-sm">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200">
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-[#0d9488]" />
                        <div>
                          <h4 className="font-extrabold text-xs text-slate-805 uppercase tracking-wider">
                            Roteiro de Coleta Operacional (Perguntas)
                          </h4>
                          <p className="text-[10px] text-slate-500">
                            Responda os itens do instrumento selecionado para as métricas do PEI.
                          </p>
                        </div>
                      </div>

                      {specSelectedTest ? (
                        <div className="flex gap-1.5 self-end sm:self-auto">
                          <button
                            type="button"
                            onClick={() => {
                              let simulated: Record<number, number> = {};
                              if (specSelectedTestId === 'snap_complete') {
                                for (let i = 0; i < 26; i++) {
                                  simulated[i] = i < 9 ? 3 : (i < 18 ? 2 : 1);
                                }
                              } else if (specSelectedTestId === 'cars_ados2') {
                                for (let i = 0; i < 15; i++) {
                                  simulated[i] = 3;
                                }
                              } else if (specSelectedTestId === 'masc_beck') {
                                for (let i = 0; i < 5; i++) {
                                  simulated[i] = 3;
                                }
                              }
                              setSpecAnswers(simulated);
                              const scored = calculateScores(specSelectedTestId, simulated);
                              if (scored) setSpecQuestionnaireResults(scored.formatted);
                            }}
                            className="bg-[#0b9488] hover:bg-[#0d9488]/90 text-white border-0 text-[10px] font-extrabold px-3 py-1.5 rounded-lg cursor-pointer transition-all active:scale-95 shadow-xs"
                          >
                            Simular Risco
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              let simulated: Record<number, number> = {};
                              if (specSelectedTestId === 'snap_complete') {
                                for (let i = 0; i < 26; i++) {
                                  simulated[i] = 0;
                                }
                              } else if (specSelectedTestId === 'cars_ados2') {
                                for (let i = 0; i < 15; i++) {
                                  simulated[i] = 1;
                                }
                              } else if (specSelectedTestId === 'masc_beck') {
                                for (let i = 0; i < 5; i++) {
                                  simulated[i] = 0;
                                }
                              }
                              setSpecAnswers(simulated);
                              const scored = calculateScores(specSelectedTestId, simulated);
                              if (scored) setSpecQuestionnaireResults(scored.formatted);
                            }}
                            className="bg-slate-200 hover:bg-slate-300 text-slate-700 border-0 text-[10px] font-extrabold px-3 py-1.5 rounded-lg cursor-pointer transition-all active:scale-95"
                          >
                            Limpar
                          </button>
                        </div>
                      ) : null}
                    </div>

                    {specSelectedTest ? (
                      <div className="space-y-4">
                        <div className="flex items-center gap-2 bg-slate-100 p-3 rounded-xl border border-slate-200">
                          <span className="text-xl shrink-0">{specSelectedTest.icon}</span>
                          <div className="min-w-0">
                            <span className="text-[11px] font-black text-slate-850 block">
                              Instrumento Ativo: {specSelectedTest.name}
                            </span>
                            <span className="text-[10px] text-slate-500 leading-tight block">
                              Por favor, preencha o questionário abaixo respondendo cada item individualmente.
                            </span>
                          </div>
                        </div>

                        {(specSelectedTestId === 'snap_complete' || specSelectedTestId === 'cars_ados2' || specSelectedTestId === 'masc_beck') ? (
                          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                            
                            {/* Left panel of active questions: Question pager */}
                            <div className="md:col-span-8 bg-white rounded-xl border border-slate-200 p-4 space-y-4 shadow-3xs">
                              {(() => {
                                const questions = specSelectedTestId === 'snap_complete' 
                                  ? QUESTIONS_SNAP 
                                  : (specSelectedTestId === 'cars_ados2' ? QUESTIONS_CARS : QUESTIONS_MASC);
                                const qLen = questions.length;
                                const curQ = questions[specQuestionCurrentIdx];
                                const currentAnswer = specAnswers[specQuestionCurrentIdx] ?? (specSelectedTestId === 'cars_ados2' ? 1 : 0);
                                const pct = ((specQuestionCurrentIdx + 1) / qLen) * 100;

                                return (
                                  <div className="space-y-3">
                                    <div className="flex justify-between items-center border-b border-slate-150 pb-2">
                                      <span className="text-[10.5px] font-black text-slate-500 uppercase tracking-wider">
                                        Questão {specQuestionCurrentIdx + 1} de {qLen}
                                      </span>
                                      <span className="text-[10px] font-extrabold text-[#0d9488]">
                                        {pct.toFixed(0)}% Concluído
                                      </span>
                                    </div>

                                    {/* Indicator progress bar */}
                                    <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                      <div 
                                        className="bg-[#0b9488] h-full transition-all duration-300" 
                                        style={{ width: `${pct}%` }} 
                                      />
                                    </div>

                                    {/* Question Card */}
                                    <div className="py-2">
                                      <p className="text-slate-800 font-bold text-xs leading-relaxed min-h-[60px] bg-slate-50/50 p-4 rounded-xl border border-slate-200/50">
                                        {curQ}
                                      </p>
                                    </div>

                                    {/* Answer Options list */}
                                    <div className="grid grid-cols-2 gap-2.5">
                                      {specSelectedTestId === 'snap_complete' && [
                                        { val: 0, lbl: 'Nem um pouco' },
                                        { val: 1, lbl: 'Só um pouco' },
                                        { val: 2, lbl: 'Bastante' },
                                        { val: 3, lbl: 'Demais' }
                                      ].map(o => (
                                        <button
                                          key={o.val}
                                          type="button"
                                          onClick={() => {
                                            const updated = { ...specAnswers, [specQuestionCurrentIdx]: o.val };
                                            setSpecAnswers(updated);
                                            const scored = calculateScores('snap_complete', updated);
                                            if (scored) setSpecQuestionnaireResults(scored.formatted);
                                          }}
                                          className={`py-2 px-3 text-[11px] font-black text-left rounded-xl border transition-all cursor-pointer ${
                                            currentAnswer === o.val 
                                              ? 'bg-slate-950 border-slate-950 text-white shadow-xs'
                                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                                          }`}
                                        >
                                          {o.val} • {o.lbl}
                                        </button>
                                      ))}

                                      {specSelectedTestId === 'cars_ados2' && [
                                        { val: 1, lbl: 'Normal' },
                                        { val: 2, lbl: 'Sintomas Leves' },
                                        { val: 3, lbl: 'Sintomas Moderados' },
                                        { val: 4, lbl: 'Sintomas Severos' }
                                      ].map(o => (
                                        <button
                                          key={o.val}
                                          type="button"
                                          onClick={() => {
                                            const updated = { ...specAnswers, [specQuestionCurrentIdx]: o.val };
                                            setSpecAnswers(updated);
                                            const scored = calculateScores('cars_ados2', updated);
                                            if (scored) setSpecQuestionnaireResults(scored.formatted);
                                          }}
                                          className={`py-2 px-3 text-[11px] font-black text-left rounded-xl border transition-all cursor-pointer ${
                                            currentAnswer === o.val 
                                              ? 'bg-slate-950 border-slate-950 text-white shadow-xs'
                                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                                          }`}
                                        >
                                          {o.val} • {o.lbl}
                                        </button>
                                      ))}

                                      {specSelectedTestId === 'masc_beck' && [
                                        { val: 0, lbl: 'Nunca' },
                                        { val: 1, lbl: 'Raras vezes' },
                                        { val: 2, lbl: 'Frequentemente' },
                                        { val: 3, lbl: 'Sempre' }
                                      ].map(o => (
                                        <button
                                          key={o.val}
                                          type="button"
                                          onClick={() => {
                                            const updated = { ...specAnswers, [specQuestionCurrentIdx]: o.val };
                                            setSpecAnswers(updated);
                                            const scored = calculateScores('masc_beck', updated);
                                            if (scored) setSpecQuestionnaireResults(scored.formatted);
                                          }}
                                          className={`py-2 px-3 text-[11px] font-black text-left rounded-xl border transition-all cursor-pointer ${
                                            currentAnswer === o.val 
                                              ? 'bg-slate-950 border-slate-950 text-white shadow-xs'
                                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                                          }`}
                                        >
                                          {o.val} • {o.lbl}
                                        </button>
                                      ))}
                                    </div>

                                    {/* Pager Navigation */}
                                    <div className="flex justify-between gap-3 pt-2.5 border-t border-slate-100">
                                      <button
                                        type="button"
                                        disabled={specQuestionCurrentIdx === 0}
                                        onClick={() => setSpecQuestionCurrentIdx(p => p - 1)}
                                        className="flex-1 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-705 disabled:opacity-40 rounded-lg text-xs font-black transition-all cursor-pointer text-center"
                                      >
                                        &larr; Anterior
                                      </button>
                                      <button
                                        type="button"
                                        disabled={specQuestionCurrentIdx === qLen - 1}
                                        onClick={() => setSpecQuestionCurrentIdx(p => p + 1)}
                                        className="flex-1 py-1.5 bg-white border border-slate-200 hover:bg-slate-100 text-slate-705 disabled:opacity-40 rounded-lg text-xs font-black transition-all cursor-pointer text-center"
                                      >
                                        Próximo &rarr;
                                      </button>
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>

                            {/* Right panel of active questions: live results dashboard */}
                            <div className="md:col-span-4 flex flex-col justify-between space-y-4">
                              {(() => {
                                const scores = calculateScores(specSelectedTestId, specAnswers);
                                if (!scores) return null;
                                return (
                                  <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-850 space-y-4 h-full flex flex-col justify-between shadow-xs">
                                    <div className="space-y-3">
                                      <div className="flex items-center gap-1.5 border-b border-slate-800 pb-2">
                                        <Activity className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
                                        <span className="text-[10px] font-black uppercase tracking-wider text-slate-355">
                                          Pontuações Calculadas
                                        </span>
                                      </div>
                                      
                                      {specSelectedTestId === 'snap_complete' && (
                                        <div className="space-y-3 py-1">
                                          <div>
                                            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                                              <span>Média Desatenção</span>
                                              <span className={Number(scores.mDesatencao) > 2.0 ? 'text-red-400 font-extrabold' : 'text-emerald-400 font-extrabold'}>{scores.mDesatencao}</span>
                                            </div>
                                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                              <div className={`h-full ${Number(scores.mDesatencao) > 2.0 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min((Number(scores.mDesatencao)/3)*100, 100)}%` }} />
                                            </div>
                                          </div>
                                          <div>
                                            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                                              <span>Média Hiperatividade</span>
                                              <span className={Number(scores.mHiperatividade) > 2.0 ? 'text-red-400 font-extrabold' : 'text-emerald-400 font-extrabold'}>{scores.mHiperatividade}</span>
                                            </div>
                                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                              <div className={`h-full ${Number(scores.mHiperatividade) > 2.0 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min((Number(scores.mHiperatividade)/3)*100, 100)}%` }} />
                                            </div>
                                          </div>
                                          <div>
                                            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-0.5">
                                              <span>Oposição/Desafio</span>
                                              <span className={Number(scores.mOposicionismo) > 2.0 ? 'text-red-400 font-extrabold' : 'text-emerald-400 font-extrabold'}>{scores.mOposicionismo}</span>
                                            </div>
                                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                              <div className={`h-full ${Number(scores.mOposicionismo) > 2.0 ? 'bg-red-500' : 'bg-emerald-500'}`} style={{ width: `${Math.min((Number(scores.mOposicionismo)/3)*100, 100)}%` }} />
                                            </div>
                                          </div>
                                        </div>
                                      )}

                                      {(specSelectedTestId === 'cars_ados2' || specSelectedTestId === 'masc_beck') && (
                                        <div className="space-y-4 py-2">
                                          <div>
                                            <div className="flex justify-between text-[10px] text-slate-400 font-bold uppercase mb-1">
                                              <span>Pontuação Total</span>
                                              <span className="text-white font-extrabold">{scores.sum}</span>
                                            </div>
                                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                              <div 
                                                className={`h-full ${scores.isAlert ? 'bg-red-500' : 'bg-emerald-500'}`} 
                                                style={{ width: `${(scores.sum / (specSelectedTestId === 'cars_ados2' ? 60 : 15)) * 100}%` }} 
                                              />
                                            </div>
                                          </div>
                                          
                                          <div className="pt-1">
                                            <span className="text-[9.5px] text-slate-400 block font-bold uppercase mb-1">Classificação:</span>
                                            <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded inline-block text-center leading-none ${
                                              scores.isAlert 
                                                ? 'bg-red-500/20 text-red-300 border border-red-500/30' 
                                                : 'bg-emerald-400/20 text-emerald-300 border border-emerald-400/30'
                                            }`}>
                                              {scores.classification}
                                            </span>
                                          </div>
                                        </div>
                                      )}
                                    </div>

                                    <div className="pt-3 border-t border-slate-800 space-y-1.5 min-h-[75px] flex flex-col justify-end">
                                      <span className="text-[8.5px] text-slate-400 block font-bold uppercase tracking-wider leading-none text-left">Indicação Pedagógica:</span>
                                      <p className="text-[10px] text-slate-350 leading-relaxed font-sans text-left">
                                        {scores.isAlert ? "Nível de suporte clínico elevado exigido. Alinhamento de abordagens pedagógicas customizadas prioritárias no PEI." : "Monitoramento padrão recomendado. Continue estimulando interações e foco pedagógico regular."}
                                      </p>
                                    </div>
                                  </div>
                                );
                              })()}
                            </div>
                          </div>
                        ) : (
                          // For other templates (like TDE-II, etc.)
                          <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-3xs">
                            <h5 className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-[#0b9488]" />
                              <span>Coleta Pronta para Outros Instrumentos Qualitativos</span>
                            </h5>
                            <p className="text-[11px] text-slate-505 leading-snug">
                              Este instrumento ({specSelectedTest.name}) foca em mapeamento qualitativo do desenvolvimento escolar (como leitura, escrita e aritmética). Seus resultados padrão já foram mapeados preliminarmente na aba esquerda sob **"[2] Resultados e Pontuações do Instrumento"** para serem injetados diretamente no gerador de PEI.
                            </p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-8 text-center bg-white border border-dashed border-slate-300 rounded-xl space-y-2">
                        <HelpCircle className="w-8 h-8 text-slate-400 mx-auto animate-pulse" />
                        <h5 className="font-extrabold text-[11px] text-slate-800 uppercase tracking-widest block">Roteiro Clínico Aguardando</h5>
                        <p className="text-[11px] text-slate-500 max-w-md mx-auto leading-relaxed">
                          Por favor, selecione um dos **Instrumentos de Continuidade Avançados** na grade acima para abrir seu respectivo painel de perguntas de coleta!
                        </p>
                      </div>
                    )}
                  </div>

                  {/* [4] Questionário Especializado Complementar (AEE) - Relocated and Styled for Wide View */}
                  <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-4 shadow-sm w-full">
                    <div className="border-b border-slate-200 pb-2">
                      <span className="text-[10px] font-extrabold text-slate-805 uppercase tracking-widest block">
                        [4] Questionário Especializado Complementar (AEE)
                      </span>
                      <p className="text-[10px] text-slate-500 leading-tight">
                        Mapeamento de apoio e saúde para inclusão e preenchimento normativo do PEI:
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Column Left: Público-Alvo & Saúde/Rotina */}
                      <div className="space-y-4">
                        {/* 1. Público-Alvo da Educação Especial */}
                        <div className="bg-white p-4 rounded-xl border border-slate-150 space-y-2.5 h-full">
                          <span className="text-[9.5px] font-black text-slate-700 uppercase tracking-wider block border-b border-slate-100 pb-1">
                            1. Público-Alvo da Educação Especial
                          </span>
                          <div className="grid grid-cols-1 gap-2 pt-1">
                            {[
                              'Deficiência Intelectual',
                              'Deficiência Física',
                              'Surdocegueira',
                              'Deficiência Visual',
                              'Deficiência Múltipla',
                              'Deficiência Auditiva/Surdez',
                              'Altas Habilidades/Superdotação',
                              'Transtorno do Espectro Autista (TEA)'
                            ].map((option) => (
                              <label key={option} className="flex items-start gap-1.5 cursor-pointer text-[10.5px] text-slate-700 hover:text-slate-900 transition-colors">
                                <input
                                  type="checkbox"
                                  checked={specPublicTarget.includes(option)}
                                  onChange={() => togglePublicTarget(option)}
                                  className="mt-0.5 rounded text-slate-850 focus:ring-slate-850"
                                />
                                <span>{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* 2. Informações de Saúde e Rotina */}
                        <div className="bg-white p-4 rounded-xl border border-slate-150 space-y-3">
                          <span className="text-[9.5px] font-black text-slate-700 uppercase tracking-wider block border-b border-slate-100 pb-1">
                            2. Informações Referentes à Saúde e Rotina
                          </span>
                          <div className="space-y-2.5 pt-1">
                            {[
                              { label: 'Possui laudo médico?', state: specHasLaudo, setter: setSpecHasLaudo, options: ['Sim', 'Não'] },
                              { label: 'Forma de Comunicação:', state: specCommunicationMode, setter: setSpecCommunicationMode, options: ['Verbal', 'Não-Verbal'] },
                              { label: 'Dificuldade de locomoção?', state: specHasLocomotionDifficulty, setter: setSpecHasLocomotionDifficulty, options: ['Sim', 'Não'] },
                              { label: 'Autonomia cotidiana?', state: specHasDailyAutonomy, setter: setSpecHasDailyAutonomy, options: ['Sim', 'Não'] },
                              { label: 'Uso de medicação regulamentar?', state: specUsesMedication, setter: setSpecUsesMedication, options: ['Sim', 'Não'] },
                              { label: 'Uso de Tecnologia Assistiva?', state: specUsesAssistiveTech, setter: setSpecUsesAssistiveTech, options: ['Sim', 'Não'] },
                            ].map((field) => (
                              <div key={field.label} className="flex justify-between items-center text-[10.5px] border-b border-dashed border-slate-100 pb-1.5 last:border-0 last:pb-0">
                                <span className="text-slate-600 font-medium">{field.label}</span>
                                <div className="flex gap-3">
                                  {field.options.map((opt) => (
                                    <label key={opt} className="flex items-center gap-1 cursor-pointer select-none text-slate-700 hover:text-slate-900">
                                      <input
                                        type="radio"
                                        name={field.label}
                                        value={opt}
                                        checked={field.state === opt}
                                        onChange={() => field.setter(opt)}
                                        className="text-slate-850 focus:ring-slate-850"
                                      />
                                      <span>{opt}</span>
                                    </label>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Column Right: Barreiras & Apoios */}
                      <div className="space-y-4">
                        {/* 3. Mapeamento de Habilidades do Desenvolvimento (Barreiras) */}
                        <div className="bg-white p-4 rounded-xl border border-slate-150 space-y-2.5 h-full">
                          <div className="space-y-0.5 border-b border-slate-100 pb-1">
                            <span className="text-[9.5px] font-black text-slate-700 uppercase tracking-wider block">
                              3. Mapeamento de Habilidade / Barreiras
                            </span>
                            <span className="text-[8.5px] text-slate-400 block leading-tight">Marque onde o aluno apresenta BARREIRAS ou NECESSIDADES de desenvolvimento:</span>
                          </div>
                          <div className="space-y-2 pt-1">
                            {[
                              'Atenção e concentração em sala de aula',
                              'Memória auditiva-visual-sequencial ou raciocínio lógico',
                              'Respeito a regras, rotinas e tolerância à frustração',
                              'Interação social (isolamento, timidez ou agressividade)',
                              'Coordenação motora grossa/fina (equilíbrio, preensão do lápis)',
                              'Habilidades do cotidiano (alimentação, vestuário, controle de esfíncteres)'
                            ].map((option) => (
                              <label key={option} className="flex items-start gap-1.5 cursor-pointer text-[10.5px] text-slate-700 hover:text-slate-900 transition-colors">
                                <input
                                  type="checkbox"
                                  checked={specBarriers.includes(option)}
                                  onChange={() => toggleBarrier(option)}
                                  className="mt-0.5 rounded text-slate-850 focus:ring-slate-850"
                                />
                                <span>{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>

                        {/* 4. Serviços de Apoio Necessários */}
                        <div className="bg-white p-4 rounded-xl border border-slate-150 space-y-2.5">
                          <span className="text-[9.5px] font-black text-slate-700 uppercase tracking-wider block border-b border-slate-100 pb-1">
                            4. Serviços de Apoio Necessários
                          </span>
                          <div className="space-y-2 pt-1">
                            {[
                              'Sala de Recursos Multifuncionais (AEE)',
                              'Agente de Apoio à Educação Especial (Mediação Humana)',
                              'Intérprete/Instrutor de Libras',
                              'Adaptação Curricular Bimestral Própria'
                            ].map((option) => (
                              <label key={option} className="flex items-start gap-1.5 cursor-pointer text-[10.5px] text-slate-700 hover:text-slate-900 transition-colors">
                                <input
                                  type="checkbox"
                                  checked={specSupportServices.includes(option)}
                                  onChange={() => toggleSupportService(option)}
                                  className="mt-0.5 rounded text-slate-850 focus:ring-slate-850"
                                />
                                <span>{option}</span>
                              </label>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

              {/* Specialist AI Report Result Container */}
              {(specIsGenerating || specReport || specError) && (
                <div className="bg-[#0b1329] text-white rounded-2xl p-5 md:p-6 shadow-lg border border-slate-800 space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-emerald-400 animate-pulse" />
                      <h4 className="font-extrabold text-sm md:text-base text-white tracking-tight">
                        Laudo NeuroApoio Especialista • Processamento Clínico IA
                      </h4>
                    </div>
                    <span className="text-[9px] font-black text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded tracking-widest uppercase">
                      Clínico Avançado
                    </span>
                  </div>

                  {specIsGenerating ? (
                    <div className="py-12 text-center space-y-4">
                      <div className="w-10 h-10 border-3 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
                      <p className="text-xs font-bold text-slate-300 animate-pulse">
                        Cruzando dados do paciente e contextualizando com a literatura do DSM-5-TR e CID-11...
                      </p>
                    </div>
                  ) : specReport ? (
                    <div className="space-y-4">
                      {/* Embedded custom styling rules for HTML nodes inside preview container */}
                      <style dangerouslySetInnerHTML={{ __html: `
                        .spec-html-container h1 { font-size: 15px; font-weight: 900; color: #00e1cc; margin: 15px 0 8px 0; font-family: sans-serif; text-transform: uppercase; border-left: 3px solid #00e1cc; padding-left: 8px; }
                        .spec-html-container h2 { font-size: 13px; font-weight: 800; color: #38bdf8; margin: 12px 0 6px 0; font-family: sans-serif; text-transform: uppercase; border-left: 2px solid #3c82f6; padding-left: 6px; }
                        .spec-html-container h3 { font-size: 11px; font-weight: 700; color: #34d399; margin: 10px 0 4px 0; font-family: sans-serif; }
                        .spec-html-container table { width: 100%; border-collapse: collapse; margin: 10px 0; font-size: 11px; background-color: rgba(255, 255, 255, 0.02); border-radius: 6px; overflow: hidden; }
                        .spec-html-container th, .spec-html-container td { border: 1px solid rgba(255, 255, 255, 0.1); padding: 6px 8px; text-align: left; }
                        .spec-html-container th { background-color: rgba(255, 255, 255, 0.08); font-weight: bold; color: #ffffff; }
                        .spec-html-container td { color: rgba(255, 255, 255, 0.85); }
                        .spec-html-container p { margin: 6px 0; }
                        .spec-html-container ul { padding-left: 15px; margin: 5px 0; list-style-type: disc; }
                        .spec-html-container li { margin: 3px 0; }
                      ` }} />
                      <div className="max-h-[380px] overflow-y-auto text-[12px] md:text-xs text-white/90 leading-relaxed space-y-3.5 pr-2 spec-html-container">
                        {specReport.split('\n').map((line, idx) => {
                          const sanitizedLine = line.trim();
                          if (!sanitizedLine) return <div key={idx} className="h-2" />;

                          // Render raw HTML strings directly
                          if (sanitizedLine.startsWith('<') || sanitizedLine.includes('</') || sanitizedLine.includes('/>')) {
                            return (
                              <div key={idx} dangerouslySetInnerHTML={{ __html: sanitizedLine }} />
                            );
                          }

                          // Render markdown subheadings
                          if (sanitizedLine.startsWith('##')) {
                            return (
                              <h5 
                                key={idx} 
                                className="font-black text-sm text-[#00e1cc] tracking-wide mt-4 mb-2.5 uppercase border-b border-slate-800 pb-1 font-sans"
                              >
                                {sanitizedLine.replace('##', '').trim()}
                              </h5>
                            );
                          }

                          // Lists or bullet highlights
                          if (sanitizedLine.startsWith('*') || sanitizedLine.startsWith('-') || /^\d+\./.test(sanitizedLine)) {
                            return (
                              <p key={idx} className="font-medium pl-2.5 border-l-2 border-emerald-400 ml-1 mt-1 text-white">
                                {sanitizedLine}
                              </p>
                            );
                          }

                          return <p key={idx}>{sanitizedLine}</p>;
                        })}
                      </div>

                      {/* PDF, Printing and Save to Chart Controls */}
                      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-slate-800">
                        <button
                          onClick={handleSpecSaveResult}
                          className="flex-1 py-3 bg-[#0d9488] hover:bg-[#115e59] text-white border-0 font-extrabold rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-md shadow-slate-950 font-sans"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-300" />
                          <span>Salvar na Ficha Histórica</span>
                        </button>

                        <button
                          onClick={handleDownloadPDF}
                          className="flex-1 py-3 bg-gradient-to-r from-emerald-600 to-[#1765ff] text-white border-0 font-extrabold rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-1.5 active:scale-95 shadow-md shadow-slate-950 font-sans"
                        >
                          <FileText className="w-4 h-4 text-emerald-200" />
                          <span>Baixar PDF Oficial do PEI</span>
                        </button>
                        
                        <button 
                          onClick={() => {
                            const printWindow = window.open('', '_blank');
                            if (printWindow) {
                              printWindow.document.write(`
                                <html>
                                  <head>
                                    <title>Laudo Avançado NeuroApoio Especialista</title>
                                    <style>
                                      body { font-family: sans-serif; padding: 45px; color: #0f172a; line-height: 1.6; background-color: #fafbfc; }
                                      .container { max-width: 800px; margin: 0 auto; background: #ffffff; padding: 40px; border-radius: 12px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #ebeff5; }
                                      .header { font-size: 26px; font-weight: 900; color: #1e293b; border-bottom: 3px solid #0d9488; padding-bottom: 12px; }
                                      h2 { color: #0f766e; font-size: 16px; font-weight: 800; border-bottom: 1px solid #ebeff5; padding-bottom: 6px; margin-top: 25px; text-transform: uppercase; }
                                      p { font-size: 13px; text-align: justify; }
                                      .meta { margin-bottom: 30px; background: #f8fafc; padding: 18px; border-radius: 8px; border: 1px solid #e2e8f0; font-size: 12px; }
                                      ul { padding-left: 20px; font-size: 13px; }
                                      li { margin-bottom: 8px; }
                                      .specialist-foot { margin-top: 50px; font-size: 11px; text-align: center; color: #64748b; border-top: 1px dashed #cbd5e1; pt: 15px; }
                                    </style>
                                  </head>
                                  <body>
                                    <div class="container">
                                      <div class="header">NeuroApoio Especialista — Parecer Clínico</div>
                                      <div class="meta">
                                        <strong>Paciente/Estudante:</strong> ${students.find(s => s.id === specSelectedStudentId)?.name || specStudentInitials || "Não informado"}<br/>
                                        <strong>Escola:</strong> ${students.find(s => s.id === specSelectedStudentId)?.school || "Não informada"}<br/>
                                        <strong>Instrumento Clínico:</strong> ${specSelectedTest?.name || "Mecanismo Central Unificado"}<br/>
                                        <strong>Interação / Modo:</strong> Painel Central Multidisciplinar Avançado<br/>
                                        <strong>Data de Processamento:</strong> ${new Date().toLocaleDateString('pt-BR')}
                                      </div>
                                      <div>
                                        ${specReport.replace(/\n/g, '<br/>').replace(/##\s*([^<]+)/g, '<h2>$1</h2>')}
                                      </div>
                                      <div class="specialist-foot">
                                        Documento gerado eletronicamente para fins consultivos. Restrito a profissionais habilitados.
                                      </div>
                                    </div>
                                  </body>
                                </html>
                              `);
                              printWindow.document.close();
                              printWindow.print();
                            }
                          }}
                          className="flex-1 py-3 bg-white/10 hover:bg-white/15 text-white border-0 font-extrabold rounded-xl text-xs cursor-pointer transition-all flex items-center justify-center gap-1.5 active:scale-95 font-sans"
                        >
                          <Printer className="w-4 h-4 text-emerald-400" />
                          <span>Imprimir ou Exportar PDF</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-red-400 font-semibold">{specError}</p>
                  )}
                  
                  <span className="block text-[8px] text-slate-500 text-center border-t border-slate-900 pt-3">
                    As opiniões geradas por esta inteligência artificial são orientações e referências técnicas de base clínica para uso consultor.
                  </span>
                </div>
              )}

            </div>
          )}
        </div>
      )}

    </div>
  );
}
