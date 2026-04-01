# StrawCore AI WebSecurity Scan Workflow

<div align="center">
  <h3>Automated Web Security Intelligence</h3>
  <p>Agentic Skills & Workflows for Autonomous Cybersecurity</p>
  <p>
    <a href="https://strawhatai.space">Visit StrawCore AI</a>
  </p>
</div>

---

## 🛡️ Overview

This repository provides **Skill and Workflow Definitions** for StrawCore AI's autonomous cybersecurity agent. It enables an interactive chat bot to autonomously construct and execute advanced web security assessments—including subdomain discovery, Dynamic Application Security Testing (DAST), and nuclei-based threat enumeration—all verified by the user beforehand. 

Once scans are complete, the agent synthesizes the results and dispatches a highly-stylized, professional HTML email report to the client.

## 📁 Repository Structure

- `workflows/scan-workflow.md`: The core logic dictating how the agent interacts with the user, drafts a scanning plan, awaits user approval, and executes the security assessment tools.
- `skills/websecurity.md`: Tactical tool execution guides (including arguments and syntax) for the agent using CLI tools like `subfinder`, OWASP ZAP, and `nuclei`.
- `scripts/mailer.js`: A specialized Node.js utility utilizing `nodemailer` to dispatch the modern, cyberpunk-aesthetic report directly to the client's email inbox.

## 🚀 Setup Instructions

### Prerequisites
1. **Node.js** (v14 or higher)
2. **NPM**
3. **Gmail Account** (For SMTP reporting)
4. Standard penetration testing tools installed in your host environment (`subfinder`, `nuclei`, `zap-cli`, `amass`).

### 1. Install Dependencies

Clone this repository to your agent's workspace and install the Node packages required for the mailing functionality:

```bash
cd strawcore-websec-workflow
npm install
```

### 2. Configure SMTP Credentials
The agent utilizes Gmail to send reports. You need an **App Password** from Google (standard passwords will not work).

1. Go to your Google Account -> Security.
2. Enable 2-Step Verification.
3. Search for "App Passwords" and generate a new one for "StrawCore Bot".
4. Export these as environment variables before starting your agent:

```bash
# On Linux/macOS
export SMTP_USER="your-email@gmail.com"
export SMTP_PASS="your-16-digit-app-password"

# On Windows PowerShell
$env:SMTP_USER="your-email@gmail.com"
$env:SMTP_PASS="your-16-digit-app-password"
```

## 🤖 Agent Execution Flow

When integrated into an AI Agent framework (e.g., OpenClaw, AutoGen, or LangChain), the process follows:
1. **Trigger**: User types "Start a scan for example.com"
2. **Planning phase**: Agent drafts a structured plan and presents it to the user.
3. **Approval**: Agent awaits human-in-the-loop authorization to prevent unauthorized scanning.
4. **Execution**: Agent executes underlying shell constraints as defined in `skills/websecurity.md`.
5. **Reporting**: Agent triggers `mailer.js`:
    ```bash
    node scripts/mailer.js client@target.com example.com <subdomain_count> <zap_alerts> <nuclei_threats>
    ```

## ⚖️ Disclaimer
These workflows and tools must solely be executed against domains and infrastructure where explicit authorization has been granted. StrawCore AI and its contributors assume no liability for misuse.
