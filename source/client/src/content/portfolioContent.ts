/**
 * CONTENT EDITING GUIDE
 * ---------------------
 * Open this file in Visual Studio Code to change all visible portfolio content.
 * Edit `de` for German and `en` for English. Keep the object keys unchanged.
 * Project cards use `projects.platform` and `projects.cases`; their documentation
 * appears under `caseStudies` and is linked with static-safe #case-... anchors.
 */

export type Language = "de" | "en";

const sharedStack = ["Kali Linux", "Wazuh", "Metasploitable 2", "Metasploitable 3", "VMware", "Windows 10 / 11"];

export const portfolioContent = {
  de: {
    languageName: "Deutsch",
    languageSwitchLabel: "Sprache auswählen",
    navigation: { projects: "Projekte", profile: "Profil", cv: "Lebenslauf", skills: "Skills", learning: "Lernweg", contact: "Kontakt", github: "GitHub" },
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
      telemetry: { title: "HOMELAB / SCOPE", source: "TELEMETRIE", sourceValue: "Windows Event Logs", siem: "ANALYSE", siemValue: "Wazuh SIEM", lab: "LAB", labValue: "VMware · isoliert", mode: "MODUS", modeValue: "kontrollierte Tests" },
    },
    stack: sharedStack,
    profile: {
      marker: "About Me",
      statement: "Infrastruktur wird zur Detection-Grundlage, wenn Identitäten, Endpoints und Netzwerkverkehr gemeinsam lesbar werden.",
      body: "Ich bin Fachinformatiker für Systemintegration mit praktischer Erfahrung in Routing, Switching, Firewall- und VPN-Betrieb, Windows- und Active-Directory-Administration sowie VMware-Virtualisierung. Mein Schwerpunkt verschiebt diese Basis gezielt in Richtung Blue Team: Log-Analyse, Detection Engineering und Incident-Response-Workflows.",
      facts: [["PROFIL", "Angehender SOC Analyst"], ["BASIS", "Systemintegration & Netzwerke"], ["METHODE", "Aufbauen / Beobachten / Iterieren"]],
      capabilities: ["TCP/IP · VLAN · DNS · DHCP · NAT", "Active Directory · GPO · Rollenmodelle", "Router · Switches · Firewalls · VPN", "VMware · Security Labs · Vulnerability Scanning", "2nd-Level-Support · Dokumentation · Betrieb"],
    },
    cv: {
      eyebrow: "BERUFLICHES PROFIL",
      heading: ["Systemintegration trifft", "Security Operations."],
      intro: "Zielorientierter Fachinformatiker für Systemintegration mit starkem Fundament in Elektro- und Netzwerkinfrastruktur. Mit IHK-Abschluss (01/2026) und Praxis in M365-/Hybrid-Migrationen sowie IT-Security (SIEM-/SOC-Homelabs) liegt mein Fokus auf Systemadministration, Netzwerktechnik und industrieller IT im Ruhrgebiet.",
      experienceTitle: "Berufserfahrung",
      experience: [
        { period: "2024 — 2025", title: "Netzwerk- & Systemadministrator / IT-Spezialist", organization: "SOXSIS GmbH · IT-Dienstleister", location: "Moers", points: ["Konfiguration und Überwachung von Enterprise-Routern, Switches, Firewalls und VPN-Verbindungen zur Sicherung von Verfügbarkeit und Datensicherheit.", "Administration von Windows-Serverlandschaften, Active Directory und Gruppenrichtlinien in virtualisierten VMware-Umgebungen.", "Umsetzung rollenbasierter Zugriffsmodelle (RBAC), 1st-/2nd-Level-Support und technische Systemdokumentation."] },
        { period: "2018 — 2023", title: "Elektroniker / IT-Infrastruktur-Experte", organization: "Menerga GmbH · Klimatechnik", location: "Mülheim an der Ruhr", points: ["Strukturierte Netzwerkverkabelung mit Kupfer und LWL sowie Pflege technischer Dokumentation.", "USV-Systeme installieren, warten und prüfen; Hardware und Fehler in Rechenzentren und Büroinfrastrukturen diagnostizieren."] },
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
        { title: "SIEM-Implementierung · SOC-Homelab", detail: "Virtualisierte Lernumgebung für zentrale Telemetrie, kontrollierte Use Cases und strukturierte Triage-Dokumentation." },
        { title: "Active Directory Lateral Movement Detection", detail: "Room 02 ist für Dezember 2026 geplant. Pass-the-Hash und Kerberoasting sollen anhand der Windows Event-IDs 4624, 4688 und 4769 untersucht werden." },
        { title: "Detection Case Roadmap", detail: "Room 01 zu Network Discovery ist aktuell in Arbeit. Room 02 und 03 sind für Dezember 2026 geplant; Room 04 und 05 für Januar 2027." },
      ],
      educationTitle: "Ausbildung & Weiterbildung",
      education: [
        { period: "2023 — 2026", title: "Fachinformatiker für Systemintegration", organization: "Umschulung · cimdata Bildungsakademie GmbH, Duisburg", detail: "IHK-Abschlussprüfung im Januar 2026 erfolgreich bestanden." },
        { period: "2000 — 2003", title: "Elektroinstallateur", organization: "Ausbildung · Elektro Kalitzky", detail: "IHK-Abschlussprüfung im Juni 2003." },
        { period: "Q1 / 2026", title: "TryHackMe Pre-SOC & SOC101", organization: "Abgeschlossene Trainings", detail: "Grundlagen- und SOC-Training mit praktischen Security-Lab-Übungen." },
        { period: "01 / 2027", title: "CompTIA Network+", organization: "Weiterbildung · Präsenzprüfung geplant", detail: "Vorbereitung auf Netzwerkanalyse, Protokollhierarchien und Troubleshooting." },
      ],
      download: "CV als PDF speichern",
    },
    projects: {
      marker: "Purple Team Rooms",
      heading: ["Infrastruktur als", "Beweisgrundlage."],
      intro: "Room 00 bildet die bestätigte Lab-Basis. Room 01 ist aktuell in Arbeit; die weiteren Rooms sind für Dezember 2026 und Januar 2027 eingeplant.",
      platformLabel: "Plattform / Homelab",
      casesLabel: "Room-Übersicht · Status",
      walkthrough: "Case Study öffnen",
      repository: "Repository",
      
platform: {
  title: "Room 00 · Aufbau des Purple-Team-Labors",
  summary: "Aufbau einer isolierten Active-Directory-Laborumgebung mit wiederherstellbarer VMware-Baseline, zwei Domänen-Clients, Kali-Angriffsplattform und zentralem Wazuh-Monitoring.",
  tags: [
    "Room 00",
    "Active Directory",
    "Wazuh",
    "Kali Linux",
    "VMware",
    "RedTeamLab"
  ],
  state: "Abgeschlossen",
  target: "#case-siem-implementation"
},

      cases: [
        { id: "network-discovery", title: "Network Discovery Monitoring", summary: "Netzwerkerkundung, Port-Scans und Service-Enumeration als beobachtbares Verhalten modellieren und mit Detection-Logik verknüpfen.", tags: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"], state: "In Arbeit", date: "Aktueller Fall" },
        { id: "ad-lateral-movement", title: "Active Directory Lateral Movement", summary: "Lateral-Movement-Techniken in einer Active-Directory-Umgebung mit Wazuh und Windows-Ereignisprotokollen erkennen und einordnen.", tags: ["Wazuh", "Active Directory", "Event ID 4624", "Event ID 4688", "Event ID 4769"], state: "Geplant", date: "Dezember 2026" },
        { id: "brute-force", title: "Brute Force Attack Detection", summary: "Wiederholte Authentifizierungsversuche gegen SSH, RDP und Web-Anwendungen über Log- und Verhaltensmuster erkennen.", tags: ["SSH", "RDP", "Log Analysis", "Triage"], state: "Geplant", date: "Dezember 2026" },
        { id: "powershell", title: "Suspicious PowerShell Activity", summary: "Verdächtige PowerShell-Ausführung, Encoded Commands und auffällige Modulnutzung als Endpoint-Detection-Use-Case erfassen.", tags: ["PowerShell", "Windows Event Logs", "Endpoint Detection", "Wazuh"], state: "Geplant", date: "Januar 2027" },
        { id: "ransomware", title: "Ransomware Behaviour Detection", summary: "Dateiverschlüsselung, Registry-Änderungen und ungewöhnliche Netzwerkkommunikation als verhaltensbasierte Detection-Signale prüfen.", tags: ["Behavioral Detection", "Windows", "Network Monitoring", "Incident Response"], state: "Geplant", date: "Januar 2027" },
      ],
    },
    skills: {
      marker: "Kompetenzprofil",
      heading: ["Operative Basis,", "sichtbar gemacht."],
      intro: "Kompetenzen aus Berufspraxis, Systemintegration und aktivem Security-Learning.",
      note: "Die Indikatoren zeigen den aktuellen Portfolio-Fokus. Entscheidend sind belastbare Umgebungen, saubere Dokumentation und wiederholbare Abläufe — nicht isolierte Tool-Namen.",
      status: "AKTIVER STATUS",
      active: "Praxis & Aufbau",
      items: [["Security Operations", "SIEM · Log-Analyse · Detection · Triage", 82], ["Windows & Active Directory", "GPO · Rollen · Endpoint Visibility", 88], ["Netzwerke & Firewall", "VLAN · VPN · DNS · Paket-Analyse", 90], ["Virtualisierung", "VMware · Lab-Architektur · Server", 86], ["Linux & Security Labs", "Kali · Wazuh · Vulnerability Scanning", 79], ["Automation & Dokumentation", "PowerShell · technische Dokumentation", 76]],
    },
    learning: {
      marker: "Learning Journey",
      heading: ["Lernen als", "nachvollziehbarer Pfad."],
      intro: "Qualifikationen und Trainings, aus denen die aktuelle SOC-Ausrichtung entsteht.",
      items: [
        { date: "01 / 2026", status: "Abgeschlossen", title: "Fachinformatiker für Systemintegration (IHK)", detail: "Umschulung bei cimdata Bildungsakademie GmbH; IHK-Abschlussprüfung erfolgreich bestanden." },
        { date: "Q1 / 2026", status: "Abgeschlossen", title: "TryHackMe Pre-SOC", detail: "Grundlagenorientiertes SOC-Training mit praktischen Security-Lab-Übungen." },
        { date: "Q1 / 2026", status: "Abgeschlossen", title: "SOC101 Course", detail: "Security-Operations-Center-Grundlagen mit Fokus auf Monitoring, Detection und Response." },
        { date: "IN VORBEREITUNG", status: "Geplant", title: "CompTIA Network+", detail: "Netzwerkanalyse, Protokollhierarchien und Troubleshooting als Vertiefung der operativen Basis." },
      ],
    },
    caseStudies: [
      { 

  id: "siem-implementation",
  kind: "Room 00 \u00b7 Abgeschlossen",
  title: "Room 00 · Aufbau des Purple-Team-Labors",
  lead: "Room 00 dokumentiert den Aufbau einer isolierten Active-Directory-Laborumgebung. Die Infrastruktur bildet eine reproduzierbare und wiederherstellbare Grundlage für kontrollierte Angriffssimulationen, Detection-Experimente und SOC-Use-Cases.",
  environment: [
    "VMware Workstation Pro · VMnet0 Bridged",
    "RedTeamLab · 192.168.42.0/24",
    "DC-01 · 192.168.42.40 · Active Directory",
    "Alice-PC · 192.168.42.31 · Domänen-Client",
    "Bob-PC · 192.168.42.30 · Domänen-Client",
    "Kali Linux · 192.168.42.100 · Angriffsplattform",
    "Wazuh · 192.168.42.20 · Zentrales Monitoring"
  ],
  scenarioTitle: "Aufbau",
  scenario: "Die Laborumgebung verbindet eine Active-Directory-Zielumgebung mit zwei Domänen-Clients, einer separaten Kali-Angriffsplattform und einem zentralen Wazuh-System. Die fünf Kernsysteme bilden den technischen Ausgangspunkt für die folgenden Purple-Team-Szenarien.",
  methodTitle: "Infrastrukturprüfung",
  method: "Die virtuellen Maschinen, ihre Netzwerkzuordnung und die grundlegende Erreichbarkeit wurden mit den üblichen System- und Netzwerkprüfmitteln kontrolliert. Dazu gehören unter anderem IP-Konfiguration, Routing, Konnektivität und DNS-Auflösung.",
  findingsTitle: "Aufbau bestätigt",
  findings: "Die Kerninfrastruktur ist eingerichtet und geprüft. VMware-Snapshots mit der Bezeichnung BASELINE-CLEAN-AD-SIEM dienen als definierte Wiederherstellungspunkte. Die Umgebung kann damit als Ausgangsbasis für Use-Case-spezifische Erweiterungen und kontrollierte Tests verwendet werden.",
  lessons: [
    "Eine dokumentierte Infrastruktur schafft reproduzierbare Ausgangsbedingungen.",
    "VMware-Snapshots ermöglichen die Rückkehr zu definierten Systemzuständen.",
    "Jeder Use Case baut auf einer bekannten Ausgangsbasis auf und kann nach Abschluss zurückgesetzt werden."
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
      { id: "network-discovery", kind: "Room 01 \u00b7 In Arbeit", title: "Network Discovery Monitoring", lead: "Room 01 untersucht Netzwerkerkundung als Verhalten: Port-Scans, Service-Enumeration und Netzwerkkartierung sollen zu prüfbaren Detection-Signalen werden.", environment: ["Kali Linux für kontrollierte Discovery-Simulationen", "Windows- und Linux-Endpoints", "Wazuh und Netzwerk-Telemetrie", "Wireshark für Paket- und Kontextanalyse"], scenarioTitle: "Szenario", scenario: "Der laufende Fall untersucht, wie eine kontrollierte Erkundungsphase wiederholbare Netzwerkaktivität erzeugt, die sich von normalem Betrieb abgrenzen lässt.", methodTitle: "Detection-Methode", method: "Zeitliche Häufung, Zielbreite und Port-Muster werden als Kontext für Netzwerkerkundung geprüft und mit Endpoint- oder Netzwerkdaten angereichert.", findingsTitle: "Aktueller Stand", findings: "Room 01 ist aktuell in Arbeit. Verifizierte Ergebnisse und Detection-Artefakte folgen nach Abschluss des Falls.", lessons: ["Port-Muster und Zielbreite gemeinsam bewerten.", "Regulären Admin-Verkehr in die Baseline aufnehmen.", "Paketanalyse als Ergänzung zur Log-Telemetrie nutzen."], tools: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"] },
      { id: "ad-lateral-movement", kind: "Room 02 \u00b7 Geplant", title: "Active Directory Lateral Movement Detection", lead: "Room 02 plant die Erkennung und Einordnung von Lateral-Movement-Techniken in einer Active-Directory-Umgebung mit Wazuh SIEM und Windows-Ereignisprotokollen.", environment: ["Windows Server 2019 als Domain Controller", "3× Windows-10-Clients", "Kali Linux als Angriffssystem", "Wazuh SIEM und Splunk Forwarder"], scenarioTitle: "Szenario", scenario: "Geplant ist ein kontrollierter Angriffspfad mit Pass-the-Hash und Kerberoasting als Techniken zur Privilegienausweitung und lateralen Bewegung.", methodTitle: "Detection-Methode", method: "Windows Security Event ID 4624, 4688 und 4769 sollen korreliert werden, um auffällige Netzwerk-Anmeldungen, Prozessstarts und Kerberos-TGS-Anfragen einzuordnen.", findingsTitle: "Status", findings: "Room 02 ist für Dezember 2026 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Kerberos-TGS-Anfragen auf ungewöhnliche Verschlüsselung und Service-Accounts prüfen.", "Prozesserstellung bekannter Angriffswerkzeuge mit Kontext bewerten.", "Mehrere Event-Typen korrelieren und eine Baseline als Vergleich nutzen."], tools: ["Wazuh", "Windows Event Viewer", "Splunk", "Wireshark", "PowerShell"] },
      { id: "brute-force", kind: "Room 03 \u00b7 Geplant", title: "Brute Force Attack Detection", lead: "Wiederholte Anmeldeversuche gegen SSH, RDP und Web-Anwendungen über Log- und Verhaltensmuster erkennen und priorisieren.", environment: ["SSH-, RDP- und Web-Authentifizierungsquellen", "Zentrale Log-Aggregation", "Wazuh für Analyse und Alerting", "Triage-Notizen für Wiederholungsfälle"], scenarioTitle: "Szenario", scenario: "Geplant ist ein kontrollierter Test, der fehlgeschlagene Anmeldungen erzeugt und von regulären Fehlerbildern abgrenzt.", methodTitle: "Detection-Methode", method: "Fehlversuche, Zeitfenster, Quell- und Zielbeziehungen sowie mögliche Erfolgsmeldungen korrelieren.", findingsTitle: "Status", findings: "Room 03 ist für Dezember 2026 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Fehlversuche und erfolgreiche Folgelogins zusammen betrachten.", "Zeitfenster und Quellbeziehung als Priorisierung nutzen.", "Service-Accounts und administrative Prozesse als Sonderfälle dokumentieren."], tools: ["Wazuh", "SSH", "RDP", "Log Analysis"] },
      { id: "powershell", kind: "Room 04 \u00b7 Geplant", title: "Suspicious PowerShell Activity", lead: "Verdächtige PowerShell-Ausführung mit Encoded Commands, auffälliger Modulnutzung und Prozesskontext als Endpoint-Use-Case bewerten.", environment: ["Windows-Endpoints mit PowerShell", "Windows Event Logs", "Wazuh für zentrale Telemetrie", "Kali Linux für kontrollierte Tests"], scenarioTitle: "Szenario", scenario: "PowerShell-Aktivität wird anhand von Prozesskette, Argumenten und Ausführungskontext untersucht.", methodTitle: "Detection-Methode", method: "Kodierte Argumente, ungewöhnliche Parent-Child-Beziehungen und verdächtige Module als zusammengesetzte Signale bewerten.", findingsTitle: "Status", findings: "Room 04 ist für Januar 2027 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Encoded Commands nicht isoliert bewerten.", "Prozesskette und Ausführungskontext dokumentieren.", "Legitime Administration in die Baseline einbeziehen."], tools: ["PowerShell", "Windows Event Logs", "Wazuh", "Endpoint Detection"] },
      { id: "ransomware", kind: "Room 05 \u00b7 Geplant", title: "Ransomware Behaviour Detection", lead: "Dateiverschlüsselung, Registry-Änderungen und ungewöhnliche Netzwerkkommunikation als verhaltensbasierte Detection-Signale prüfen.", environment: ["Windows-Endpoints", "Zentrale Log- und Endpoint-Telemetrie", "Netzwerkmonitoring", "Incident-Response-Notizen"], scenarioTitle: "Szenario", scenario: "Ein verhaltensbasierter Übungsrahmen verbindet Veränderungen auf Endpoint- und Netzwerkebene zu einer Untersuchungshypothese.", methodTitle: "Detection-Methode", method: "Dateiaktivität, Registry-Spuren, Prozesskontext und ausgehende Kommunikation auf verdächtige Kombinationen prüfen.", findingsTitle: "Status", findings: "Room 05 ist für Januar 2027 eingeplant. Ergebnisse und verifizierte Detection-Artefakte folgen nach Durchführung.", lessons: ["Datei-, Prozess- und Netzwerkspuren korrelieren.", "Triage-Schritte als Teil des Use Cases dokumentieren.", "Wiederherstellungs- und Eskalationswege früh mitdenken."], tools: ["Windows", "Network Monitoring", "Incident Response", "Behavioral Detection"] },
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
      commands: { about: ["Marco Lütkemüller // Angehender SOC Analyst.", "Basis: Systemintegration, Netzwerke, Windows und Active Directory."], stack: ["Kali Linux · Wazuh · Metasploitable 2/3 · VMware · Windows 10/11", "Status: lab://active"], projects: ["Rooms: 01 in Arbeit · 02/03 Dezember 2026 · 04/05 Januar 2027."], contact: ["GitHub, LinkedIn oder Kontaktbereich öffnen für technische Gespräche."], help: ["about — kurze Vorstellung", "stack — Homelab-Stack", "projects — Case Studies", "contact — Kontaktweg", "clear — Terminal leeren"] },
    },
  },
  en: {
    languageName: "English",
    languageSwitchLabel: "Select language",
    navigation: { projects: "Projects", profile: "Profile", cv: "CV", skills: "Skills", learning: "Learning", contact: "Contact", github: "GitHub" },
    brandBackToTop: "Marco Lütkemüller — back to top", menuOpen: "Open navigation", menuClose: "Close navigation",
    hero: { eyebrow: "ASPIRING SOC ANALYST / SYSTEMS INTEGRATION SPECIALIST", titleLines: ["Build.", "Detect.", "Document."], intro: "Marco Lütkemüller connects systems integration, network administration, and hands-on detection experiments into traceable security operations use cases.", inspect: "Inspect case studies", github: "View GitHub", imageLabel: "Abstract SOC homelab workbench", stackLabel: "Homelab stack", telemetry: { title: "HOMELAB / SCOPE", source: "TELEMETRY", sourceValue: "Windows event logs", siem: "ANALYSIS", siemValue: "Wazuh SIEM", lab: "LAB", labValue: "VMware · isolated", mode: "MODE", modeValue: "controlled tests" } },
    stack: sharedStack,
    profile: { marker: "About Me", statement: "Infrastructure becomes a detection foundation when identities, endpoints, and network traffic are readable together.", body: "I am a systems integration specialist with practical experience in routing, switching, firewall and VPN operations, Windows and Active Directory administration, and VMware virtualisation. I am intentionally extending that foundation toward Blue Team work: log analysis, detection engineering, and incident-response workflows.", facts: [["PROFILE", "Aspiring SOC Analyst"], ["FOUNDATION", "Systems & Networks"], ["METHOD", "Build / Observe / Iterate"]], capabilities: ["TCP/IP · VLAN · DNS · DHCP · NAT", "Active Directory · GPO · role models", "Routers · switches · firewalls · VPN", "VMware · security labs · vulnerability scanning", "Second-level support · documentation · operations"] },
    cv: {
      eyebrow: "PROFESSIONAL PROFILE",
      heading: ["Systems integration meets", "security operations."],
      intro: "Goal-oriented Systems Integration Specialist with a strong foundation in electrical and network infrastructure. With an IHK qualification (01/2026) and practical experience in Microsoft 365 and hybrid migrations as well as IT security (SIEM / SOC homelabs), my focus is systems administration, networking, and industrial IT in the Ruhr area.",
      experienceTitle: "Professional experience",
      experience: [
        { period: "2024 — 2025", title: "Network & Systems Administrator / IT Specialist", organization: "SOXSIS GmbH · IT services provider", location: "Moers", points: ["Configured and monitored enterprise routers, switches, firewalls, and VPN connections to support availability and data security.", "Administered Windows Server environments, Active Directory, and Group Policy in virtualised VMware environments.", "Implemented role-based access control (RBAC), provided first-/second-level support, and maintained technical system documentation."] },
        { period: "2018 — 2023", title: "Electronics Technician / IT Infrastructure Specialist", organization: "Menerga GmbH · HVAC technology", location: "Mülheim an der Ruhr", points: ["Installed structured copper and fibre-optic network cabling and maintained technical documentation.", "Installed, maintained, and tested UPS systems; diagnosed hardware and faults in data-centre and office infrastructure."] },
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
        { title: "SIEM Implementation · SOC Homelab", detail: "Virtualised learning environment for centralised telemetry, controlled use cases, and structured triage documentation." },
        { title: "Active Directory Lateral Movement Detection", detail: "Room 02 is planned for December 2026. Pass-the-Hash and Kerberoasting will be examined using Windows Event IDs 4624, 4688, and 4769." },
        { title: "Detection Case Roadmap", detail: "Room 01 on network discovery is in progress. Rooms 02 and 03 are planned for December 2026; Rooms 04 and 05 for January 2027." },
      ],
      educationTitle: "Education & development",
      education: [
        { period: "2023 — 2026", title: "Systems Integration Specialist", organization: "Retraining · cimdata Bildungsakademie GmbH, Duisburg", detail: "Successfully passed the IHK final examination in January 2026." },
        { period: "2000 — 2003", title: "Electrical Installer", organization: "Apprenticeship · Elektro Kalitzky", detail: "IHK final examination in June 2003." },
        { period: "Q1 / 2026", title: "TryHackMe Pre-SOC & SOC101", organization: "Completed training", detail: "Foundational SOC training with practical security lab exercises." },
        { period: "01 / 2027", title: "CompTIA Network+", organization: "Professional development · in-person exam scheduled", detail: "Preparing in network analysis, protocol hierarchies, and troubleshooting." },
      ],
      download: "Save CV as PDF",
    },
    projects: {
      marker: "Purple Team Rooms", heading: ["Infrastructure as", "evidence."], intro: "Room 00 is the confirmed lab foundation. Room 01 is the active case; the remaining rooms are scheduled for December 2026 and January 2027.", platformLabel: "Platform / Homelab", casesLabel: "Room roadmap · status", walkthrough: "Open case study", repository: "Repository",
      platform: {
  title: "Room 00 · Purple Team Lab Foundation",
  summary:
    "Documentation of an isolated security lab environment with Active Directory, two Windows clients, a Kali testing platform and centralized Wazuh monitoring. The validated infrastructure is backed by VMware snapshots to provide a reproducible starting point for future security scenarios.",
  tags: [
    "Room 00",
    "Active Directory",
    "Wazuh",
    "Kali Linux",
    "VMware",
    "RedTeamLab",
  ],
  state: "Completed",
  target: "#case-siem-implementation",
},
      cases: [
        { id: "network-discovery", title: "Network Discovery Monitoring", summary: "Model network discovery, port scans, and service enumeration as observable behavior connected to detection logic.", tags: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"], state: "In progress", date: "Current case" },
        { id: "ad-lateral-movement", title: "Active Directory Lateral Movement", summary: "Detect and classify lateral movement techniques in an Active Directory environment using Wazuh and Windows event logs.", tags: ["Wazuh", "Active Directory", "Event ID 4624", "Event ID 4688", "Event ID 4769"], state: "Planned", date: "December 2026" },
        { id: "brute-force", title: "Brute Force Attack Detection", summary: "Detect repeated authentication attempts against SSH, RDP, and web applications through log and behavioral patterns.", tags: ["SSH", "RDP", "Log Analysis", "Triage"], state: "Planned", date: "December 2026" },
        { id: "powershell", title: "Suspicious PowerShell Activity", summary: "Capture suspicious PowerShell execution, encoded commands, and unusual module use as an endpoint detection use case.", tags: ["PowerShell", "Windows Event Logs", "Endpoint Detection", "Wazuh"], state: "Planned", date: "January 2027" },
        { id: "ransomware", title: "Ransomware Behaviour Detection", summary: "Assess file encryption, registry modification, and unusual network communication as behavioral detection signals.", tags: ["Behavioral Detection", "Windows", "Network Monitoring", "Incident Response"], state: "Planned", date: "January 2027" },
      ],
    },
    skills: { marker: "Capability map", heading: ["Operational foundation,", "made visible."], intro: "Capabilities from professional practice, systems integration, and active security learning.", note: "Indicators reflect the current portfolio focus. Their value is in resilient environments, clear documentation, and repeatable operating workflows — not isolated tool names.", status: "ACTIVE STATUS", active: "Practice & build", items: [["Security Operations", "SIEM · log analysis · detection · triage", 82], ["Windows & Active Directory", "GPO · roles · endpoint visibility", 88], ["Networks & Firewall", "VLAN · VPN · DNS · packet analysis", 90], ["Virtualisation", "VMware · lab architecture · servers", 86], ["Linux & Security Labs", "Kali · Wazuh · vulnerability scanning", 79], ["Automation & Documentation", "PowerShell · technical documentation", 76]] },
    learning: { marker: "Learning Journey", heading: ["Learning as a", "traceable path."], intro: "Qualifications and training that establish the current SOC direction.", items: [{ date: "01 / 2026", status: "Completed", title: "Systems Integration Specialist (IHK)", detail: "Reskilling with cimdata Bildungsakademie GmbH; IHK final examination successfully completed." }, { date: "Q1 / 2026", status: "Completed", title: "TryHackMe Pre-SOC", detail: "Foundational SOC training with hands-on security lab exercises." }, { date: "Q1 / 2026", status: "Completed", title: "SOC101 Course", detail: "Security operations centre fundamentals focused on monitoring, detection, and response." }, { date: "IN PROGRESS", status: "Planned", title: "CompTIA Network+", detail: "Network analysis, protocol hierarchies, and troubleshooting to deepen the operational foundation." }] },
    caseStudies: [
{
  id: "siem-implementation",
  kind: "Room 00 \u00b7 Completed",
  title: "Room 00 · Purple Team Lab Foundation",

  lead:
    "Room 00 documents the construction of an isolated Active Directory lab environment. The infrastructure provides a reproducible and recoverable foundation for controlled attack simulations, detection experiments and SOC use cases.",

  environment: [
    "VMware Workstation Pro · VMnet0 Bridged",
    "RedTeamLab · 192.168.42.0/24",
    "DC-01 · 192.168.42.40 · Active Directory",
    "Alice-PC · 192.168.42.31 · Domain client",
    "Bob-PC · 192.168.42.30 · Domain client",
    "Kali Linux · 192.168.42.100 · Attack platform",
    "Wazuh · 192.168.42.20 · Centralized monitoring",
  ],

  scenarioTitle: "Lab Foundation",
  scenario:
    "The lab environment combines an Active Directory target environment with two domain clients, a separate Kali testing platform and a centralized Wazuh system. These five core systems form the technical starting point for subsequent Purple Team scenarios.",

  methodTitle: "Infrastructure Validation",
  method:
    "The virtual machines, their network assignments and basic connectivity were checked using standard system and network diagnostic tools. These checks included IP configuration, routing, connectivity and DNS resolution.",

  findingsTitle: "Build Confirmed",
  findings:
    "The core infrastructure has been deployed and checked. VMware snapshots named BASELINE-CLEAN-AD-SIEM serve as defined restore points. The environment can therefore be used as the starting point for use-case-specific extensions and controlled tests.",

  lessons: [
    "Documented infrastructure provides reproducible starting conditions.",
    "VMware snapshots make it possible to return to defined system states.",
    "Every use case builds on a known starting point and can be reset after completion.",
    "Infrastructure validation and security telemetry validation are separate tasks. Agent connectivity, Sysmon functionality and event delivery to Wazuh are therefore addressed as preflight checks in Room 01.",
  ],

  tools: [
    "VMware Workstation Pro",
    "Active Directory",
    "Kali Linux",
    "Wazuh",
    "Windows 10",
  ],
},
      { id: "network-discovery", kind: "Room 01 \u00b7 In progress", title: "Network Discovery Monitoring", lead: "Capture network discovery as behavior: port scanning, service enumeration, and network mapping become testable detection signals.", environment: ["Kali Linux for controlled discovery simulations", "Windows and Linux endpoints", "Wazuh and network telemetry", "Wireshark for packet and context analysis"], scenarioTitle: "Scenario", scenario: "A controlled discovery phase creates repeatable network activity that can be distinguished from normal operations.", methodTitle: "Detection method", method: "Assess timing, target breadth, and port patterns as discovery context, then enrich them with endpoint or network data.", findingsTitle: "Current status", findings: "Room 01 is the active case. Verified results and detection artifacts will be added when the work is complete.", lessons: ["Evaluate port patterns and target breadth together.", "Include legitimate administrative traffic in the baseline.", "Use packet analysis to enrich log telemetry."], tools: ["Kali Linux", "Wazuh", "Wireshark", "Network Monitoring"] },
      { id: "ad-lateral-movement", kind: "Room 02 \u00b7 Planned", title: "Active Directory Lateral Movement Detection", lead: "Detect and classify lateral movement techniques in an Active Directory environment using Wazuh SIEM and Windows event logs.", environment: ["Windows Server 2019 domain controller", "3× Windows 10 clients", "Kali Linux attack system", "Wazuh SIEM and Splunk Forwarder"], scenarioTitle: "Scenario", scenario: "A controlled attack path examines Pass-the-Hash and Kerberoasting as techniques for privilege escalation and lateral movement.", methodTitle: "Detection method", method: "Correlate Windows Security Event ID 4624, 4688, and 4769 to classify unusual network logons, process creation, and Kerberos TGS requests.", findingsTitle: "Status", findings: "Room 02 is scheduled for December 2026. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Review Kerberos TGS requests for unusual encryption and service accounts.", "Evaluate process creation by known attack tools with context.", "Correlate multiple event types and use a baseline for comparison."], tools: ["Wazuh", "Windows Event Viewer", "Splunk", "Wireshark", "PowerShell"] },
      { id: "brute-force", kind: "Room 03 \u00b7 Planned", title: "Brute Force Attack Detection", lead: "Detect repeated authentication attempts against SSH, RDP, and web applications through log and behavioral patterns.", environment: ["SSH, RDP, and web authentication sources", "Central log aggregation", "Wazuh for analysis and alerting", "Triage notes for recurring cases"], scenarioTitle: "Scenario", scenario: "The planned controlled test will generate failed logons and distinguish them from routine error patterns.", methodTitle: "Detection method", method: "Correlate failed attempts, time windows, source-target relationships, and possible subsequent successes.", findingsTitle: "Status", findings: "Room 03 is scheduled for December 2026. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Consider failed attempts and later successful logons together.", "Use time windows and source relationships for prioritisation.", "Document service accounts and admin processes as exceptions."], tools: ["Wazuh", "SSH", "RDP", "Log Analysis"] },
      { id: "powershell", kind: "Room 04 \u00b7 Planned", title: "Suspicious PowerShell Activity", lead: "Evaluate suspicious PowerShell execution, encoded commands, and unusual module use as an endpoint detection use case.", environment: ["Windows endpoints with PowerShell", "Windows event logs", "Wazuh for centralized telemetry", "Kali Linux for controlled testing"], scenarioTitle: "Scenario", scenario: "PowerShell activity is assessed through its process chain, arguments, and execution context.", methodTitle: "Detection method", method: "Assess encoded arguments, unusual parent-child relationships, and suspicious modules as combined signals.", findingsTitle: "Status", findings: "Room 04 is scheduled for January 2027. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Do not evaluate encoded commands in isolation.", "Document the process chain and execution context.", "Include legitimate administration in the baseline."], tools: ["PowerShell", "Windows Event Logs", "Wazuh", "Endpoint Detection"] },
      { id: "ransomware", kind: "Room 05 \u00b7 Planned", title: "Ransomware Behaviour Detection", lead: "Assess file encryption, registry modification, and unusual network communication as behavioral detection signals.", environment: ["Windows endpoints", "Central log and endpoint telemetry", "Network monitoring", "Incident-response notes"], scenarioTitle: "Scenario", scenario: "A behavioral practice framework connects changes at endpoint and network level into an investigation hypothesis.", methodTitle: "Detection method", method: "Assess file activity, registry traces, process context, and outbound communication for suspicious combinations.", findingsTitle: "Status", findings: "Room 05 is scheduled for January 2027. Results and verified detection artifacts will be added after the work is carried out.", lessons: ["Correlate file, process, and network traces.", "Document triage steps as part of the use case.", "Account for recovery and escalation paths early."], tools: ["Windows", "Network Monitoring", "Incident Response", "Behavioral Detection"] },
    ],
    writing: { marker: "Lab Notes", heading: ["Notes from the", "lab bench."], intro: "Technical writing that turns experiments into reusable operating knowledge.", items: [{ type: "Lab note / 01", title: "Designing telemetry that stays useful after day one", description: "A practical view of log sources, signal quality, and documenting why an alert exists.", readTime: "6 min read" }, { type: "Detection brief / 02", title: "From ATT&CK technique to a testable detection", description: "A structured flow for turning a behavioral hypothesis into a repeatable homelab exercise.", readTime: "8 min read" }, { type: "Build log / 03", title: "Small SOC labs need intentional boundaries", description: "Notes on segmentation, service ownership, and infrastructure that is easier to investigate.", readTime: "5 min read" }] },
    contact: { eyebrow: "OPEN TO TECHNICAL CONVERSATIONS", heading: ["Make systems", "more visible?"], body: "I welcome conversations about systems integration, security operations, and junior SOC analyst roles. You can also inspect the case studies on GitHub or save my CV as a PDF.", github: "GitHub profile", linkedin: "LinkedIn profile", cv: "Save CV as PDF", formTitle: "CONTACT / NEW MESSAGE", name: "Name", email: "Email", message: "Message", namePlaceholder: "Your name", emailPlaceholder: "you@company.com", messagePlaceholder: "What would you like to discuss?", submit: "Send message", sending: "Sending …", sent: "Thank you. Your message was sent successfully.", failed: "Your message could not be sent. Please try again or use LinkedIn.", setup: "Formspree is not connected yet. Add the form ID in client/src/config/siteConfig.ts.", privacy: "By submitting, your form data is processed through Formspree.", mailSubjectPrefix: "Portfolio enquiry from", mailBodyName: "Name", mailBodyEmail: "Email", location: "Germany · NRW · Ruhr metropolitan region" },
    footer: { trace: "Signal Trace / SOC Portfolio", back: "Back to top" },
    terminal: { title: "SOC://OPERATOR-SHELL", interactive: "INTERACTIVE", prompt: "marco@soc-lab:~$", placeholder: "Try: about", available: "Commands", soundOn: "Sound on", soundOff: "Sound off", greeting: ["[system] SOC-lab operator connected.", "Type `about`, `stack`, `projects`, `contact`, `help`, or `clear`."], unknown: "Command not found. Type `help` to list available commands.", commands: { about: ["Marco Lütkemüller // Aspiring SOC Analyst.", "Foundation: systems integration, networks, Windows, and Active Directory."], stack: ["Kali Linux · Wazuh · Metasploitable 2/3 · VMware · Windows 10/11", "Status: lab://active"], projects: ["Rooms: 01 in progress; 02-03 December 2026; 04-05 January 2027."], contact: ["Open GitHub, LinkedIn, or the contact section for technical conversations."], help: ["about — introduction", "stack — homelab stack", "projects — case studies", "contact — contact route", "clear — clear terminal"] } },
  },
} as const;
