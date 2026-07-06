/**
 * Template de email profissional para solicitações de demonstração do Lexium Hub.
 * Desenvolvido em conformidade com as diretrizes de design e usabilidade.
 */

export interface EmailData {
  name: string;
  email: string;
  school: string;
  message: string;
  timestamp: string;
}

export function generateEmailHTML(data: EmailData): string {
  // Sanitização simples para evitar injeção de HTML no corpo do e-mail
  const sanitize = (text: string) => {
    if (!text) return "";
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };

  const safeName = sanitize(data.name);
  const safeEmail = sanitize(data.email);
  const safeSchool = sanitize(data.school);
  const safeMessage = sanitize(data.message || "Nenhuma mensagem inserida pelo usuário.");
  const safeTimestamp = sanitize(data.timestamp);

  return `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nova Solicitação de Demonstração - Lexium Hub</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f4f6fc;
      color: #333333;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #f4f6fc;
      padding: 40px 20px;
      box-sizing: border-box;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 16px;
      overflow: hidden;
      box-shadow: 0 8px 30px rgba(3, 10, 28, 0.08);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #030a1c 0%, #0b1d44 100%);
      padding: 35px 40px;
      text-align: center;
      position: relative;
    }
    .header .tag {
      display: inline-block;
      background-color: rgba(0, 192, 249, 0.15);
      border: 1px solid rgba(0, 192, 249, 0.3);
      color: #00c0f9;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 2px;
      padding: 6px 14px;
      border-radius: 20px;
      margin-bottom: 12px;
    }
    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      line-height: 1.2;
    }
    .content {
      padding: 40px;
    }
    .intro-text {
      font-size: 15px;
      line-height: 1.6;
      color: #4a5568;
      margin-top: 0;
      margin-bottom: 25px;
    }
    .card {
      background-color: #f8fafc;
      border: 1px solid #edf2f7;
      border-radius: 12px;
      padding: 24px;
      margin-bottom: 25px;
    }
    .card-title {
      font-size: 14px;
      font-weight: 700;
      color: #0b1d44;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-top: 0;
      margin-bottom: 18px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 8px;
    }
    .field-group {
      margin-bottom: 15px;
    }
    .field-group:last-child {
      margin-bottom: 0;
    }
    .field-label {
      font-size: 11px;
      font-weight: 700;
      color: #718096;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin-bottom: 4px;
    }
    .field-value {
      font-size: 14px;
      font-weight: 600;
      color: #1a202c;
      word-break: break-all;
    }
    .message-box {
      background-color: #ffffff;
      border-left: 4px solid #00c0f9;
      padding: 16px;
      border-radius: 0 8px 8px 0;
      font-size: 14px;
      line-height: 1.6;
      color: #2d3748;
      font-style: italic;
      margin-top: 5px;
      border-top: 1px solid #edf2f7;
      border-right: 1px solid #edf2f7;
      border-bottom: 1px solid #edf2f7;
    }
    .footer {
      background-color: #030a1c;
      padding: 30px 40px;
      text-align: center;
      border-top: 1px solid #1a202c;
    }
    .footer p {
      margin: 0;
      font-size: 12px;
      color: #a0aec0;
      line-height: 1.5;
    }
    .footer .brand {
      color: #ffffff;
      font-weight: 700;
      letter-spacing: 0.5px;
      margin-bottom: 6px;
    }
    .footer .cta-link {
      color: #00c0f9;
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">
      <!-- HEADER BANNER -->
      <div class="header">
        <span class="tag">Parceiro Exclusivo</span>
        <h1>Nova Solicitação de Demonstração</h1>
      </div>
      
      <!-- MAIN BODY CONTENT -->
      <div class="content">
        <p class="intro-text">
          Olá, Equipe Altbit! <br>
          Uma nova solicitação de demonstração e contato comercial foi registrada a partir da Landing Page do <strong>Lexium Hub</strong>. Abaixo estão os detalhes completos preenchidos pelo responsável:
        </p>
        
        <!-- DATA CARD -->
        <div class="card">
          <p class="card-title">Informações do Solicitante</p>
          
          <div class="field-group">
            <div class="field-label">Nome do Responsável</div>
            <div class="field-value">${safeName}</div>
          </div>
          
          <div class="field-group">
            <div class="field-label">E-mail Comercial</div>
            <div class="field-value">
              <a href="mailto:${safeEmail}" style="color: #008ecc; text-decoration: none; font-weight: 700;">${safeEmail}</a>
            </div>
          </div>
          
          <div class="field-group">
            <div class="field-label">Escola / Cidade</div>
            <div class="field-value">${safeSchool}</div>
          </div>
          
          <div class="field-group">
            <div class="field-label">Data e Hora do Registro</div>
            <div class="field-value" style="color: #4a5568; font-weight: 500;">${safeTimestamp}</div>
          </div>
        </div>

        <!-- MESSAGE CARD -->
        <div class="card" style="margin-bottom: 0;">
          <p class="card-title">Mensagem Adicional</p>
          <div class="message-box">
            ${safeMessage.replace(/\n/g, "<br>")}
          </div>
        </div>
      </div>
      
      <!-- BRAND FOOTER -->
      <div class="footer">
        <p class="brand">Lexium Hub &bull; Altbit</p>
        <p style="margin-bottom: 12px; font-size: 11px;">Este é um e-mail automático gerado pelo sistema de conversão de leads.</p>
        <p>
          <a class="cta-link" href="mailto:${safeEmail}">Responder ao Cliente Diretamente</a>
        </p>
      </div>
    </div>
  </div>
</body>
</html>
  `;
}
