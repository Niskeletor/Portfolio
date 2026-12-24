// nistall.dev — CV (Atlantic Infrastructure)
// Palette: sea-green #1F6E63 as single accent on white paper.
// Body: IBM Plex Sans. Mono accents (name underline, role meta, dates): IBM Plex Mono.
// Build: typst compile --font-path cv/.fonts cv/CV.typ public/cv.pdf

#let accent = rgb("#1F6E63")

#set page(
  paper: "a4",
  margin: (x: 1.4cm, y: 1.1cm),
)

#set text(font: "IBM Plex Sans", size: 9pt, lang: "en")
#set par(justify: true, leading: 0.45em, spacing: 0.45em)

#show heading.where(level: 1): it => [
  #v(0.2em)
  #text(font: "IBM Plex Mono", size: 10pt, weight: "semibold", fill: accent, tracking: 0.8pt)[
    #upper(it.body)
  ]
  #v(-0.4em)
  #line(length: 100%, stroke: 0.9pt + accent)
  #v(-0.3em)
]

#show heading.where(level: 2): it => [
  #v(0em)
  #text(size: 9.5pt, weight: "semibold")[#it.body]
]

#set list(indent: 0.5em, body-indent: 0.3em, marker: text(fill: accent)[•], spacing: 0.3em)

#let role(title, company, place, dates) = [
  #grid(
    columns: (1fr, auto),
    align: (left + horizon, right + horizon),
    [#text(weight: "semibold")[#title], #company #text(fill: accent)[—] #place],
    [#text(font: "IBM Plex Mono", size: 9pt, weight: "semibold", fill: accent)[#dates]],
  )
]

#stack(
  dir: ttb,
  spacing: 3pt,
  text(size: 18pt, weight: "semibold")[Pablo Alejandro Nistal del Río],
  line(length: 60pt, stroke: 1.1pt + accent),
  text(size: 10pt)[DevOps Engineer #text(fill: accent)[—] Kubernetes, GitOps and automation],
  text(font: "IBM Plex Mono", size: 9pt)[A Coruña, Spain · pablo\@nistall.dev · nistall.dev · linkedin.com/in/pnistalrio · github.com/Niskeletor],
)

= Profile

DevOps engineer with almost three years in the role and over six years in infrastructure. Rolled out Argo CD across the six Kubernetes clusters of a SaaS platform and restored its TLS trust chain when IoT probes could not connect. Currently works on Linux systems, Python and Ansible automation, and observability.

= Experience

#role("DevOps Engineer / Sysadmin", "Allenta Consulting", "A Coruña, Spain", "Jan 2026 – present")

- Designed and ran the remote migration of more than 600 terminals to Ubuntu 24.04 LTS, with hardware checks, batched rollout and retries after mobile network drops. Implemented with Ansible and WireGuard, with AI assistance.
- Defined an Ubuntu image that installs offline and adapts to the hardware. The client builds new versions through a GitLab CI pipeline.
- Designed and deployed a Python service that sends VPN credential expiry alerts to Microsoft Teams. Zabbix detects failed or late runs.
- Maintain monitoring with Zabbix and VictoriaMetrics, review CVEs and take part in security updates.

#role("DevOps Engineer", "Ozona Tech", "Santiago de Compostela, Spain · Remote", "Nov 2024 – Jan 2026")

- Rolled out Argo CD across the platform's six Kubernetes clusters: three K3s managed with Rancher and three AKS.
- Automated deployments with Azure DevOps YAML pipelines and Python, Bash and PowerShell scripts.
- Deployed monitoring and alerting with VictoriaMetrics, Prometheus, Grafana and vmalert.
- Diagnosed a TLS trust failure that kept IoT probes from connecting. Fixed it with an intermediate certificate, without touching devices one by one.
- Assigned tasks to a junior DevOps colleague and reviewed the work.

#role("DevOps Engineer", "Altia", "A Coruña, Spain · Hybrid", "Apr 2024 – Nov 2024")

- TeamCity, GitLab CI and Octopus Deploy pipelines for .NET applications, with deployments for several countries.

#role("Systems Administrator", "TABIGAL", "A Coruña, Spain", "Nov 2021 – Apr 2024")

- Hybrid infrastructure for more than 150 employees. Python and n8n automation, and services moved to Docker.

#role("Systems Administrator", "INCOGA", "A Coruña, Spain", "Feb 2020 – Nov 2021")

- Windows Server, Active Directory and VMware for more than 100 users.

#role("Technical Department", "Toshiba", "A Coruña, Spain", "May 2017 – Jan 2020")

- Repairs, installation and business support.

#role("Technical Support", "Atento", "A Coruña, Spain", "Aug 2012 – May 2017")

- Diagnosis and resolution of voice and internet faults.

= Home lab

*Landsraad — self-managed homelab* #h(1fr) #text(font: "IBM Plex Mono", size: 9pt, fill: accent)[2021 – present]

My lab since 2021. Five Proxmox hypervisors and a six-node K3s cluster, with deployments in Git through Argo CD, Helm and Sealed Secrets. This is where I test changes and restores, and write up what fails.

Since 2026 I have co-organised *Odisea Indie*, a meeting point in Galicia for independent game studios, students and players. I run its technical platform (self-hosted email, cloud storage, photos, single sign-on, member sign-ups automated with n8n) on top of Landsraad.

= Technical Skills

*Kubernetes and containers:* Kubernetes, AKS, K3s, Rancher, Docker, Helm, Kustomize \
*GitOps and CI/CD:* Argo CD, GitLab CI, Azure DevOps \
*Automation:* Ansible, Python, Bash, PowerShell, OpenTofu (lab) \
*Observability:* Zabbix, VictoriaMetrics, Prometheus, Grafana, vmalert \
*Cloud and network:* Azure, AWS, Cloudflare, WireGuard, Traefik, DNS \
*Virtualization:* Proxmox, VMware, TrueNAS

= Certifications

- *Zabbix Certified Specialist* --- 2026
- *Microsoft Certified: Azure Fundamentals (AZ-900)* --- 2024
- *PCEP, Certified Entry-Level Python Programmer* --- 2023

= Education

#role("Universidad Nebrija", "Higher vocational diploma in Multiplatform Application Development", "Spain", "2024")
#role("IES Xunqueira II", "Higher vocational diploma in Telecommunications & IT Systems", "Pontevedra, Spain", "2005")

= Languages

*Spanish and Galician:* Native · *English:* B1 spoken; regular reading of technical documentation.
