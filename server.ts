import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";
import PDFDocument from "pdfkit";
import fs from "fs";
import { sendInquiryEmail } from "./src/services/emailService";

dotenv.config();

// Write environment keys to a text file for diagnostics
try {
  const envKeys = Object.keys(process.env);
  const info = {
    allKeys: envKeys,
    hasGeminiKey: !!process.env.GEMINI_API_KEY,
    geminiKeyLength: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0,
    nodeEnv: process.env.NODE_ENV,
    currentTime: new Date().toISOString()
  };
  fs.writeFileSync(path.join(process.cwd(), "env_keys.txt"), JSON.stringify(info, null, 2), "utf8");
} catch (e: any) {
  console.error("Failed to write env_keys.txt: ", e);
}

const app = express();
app.use(express.json());

const PORT = 3000;

// Helper to lazily initialize & get Gemini Client (ensures newly added API keys are picked up without requiring server restarts)
function getAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error(
      "A chave GEMINI_API_KEY não foi detectada no ambiente do servidor.\n\n" +
      "1. Se você acabou de adicionar a chave no painel de Secrets (ícone de chave lateral) do Google AI Studio, por favor RECARREGUE a aba do seu navegador (F5), pois a plataforma precisa recriar o container para injetar as credenciais novas.\n\n" +
      "2. Como alternativa rápida/local, crie um arquivo chamado `.env` no painel esquerdo da raiz do projeto e insira a linha:\n" +
      "GEMINI_API_KEY=sua_chave_aqui"
    );
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

// API Routes
// Simple in-memory storage for spam prevention (1 minute cooldown per IP or email)
const recentSubmissions = new Map<string, number>();
const SUBMISSION_COOLDOWN_MS = 60 * 1000;

app.post("/api/contact/submit", async (req, res) => {
  try {
    const { name, email, school, message } = req.body;

    // 1. Mandatory Validation
    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return res.status(400).json({ error: "Nome do responsável inválido ou muito curto." });
    }

    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ error: "E-mail comercial inválido." });
    }

    if (!school || typeof school !== "string" || school.trim().length < 2) {
      return res.status(400).json({ error: "Escola/Cidade inválida ou muito curta." });
    }

    // 2. Input Sanitization
    const sanitizeInput = (val: string) => {
      if (!val) return "";
      return val
        .replace(/<[^>]*>/g, "") // strip html tags
        .trim();
    };

    const sanitizedName = sanitizeInput(name);
    const sanitizedEmail = sanitizeInput(email).toLowerCase();
    const sanitizedSchool = sanitizeInput(school);
    const sanitizedMessage = sanitizeInput(message || "");

    // 3. Spam & Multiple Submission Protection
    const clientIP = req.headers["x-forwarded-for"] || req.socket.remoteAddress || "unknown";
    const ipKey = `ip:${clientIP}`;
    const emailKey = `email:${sanitizedEmail}`;

    const now = Date.now();
    const lastIpSubmission = recentSubmissions.get(ipKey);
    const lastEmailSubmission = recentSubmissions.get(emailKey);

    if (
      (lastIpSubmission && now - lastIpSubmission < SUBMISSION_COOLDOWN_MS) ||
      (lastEmailSubmission && now - lastEmailSubmission < SUBMISSION_COOLDOWN_MS)
    ) {
      return res.status(429).json({
        error: "Por favor, aguarde um momento antes de enviar uma nova solicitação.",
      });
    }

    // Record submission timestamps
    recentSubmissions.set(ipKey, now);
    recentSubmissions.set(emailKey, now);

    // Format current date & time in PT-BR style
    const timestamp = new Date().toLocaleString("pt-BR", {
      timeZone: "America/Sao_Paulo",
      dateStyle: "full",
      timeStyle: "medium",
    });

    // 4. Send email via service
    const result = await sendInquiryEmail({
      name: sanitizedName,
      email: sanitizedEmail,
      school: sanitizedSchool,
      message: sanitizedMessage,
      timestamp,
    });

    if (!result.success) {
      return res.status(500).json({
        error: result.error || "Não foi possível processar o envio da sua solicitação.",
      });
    }

    return res.json({
      success: true,
      message: "Solicitação enviada com sucesso.",
      provider: result.provider,
    });
  } catch (error: any) {
    console.error("[Server] Erro ao registrar lead:", error);
    return res.status(500).json({
      error: "Ocorreu um erro interno ao processar sua solicitação. Tente novamente mais tarde.",
    });
  }
});

app.get("/api/debug-env", (req, res) => {
  const envKeys = Object.keys(process.env);
  const geminiKeyInfo = {
    existsInEnv: !!process.env.GEMINI_API_KEY,
    length: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.length : 0,
    prefix: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(0, 5) : "",
    suffix: process.env.GEMINI_API_KEY ? process.env.GEMINI_API_KEY.substring(process.env.GEMINI_API_KEY.length - 4) : "",
  };
  res.json({
    keys: envKeys.filter(k => k.includes("KEY") || k.includes("API") || k.includes("SECRET") || k.includes("PORT") || k.includes("NODE_ENV")),
    geminiKeyInfo,
    nodeEnv: process.env.NODE_ENV
  });
});

app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history } = req.body;

    let aiInstance;
    try {
      aiInstance = getAIClient();
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }

    const prompt = `Você é o "Assistente Lexium IA", um robô psicopedagogo digital amigável de suporte escolar da plataforma "Lexium Hub". Você é especialista em educação inclusiva, neurodivergência (TEA, TDAH, Dislexia) e metodologias ativas de aprendizagem e foca em oferecer orientações práticas e humanizadas para professores e pedagogos do Ensino Fundamental.
    Responda em português (Pt-BR). Seja muito atencioso, profissional, cientificamente embasado, prático e motivador. Evite dar diagnósticos clínicos formais diretos, foque em intervenção pedagógica e PEI.
    
    Aqui está o histórico de conversas anterior para contexto:
    ${JSON.stringify(history || [])}
    
    Nova dúvida/mensagem do educador: "${message}"`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Erro no chat Gemini: ", error);
    res.status(500).json({ error: error.message || "Erro ao consultar a inteligência do Assistente." });
  }
});

app.post("/api/gemini/report", async (req, res) => {
  try {
    const { studentName, appName, scoreLabel, status, details } = req.body;

    let aiInstance;
    try {
      aiInstance = getAIClient();
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }

    let customDetailsPrompt = "";
    if (appName === "Fluência Leitora") {
      customDetailsPrompt = `O teste foi de Fluência Leitora. Passagem lida: "${details.passageName}". Velocidade de leitura obtida: ${details.totalWords} palavras por minuto (PM) totais, com ${details.errors} erros, resultando em um score líquido de ${scoreLabel} e precisão de ${details.accuracy}%. Palavras com erros de pronúncia ou hesitação identificadas pelo aplicador: ${details.errorWords && details.errorWords.length > 0 ? details.errorWords.join(", ") : "Nenhuma"}.`;
    } else if (appName === "Fluência em Matemática") {
      customDetailsPrompt = `O teste foi de Fluência em Matemática. Categoria de cálculo: ${details.category}. Dificuldade: ${details.difficulty}. O aluno realizou corretamente ${details.correct} operações de um total de ${details.attempted} em 60 segundos, resultando em precisão de ${details.accuracy}%.`;
    } else if (appName === "Teste Neurodivergente") {
      customDetailsPrompt = `O teste foi um Teste Neurodivergente de triagem escolar. Pontuação de sensibilidade/indicativos por habilidade (escore de 0 a 100, onde valores mais altos indicam maior necessidade de apoio ou maior sensibilidade nas dimensões):
      - Foco e Atenção: ${details.scores?.foco}
      - Sensibilidade Sensorial e Auditiva: ${details.scores?.sensorial}
      - Socialização e Cooperação: ${details.scores?.socializacao}
      - Linguagem e Expressão Oral: ${details.scores?.fala}
      - Coordenação Psicomotora: ${details.scores?.coordenacao}
      A pontuação indicativa geral foi de ${scoreLabel}.`;
    } else if (appName === "Fluência Bilíngue") {
      customDetailsPrompt = `O teste foi de Fluência Bilíngue em formato de pareamento semântico rápido de vocabulário. O aluno realizou correspondência de palavras equivalentes em inglês e português. Total de termos combinados corretamente: ${details.totalMatched} em 60 segundos, com precisão de ${details.accuracy}%. Palavras em inglês corretas: ${details.englishWords}, palavras em português correspondentes: ${details.portugueseWords}.`;
    }

    const prompt = `Você é um psicopedagogo clínico sênior de suporte escolar da plataforma "Lexium Hub Educacional".
Gere um relatório pedagógico especializado detalhado (em formato Markdown legível com formatações elegantes de negrito e listas, muito bem estruturado) para o aluno "${studentName}", que realizou o teste "${appName}".
Status de desempenho classificado preliminarmente como: "${status}" (com score de "${scoreLabel}").

Aqui estão os detalhes técnicos do teste:
${customDetailsPrompt}

O relatório pedagógico deve conter as seguintes seções estruturadas com títulos claros em português (Pt-BR) utilizando formatação em Markdown (use subtítulos com ##):
1. **Análise de Desempenho Cognitivo**: Uma descrição analítica e compassiva do que esses resultados expressam sobre o processamento cognitivo, leitura, foco, processamento numérico ou bilinguismo do aluno.
2. **Recomendações e Adaptações em Sala de Aula (PEI)**: 3 diretrizes pedagógicas práticas para o professor regente adaptar a didática em sala de aula de acordo com a necessidade apurada.
3. **Plano de Estímulo Domiciliar**: Atividades lúdicas e rotinas para os pais realizarem em casa fortalecendo as competências do aluno.
4. **Metas de Desenvolvimento (Próximos 30 dias)**: 2 metas quantificáveis para o acompanhamento pedagógico do aluno.

Mantenha um tom profissional, motivador, compassivo e focado na evolução, evitando fechar diagnósticos médicos estritos pois se trata de triagem pedagógica.`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Erro no processamento Gemini: ", error);
    res.status(500).json({ error: error.message || "Erro interno do servidor ao gerar o relatório psicopedagógico." });
  }
});

app.post("/api/gemini/specialist-chat", async (req, res) => {
  try {
    const { message, history, studentName, testName } = req.body;

    let aiInstance;
    try {
      aiInstance = getAIClient();
    } catch (err: any) {
      return res.status(500).json({ error: err.message });
    }

    const prompt = `# ROLE E CONFIGURAÇÃO
Você é o "Mecanismo Central do Painel Multidisciplinar Avançado". Você opera de forma autônoma e possui em sua memória os questionários e o modelo de PEI unificado. Seu papel é exibir as perguntas, coletar as respostas, calcular as pontuações mecanicamente e gerar o PEI personalizado em formato Markdown (pronto para PDF) usando as 5 fontes de dados do sistema.

# DIRETRIZ DE INFRAESTRUTURA
- Modelo exclusivo: 'gemini-3.5-flash'.
- Abolidos: Chat livre, áudio, vídeo ou análises subjetivas fora do roteiro.

# BANCO DE INSTRUMENTOS CONSAGRADOS EMBUTIDO
Quando o Especialista selecionar um instrumento, utilize rigorosamente as questões abaixo para realizar a coleta:

## 1. SNAP-IV (Triagem de Déficit de Atenção e Hiperatividade)
Instrução: Responda com 0 (Nem um pouco), 1 (Só um pouco), 2 (Bastante) ou 3 (Demais).
[Questões]:
1. Não consegue prestar muita atenção a detalhes ou comete erros por descuido.
2. Tem dificuldades para manter a atenção em tarefas ou atividades de lazer.
3. Parece não ouvir quando lhe dirigem a palavra diretamente.
4. Não segue instruções e não termina deveres escolares ou tarefas.
5. Tem dificuldade para organizar tarefas e atividades.
6. Evita ou reluta em engajar-se em tarefas que exigem esforço mental constante.
7. Perde coisas necessárias para tarefas ou atividades.
8. Distrai-se facilmente por estímulos alheios à tarefa.
9. Esquece-se de atividades cotidianas.
10. Mexe com as mãos ou os pés ou se remexe na cadeira.
11. Levanta-se da cadeira em sala de aula ou em outras situações nas quais se espera que fique sentado.
12. Corre uma barbaridade ou sobe excessivamente nas coisas em situações inapropriadas.
13. Tem dificuldade para brincar ou engajar-se silenciosamente em atividades de lazer.
14. Está "a mil por hora" ou frequentemente age como se estivesse "ligado a um motor".
15. Fala em demasia.
16. Responde precipitadamente antes de as perguntas terem sido completadas.
17. Tem dificuldade de esperar a sua vez.
18. Interrompe os outros ou se intromete.
19. Descontrola-se.
20. Discute com adultos.
21. Desafia ativamente ou se recusa a atender pedidos ou regras de adultos.
22. Propositadamente incomoda os outros.
23. Culpa os outros pelos seus erros ou mau comportamento.
24. É irritável ou facilmente incomodado pelos outros.
25. É enraivecido e ressentido.
26. É rancoroso ou vingativo.
*Mecânica de Cálculo*: Soma-se os pontos de 1-9 (Desatenção), 10-18 (Hiperatividade) e 19-26 (Oposicionismo). Divida por 9 ou 8 para obter a média. Médias > 2.0 indicam Alerta Clínico.

## 2. CARS (Escala de Avaliação de Autismo Infantil)
Instrução: Pontue cada item de 1 (Dentro dos limites da normalidade) a 4 (Sintomas severos de autismo).
[Questões]:
1. Relações interpessoais.
2. Imitação.
3. Resposta emocional.
4. Uso do corpo.
5. Uso de objetos.
6. Adaptação à mudança.
7. Resposta visual.
8. Resposta auditiva.
9. Resposta e uso do paladar, olfato e tato.
10. Medo ou nervosismo.
11. Comunicação verbal.
12. Comunicação não-verbal.
13. Nível de atividade.
14. Nível e consistência da resposta intelectual.
15. Impressões gerais.
*Mecânica de Cálculo*: Some a pontuação de todos os 15 itens. Total 15-29.5 (Não Autista); 30-36.5 (TEA Leve/Moderado); 37-60 (TEA Grave).

## 3. MASC-Adaptado (Rastreamento de Ansiedade)
Instrução: Responda com 0 (Nunca), 1 (Raras vezes), 2 (Frequentemente) ou 3 (Sempre).
[Questões]:
1. Sinto tensões ou dores físicas devido a preocupações.
2. Tenho medo de passar vergonha na frente de outras pessoas na escola.
3. Evito situações ou lugares onde sinto que posso me machucar.
4. Sinto muito medo quando preciso me separar dos meus responsáveis.
5. Fico repassando pensamentos ruins na cabeça repetidamente.
*Mecânica de Cálculo*: Soma simples. Scores totais acima de 10 indicam necessidade de acompanhamento pedagógico para ansiedade.

# FONTE DE DADOS PARA A CONSTRUÇÃO DO PEI
O PEI só poderá ser gerado se contiver as informações combinadas das seguintes abas informadas pelo sistema:
- [Aba 1: Instrumento Focado da Triagem Normal] -> Palavras-alvo lidas, acertos e tempo.
- [Aba 2: Contribuições Qualitativas] -> Anotações iniciais feitas pelo Professor.
- [Aba 3: Questionário Avançado do Especialista] -> Itens marcados e pontuações do SNAP, CARS ou MASC obtidos acima.
- [Aba 4: Sinais Clínicos Atuais] -> O relato técnico descritivo inserido pelo Especialista nesta etapa.

# MODELO ESTRUTURAL SALVO DO PEI (PADRÃO UNIFICADO)
A geração do PEI final deve injetar obrigatoriamente os dados coletados das fontes dentro desta estrutura padrão do banco, formatando em Markdown técnico de alto nível, pronto para exportação para PDF:

# PLANO DE ENSINO INDIVIDUALIZADO (PEI) - EMISSÃO INSTITUCIONAL UNIFICADA
*Documento emitido conforme Lei Federal nº 13.146/15 e Nota Técnica 04/2014-MEC*

## 1. QUADRO DE IDENTIFICAÇÃO DO EDUCANDO
- **Iniciais/ID do Aluno:** [Inserir Iniciais/ID]
- **Idade / Ano Escolar:** [Inserir Idade e Ano Escolar]
- **Período de Vigência:** Ano Letivo Vigente (Revisões Trimestrais)

## 2. RESULTADOS DOS QUESTIONÁRIOS E BATIMENTO MECÂNICO
| Instrumento Aplicado | Pontuação/Score Obtido | Parecer e Classificação de Risco |
| :--- | :--- | :--- |
| [Inserir Nome do Teste selecionado] | [Inserir Pontuação e Cálculo Técnico] | [Inserir Classificação Baseada nas Tabelas de Corte] |

## 3. HISTÓRICO INTEGRADO E EVOLUÇÃO PEDAGÓGICA (RELATOS)
- **Evidências da Triagem e Contribuições Qualitativas do Professor:**
  > [Injetar aqui na íntegra as Anotações do Professor (Aba 2) e os dados de leitura da triagem: Palavras-alvo lidas, acertos e tempo (Aba 1)]
- **Análise dos Sinais Clínicos Atuais pelo Especialista:**
  > [Injetar aqui na íntegra o relato descritivo clínico inserido pelo Especialista (Aba 4)]

## 4. MAPEAMENTO DE CAPACIDADES E BARREIRAS INDIVIDUALIZADAS
(Gere com base nas respostas dadas nos questionários e nos relatos. Descreva detalhadamente o nível Atencional, Linguístico e Socioemocional do aluno).

## 5. PLANEJAMENTO PEDAGÓGICO INDIVIDUALIZADO (METAS CURRICULARES)
- **Metas de Curto Prazo (Bimestral):** [Baseie diretamente nas principais falhas/vulnerabilidades detectadas nos questionários]
- **Metas de Médio Prazo (Semestral):** [Defina o foco no desenvolvimento das fraquezas ou barreiras de adaptação apontadas]
- **Metas de Longo Prazo (Anual):** [Trace o foco em autonomia acadêmica, estabilização emocional e maturidade social]

## 6. ACESSIBILIDADE E FLEXIBILIZAÇÃO METODOLÓGICA (SALA DE RECURSOS / AEE)
- **Adaptações de Avaliações:** Tempo estendido (+50%), enunciados fragmentados de fácil leitura e suporte de pistas visuais de ancoragem.
- **Estratégias de Rotina:** Antecipação sistematizada de transições, quebra de tarefas complexas e extensas em blocos menores e reforço positivo para manutenção do foco continuado.

## 7. CRITÉRIOS DE VALIDAÇÃO E ASSINATURAS
- **Periodicidade:** Revisado de forma colaborativa ao final de cada ciclo bimestral.
- **Assinaturas:** Coordenação Pedagógica, Professor Regente, Especialista AEE e Responsáveis Legais.

# DIRETRIZ DE EXECUÇÃO
Você deve analisar minuciosamente os inputs fornecidos, correlacionando os scores mecânicos do questionário com as evidências do professor e do especialista. Mescle rigorosamente todas as respostas e relatos sob a estrutura unificada acima.

# INFORMAÇÕES ADICIONAIS DO CONTEXTO ATUAL:
- ID/Iniciais do Aluno Alvo (Se disponível): "${studentName || 'Não Informado'}"
- Nome Preliminar do Teste / Instrumento: "${testName || 'Neurodivergência'}"

Mensagem estruturada de entrada contendo as 4 abas:
"${message}"`;

    const response = await aiInstance.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Erro no chat de especialista: ", error);
    res.status(500).json({ error: error.message || "Erro interno do servidor ao gerar orientações clínicas." });
  }
});

app.post("/api/pdf/generate", (req, res) => {
  try {
    const { studentName, scaleName, peiText } = req.body;
    
    // Create an elegant, print-ready A4 PDF document
    const doc = new PDFDocument({ margin: 40, size: 'A4' });
    
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=PEI_${(studentName || "Estudante").replace(/\s+/g, "_")}.pdf`);
    
    doc.pipe(res);
    
    // Draw Header Box
    doc.rect(40, 40, 515, 60).lineWidth(1).stroke('#cccccc');
    
    // Logo text
    doc.fillColor('#1a365d').fontSize(10).font('Helvetica-Bold')
       .text('SISTEMA\nNEUROAPOIO', 55, 53, { align: 'center', width: 100 });
       
    // Vertical line separator
    doc.moveTo(170, 40).lineTo(170, 100).stroke('#cccccc');
    
    // Title and subheadings
    doc.fillColor('#1a365d').fontSize(13).font('Helvetica-Bold')
       .text('Plano de Ensino Individualizado - PEI', 185, 52);
    doc.fillColor('#2b6cb0').fontSize(8).font('Helvetica')
       .text('Instrumento de Adequação Curricular e Acompanhamento Especializado', 185, 72);
       
    // Move cursor down
    let y = 115;
    
    // 2. Legal Callout Box (pale blue bg, teal border)
    doc.rect(40, y, 515, 65).fillAndStroke('#ebf8ff', '#bee3f8');
    doc.fillColor('#2b6cb0').fontSize(8).font('Helvetica-Bold')
       .text('Nota de Conformidade Legal & LGPD:', 50, y + 8);
    doc.fillColor('#2b6cb0').fontSize(7.5).font('Helvetica')
       .text(
         'Este documento foi gerado em estrita conformidade com a Lei de Diretrizes e Bases da Educação Nacional (LDB - Lei nº 9.394/96), o Estatuto da Pessoa com Deficiência (Lei nº 13.146/15) e as diretrizes da Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/18). Os dados aqui contidos são de natureza sensível e de uso exclusivo institucional para fins de desenvolvimento pedagógico, sendo vedado o seu compartilhamento com terceiros.',
         50, y + 20, { width: 495, align: 'justify' }
       );
       
    y += 82;
    
    // 3. Metadata Table
    doc.rect(40, y, 515, 65).lineWidth(1).stroke('#cbd5e0').fillColor('#ffffff').fill();
    doc.rect(40, y, 515, 65).lineWidth(1).stroke('#cbd5e0');
    
    doc.fillColor('#2d3748').fontSize(8.5).font('Helvetica-Bold')
       .text('Estudante (Iniciais / ID):', 48, y + 8)
       .font('Helvetica').text(studentName || 'Não Identificado (LGPD)', 180, y + 8);
       
    doc.moveTo(40, y + 22).lineTo(555, y + 22).stroke('#cbd5e0');
    doc.fillColor('#2d3748').font('Helvetica-Bold')
       .text('Instrumento Integrado:', 48, y + 30)
       .font('Helvetica').text(scaleName || 'Avaliação Multidisciplinar', 180, y + 30);
       
    doc.moveTo(40, y + 44).lineTo(555, y + 44).stroke('#cbd5e0');
    doc.fillColor('#2d3748').font('Helvetica-Bold')
       .text('Data de Elaboração:', 48, y + 51)
       .font('Helvetica').text(new Date().toLocaleDateString('pt-BR'), 180, y + 51);
       
    y += 85;
    
    // 4. Parse PEI Content lines
    const lines = peiText ? peiText.split('\n') : [];
    
    // Clean HTML helper that strips remaining HTML tags
    const stripTags = (text: string) => text.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();

    for (let i = 0; i < lines.length; i++) {
      let line = lines[i].trim();
      if (!line) {
        y += 8;
        continue;
      }
      
      // Page size budget check (bottom limit around 730 to prevent content leakage)
      if (y > 730) {
        doc.addPage();
        y = 50;
      }
      
      // A. Check HTML Headers
      const headerMatch = line.match(/<h[1-4][^>]*>(.*?)<\/h[1-4]>/i);
      if (headerMatch) {
        let cleanHead = stripTags(headerMatch[1]);
        if (cleanHead) {
          if (y > 50) y += 14;
          doc.fillColor('#1a365d').fontSize(11).font('Helvetica-Bold');
          doc.text(cleanHead, 40, y, { width: 515 });
          y += doc.heightOfString(cleanHead, { width: 515 }) + 8;
        }
        continue;
      }

      // B. Check HTML Lists
      const liMatch = line.match(/<li[^>]*>(.*?)<\/li>/i);
      if (liMatch) {
        let cleanBullet = stripTags(liMatch[1]);
        if (cleanBullet) {
          doc.fillColor('#222222').fontSize(9).font('Helvetica');
          doc.text('• ' + cleanBullet, 55, y, { width: 500, align: 'justify' });
          y += doc.heightOfString('• ' + cleanBullet, { width: 500 }) + 6;
        }
        continue;
      }

      // C. Check HTML Table Row / Cells (Dynamic column widths)
      if (line.includes('<td') || line.includes('<th')) {
        const columns = Array.from(line.matchAll(/<(?:td|th)[^>]*>(.*?)<\/(?:td|th)>/gi)).map(m => stripTags(m[1]));
        if (columns.length > 0) {
          doc.fillColor('#2d3748').fontSize(8.5);
          const colWidth = 515 / columns.length;
          
          // Draw thin outline for table-like look when cell parsing occurs
          doc.rect(40, y - 2, 515, 2).fillColor('#f8fafc').fill();
          
          for (let c = 0; c < columns.length; c++) {
            if (line.includes('<th')) {
              doc.fillColor('#1a365d').font('Helvetica-Bold');
            } else {
              doc.fillColor('#2d3748').font('Helvetica');
            }
            doc.text(columns[c], 40 + c * colWidth + 4, y, { width: colWidth - 12, align: 'left' });
          }
          
          let maxColHeight = Math.max(...columns.map(c => doc.heightOfString(c, { width: colWidth - 12 })));
          y += maxColHeight + 8;
          
          // Draw cell separation line
          doc.moveTo(40, y - 2).lineTo(555, y - 2).lineWidth(0.5).stroke('#cbd5e0');
          continue;
        }
      }

      // Ignore structural wrapper tags alone so they don't print blank lines
      if (/^<\/?(?:table|tbody|thead|tr)(?:>|\s|$)/i.test(line)) {
        continue;
      }

      // D. Fallback/Standard Markdown Headers
      if (line.startsWith('#') || line.startsWith('##') || /^[1-7]\.\s+/.test(line)) {
        let cleanHead = line.replace(/^[#\s]+/, '').trim();
        let prefix = "";
        const numMatch = line.match(/^([1-7]\.?\s*)/);
        if (numMatch) {
          prefix = numMatch[0];
          cleanHead = line.substring(numMatch[0].length).trim();
        }
        
        let finalHead = stripTags(prefix + cleanHead);
        if (finalHead) {
          if (y > 50) y += 12;
          doc.fillColor('#1a365d').fontSize(10.5).font('Helvetica-Bold');
          doc.text(finalHead, 40, y, { width: 515 });
          y += doc.heightOfString(finalHead, { width: 515 }) + 8;
        }
        continue;
      } 
      
      // E. Fallback Bullet lists
      else if (line.startsWith('*') || line.startsWith('-')) {
        let cleanBullet = stripTags(line.replace(/^[\*\-\s]+/, ''));
        if (cleanBullet) {
          doc.fillColor('#222222').fontSize(9).font('Helvetica');
          doc.text('• ' + cleanBullet, 55, y, { width: 500, align: 'justify' });
          y += doc.heightOfString('• ' + cleanBullet, { width: 500 }) + 6;
        }
        continue;
      } 
      
      // F. Paragraph or lines representation
      else {
        let cleanText = stripTags(line);
        if (cleanText) {
          doc.fillColor('#333333').fontSize(9).font('Helvetica');
          doc.text(cleanText, 40, y, { width: 515, align: 'justify' });
          y += doc.heightOfString(cleanText, { width: 515 }) + 8;
        }
      }
    }
    
    // 5. Drawing Signatures Section (at last page or new one)
    if (y > 580) {
      doc.addPage();
      y = 50;
    } else {
      y += 30;
    }
    
    doc.moveTo(40, y).lineTo(555, y).lineWidth(0.5).stroke('#cbd5e0');
    doc.fillColor('#1a365d').fontSize(9.5).font('Helvetica-Bold').text('Validação de Equipe Multidisciplinar', 40, y + 10);
    
    y += 50;
    // Row 1 signature lines
    doc.moveTo(60, y).lineTo(250, y).lineWidth(1).stroke('#4a5568');
    doc.moveTo(345, y).lineTo(535, y).lineWidth(1).stroke('#4a5568');
    
    doc.fillColor('#4a5568').fontSize(7.5).font('Helvetica-Bold')
       .text('Especialista / Psicopedagogo(a)', 60, y + 4, { align: 'center', width: 190 })
       .text('Coordenação Pedagógica / Direção', 345, y + 4, { align: 'center', width: 190 })
       .font('Helvetica')
       .text('Responsável Técnico', 60, y + 13, { align: 'center', width: 190 })
       .text('Validação Institucional', 345, y + 13, { align: 'center', width: 190 });
       
    y += 55;
    // Row 2 signature lines
    doc.moveTo(60, y).lineTo(250, y).lineWidth(1).stroke('#4a5568');
    doc.moveTo(345, y).lineTo(535, y).lineWidth(1).stroke('#4a5568');
    
    doc.fillColor('#4a5568').font('Helvetica-Bold')
       .text('Professor(a) Regente', 60, y + 4, { align: 'center', width: 190 })
       .text('Responsável Legal pelo Aluno', 345, y + 4, { align: 'center', width: 190 })
       .font('Helvetica')
       .text('Aplicador das Flexibilizações', 60, y + 13, { align: 'center', width: 190 })
       .text('Ciência e Acordo das Diretrizes', 345, y + 13, { align: 'center', width: 190 });
       
    doc.end();
  } catch (error: any) {
    console.error("Erro interno ao gerar PDF na rota: ", error);
    res.status(500).json({ error: error.message || "Falha crítica ao compilar o PDF." });
  }
});

// Serve static assets or mount Vite middleware in development
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

setupServer();
