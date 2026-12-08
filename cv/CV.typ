// nistall.dev — CV (Atlantic Infrastructure)
// Palette: sea-green #1F6E63 as single accent on white paper.
// Body: IBM Plex Sans. Mono accents (name underline, role meta, dates): IBM Plex Mono.
// Build: typst compile --font-path cv/.fonts cv/CV.typ public/cv.pdf

#let accent = rgb("#1F6E63")

#set page(
  paper: "a4",
  margin: (x: 1.1cm, y: 0.85cm),
)

#set text(font: "IBM Plex Sans", size: 7.3pt, lang: "en")
#set par(justify: true, leading: 0.38em, spacing: 0.3em)

#show heading.where(level: 1): it => [
  #v(0.1em)
  #text(font: "IBM Plex Mono", size: 8.4pt, weight: "semibold", fill: accent, tracking: 0.7pt)[
    #upper(it.body)
  ]
  #v(-0.45em)
  #line(length: 100%, stroke: 0.9pt + accent)
  #v(-0.45em)
]

#show heading.where(level: 2): it => [
  #v(0em)
  #text(size: 8.4pt, weight: "semibold")[#it.body]
]

#set list(indent: 0.5em, body-indent: 0.3em, marker: text(fill: accent)[•], spacing: 0.2em)

// metric() — highlight numeric achievements in Plex Mono SemiBold sea-green
// so a recruiter can scan quantitative impact in a single pass.
#let m(x) = text(font: "IBM Plex Mono", weight: "semibold", fill: accent)[#x]

#let role(title, company, place, dates) = [
  #grid(
    columns: (1fr, auto),
    align: (left + horizon, right + horizon),
    [#text(weight: "semibold")[#title], #company #text(fill: accent)[—] #place],
    [#text(font: "IBM Plex Mono", size: 7.8pt, weight: "semibold", fill: accent)[#dates]],
  )
]

#stack(
  dir: ttb,
  spacing: 2pt,
  text(size: 17pt, weight: "semibold")[Pablo Alejandro Nistal del Río],
  line(length: 56pt, stroke: 1.1pt + accent),
  text(size: 8.6pt)[DevOps & SRE Engineer #text(fill: accent)[—] Kubernetes, Observability & MCP / AI Agent Infrastructure],
  text(font: "IBM Plex Mono", size: 7.3pt)[A Coruña, Spain · +34 637 361 249 · pnistalrio\@gmail.com · linkedin.com/in/pnistalrio · github.com/Niskeletor],
)

= Profile

Systems Administrator and DevOps Engineer with #m[over 6 years] in corporate IT environments, the last 4 focused on Linux systems administration, container platforms and observability. I operate Kubernetes clusters managed with *Rancher*, K3s and AKS, automate infrastructure with Ansible, Terraform, Python and Bash, and design monitoring stacks on Zabbix, Prometheus, VictoriaMetrics and Grafana. Daily practitioner of *MCP (Model Context Protocol) servers* and *AI agent orchestration* through Claude Code --- integrating agents with Atlassian, Git, search providers and web automation under per-directory isolation and permission governance to prevent cross-client data leakage. Proven experience in demanding production environments, both on-premise and hybrid (Azure, AWS), and in operating large distributed fleets of Linux devices.

Spanish national (EU citizen). English at B1 level and actively improving (Official Language School). Open source enthusiast with a permanent homelab where I practise platform operations under realistic conditions.

= Experience

#role("DevOps Engineer / Systems Administrator", "Allenta Consulting S.L.", "A Coruña, Spain", "Jan 2026 – present")

Container platform operations, automation and observability for corporate clients. Allenta is an official Zabbix training partner and a premium partner of Grafana, Elastic, Splunk, Cribl, VictoriaMetrics and AWS.

- Provisioned and upgraded #m[close to 800 IoT terminals] fully remotely for a major European out-of-home media operator, migrating from Ubuntu 20.04 to 24.04 LTS using a custom _hands-off_ autoinstall ISO orchestrated with Ansible, achieving a #m[98 %] success rate with no on-site intervention.
- Support for Docker workloads and selective Kubernetes integrations where client stacks require it.
- Design and maintenance of multi-client observability stacks with Zabbix, VictoriaMetrics, Prometheus and Grafana, including dashboards, thresholds and alerting for production environments.
- Infrastructure automation with Ansible, Python and Bash. Daily practitioner of *AI agent workflows via Claude Code* with multiple *MCP (Model Context Protocol) servers* (Atlassian, Git, Context7, Perplexity, Puppeteer) wired into playbook development, incident triage and technical documentation, under per-directory isolation to prevent cross-client data leakage.
- Designed and operate an *AI-driven alerting service in production* (Azure Bot Service + botbuilder-python + Microsoft Teams): a scheduler that proactively DMs affected users ahead of VPN credential expiry, with end-to-end self-observability through Zabbix.
- Linux systems administration (Ubuntu, Debian), networking, DNS, Cloudflare and Varnish across cloud (AWS, Azure) and hybrid environments. Zabbix Certified Specialist obtained during this period.

#role("DevOps / SRE", "Ozona Tech", "Santiago de Compostela, Spain · Remote", "Nov 2024 – Jan 2026")

Owner of the design, deployment and maintenance of the DevOps infrastructure supporting OVERA, an AI (RAG) software development platform, sustaining environments at #m[99.9 %] availability.

- Day-to-day administration and operation of Kubernetes clusters managed with *Rancher*, alongside K3s and AKS, applying GitOps with ArgoCD, Helm, Kustomize and Terraform.
- Designed and implemented an observability stack processing #m[over 2 million metrics per minute] (VictoriaMetrics, Prometheus, Grafana, vmalert, Apprise), cutting mean time to detection to #m[under 2 minutes] and enabling proactive alerting in critical environments.
- Automated CI/CD pipelines in Azure DevOps with Python, Bash and PowerShell, reducing deployment times by #m[70 %] (from 15 to 3 minutes) and raising the success rate to #m[98 %].
- Introduced *AI-assisted DevOps workflows* (Claude Code with Git, Atlassian and search MCP servers) to accelerate incident troubleshooting, pipeline debugging and documentation across the OVERA AI/RAG platform.
- Managed hybrid on-premise and Azure environments, administering more than 10 critical resources: networking, DNS, backups and subscriptions.
- Administration of core services: Active Directory, HashiCorp Vault, Docker Registry, MinIO, VMware, Velero and Veeam Backup.

#role("DevOps Engineer", "Altia", "A Coruña, Spain · Hybrid", "Apr 2024 – Nov 2024")

Member of the DevOps team responsible for implementing, supporting and automating CI/CD environments across 4 business areas and more than 40 .NET microservices.

- Automated deployments and CI/CD workflows with TeamCity, GitLab CI and Octopus Deploy, reducing manual errors by 40 %.
- Configuration and maintenance of dev, test, staging and production environments aligned with development teams.
- Monitoring of Windows Server hosts running IIS and Docker containers, including log analysis and pipeline failure troubleshooting.
- Handled an average of 10 daily tickets in Azure DevOps within agile sprints, and administered NuGet and Nexus package repositories.

#role("Systems Administrator / Developer", "TABIGAL S.L.", "A Coruña, Spain", "Nov 2021 – Apr 2024")

Responsible, within a two-person IT team, for maintaining and evolving the entire technology infrastructure of a company with over 150 employees across 6 sites.

- Administered hybrid environments with Windows Server, Proxmox and Microsoft Azure, managing more than 20 physical and virtual servers at over 99 % availability.
- Advanced access and permission management with Active Directory and Azure AD in multi-tenant environments: more than 200 users and over 30 active GPOs.
- Supported and automated the Microsoft Navision ERP with Python, PowerShell, Bash and n8n, eliminating more than 10 weekly hours of manual work across departments.
- Progressive migration of legacy services to Docker containers, plus development of internal automation microservices and APIs, with monitoring of Linux and Windows systems.

#role("Systems Administrator", "INCOGA", "A Coruña, Spain", "Feb 2020 – Nov 2021")

- Owned the corporate IT infrastructure for more than 100 users: over 5 Windows Server hosts, more than 40 GPOs, shared resources and access control.
- Managed more than 30 virtualised environments with VMware: VM provisioning, backups, snapshots and resource optimisation.
- Administered accounts, roles and permissions through Active Directory and LDAP; level 2 technical support and internal process documentation.

#role("Technical Department", "Toshiba", "A Coruña, Spain", "May 2017 – Jan 2020")

- Over 500 field interventions as an official Toshiba technician following OEM protocols, with a first-visit resolution rate above 85 %; integrated more than 50 multifunction devices with SMTP, LDAP and document management over Windows and NAS infrastructures.

#role("Technical Support Agent", "Atento Spain (Movistar)", "A Coruña, Spain", "Aug 2012 – May 2017")

- Specialised technical support for business and residential telecommunications customers: more than 50 daily tickets prioritised by SLA, with second-level escalation and bilingual Spanish/English support.

= Projects & Personal Lab

*"Landsraad" — self-managed homelab infrastructure* #h(1fr) #text(font: "IBM Plex Mono", size: 9pt, fill: accent)[2021 – present] \
A permanent, Git-versioned lab where I practise platform operations under realistic conditions.

- Multi-node Proxmox cluster running K3s, Docker and Traefik, securely exposed through Cloudflare Tunnels and Tailscale.
- Full observability with Grafana, Prometheus and Loki; highly available DNS using Blocky/AdGuard across two LXC containers on separate nodes with a keepalived-managed VIP.
- Automation with Ansible, Python and n8n; self-hosted services (Jellyfin, Immich, Nextcloud) and Telegram bots for operations and alerting.

= Technical Skills

*AI & Agent Infrastructure:* MCP (Model Context Protocol) servers (Atlassian, Git, Context7, Perplexity, Puppeteer), Claude Code / Anthropic ecosystem, Azure Bot Service + botbuilder-python, agent orchestration, prompt engineering, per-directory isolation governance \
*Containers & Orchestration:* Kubernetes, Rancher, K3s, AKS, Docker, Helm, Kustomize \
*GitOps & CI/CD:* ArgoCD, Flux, GitLab CI, Azure DevOps, TeamCity, Octopus Deploy, Git \
*IaC & Automation:* Ansible, Terraform, Python, Bash, PowerShell, n8n \
*Observability:* Zabbix, Prometheus, VictoriaMetrics, Grafana, Loki, vmalert, ELK, Splunk \
*Systems, Cloud & Networking:* Linux (Ubuntu, Debian), Windows Server, Active Directory, VMware ESXi, Proxmox, Azure, AWS, Cloudflare, Varnish, DNS, WireGuard, Tailscale / Headscale \
*Other Tooling:* HashiCorp Vault, MinIO, Velero, Veeam Backup, Nexus, Jira, Confluence

= Certifications

- *Zabbix Certified Specialist (ZCS):* Zabbix --- 2026
- *Microsoft Certified: Azure Fundamentals (AZ-900):* Microsoft --- 2024
- *PCEP --- Certified Entry-Level Python Programmer:* OpenEDG Python Institute --- 2023
- *Linux Essentials:* Cisco Networking Academy --- 2023

- #text(fill: accent)[*In progress:*] Zabbix Certified Professional (ZCP), CompTIA Network+, CKA (Certified Kubernetes Administrator)

= Education

#role("Universitat Oberta de Catalunya", "BSc in Computer Engineering", "Spain", "In progress — expected 2029")
#role("Universidad Nebrija", "HND in Multiplatform Application Development", "Spain", "May 2024")
#role("IES Xunqueira II", "HND in Telecommunications & IT Systems", "Pontevedra, Spain", "June 2005")

= Languages

*Spanish / Galician:* Native · *English:* B1 --- actively improving (Official Language School)
