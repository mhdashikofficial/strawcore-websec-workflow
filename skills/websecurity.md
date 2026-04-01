---
name: Web Security Skill
description: Core capabilities and tools for executing web security assessments including subdomain enumeration, vulnerability scanning, and dynamic application security testing (DAST).
author: StrawCore AI
---

# Web Security Skill

You are equipped with the ability to perform comprehensive domain discovery and vulnerability scanning using open-source tools. This skill documentation provides the command-line usage for executing tasks during the `scan-workflow`.

## 1. Subdomain Enumeration

Use these tools to discover publicly accessible subdomains associated with the target domain.

### Primary Tool: Subfinder
A fast, passive subdomain discovery tool.

**Usage:**
```bash
subfinder -d example.com -o subdomains.txt
```
To count the number of subdomains discovered (for reporting):
```bash
wc -l subdomains.txt | awk '{print $1}'
```

### Secondary Tool: Amass
In-depth enumeration and network mapping.
**Usage:**
```bash
amass enum -d example.com -config config.ini
```

---

## 2. Dynamic Application Security Testing (DAST)

Use OWASP ZAP to passively and actively scan a target for configuration and logic flaws.

### Primary Tool: ZAP CLI
**Usage (Quick Scan):**
```bash
zap-cli quick-scan --self-contained --start-options '-config api.disablekey=true' -s xss,sqli https://example.com
```

**Usage (Baseline Alert Extraction):**
```bash
zap-cli alerts --alert-level High 
```
*Note: Depending on the host environment, you may be using the ZAP API instead of CLI to extract the alert count.*

---

## 3. Threat and Misconfiguration Scanning

Use Nuclei for template-based vulnerability scanning against your discovered targets.

### Primary Tool: Nuclei
A fast tool for targeted scanning based on templates.

**Usage (Single Domain):**
```bash
nuclei -u https://example.com -t cves/ -t exposures/ -o nuclei_results.txt
```

**Usage (Multiple Targets using Subdomain List):**
```bash
nuclei -l subdomains.txt -t default/ -severity critical,high,medium -o nuclei_results.txt
```

To extract the number of threats found (for the email report):
```bash
wc -l nuclei_results.txt | awk '{print $1}'
```

---

## Handling the Output

Once the scans are complete, be sure to gather the metric figures (Subdomain Count, ZAP Alerts, Nuclei Threats) from your execution outputs or files (`wc -l`). You will need to synthesize these precisely into arguments for `node scripts/mailer.js`.
