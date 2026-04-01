const nodemailer = require('nodemailer');

// Extract command line arguments
// Usage: node mailer.js user@client.com example.com 42 12 3
const [,, toEmail, domain, subdomainsCount, zapAlerts, nucleiThreats] = process.argv;

if (!toEmail || !domain) {
  console.error("Usage: node mailer.js <toEmail> <domain> <subdomainsCount> <zapAlerts> <nucleiThreats>");
  process.exit(1);
}

// Retrieve SMTP credentials from environment variables
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

if (!smtpUser || !smtpPass) {
  console.error("Error: Please set SMTP_USER and SMTP_PASS environment variables.");
  process.exit(1);
}

// Format the date
const scanDate = new Date().toLocaleString();

// Create transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: smtpUser,
    pass: smtpPass
  }
});

// Create attractive HTML template
const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <style>
    body {
      background-color: #0b0f19;
      color: #e2e8f0;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      margin: 0;
      padding: 0;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      max-width: 600px;
      margin: 40px auto;
      background: #111827;
      border: 1px solid #1f2937;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
    }
    .header {
      background: linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%);
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      margin: 0;
      color: #ffffff;
      font-size: 28px;
      letter-spacing: -0.5px;
    }
    .header p {
      margin: 10px 0 0;
      color: #e0e7ff;
      font-size: 14px;
      opacity: 0.9;
    }
    .content {
      padding: 30px;
    }
    .greeting {
      font-size: 18px;
      font-weight: 500;
      margin-bottom: 20px;
      color: #ffffff;
    }
    .message {
      line-height: 1.6;
      color: #9ca3af;
      margin-bottom: 30px;
    }
    .stats-container {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }
    .stat-box {
      background: #1f2937;
      border: 1px solid #374151;
      border-radius: 8px;
      padding: 15px;
      text-align: center;
    }
    .stat-number {
      font-size: 24px;
      font-weight: 700;
      color: #ffffff;
      margin-bottom: 5px;
      font-family: 'JetBrains Mono', 'Courier New', Courier, monospace;
    }
    .stat-label {
      font-size: 12px;
      color: #9ca3af;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .details {
      background: rgba(59, 130, 246, 0.05);
      border-left: 4px solid #3b82f6;
      padding: 15px 20px;
      border-radius: 0 8px 8px 0;
      margin-bottom: 30px;
      font-size: 14px;
    }
    .details p {
      margin: 5px 0;
      color: #d1d5db;
    }
    .details strong {
      color: #ffffff;
    }
    .primary-critical { color: #ef4444 !important; }
    .footer {
      background: #0b0f19;
      padding: 20px;
      text-align: center;
      border-top: 1px solid #1f2937;
      font-size: 12px;
      color: #6b7280;
    }
    .btn {
      display: inline-block;
      background: #3b82f6;
      color: #ffffff;
      text-decoration: none;
      padding: 12px 24px;
      border-radius: 6px;
      font-weight: 600;
      font-size: 14px;
      text-align: center;
      margin-top: 10px;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="header">
      <h1>StrawCore AI</h1>
      <p>Automated Web Security Intelligence</p>
    </div>
    
    <div class="content">
      <div class="greeting">Scan Completed: ${domain}</div>
      <div class="message">
        Hello,<br><br>
        Your requested web security scan managed by the <strong>StrawCore Agentic Workflow</strong> has been successfully completed. Below is the executive summary of our findings.
      </div>
      
      <div class="details">
        <p><strong>Target:</strong> ${domain}</p>
        <p><strong>Scan Date:</strong> ${scanDate}</p>
        <p><strong>Engine:</strong> StrawCore Distributed Scanners</p>
      </div>

      <div class="stats-container">
        <!-- Using table-style grid for email clients that strip grid CSS -->
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px;">
          <tr>
            <td width="33%" align="center" style="padding: 10px; background: #1f2937; border: 1px solid #374151; border-radius: 8px;">
              <div class="stat-number" style="font-size: 24px; font-weight: bold; color: #fff;">${subdomainsCount || 0}</div>
              <div class="stat-label" style="font-size: 12px; color: #9ca3af;">Subdomains</div>
            </td>
            <td width="2%" style="background: transparent;"></td>
            <td width="33%" align="center" style="padding: 10px; background: #1f2937; border: 1px solid #374151; border-radius: 8px;">
              <div class="stat-number" style="font-size: 24px; font-weight: bold; color: #f59e0b;">${zapAlerts || 0}</div>
              <div class="stat-label" style="font-size: 12px; color: #9ca3af;">ZAP Alerts</div>
            </td>
            <td width="2%" style="background: transparent;"></td>
            <td width="33%" align="center" style="padding: 10px; background: #1f2937; border: 1px solid #374151; border-radius: 8px;">
              <div class="stat-number primary-critical" style="font-size: 24px; font-weight: bold; color: #ef4444;">${nucleiThreats || 0}</div>
              <div class="stat-label" style="font-size: 12px; color: #9ca3af;">Nuclei Threats</div>
            </td>
          </tr>
        </table>
      </div>

      <div class="message" style="margin-bottom: 0;">
        For a detailed breakdown including PoCs, remediation steps, and full vulnerability traces, please refer to the complete report payload generated in the agent's work directory.
      </div>
      
      <div style="text-align: center; margin-top: 20px;">
        <a href="https://strawhatai.space" class="btn" style="color: white !important;">Visit StrawCore AI</a>
      </div>
    </div>
    
    <div class="footer">
      <p>This report was generated autonomously by StrawCore AI. Do not reply to this email.</p>
      <p>&copy; ${new Date().getFullYear()} StrawCore AI. All rights reserved.</p>
    </div>
  </div>
</body>
</html>
`;

// Mail options
const mailOptions = {
  from: '"StrawCore AI Bot" <' + smtpUser + '>',
  to: toEmail,
  subject: '[StrawCore] Security Scan Completed - ' + domain,
  html: htmlTemplate,
};

// Send mail
console.log('Sending report to', toEmail, 'for domain', domain, '...');
transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.error('Error sending email: ', error);
  } else {
    console.log('Email sent successfully: %s', info.messageId);
  }
});
