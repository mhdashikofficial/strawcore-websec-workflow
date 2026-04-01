---
name: Web Security Scan Workflow
description: An interactive web security scan that gathers requirements, proposes a plan, executes security tests, and emails a detailed report.
author: StrawCore AI
---

# Web Security Scan Workflow

This workflow guides the StrawCore Agent on how to interact with clients requesting a web security scan. 

## Triggers
- When a user messages: "Run a scan on <domain>", "I want a security scan", or asks the bot to assess a website.

## Step 1: Gather Information
1. Greet the client politely and introduce yourself as the StrawCore AI Security Bot.
2. Ask the client for two details (if not already provided):
   - The **Target Domain** (e.g., `example.com`).
   - Their **Email Address** to send the final report.
3. Validate the domain format and ensure the email contains an `@` symbol.

## Step 2: Propose Scanning Plan
1. Before running any commands, **draft a Scanning Plan**. 
2. Present this plan to the user in a clean, readable format. Example template:
   ```markdown
   **Proposed Scanning Plan for {domain}**
   - **Phase 1: Subdomain Enumeration** (Tools: `subfinder`, `amass`)
   - **Phase 2: DAST Scanning** (Tool: OWASP ZAP with default spidering)
   - **Phase 3: Vulnerability Scanning** (Tool: `nuclei` utilizing CVE, misconfiguration, and exposure templates)
   
   Would you like me to proceed with this plan, or would you like to add/remove any phases? 
   ```
3. **Wait for User Approval.** Do not proceed until the user explicitly says "yes," "proceed," "looks good," or approves the plan.
4. If the user requests changes (e.g., "skip ZAP"), modify the plan and ask for confirmation again.

## Step 3: Execution
Once approved, use your available tools and skills sequentially:
1. **Subdomain Enumeration**: Run the configured tools (as detailed in `skills/websecurity.md`) to discover subdomains. Count the results.
2. **OWASP ZAP Scan**: Initiate a baseline or full scan depending on the plan. Record the total number of alerts.
3. **Nuclei Scan**: Execute nuclei against the domain. Record the total number of critical/high threats.

## Step 4: Completion and Reporting
1. Notify the user in the chat:  
   *"Scan complete! The results are being compiled and will be sent to your email shortly."*
2. Execute the `mailer.js` script to dispatch the final HTML report. 
   - Command: `node scripts/mailer.js <ClientEmail> <Domain> <SubdomainsCount> <ZAPAlerts> <NucleiThreats>`
3. Ensure the environment variables `SMTP_USER` and `SMTP_PASS` are set in your environment before executing.
4. Conclude the conversation by thanking the user for using StrawCore AI.
