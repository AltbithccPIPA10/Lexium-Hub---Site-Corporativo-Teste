import nodemailer from "nodemailer";
import { Resend } from "resend";
import { EmailData, generateEmailHTML } from "./emailTemplate";
import fs from "fs";
import path from "path";

export interface SendResult {
  success: boolean;
  provider: string;
  messageId?: string;
  error?: string;
}

/**
 * Envia um email de solicitação de contato/demonstração de forma segura.
 * Suporta Resend, SMTP (Nodemailer) e Modo de Simulação para diagnóstico local.
 */
export async function sendInquiryEmail(data: EmailData): Promise<SendResult> {
  const recipient = "educacional@altbit.com.br";
  const subject = "Nova solicitação de demonstração - Lexium Hub";
  const htmlContent = generateEmailHTML(data);

  // Sanitização secundária de e-mail de destino e cabeçalhos para evitar Header Injection
  const cleanRecipient = recipient.replace(/[\r\n]/g, "").trim();
  const cleanSubject = subject.replace(/[\r\n]/g, "").trim();

  // 1. Tenta envio com RESEND (se configurado)
  if (process.env.RESEND_API_KEY) {
    try {
      console.log("[EmailService] Tentando envio via Resend...");
      const resendInstance = new Resend(process.env.RESEND_API_KEY);
      
      const response = await resendInstance.emails.send({
        from: process.env.SMTP_FROM || "onboarding@resend.dev",
        to: cleanRecipient,
        subject: cleanSubject,
        html: htmlContent,
        replyTo: data.email,
      });

      if (response.error) {
        throw new Error(response.error.message);
      }

      console.log("[EmailService] Email enviado com sucesso via Resend! ID:", response.data?.id);
      return {
        success: true,
        provider: "Resend",
        messageId: response.data?.id || undefined,
      };
    } catch (err: any) {
      console.error("[EmailService] Erro ao enviar por Resend:", err);
      // Se SMTP estiver configurado, podemos tentar fazer fallback. Senão, propaga o erro.
      if (!process.env.SMTP_HOST) {
        return {
          success: false,
          provider: "Resend",
          error: err.message || "Erro desconhecido no Resend",
        };
      }
    }
  }

  // 2. Tenta envio por SMTP via Nodemailer (se configurado)
  if (process.env.SMTP_HOST) {
    try {
      console.log("[EmailService] Tentando envio via SMTP...");
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || "587"),
        secure: process.env.SMTP_SECURE === "true" || process.env.SMTP_PORT === "465",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const mailOptions = {
        from: process.env.SMTP_FROM || `"${data.name}" <educacional@altbit.com.br>`,
        to: cleanRecipient,
        subject: cleanSubject,
        html: htmlContent,
        replyTo: data.email,
      };

      const info = await transporter.sendMail(mailOptions);
      console.log("[EmailService] Email enviado com sucesso via SMTP! ID:", info.messageId);
      return {
        success: true,
        provider: "SMTP",
        messageId: info.messageId,
      };
    } catch (err: any) {
      console.error("[EmailService] Erro ao enviar por SMTP:", err);
      return {
        success: false,
        provider: "SMTP",
        error: err.message || "Erro desconhecido no transporte SMTP",
      };
    }
  }

  // 3. Fallback de Simulação (Ambiente de Testes / Sandbox sem chaves configuradas)
  console.log("==================================================");
  console.log("[EmailService] MODO DE SIMULAÇÃO ATIVO (Sem credenciais configuradas)");
  console.log("--------------------------------------------------");
  console.log("Para enviar emails reais, insira as chaves no painel de Secrets ou no arquivo .env:");
  console.log("  - RESEND_API_KEY");
  console.log("  ou:");
  console.log("  - SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM");
  console.log("--------------------------------------------------");
  console.log("Destinatário:", cleanRecipient);
  console.log("Assunto:", cleanSubject);
  console.log("Dados do lead:", JSON.stringify(data, null, 2));
  console.log("==================================================");

  // Registra em arquivo local de simulação para auditoria e teste local do usuário
  try {
    const logsDir = path.join(process.cwd(), "logs");
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
    const logFile = path.join(logsDir, "sent_emails.log");
    const logEntry = `
[${new Date().toISOString()}] ENVIO SIMULADO (Sem credenciais)
---------------------------------------------
Remetente: ${data.name} <${data.email}>
Destinatário: ${cleanRecipient}
Assunto: ${cleanSubject}
Escola/Cidade: ${data.school}
Data do Lead: ${data.timestamp}
Mensagem:
${data.message || "(Sem mensagem)"}
---------------------------------------------
`;
    fs.appendFileSync(logFile, logEntry, "utf8");
    console.log(`[EmailService] Registro salvo em: ${logFile}`);
  } catch (e: any) {
    console.error("[EmailService] Falha ao gravar arquivo de log de simulação:", e);
  }

  // Retorna sucesso para simular funcionamento correto na visualização do cliente
  return {
    success: true,
    provider: "Simulado (Logs do Servidor / logs/sent_emails.log)",
  };
}
