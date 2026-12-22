/**
 * CONTENT EDITING GUIDE
 * ---------------------
 * Open this file in Visual Studio Code to change all visible portfolio content.
 * Edit `de` for German and `en` for English. Keep the object keys unchanged.
 * Project cards use `projects.platform` and `projects.cases`; their documentation
 * appears under `caseStudies` and is linked through static case-study routes.
 */

export type Language = "de" | "en";

const sharedStack = ["Kali Linux", "Wazuh", "Metasploitable 2", "Metasploitable 3", "VMware", "Windows 10 / 11"];

export const portfolioContent = {
  de: {
    languageName: "Deutsch",
    languageSwitchLabel: "Sprache auswählen",
    metaTitle: "Marco Lütkemüller | Portfolio für SOC-Analysten",
    metaDescription: "Portfolio von Marco Lütkemüller: Systemintegration, SIEM-Homelab, Detection Case Studies und Security Operations.",
    navigation: { projects: "Fallakten", profile: "Profil", homelab: "Homelab", tools: "Tools", cv: "Lebenslauf", skills: "Skills", learning: "Lernweg", contact: "Kontakt", github: "GitHub" },
    brandBackToTop: "Marco Lütkemüller — zurück nach oben",
    menuOpen: "Navigation öffnen",
    menuClose: "Navigation schließen",
    hero: {
      eyebrow: "ANGEHENDER SOC ANALYST / FACHINFORMATIKER FÜR SYSTEMINTEGRATION",
      titleLines: ["Aufbauen.", "Erkennen.", "Dokumentieren."],
      intro: "Marco Lütkemüller verbindet Systemintegration, Netzwerkadministration und praxisnahe Detection-Experimente zu nachvollziehbaren Security-Operations-Use-Cases.",
      inspect: "Case Studies ansehen",
      github: "GitHub ansehen",
      imageLabel: "Abstrakte SOC-Homelab-Arbeitsumgebung",
      stackLabel: "Homelab-Stack",
      telemetry: { title: "HOMELAB / SCOPE", source: "TELEMETRIE", sourceValue: "Windows Event Logs", siem: "ANALYSE", siemValue: "Wazuh SIEM", lab: "LAB", labValue: "VMware · Netzgrenzen in Prüfung", mode: "MODUS", modeValue: "kontrollierte Tests" },
      dossier: {
        fileNo: "FALLAKTE // SOC-PORTFOLIO-2026",
        stamp: "KLASSIFIZIERT",
        stampSub: "NUR FÜR PRÜFZWECKE // EVIDENZ OFFEN",
        subject: "BETREFF", subjectValue: "Marco Lütkemüller — SOC Analyst (Entry-Level)",
        role: "ROLLE", roleValue: "Verteidiger:in // Purple-Team-Homelab",
        lab: "LABOR", labValue: "LAB-00 // 192.168.42.0/24",
        status: "STATUS", statusValue: "6 Fallakten · 2 geöffnet · 4 geplant",
      },
    },
    topology: {
      marker: "Laborumgebung",
      heading: ["Die Bühne,", "bevor die Akten sprechen."],
      intro: "LAB-00 ist die kontrollierte Umgebung, aus der jede Fallakte ihre Telemetrie bezieht — DC, Endpunkte und der zentrale Wazuh-Manager.",
      placeholder: "TOPOLOGIE — PLATZHALTER",
      caption: "Diagramm folgt mit der Evidenz aus Fallakte 00-001 (§6). Knoten und Adressen sind bereits dokumentiert, die Zeichnung noch nicht.",
      openCase: "Fallakte 00-001 öffnen",
      nodes: [["DC01", "AD DS / DNS", "192.168.42.40"], ["WAZUH", "SIEM · Manager", "192.168.42.20"], ["ALICE-PC", "Windows 10 · Domäne", "192.168.42.31"], ["BOB-PC", "Windows 10 · Domäne", "192.168.42.30"], ["KALI", "Angriffsplattform", "192.168.42.100"], ["LINUX01", "Debian-Server", "192.168.42.213"]],
    },
    tools: {
      marker: "Werkzeugliste",
      heading: ["Terminalausgabe,", "keine Skill-Balken."],
      intro: "Was im Labor tatsächlich läuft — als Ausgabe gelesen, nicht als Prozentzahl behauptet.",
      prompt: "$ cat tools.txt",
      ok: "[OK]", planned: "[GEPLANT]",
    },
    closing: {
      eyebrow: "AKTE SCHLIESSEN / WEITERFÜHREN",
      heading: ["Alle Fallakten,", "ein Dokument."],
      body: "Die vollständige Ermittlung — Zeitlinien, Evidenzregister und Verdicts der Fallakten 00-001 bis 00-006 — als eine PDF-Akte.",
      cta: "Vollständige Fallakte als PDF herunterladen",
      pending: "PDF folgt — Platzhalter, noch keine Datei verlinkt.",
      cvPrint: "Lebenslauf drucken",
    },
    stack: sharedStack,
    profile: {
      marker: "About Me",
      statement: "Mein Weg in die Security Operations verbindet Berufspraxis in IT-Infrastruktur mit gezieltem SOC-Training und dokumentierter Homelab-Praxis.",
      body: "Als Fachinformatiker für Systemintegration (IHK, 2026) bringe ich Erfahrung aus einem betrieblichen Pflichtpraktikum bei SOXSIS und meiner Tätigkeit in der Elektronik- und IT-Infrastruktur bei Menerga mit. Darauf aufbauend vertiefe ich Log-Analyse, Detection und Incident Response durch abgeschlossene SOC-Grundlagentrainings, den laufenden TryHackMe-SOC-Level-1-Pfad und klar abgegrenzte Übungen im eigenen Security-Lab.",
      facts: [["PROFIL", "Angehender SOC Analyst"], ["BASIS", "Systemintegration & Netzwerke"], ["METHODE", "Aufbauen / Beobachten / Iterieren"]],
      capabilities: ["TCP/IP · VLAN · DNS · DHCP · NAT", "Active Directory · GPO · Rollenmodelle", "Router · Switches · Firewalls · VPN", "VMware · Security Labs · Vulnerability Scanning", "2nd-Level-Support · Dokumentation · Betrieb"],
    },
    motivation: {
      marker: "Motivation",
      statement: "SOC Analyst (Entry-Level) — ich baue ein Purple-Team-Homelab, übe Angriffe kontrolliert nach und werte die Telemetrie als Verteidiger:in aus.",
      body: "Jede Übung wird als forensische Fallakte dokumentiert: Zeitlinie, Evidenzregister und abschließendes Verdict/Fazit — nachvollziehbar statt Anekdote.",
      points: ["SOC Analyst · Entry-Level", "Purple Team Homelab für realistische Simulation", "Forensische Fallakten mit vollständiger Evidenzspur"],
      topologyLabel: "LAB-00-Umgebung & Überwachungskette ansehen",
      topologyHref: "/case-studies/lab-00-foundation/#2-umgebung--technische-baseline",
      casesCta: "Fallakten prüfen",
    },
    cv: {
      eyebrow: "BERUFLICHES PROFIL",
      heading: ["Systemintegration trifft", "Security Operations."],
      intro: "Fachinformatiker für Systemintegration (IHK, Abschluss 01/2026) mit Berufspraxis im betrieblichen Pflichtpraktikum bei SOXSIS und mehrjähriger Tätigkeit als Elektroniker mit IT-Infrastrukturaufgaben bei Menerga. Meine Schwerpunkte sind Netzwerktechnik, Windows und Active Directory, M365-/Hybrid-Themen sowie VMware. Für den Einstieg in Security Operations ergänze ich diese Basis durch abgeschlossene SOC-Grundlagentrainings, den TryHackMe-SOC-Level-1-Pfad (58 %) und nachvollziehbar dokumentierte Übungen im eigenen Homelab. Ziel ist eine Junior-SOC-/Blue-Team-Rolle im Ruhrgebiet.",
      experienceTitle: "Berufserfahrung",
      experience: [
        { period: "09/2024 — 04/2025", title: "Betriebliches Pflichtpraktikum (IT- und Netzwerkadministration)", organization: "SOXSIS GmbH · im Rahmen der Umschulung", location: "Moers", points: ["Konfiguration und Überwachung von Routern, Switches, Firewalls und VPN-Verbindungen zur Unterstützung von Verfügbarkeit und Datensicherheit.", "Mitarbeit an Windows-Serverlandschaften, Active Directory und Gruppenrichtlinien in virtualisierten VMware-Umgebungen.", "Unterstützung bei rollenbasierten Zugriffsmodellen (RBAC), 1st-/2nd-Level-Support und technischer Systemdokumentation."] },
        { period: "08/2018 — 03/2023", title: "Elektroniker / IT-Infrastruktur", organization: "Menerga GmbH · Klimatechnik", location: "Mülheim an der Ruhr", points: ["Strukturierte Netzwerkverkabelung mit Kupfer und LWL sowie Pflege technischer Dokumentation.", "USV-Systeme installieren, warten und prüfen; Hardware und Fehler in Rechenzentren und Büroinfrastrukturen diagnostizieren."] },
      ],
      skillsTitle: "Fachliche Schwerpunkte",
      skills: [
        { title: "Security Operations", detail: "Wazuh SIEM · Log-Analyse · Windows Event Logs · Detection Engineering · Triage · Incident-Response-Workflows" },
        { title: "Netzwerke & Security", detail: "TCP/IP · Routing & Switching · VLAN · Subnetting · DNS · DHCP · NAT · Firewalls · IPsec / SSL-VPN · Paket-Analyse" },
        { title: "Microsoft, Cloud & Virtualisierung", detail: "Microsoft 365 · Exchange Online · Entra ID · M365-/Hybrid-Migrationen · Tenant-Administration · Windows Server · Active Directory · GPO · Hyper-V (Core) · VMware" },
        { title: "Homelab & Automation", detail: "Kali Linux · Metasploitable 2/3 · Vulnerability Scanning · PowerShell · technische Dokumentation" },
        { title: "Infrastruktur & Betrieb", detail: "USV-Systeme · strukturierte Kupfer-/LWL-Netzwerkverkabelung · Netzwerkdokumentation · Hardware- und Fehlerdiagnose" },
      ],
      projectsTitle: "Security-Projekte",
      projects: [
        { title: "Fallakte 00-001 · LAB Foundation (eigenes Homelab)", detail: "Aufbau und lokale Prüfung der Laborinfrastruktur und erster Telemetrie. Zentrale Übertragung, Netzwerkisolation und Baseline sind ausdrücklich als offen dokumentiert." },
        { title: "Fallakte 00-002 · Network Discovery (L3-Re-Run verifiziert, 92110 hit)", detail: "Kontrollierte Netzwerkerkundung (ND-001 bis ND-004) und PL-001-Auswertung am 21.12.2026. Nach Sysmon-Nachinstallation ist die zentrale Telemetrie auf DC-01 und Alice-PC belegt; der L3-Re-Run löste Regel 92110 mit 9 Treffern aus, FP- und Negativtest sind dokumentiert. 92110 ist nicht scan-spezifisch; die PL-001-Entwurfsregeln bleiben DRAFT." },
        { title: "Fallakten 00-003 bis 00-006 · geplante Detection-Roadmap", detail: "Lateral Movement, Brute Force, PowerShell und Ransomware sind geplante Homelab-Übungen. Sie werden nicht als bereits durchgeführte Berufspraxis dargestellt." },
      ],
      educationTitle: "Ausbildung & Weiterbildung",
      education: [
        { period: "2023 — 2026", title: "Fachinformatiker für Systemintegration", organization: "Umschulung · cimdata Bildungsakademie GmbH, Duisburg", detail: "IHK-Abschlussprüfung im Januar 2026 erfolgreich bestanden." },
        { period: "2000 — 2003", title: "Elektroinstallateur", organization: "Ausbildung · Elektro Kalitzky", detail: "IHK-Abschlussprüfung im Juni 2003." },
        { period: "Q1 / 2026", title: "TryHackMe Pre-SOC & SOC101", organization: "Abgeschlossene Trainings", detail: "Grundlagen- und SOC-Training mit praktischen Security-Lab-Übungen." },
        { period: "2026 — laufend", title: "TryHackMe SOC Level 1", organization: "Weiterbildung · in Arbeit", detail: "Der Lernpfad ist zu 58 % abgeschlossen (Stand Dezember 2026)." },
        { period: "01 / 2027", title: "CompTIA Network+", organization: "Weiterbildung · Präsenzprüfung geplant", detail: "Vorbereitung auf Netzwerkanalyse, Protokollhierarchien und Troubleshooting." },
      ],
      download: "CV als PDF speichern",
    },
    projects: {
      marker: "Security-Lab-Fallakten",
      heading: ["Infrastruktur als", "Beweisgrundlage."],
      intro: "Forensische Fallakten statt Projektliste: Jede Akte führt Zeitlinie (LAB-/ND-Phasen), Evidenzregister (§6) und Abschluss-Verdict — beginnend mit dem Laboraufbau.",
      casesLabel: "Fallakten / Status",
      walkthrough: "Fallakte öffnen",
      repository: "Repository",
      dossier: { timeline: "Zeitlinie", evidence: "Evidenzregister", verdict: "Verdict / Fazit", chapters: "Kapitel" },

      platform: {
        title: "FALLAKTE 00-001: LAB Foundation",
        summary: "Dokumentiert die Entstehung und technische Teilvalidierung des Security-Labors: virtualisierte Umgebung, Systeme und erste Telemetrie mit klar abgegrenzten offenen Prüfpunkten.",
        tags: ["Security Lab", "Virtualisierung", "Wazuh", "Sysmon", "Netzwerkgrundlage"],
        state: "Infrastruktur eingerichtet / Baseline offen",
        timeline: "LAB-001 Domänenprüfung → LAB-002 Wazuh-Agent → LAB-003 Sysmon",
        verdict: "Labor steht, Monitoring-Kette noch nicht vollständig belegt",
        evidenceCount: "E-001–E-008",
      },

      cases: [
        { id: "network-discovery", title: "Network Discovery Monitoring", summary: "Die Baseline belegt vier Discovery-Techniken und vier Detection-Lücken. PL-001 ergänzt den Purple-Loop: Attack → Detect → Lücke → Regel → Re-Run → Beweis.", tags: ["Kali Linux", "Wazuh", "Wireshark", "Purple Loop"], state: "L3-Re-Run verifiziert (92110 hit, 9 Treffer) / FP- und Negativtest dokumentiert / PL-001-Regeln weiter DRAFT", date: "21.12.2026", timeline: "ND-001–ND-004 Baseline → PL-001-Lauf (L1/L2/L4 miss, L3 Abweichung) → Sensor 86601 → Sysmon nachinstalliert → L3-Re-Run 92110 hit (9×) → FP- und Negativtest", verdict: "Zweiter Lauf am 21.12.2026: L1/L2/L4 als miss verifiziert; L3 war wegen fehlender DC-01-Sysmon-Telemetrie nicht reproduziert. Nach Sysmon-Nachinstallation ist die zentrale Telemetrie belegt (E-026), der L3-Re-Run löste 92110 mit 9 Treffern aus (E-027). Ein einzelner WinRM-Request löst 92110 ebenfalls aus (E-028, FP); Verbindungen auf 445/389 nicht (E-029). 92110 ist nicht scan-spezifisch; die PL-001-Regeln bleiben DRAFT.", evidenceCount: "E-001–E-029" },
        { id: "ad-lateral-movement", title: "Active Directory Lateral Movement", summary: "Lateral-Movement-Techniken in einer Active-Directory-Umgebung mit Wazuh und Windows-Ereignisprotokollen erkennen und einordnen.", tags: ["Wazuh", "Active Directory", "Event ID 4624", "Event ID 4688", "Event ID 4769"], state: "Geplant", date: "Dezember 2026", timeline: "Zeitlinie folgt nach Durchführung", verdict: "Ausstehend", evidenceCount: "—" },
        { id: "brute-force", title: "Brute Force Attack Detection", summary: "Wiederholte Authentifizierungsversuche gegen SSH, RDP und Web-Anwendungen über Log- und Verhaltensmuster erkennen.", tags: ["SSH", "RDP", "Log Analysis", "Triage"], state: "Geplant", date: "Dezember 2026", timeline: "Zeitlinie folgt nach Durchführung", verdict: "Ausstehend", evidenceCount: "—" },
        { id: "powershell", title: "Suspicious PowerShell Activity", summary: "Verdächtige PowerShell-Ausführung, Encoded Commands und auffällige Modulnutzung als Endpoint-Detection-Use-Case erfassen.", tags: ["PowerShell", "Windows Event Logs", "Endpoint Detection", "Wazuh"], state: "Geplant", date: "Januar 2027", timeline: "Zeitlinie folgt nach Durchführung", verdict: "Ausstehend", evidenceCount: "—" },
        { id: "ransomware", title: "Ransomware Behaviour Detection", summary: "Dateiverschlüsselung, Registry-Änderungen und ungewöhnliche Netzwerkkommunikation als verhaltensbasierte Detection-Signale prüfen.", tags: ["Behavioral Detection", "Windows", "Network Monitoring", "Incident Response"], state: "Geplant", date: "Januar 2027", timeline: "Zeitlinie folgt nach Durchführung", verdict: "Ausstehend", evidenceCount: "—" },
      ],
    },
    skills: {
      marker: "Kompetenzprofil",
      heading: ["Operative Basis,", "sichtbar gemacht."],
      intro: "Kompetenzen aus Berufspraxis, Systemintegration und aktivem Security-Learning.",
      note: "Die Indikatoren zeigen den aktuellen Portfolio-Fokus. Entscheidend sind belastbare Umgebungen, saubere Dokumentation und wiederholbare Abläufe — nicht isolierte Tool-Namen.",
      status: "AKTIVER STATUS",
      active: "Praxis & Aufbau",
      items: [["Security Operations", "SIEM · Log-Analyse · Detection · Triage", 52], ["Windows & Active Directory", "GPO · Rollen · Endpoint Visibility", 72], ["Netzwerke & Firewall", "VLAN · VPN · DNS · Paket-Analyse", 70], ["Virtualisierung", "VMware · Lab-Architektur · Server", 80], ["Linux & Security Labs", "Kali · Wazuh · Vulnerability Scanning", 65], ["Automation und Detektion", "PowerShell · technische Dokumentation", 70]],
    },
    learning: {
      marker: "Learning Journey",
      heading: ["Lernen als", "nachvollziehbarer Pfad."],
      intro: "Der Pfad trennt abgeschlossene Qualifikationen, laufende Weiterbildung und eigene, dokumentierte Homelab-Übungen. Die Fallakten zeigen kontrollierte Lernpraxis, keine bezahlten Berufseinsätze.",
      openCaseFile: "Fallakte öffnen",
      items: [
        { date: "09/2023 — 01/2026", status: "Abgeschlossen", title: "Fachinformatiker für Systemintegration (IHK)", detail: "Umschulung bei cimdata Bildungsakademie GmbH in Duisburg; IHK-Abschlussprüfung im Januar 2026 erfolgreich bestanden." },
        { date: "Q1 / 2026", status: "Abgeschlossen", title: "TryHackMe Pre-SOC", detail: "Grundlagenorientiertes SOC-Training mit praktischen Security-Lab-Übungen." },
        { date: "Q1 / 2026", status: "Abgeschlossen", title: "SOC101 Course", detail: "Security-Operations-Center-Grundlagen mit Fokus auf Monitoring, Detection und Response." },
        { date: "2026 — laufend", status: "In Arbeit", title: "TryHackMe SOC Level 1", detail: "Der Lernpfad ist zu 58 % abgeschlossen (Stand Dezember 2026); Inhalte werden parallel in eigenen, kontrollierten Lab-Übungen vertieft." },
        { date: "11 / 2026 · LAB-00", status: "Baseline offen", title: "Eigene Homelab-Praxis: Fallakte 00-001 · LAB Foundation", detail: "Aufbau und lokale Prüfung der Systeme sowie erster Telemetrie. Zentrale Ereignisübertragung, Netzisolation und eine vollständige Baseline bleiben offen.", href: "/case-studies/lab-00-foundation/" },
        { date: "21.12.2026 · LAB-01", status: "In Arbeit", title: "Eigene Homelab-Praxis: Fallakte 00-002 · Network Discovery", detail: "Kontrollierte Netzwerkerkundung (ND-001 bis ND-004) und PL-001-Auswertung am 21.12.2026. Nach Sysmon-Nachinstallation ist die zentrale Telemetrie belegt; der L3-Re-Run löste 92110 mit 9 Treffern aus, FP- und Negativtest sind dokumentiert. 92110 ist nicht scan-spezifisch. Evidenzregister E-001–E-029 (Artefakte E-014–E-029 veröffentlicht).", href: "/case-studies/network-discovery/" },
        { date: "12 / 2026", status: "Geplant", title: "Eigene Homelab-Praxis: Fallakte 00-003 · Active Directory Lateral Movement", detail: "Geplante Übung zu Lateral-Movement-Signalen und Windows-Ereignissen. Noch nicht als durchgeführter Praxisfall ausgewiesen.", href: "/case-studies/ad-lateral-movement/" },
        { date: "12 / 2026", status: "Geplant", title: "Eigene Homelab-Praxis: Fallakte 00-004 · Brute Force Detection", detail: "Geplante Übung zur Erkennung wiederholter Authentifizierungsfehler über Log- und Zeitfensteranalyse.", href: "/case-studies/brute-force/" },
        { date: "01 / 2027", status: "Geplant", title: "Eigene Homelab-Praxis: Fallakte 00-005 · Suspicious PowerShell", detail: "Geplante Übung zu auffälliger PowerShell-Ausführung und Endpoint-Telemetrie.", href: "/case-studies/powershell/" },
        { date: "01 / 2027", status: "Geplant", title: "Eigene Homelab-Praxis: Fallakte 00-006 · Ransomware Behaviour", detail: "Geplante verhaltensbasierte Übung zu Datei-, Registry- und Netzwerkindikatoren.", href: "/case-studies/ransomware/" },
        { date: "01 / 2027", status: "Geplant", title: "CompTIA Network+", detail: "Prüfung für Januar 2027 vorgesehen; Vertiefung von Netzwerkanalyse, Protokollhierarchien und Troubleshooting." },
      ],
    },
    caseStudies: [
      { 

  id: "siem-implementation",
  kind: "Fallakte 00-001 · Baseline offen",
  title: "Aufbau und Grundkonfiguration der Active-Directory-Laborumgebung",
  lead: "Labor 00 dokumentiert den Neuaufbau der Active-Directory-Umgebung im November 2026. Wazuh-Agent und Sysmon wurden auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Zentrale Telemetrie und Netzisolation bleiben offen.",
  environment: [
    "Dokumentierte VMware-Adapterbezeichnungen: Custom (VMnet8), Custom (VMnet0); Zuordnung und Verbindungen offen",
    "Dokumentiertes Netz 192.168.42.0/24, Segmentierung offen",
    "DC01, 192.168.42.40, AD DS / DNS",
    "ALICE-PC, 192.168.42.31, Domänenbeitritt bestätigt",
    "BOB-PC, 192.168.42.30, Domänenbeitritt bestätigt",
    "Kali Linux, 192.168.42.100, Angriffsplattform",
    "Wazuh, 192.168.42.20, zentrale Übertragung offen",
    "Linux01, 192.168.42.213, Debian-Server",
    "FreeRADIUS, 192.168.42.131, Einbindung offen"
  ],
  scenarioTitle: "Aufbau",
  scenario: "Im November 2026 wurde die Windows-Active-Directory-Umgebung mit DC-01, Alice-PC und Bob-PC neu aufgebaut. Wazuh-Agent und Sysmon wurden auf allen drei Systemen eingerichtet und lokal getestet.",
  methodTitle: "Infrastrukturprüfung",
  method: "Die lokalen Installationen und Tests sind bestätigt. Die vollständige Ereigniskette bis zum Wazuh-Manager, Detection-Ergebnisse und Netzwerkisolation werden getrennt geprüft und bleiben bis zu gesonderten Nachweisen offen.",
  findingsTitle: "Infrastruktur eingerichtet, Baseline offen",
  findings: "Wazuh-Agent und Sysmon sind auf DC-01, Alice-PC und Bob-PC installiert, konfiguriert und lokal getestet. Zentrale Ereignisübertragung, vollständige Telemetriekette, Detection-Ergebnisse und Netzwerkisolation sind nicht belegt. Die Golden Baseline bleibt offen.",
  lessons: [
    "Eine dokumentierte Infrastruktur schafft reproduzierbare Ausgangsbedingungen.",
    "VMware-Snapshots können die Rückkehr zu definierten Systemzuständen erleichtern; vorhandene Snapshots sind noch zu prüfen.",
    "Vor jeder Fallakte Wiederherstellbarkeit und Rücksetzverfahren prüfen.",
    "Infrastruktur- und Telemetrieprüfung sind getrennte Aufgaben. Agentenverbindung, Sysmon-Funktion und zentrale Ereignisübertragung werden daher vor Fallakte 00-002 separat geprüft.",
  ],
  tools: [
    "VMware Workstation Pro",
    "Active Directory",
    "Kali Linux",
    "Wazuh",
    "Windows 10"
  ]
}
,
      { id: "network-discovery", kind: "Fallakte 00-002 \u00b7 In Arbeit", title: "Network Discovery Monitoring", lead: "Labor 01 untersucht Netzwerkerkundung als Verhalten: Port-Scans, Service-Enumeration und Netzwerkkartierung sollen zu prüfbaren Detection-Signalen werden.", environment: ["Kali Linux für kontrollierte Discovery-Simulationen", "Windows- und Linux-Endpoints", "Wazuh und Netzwerk-Telemetrie", "Wireshark für Paket- und Kontextanalyse"], scenarioTitle: "Szenario", scenario: "Der laufende Fall untersucht, wie eine kontrollierte Erkundungsphase wiederholbare Netzwerkaktivität erzeugt, die sich von normalem Betrieb abgrenzen lässt.", methodTitle: "Detection-Methode", method: "Zeitliche Häufung, Zielbreite und Port-Muster werden als Kontext für Netzwerkerkundung geprüft und mit Endpoint- oder Netzwerkdaten angereichert.", findingsTitle: "Aktueller Stand", findings: "Zweiter Lauf am 21.12.2026 abgeschlossen und per Wazuh-API verifiziert: 6 Hosts, 13 offene Ports auf DC-01, SOA-Serial 89. Im Lauf lieferten DC-01 und Alice-PC keine Sysmon-Events; nach der Nachinstallation ist die zentrale Telemetrie belegt und der L3-Re-Run löste Regel 92110 mit 9 Treffern aus. Ein einzelner WinRM-Request löst dieselbe Regel aus (FP), Verbindungen auf 445/389 nicht; 92110 ist nicht scan-spezifisch. Suricata-Default 86601 erfasste 5 L3-Service-Probe-Alerts; die PL-001-Regeln bleiben DRAFT.", lessons: ["Port-Muster und Zielbreite gemeinsam bewerten.", "Regulären Admin-Verkehr in die Baseline aufnehmen.", "Paketanalyse als Ergänzung zur Log-Telemetrie nutzen."], tools: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"] },
      { id: "ad-lateral-movement", kind: "Fallakte 00-003 \u00b7 Geplant", title: "Active Directory Lateral Movement", lead: "Labor 02 plant die Erkennung und Einordnung von Lateral-Movement-Techniken in einer Active-Directory-Umgebung mit Wazuh SIEM und Windows-Ereignisprotokollen.", environment: ["Windows Server 2019 als Domain Controller", "3× Windows-10-Clients", "Kali Linux als Angriffssystem", "Wazuh SIEM und Splunk Forwarder"], scenarioTitle: "Szenario", scenario: "Geplant ist ein kontrollierter Angriffspfad mit Pass-the-Hash und Kerberoasting als Techniken zur Privilegienausweitung und lateralen Bewegung.", methodTitle: "Detection-Methode", method: "Windows Security Event ID 4624, 4688 und 4769 sollen korreliert werden, um auffällige Netzwerk-Anmeldungen, Prozessstarts und Kerberos-TGS-Anfragen einzuordnen.", findingsTitle: "Status", findings: "Labor 02 ist für Dezember 2026 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Kerberos-TGS-Anfragen auf ungewöhnliche Verschlüsselung und Service-Accounts prüfen.", "Prozesserstellung bekannter Angriffswerkzeuge mit Kontext bewerten.", "Mehrere Event-Typen korrelieren und eine Baseline als Vergleich nutzen."], tools: ["Wazuh", "Windows Event Viewer", "Splunk", "Wireshark", "PowerShell"] },
      { id: "brute-force", kind: "Fallakte 00-004 \u00b7 Geplant", title: "Brute Force Attack Detection", lead: "Wiederholte Anmeldeversuche gegen SSH, RDP und Web-Anwendungen über Log- und Verhaltensmuster erkennen und priorisieren.", environment: ["SSH-, RDP- und Web-Authentifizierungsquellen", "Zentrale Log-Aggregation", "Wazuh für Analyse und Alerting", "Triage-Notizen für Wiederholungsfälle"], scenarioTitle: "Szenario", scenario: "Geplant ist ein kontrollierter Test, der fehlgeschlagene Anmeldungen erzeugt und von regulären Fehlerbildern abgrenzt.", methodTitle: "Detection-Methode", method: "Fehlversuche, Zeitfenster, Quell- und Zielbeziehungen sowie mögliche Erfolgsmeldungen korrelieren.", findingsTitle: "Status", findings: "Labor 03 ist für Dezember 2026 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Fehlversuche und erfolgreiche Folgelogins zusammen betrachten.", "Zeitfenster und Quellbeziehung als Priorisierung nutzen.", "Service-Accounts und administrative Prozesse als Sonderfälle dokumentieren."], tools: ["Wazuh", "SSH", "RDP", "Log Analysis"] },
      { id: "powershell", kind: "Fallakte 00-005 \u00b7 Geplant", title: "Suspicious PowerShell Activity", lead: "Verdächtige PowerShell-Ausführung mit Encoded Commands, auffälliger Modulnutzung und Prozesskontext als Endpoint-Use-Case bewerten.", environment: ["Windows-Endpoints mit PowerShell", "Windows Event Logs", "Wazuh für zentrale Telemetrie", "Kali Linux für kontrollierte Tests"], scenarioTitle: "Szenario", scenario: "PowerShell-Aktivität wird anhand von Prozesskette, Argumenten und Ausführungskontext untersucht.", methodTitle: "Detection-Methode", method: "Kodierte Argumente, ungewöhnliche Parent-Child-Beziehungen und verdächtige Module als zusammengesetzte Signale bewerten.", findingsTitle: "Status", findings: "Labor 04 ist für Januar 2027 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Encoded Commands nicht isoliert bewerten.", "Prozesskette und Ausführungskontext dokumentieren.", "Legitime Administration in die Baseline einbeziehen."], tools: ["PowerShell", "Windows Event Logs", "Wazuh", "Endpoint Detection"] },
      { id: "ransomware", kind: "Fallakte 00-006 \u00b7 Geplant", title: "Ransomware Behaviour Detection", lead: "Dateiverschlüsselung, Registry-Änderungen und ungewöhnliche Netzwerkkommunikation als verhaltensbasierte Detection-Signale prüfen.", environment: ["Windows-Endpoints", "Zentrale Log- und Endpoint-Telemetrie", "Netzwerkmonitoring", "Incident-Response-Notizen"], scenarioTitle: "Szenario", scenario: "Ein verhaltensbasierter Übungsrahmen verbindet Veränderungen auf Endpoint- und Netzwerkebene zu einer Untersuchungshypothese.", methodTitle: "Detection-Methode", method: "Dateiaktivität, Registry-Spuren, Prozesskontext und ausgehende Kommunikation auf verdächtige Kombinationen prüfen.", findingsTitle: "Status", findings: "Labor 05 ist für Januar 2027 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Datei-, Prozess- und Netzwerkspuren korrelieren.", "Triage-Schritte als Teil des Use Cases dokumentieren.", "Wiederherstellungs- und Eskalationswege früh mitdenken."], tools: ["Windows", "Network Monitoring", "Incident Response", "Behavioral Detection"] },
    ],
    writing: {
      marker: "Lab-Notizen",
      heading: ["Notizen von der", "Lab-Bank."],
      intro: "Technische Beiträge, die Experimente in wiederverwendbares Betriebswissen überführen.",
      items: [{ type: "Lab-Notiz / 01", title: "Telemetrie entwerfen, die auch morgen noch nützlich ist", description: "Ein praxisnaher Blick auf Logquellen, Signalqualität und die Gewohnheit, den Zweck eines Alerts zu dokumentieren.", readTime: "6 Min. Lesezeit" }, { type: "Detection-Brief / 02", title: "Von der ATT&CK-Technik zur testbaren Detection", description: "Ein strukturierter Ablauf, um aus einer Verhaltenshypothese eine wiederholbare Homelab-Übung zu machen.", readTime: "8 Min. Lesezeit" }, { type: "Build-Log / 03", title: "Kleine SOC-Labs brauchen klare Grenzen", description: "Notizen zu Segmentierung, Verantwortlichkeiten und einer Infrastruktur, die sich einfacher untersuchen lässt.", readTime: "5 Min. Lesezeit" }],
    },
    contact: {
      eyebrow: "OFFEN FÜR TECHNISCHE GESPRÄCHE",
      heading: ["Systeme sichtbar", "sicherer machen?"],
      body: "Ich freue mich über Gespräche zu Systemintegration, Security Operations und Junior-SOC-Analyst-Rollen. Alternativ kannst du die Case Studies auf GitHub ansehen oder den Lebenslauf als PDF speichern.",
      github: "GitHub-Profil", linkedin: "LinkedIn-Profil", cv: "Lebenslauf als PDF speichern", formTitle: "KONTAKT / NEUE NACHRICHT", name: "Name", email: "E-Mail", message: "Nachricht", namePlaceholder: "Dein Name", emailPlaceholder: "du@unternehmen.de", messagePlaceholder: "Was möchtest du besprechen?", submit: "Nachricht senden", sending: "Wird gesendet …", sent: "Danke. Deine Nachricht wurde erfolgreich versendet.", failed: "Der Versand konnte nicht abgeschlossen werden. Bitte versuche es erneut oder nutze LinkedIn.", setup: "Formspree ist noch nicht verbunden. Trage die Form-ID in client/src/config/siteConfig.ts ein.", privacy: "Mit dem Absenden werden die Formulardaten über Formspree verarbeitet.", mailSubjectPrefix: "Portfolio-Anfrage von", mailBodyName: "Name", mailBodyEmail: "E-Mail", location: "Deutschland · NRW · Metropol Ruhr-Region",
    },
    footer: { trace: "Signal Trace / SOC Portfolio", back: "Nach oben" },
    terminal: {
      title: "SOC://OPERATOR-SHELL", interactive: "INTERAKTIV", prompt: "marco@soc-lab:~$", placeholder: "Versuche: about", available: "Befehle", soundOn: "Sound an", soundOff: "Sound aus", greeting: ["[system] SOC-Lab-Operator verbunden.", "Tippe `about`, `stack`, `projects`, `contact`, `help` oder `clear`."], unknown: "Befehl nicht gefunden. Tippe `help`, um alle Befehle zu sehen.",
      commands: { about: ["Marco Lütkemüller // Angehender SOC Analyst.", "Basis: Systemintegration, Netzwerke, Windows und Active Directory."], stack: ["Kali Linux · Wazuh · Metasploitable 2/3 · VMware · Windows 10/11", "Status: lab://active"], projects: ["Fallakten: 01 in Arbeit · 02/03 Dezember 2026 · 04/05 Januar 2027."], contact: ["GitHub, LinkedIn oder Kontaktbereich öffnen für technische Gespräche."], help: ["about — kurze Vorstellung", "stack — Homelab-Stack", "projects — Case Studies", "contact — Kontaktweg", "clear — Terminal leeren"] },
    },
  },
  en: {
    languageName: "English",
    languageSwitchLabel: "Select language",
    metaTitle: "Marco Lütkemüller | SOC Analyst Portfolio",
    metaDescription: "Portfolio of Marco Lütkemüller: systems integration, SIEM homelab, detection case studies, and security operations.",
    navigation: { projects: "Case Files", profile: "Profile", homelab: "Homelab", tools: "Tools", cv: "CV", skills: "Skills", learning: "Learning", contact: "Contact", github: "GitHub" },
    brandBackToTop: "Marco Lütkemüller — back to top", menuOpen: "Open navigation", menuClose: "Close navigation",
    hero: { eyebrow: "ASPIRING SOC ANALYST / SYSTEMS INTEGRATION SPECIALIST", titleLines: ["Build.", "Detect.", "Document."], intro: "Marco Lütkemüller connects systems integration, network administration, and hands-on detection experiments into traceable security operations use cases.", inspect: "Inspect case studies", github: "View GitHub", imageLabel: "Abstract SOC homelab workbench", stackLabel: "Homelab stack", telemetry: { title: "HOMELAB / SCOPE", source: "TELEMETRY", sourceValue: "Windows event logs", siem: "ANALYSIS", siemValue: "Wazuh SIEM", lab: "LAB", labValue: "VMware · network boundaries under review", mode: "MODE", modeValue: "controlled tests" }, dossier: { fileNo: "CASE FILE // SOC-PORTFOLIO-2026", stamp: "CLASSIFIED", stampSub: "FOR REVIEW ONLY // EVIDENCE OPEN", subject: "SUBJECT", subjectValue: "Marco Lütkemüller — SOC Analyst (entry-level)", role: "ROLE", roleValue: "Defender // purple-team homelab", lab: "LAB", labValue: "LAB-00 // 192.168.42.0/24", status: "STATUS", statusValue: "6 case files · 2 open · 4 planned" } }, topology: { marker: "Lab environment", heading: ["The stage,", "before the files speak."], intro: "LAB-00 is the controlled environment every case file draws its telemetry from — DC, endpoints, and the central Wazuh manager.", placeholder: "TOPOLOGY — PLACEHOLDER", caption: "Diagram follows with the evidence from Case File 00-001 (§6). Nodes and addresses are already documented; the drawing is not.", openCase: "Open Case File 00-001", nodes: [["DC01", "AD DS / DNS", "192.168.42.40"], ["WAZUH", "SIEM · manager", "192.168.42.20"], ["ALICE-PC", "Windows 10 · domain", "192.168.42.31"], ["BOB-PC", "Windows 10 · domain", "192.168.42.30"], ["KALI", "attack platform", "192.168.42.100"], ["LINUX01", "Debian server", "192.168.42.213"]] }, tools: { marker: "Tool list", heading: ["Terminal output,", "not skill bars."], intro: "What actually runs in the lab — read as output, not claimed as a percentage.", prompt: "$ cat tools.txt", ok: "[OK]", planned: "[PLANNED]" }, closing: { eyebrow: "CLOSE / CONTINUE THE FILE", heading: ["All case files,", "one document."], body: "The full investigation — timelines, evidence registers, and verdicts of Case Files 00-001 to 00-006 — as a single PDF file.", cta: "Download the full case file PDF", pending: "PDF forthcoming — placeholder, no file linked yet.", cvPrint: "Print CV" },
    stack: sharedStack,
    profile: { marker: "About Me", statement: "My path into security operations builds on professional IT-infrastructure experience, focused SOC training, and documented hands-on homelab practice.", body: "I completed the IHK qualification as a Systems Integration Specialist in 2026, following an internship at SOXSIS and infrastructure work at Menerga. I am extending that foundation through completed SOC fundamentals training, the ongoing TryHackMe SOC Level 1 path, and clearly scoped exercises in my own security lab.", facts: [["PROFILE", "Aspiring SOC Analyst"], ["FOUNDATION", "Systems & Networks"], ["METHOD", "Build / Observe / Iterate"]], capabilities: ["TCP/IP · VLAN · DNS · DHCP · NAT", "Active Directory · GPO · role models", "Routers · switches · firewalls · VPN", "VMware · security labs · vulnerability scanning", "Second-level support · documentation · operations"] },
    motivation: {
      marker: "Motivation",
      statement: "SOC Analyst (entry-level) — I run a purple-team homelab, replay attacks in a controlled way, and evaluate the telemetry as the defender.",
      body: "Every exercise is documented as a forensic case file: timeline, evidence register, and a closing verdict/lessons learned — traceable, not anecdotal.",
      points: ["SOC Analyst · entry-level", "Purple-team homelab for realistic simulation", "Forensic case files with a full evidence trail"],
      topologyLabel: "View the LAB-00 environment & monitoring chain",
      topologyHref: "/case-studies/lab-00-foundation/#2-umgebung--technische-baseline",
      casesCta: "Inspect the case files",
    },
    cv: {
      eyebrow: "PROFESSIONAL PROFILE",
      heading: ["Systems integration meets", "security operations."],
      intro: "Systems Integration Specialist with an IHK qualification completed in January 2026, an in-company internship at SOXSIS, and several years of electronics and IT-infrastructure work at Menerga. My focus includes networking, Windows and Active Directory, Microsoft 365 / hybrid topics, and VMware. I am building toward a junior SOC / Blue Team role through completed SOC fundamentals training, the TryHackMe SOC Level 1 path (58% complete), and clearly documented exercises in my own homelab.",
      experienceTitle: "Professional experience",
      experience: [
        { period: "09/2024 — 04/2025", title: "In-company internship (IT and network administration)", organization: "SOXSIS GmbH · as part of retraining", location: "Moers", points: ["Configured and monitored routers, switches, firewalls, and VPN connections to support availability and data security.", "Supported Windows Server environments, Active Directory, and Group Policy in virtualised VMware environments.", "Assisted with role-based access control (RBAC), first-/second-level support, and technical system documentation."] },
        { period: "08/2018 — 03/2023", title: "Electronics Technician / IT Infrastructure", organization: "Menerga GmbH · HVAC technology", location: "Mülheim an der Ruhr", points: ["Installed structured copper and fibre-optic network cabling and maintained technical documentation.", "Installed, maintained, and tested UPS systems; diagnosed hardware and faults in data-centre and office infrastructure."] },
      ],
      skillsTitle: "Core competencies",
      skills: [
        { title: "Security Operations", detail: "Wazuh SIEM · log analysis · Windows event logs · detection engineering · triage · incident-response workflows" },
        { title: "Networks & Security", detail: "TCP/IP · routing & switching · VLAN · subnetting · DNS · DHCP · NAT · firewalls · IPsec / SSL VPN · packet analysis" },
        { title: "Microsoft, Cloud & Virtualisation", detail: "Microsoft 365 · Exchange Online · Entra ID · M365 / hybrid migrations · tenant administration · Windows Server · Active Directory · Group Policy · Hyper-V (Core) · VMware" },
        { title: "Homelab & Automation", detail: "Kali Linux · Metasploitable 2/3 · vulnerability scanning · PowerShell · technical documentation" },
        { title: "Infrastructure & Operations", detail: "UPS systems · structured copper / fibre network cabling · network documentation · hardware and fault diagnosis" },
      ],
      projectsTitle: "Security projects",
      projects: [
        { title: "Case File 00-001 · LAB Foundation (own homelab)", detail: "Built and locally checked the lab infrastructure and initial telemetry. Central event forwarding, network isolation, and the full baseline are explicitly marked as open." },
        { title: "Case File 00-002 · Network Discovery (L3 re-run verified, 92110 hit)", detail: "Controlled network discovery (ND-001 to ND-004) and PL-001 evaluation on 21 Dec 2026. After Sysmon reinstallation, central telemetry is confirmed on DC-01 and Alice-PC; the L3 re-run triggered rule 92110 with 9 hits, and FP and negative tests are documented. 92110 is not scan-specific; the PL-001 draft rules remain DRAFT." },
        { title: "Case Files 00-003 to 00-006 · planned detection roadmap", detail: "Lateral movement, brute force, PowerShell, and ransomware are planned homelab exercises, not completed professional engagements." },
      ],
      educationTitle: "Education & development",
      education: [
        { period: "2023 — 2026", title: "Systems Integration Specialist", organization: "Retraining · cimdata Bildungsakademie GmbH, Duisburg", detail: "Successfully passed the IHK final examination in January 2026." },
        { period: "2000 — 2003", title: "Electrical Installer", organization: "Apprenticeship · Elektro Kalitzky", detail: "IHK final examination in June 2003." },
        { period: "Q1 / 2026", title: "TryHackMe Pre-SOC & SOC101", organization: "Completed training", detail: "Foundational SOC training with practical security lab exercises." },
        { period: "2026 — ongoing", title: "TryHackMe SOC Level 1", organization: "Professional development · in progress", detail: "The path is 58% complete as of December 2026." },
        { period: "01 / 2027", title: "CompTIA Network+", organization: "Professional development · in-person exam scheduled", detail: "Preparing in network analysis, protocol hierarchies, and troubleshooting." },
      ],
      download: "Save CV as PDF",
    },
    projects: {
      marker: "Security Lab Case Files", heading: ["Infrastructure as", "evidence."], intro: "Forensic case files, not a project list: each file carries a timeline (LAB/ND phases), an evidence register (§6), and a closing verdict — starting with the lab build.", casesLabel: "Case files / status", walkthrough: "Open case file", repository: "Repository", dossier: { timeline: "Timeline", evidence: "Evidence register", verdict: "Verdict / conclusion", chapters: "Chapters" },
      platform: {
        title: "CASE FILE 00-001: LAB Foundation",
        summary: "Documents the creation and initial technical validation of the security lab: its virtualized environment, systems, and first telemetry components, with open checks clearly identified.",
        tags: ["Security Lab", "Virtualization", "Wazuh", "Sysmon", "Network Foundation"],
        state: "Infrastructure ready / baseline open",
        timeline: "LAB-001 domain check → LAB-002 Wazuh agent → LAB-003 Sysmon",
        verdict: "Lab stands; monitoring chain not yet fully evidenced",
        evidenceCount: "E-001–E-008",
      },
      cases: [
        { id: "network-discovery", title: "Network Discovery Monitoring", summary: "The baseline documents four discovery techniques and four detection gaps. PL-001 adds the Purple Loop: Attack → Detect → Gap → Rule → Re-run → Proof.", tags: ["Kali Linux", "Wazuh", "Wireshark", "Purple Loop"], state: "L3 re-run verified (92110 hit, 9 hits) / FP and negative tests documented / PL-001 rules remain DRAFT", date: "21 Dec 2026", timeline: "ND-001–ND-004 baseline → PL-001 run (L1/L2/L4 miss, L3 deviation) → sensor 86601 → Sysmon reinstalled → L3 re-run 92110 hit (9×) → FP and negative tests", verdict: "Second run on 21 Dec 2026: L1/L2/L4 verified as miss; L3 was not reproduced due to missing DC-01 Sysmon telemetry. After Sysmon reinstallation, central telemetry is confirmed (E-026) and the L3 re-run triggered 92110 with 9 hits (E-027). A single WinRM request also triggers 92110 (E-028, FP); connections to 445/389 do not (E-029). 92110 is not scan-specific; the PL-001 rules remain DRAFT.", evidenceCount: "E-001–E-029" },
        { id: "ad-lateral-movement", title: "Active Directory Lateral Movement", summary: "Detect and classify lateral movement techniques in an Active Directory environment using Wazuh and Windows event logs.", tags: ["Wazuh", "Active Directory", "Event ID 4624", "Event ID 4688", "Event ID 4769"], state: "Planned", date: "December 2026", timeline: "Timeline follows after execution", verdict: "Pending", evidenceCount: "—" },
        { id: "brute-force", title: "Brute Force Attack Detection", summary: "Detect repeated authentication attempts against SSH, RDP, and web applications through log and behavioral patterns.", tags: ["SSH", "RDP", "Log Analysis", "Triage"], state: "Planned", date: "December 2026", timeline: "Timeline follows after execution", verdict: "Pending", evidenceCount: "—" },
        { id: "powershell", title: "Suspicious PowerShell Activity", summary: "Capture suspicious PowerShell execution, encoded commands, and unusual module use as an endpoint detection use case.", tags: ["PowerShell", "Windows Event Logs", "Endpoint Detection", "Wazuh"], state: "Planned", date: "January 2027", timeline: "Timeline follows after execution", verdict: "Pending", evidenceCount: "—" },
        { id: "ransomware", title: "Ransomware Behaviour Detection", summary: "Assess file encryption, registry modification, and unusual network communication as behavioral detection signals.", tags: ["Behavioral Detection", "Windows", "Network Monitoring", "Incident Response"], state: "Planned", date: "January 2027", timeline: "Timeline follows after execution", verdict: "Pending", evidenceCount: "—" },
      ],
    },
    skills: { marker: "Capability map", heading: ["Operational foundation,", "made visible."], intro: "Capabilities from professional practice, systems integration, and active security learning.", note: "Indicators reflect the current portfolio focus. Their value is in resilient environments, clear documentation, and repeatable operating workflows — not isolated tool names.", status: "ACTIVE STATUS", active: "Practice & build", items: [["Security Operations", "SIEM · log analysis · detection · triage", 52], ["Windows & Active Directory", "GPO · roles · endpoint visibility", 72], ["Networks & Firewall", "VLAN · VPN · DNS · packet analysis", 70], ["Virtualisation", "VMware · lab architecture · servers", 80], ["Linux & Security Labs", "Kali · Wazuh · vulnerability scanning", 65], ["Automation & Detection", "PowerShell · technical documentation", 70]] },
    learning: {
      marker: "Learning Journey",
      heading: ["Learning as a", "traceable path."],
      intro: "This path separates completed qualifications, ongoing training, and documented exercises in my own homelab. The case files show controlled learning practice, not paid professional engagements.",
      openCaseFile: "Open case file",
      items: [
        { date: "09/2023 — 01/2026", status: "Completed", title: "Systems Integration Specialist (IHK)", detail: "Retraining at cimdata Bildungsakademie GmbH in Duisburg; passed the IHK final examination in January 2026." },
        { date: "Q1 / 2026", status: "Completed", title: "TryHackMe Pre-SOC", detail: "Foundational SOC training with practical security lab exercises." },
        { date: "Q1 / 2026", status: "Completed", title: "SOC101 Course", detail: "Security operations centre fundamentals focused on monitoring, detection, and response." },
        { date: "2026 — ongoing", status: "In progress", title: "TryHackMe SOC Level 1", detail: "The path is 58% complete as of December 2026; learning continues alongside controlled lab exercises." },
        { date: "11 / 2026 · LAB-00", status: "Baseline open", title: "Own homelab practice: Case File 00-001 · LAB Foundation", detail: "Built and locally checked the systems and initial telemetry. Central event forwarding, network isolation, and a complete baseline remain open.", href: "/case-studies/lab-00-foundation/" },
        { date: "21 Dec 2026 · LAB-01", status: "In progress", title: "Own homelab practice: Case File 00-002 · Network Discovery", detail: "Controlled network discovery (ND-001 to ND-004) and PL-001 evaluation on 21 Dec 2026. After Sysmon reinstallation, central telemetry is confirmed; the L3 re-run triggered 92110 with 9 hits, and FP and negative tests are documented. 92110 is not scan-specific. Evidence register E-001–E-029 (artifacts E-014–E-029 published).", href: "/case-studies/network-discovery/" },
        { date: "12 / 2026", status: "Planned", title: "Own homelab practice: Case File 00-003 · Active Directory Lateral Movement", detail: "Planned exercise in lateral-movement signals and Windows events; not yet presented as a completed practice case.", href: "/case-studies/ad-lateral-movement/" },
        { date: "12 / 2026", status: "Planned", title: "Own homelab practice: Case File 00-004 · Brute Force Detection", detail: "Planned exercise in detecting repeated authentication failures through log and time-window analysis.", href: "/case-studies/brute-force/" },
        { date: "01 / 2027", status: "Planned", title: "Own homelab practice: Case File 00-005 · Suspicious PowerShell", detail: "Planned exercise in suspicious PowerShell execution and endpoint telemetry.", href: "/case-studies/powershell/" },
        { date: "01 / 2027", status: "Planned", title: "Own homelab practice: Case File 00-006 · Ransomware Behaviour", detail: "Planned behavioural exercise in file, registry, and network indicators.", href: "/case-studies/ransomware/" },
        { date: "01 / 2027", status: "Planned", title: "CompTIA Network+", detail: "Exam planned for January 2027; further study in network analysis, protocol hierarchies, and troubleshooting." },
      ],
    },
    caseStudies: [
{
  id: "siem-implementation",
  kind: "Case File 00-001 · Baseline open",
  title: "Build and initial configuration of the Active Directory lab environment",

  lead:
    "LAB-00 documents the November 2026 rebuild of the Windows Active Directory environment. Wazuh Agent and Sysmon were installed, configured and locally tested on DC-01, Alice-PC and Bob-PC. Central telemetry and network isolation remain open.",

  environment: [
    "Documented VMware adapter labels: Custom (VMnet8), Custom (VMnet0); VM assignment and connections remain open",
    "Documented network 192.168.42.0/24, segmentation open",
    "DC01, 192.168.42.40, AD DS / DNS",
    "ALICE-PC, 192.168.42.31, domain join confirmed",
    "BOB-PC, 192.168.42.30, domain join confirmed",
    "Kali Linux, 192.168.42.100, attack platform",
    "Wazuh, 192.168.42.20, central delivery open",
    "Linux01, 192.168.42.213, Debian server",
    "FreeRADIUS, 192.168.42.131, integration open",
  ],

  scenarioTitle: "Lab Foundation",
  scenario:
    "The Windows Active Directory environment was rebuilt in November 2026 with DC-01, Alice-PC and Bob-PC. Wazuh Agent and Sysmon were set up and locally tested on all three systems.",

  methodTitle: "Infrastructure Validation",
  method:
    "Local installation and testing are confirmed. The full event path to the Wazuh manager, detection results and network isolation are assessed separately and remain open pending specific evidence.",

  findingsTitle: "Infrastructure ready, baseline open",
  findings:
    "Wazuh Agent and Sysmon are installed, configured and locally tested on DC-01, Alice-PC and Bob-PC. Central event delivery, the complete telemetry chain, detection results and network isolation are not evidenced. The Golden Baseline remains open.",

  lessons: [
    "Documented infrastructure provides reproducible starting conditions.",
    "VMware snapshots can help restore defined system states; existing snapshots still need verification.",
    "Verify the restore point and rollback procedure before each case file.",
    "Infrastructure validation and security telemetry validation are separate tasks. Agent connectivity, Sysmon functionality and event delivery to Wazuh are therefore addressed as preflight checks in Lab 01.",
  ],

  tools: [
    "VMware Workstation Pro",
    "Active Directory",
    "Kali Linux",
    "Wazuh",
    "Windows 10",
  ],
},
      { id: "network-discovery", kind: "Case File 00-002 \u00b7 In progress", title: "Network Discovery Monitoring", lead: "Capture network discovery as behavior: port scanning, service enumeration, and network mapping become testable detection signals.", environment: ["Kali Linux for controlled discovery simulations", "Windows and Linux endpoints", "Wazuh and network telemetry", "Wireshark for packet and context analysis"], scenarioTitle: "Scenario", scenario: "A controlled discovery phase creates repeatable network activity that can be distinguished from normal operations.", methodTitle: "Detection method", method: "Assess timing, target breadth, and port patterns as discovery context, then enrich them with endpoint or network data.", findingsTitle: "Current status", findings: "Second run on 21 Dec 2026 completed and verified via Wazuh API: 6 hosts, 13 open ports on DC-01, SOA serial 89. During the run, DC-01 and Alice-PC delivered no Sysmon events; after reinstallation, central telemetry is confirmed and the L3 re-run triggered rule 92110 with 9 hits. A single WinRM request also triggers the rule (FP), connections to 445/389 do not; 92110 is not scan-specific. Suricata default 86601 captured 5 L3 service-probe alerts; the PL-001 rules remain DRAFT.", lessons: ["Evaluate port patterns and target breadth together.", "Include legitimate administrative traffic in the baseline.", "Use packet analysis to enrich log telemetry."], tools: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"] },
      { id: "ad-lateral-movement", kind: "Case File 00-003 \u00b7 Planned", title: "Active Directory Lateral Movement", lead: "Detect and classify lateral movement techniques in an Active Directory environment using Wazuh SIEM and Windows event logs.", environment: ["Windows Server 2019 domain controller", "3× Windows 10 clients", "Kali Linux attack system", "Wazuh SIEM and Splunk Forwarder"], scenarioTitle: "Scenario", scenario: "A controlled attack path examines Pass-the-Hash and Kerberoasting as techniques for privilege escalation and lateral movement.", methodTitle: "Detection method", method: "Correlate Windows Security Event ID 4624, 4688, and 4769 to classify unusual network logons, process creation, and Kerberos TGS requests.", findingsTitle: "Status", findings: "Lab 02 is scheduled for December 2026. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Review Kerberos TGS requests for unusual encryption and service accounts.", "Evaluate process creation by known attack tools with context.", "Correlate multiple event types and use a baseline for comparison."], tools: ["Wazuh", "Windows Event Viewer", "Splunk", "Wireshark", "PowerShell"] },
      { id: "brute-force", kind: "Case File 00-004 \u00b7 Planned", title: "Brute Force Attack Detection", lead: "Detect repeated authentication attempts against SSH, RDP, and web applications through log and behavioral patterns.", environment: ["SSH, RDP, and web authentication sources", "Central log aggregation", "Wazuh for analysis and alerting", "Triage notes for recurring cases"], scenarioTitle: "Scenario", scenario: "The planned controlled test will generate failed logons and distinguish them from routine error patterns.", methodTitle: "Detection method", method: "Correlate failed attempts, time windows, source-target relationships, and possible subsequent successes.", findingsTitle: "Status", findings: "Labor 03 is scheduled for December 2026. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Consider failed attempts and later successful logons together.", "Use time windows and source relationships for prioritisation.", "Document service accounts and admin processes as exceptions."], tools: ["Wazuh", "SSH", "RDP", "Log Analysis"] },
      { id: "powershell", kind: "Case File 00-005 \u00b7 Planned", title: "Suspicious PowerShell Activity", lead: "Evaluate suspicious PowerShell execution, encoded commands, and unusual module use as an endpoint detection use case.", environment: ["Windows endpoints with PowerShell", "Windows event logs", "Wazuh for centralized telemetry", "Kali Linux for controlled testing"], scenarioTitle: "Scenario", scenario: "PowerShell activity is assessed through its process chain, arguments, and execution context.", methodTitle: "Detection method", method: "Assess encoded arguments, unusual parent-child relationships, and suspicious modules as combined signals.", findingsTitle: "Status", findings: "Labor 04 is scheduled for January 2027. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Do not evaluate encoded commands in isolation.", "Document the process chain and execution context.", "Include legitimate administration in the baseline."], tools: ["PowerShell", "Windows Event Logs", "Wazuh", "Endpoint Detection"] },
      { id: "ransomware", kind: "Case File 00-006 \u00b7 Planned", title: "Ransomware Behaviour Detection", lead: "Assess file encryption, registry modification, and unusual network communication as behavioral detection signals.", environment: ["Windows endpoints", "Central log and endpoint telemetry", "Network monitoring", "Incident-response notes"], scenarioTitle: "Scenario", scenario: "A behavioral practice framework connects changes at endpoint and network level into an investigation hypothesis.", methodTitle: "Detection method", method: "Assess file activity, registry traces, process context, and outbound communication for suspicious combinations.", findingsTitle: "Status", findings: "Labor 05 is scheduled for January 2027. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Correlate file, process, and network traces.", "Document triage steps as part of the use case.", "Account for recovery and escalation paths early."], tools: ["Windows", "Network Monitoring", "Incident Response", "Behavioral Detection"] },
    ],
    writing: { marker: "Lab Notes", heading: ["Notes from the", "lab bench."], intro: "Technical writing that turns experiments into reusable operating knowledge.", items: [{ type: "Lab note / 01", title: "Designing telemetry that stays useful after day one", description: "A practical view of log sources, signal quality, and documenting why an alert exists.", readTime: "6 min read" }, { type: "Detection brief / 02", title: "From ATT&CK technique to a testable detection", description: "A structured flow for turning a behavioral hypothesis into a repeatable homelab exercise.", readTime: "8 min read" }, { type: "Build log / 03", title: "Small SOC labs need intentional boundaries", description: "Notes on segmentation, service ownership, and infrastructure that is easier to investigate.", readTime: "5 min read" }] },
    contact: { eyebrow: "OPEN TO TECHNICAL CONVERSATIONS", heading: ["Make systems", "more visible?"], body: "I welcome conversations about systems integration, security operations, and junior SOC analyst roles. You can also inspect the case studies on GitHub or save my CV as a PDF.", github: "GitHub profile", linkedin: "LinkedIn profile", cv: "Save CV as PDF", formTitle: "CONTACT / NEW MESSAGE", name: "Name", email: "Email", message: "Message", namePlaceholder: "Your name", emailPlaceholder: "you@company.com", messagePlaceholder: "What would you like to discuss?", submit: "Send message", sending: "Sending …", sent: "Thank you. Your message was sent successfully.", failed: "Your message could not be sent. Please try again or use LinkedIn.", setup: "Formspree is not connected yet. Add the form ID in client/src/config/siteConfig.ts.", privacy: "By submitting, your form data is processed through Formspree.", mailSubjectPrefix: "Portfolio enquiry from", mailBodyName: "Name", mailBodyEmail: "Email", location: "Germany · NRW · Ruhr metropolitan region" },
    footer: { trace: "Signal Trace / SOC Portfolio", back: "Back to top" },
    terminal: { title: "SOC://OPERATOR-SHELL", interactive: "INTERACTIVE", prompt: "marco@soc-lab:~$", placeholder: "Try: about", available: "Commands", soundOn: "Sound on", soundOff: "Sound off", greeting: ["[system] SOC-lab operator connected.", "Type `about`, `stack`, `projects`, `contact`, `help`, or `clear`."], unknown: "Command not found. Type `help` to list available commands.", commands: { about: ["Marco Lütkemüller // Aspiring SOC Analyst.", "Foundation: systems integration, networks, Windows, and Active Directory."], stack: ["Kali Linux · Wazuh · Metasploitable 2/3 · VMware · Windows 10/11", "Status: lab://active"], projects: ["Case files: 01 in progress; 02-03 December 2026; 04-05 January 2027."], contact: ["Open GitHub, LinkedIn, or the contact section for technical conversations."], help: ["about — introduction", "stack — homelab stack", "projects — case studies", "contact — contact route", "clear — clear terminal"] } },
  },
} as const;
