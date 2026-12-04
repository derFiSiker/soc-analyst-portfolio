export type EvidenceItem = {
  id: string;
  title: string;
  source: string;
  category: string;
  capturedAt?: string;
  claim: string;
  caption: string;
  alt: string;
  preview?: string;
  original?: string;
  artifact?: string;
  artifactLabel?: string;
  placeholder?: boolean;
  publicationStatus: "review-required" | "approved";
  english: { title: string; source: string; category: string; claim: string; caption: string; alt: string };
};

// Published evidence is factual and scoped to what the image itself shows.
// Missing captures remain visible as placeholders and are never presented as evidence.
export const publicEvidence: Record<string, EvidenceItem[]> = {
  "siem-implementation": [
    {
      id: "EV-L00-P01", title: "Wazuh – VMware-Geräteübersicht", source: "VMware Workstation · Wazuh", category: "VM-Konfiguration", capturedAt: "2026-12-04 14:01 · Zeitzone nicht dokumentiert",
      claim: "Die Geräteübersicht zeigt zwei konfigurierte Netzwerkadapter: Custom (VMnet0) und Custom (VMnet8).",
      caption: "Aktueller Screenshot der VM-Geräteübersicht. Er belegt die Adapterkonfiguration, nicht aktive Verbindungen, Agentenstatus oder Netzisolation.",
      alt: "VMware Workstation-Geräteübersicht der Wazuh-VM mit Custom-Adaptern VMnet0 und VMnet8.", preview: "/evidence/labor-00/wazuh-vm-settings.png", placeholder: false, publicationStatus: "review-required",
      english: { title: "Wazuh – VMware device overview", source: "VMware Workstation · Wazuh", category: "VM configuration", claim: "The device overview shows two configured network adapters: Custom (VMnet0) and Custom (VMnet8).", caption: "Current screenshot of the VM device overview. It proves the adapter configuration, not active connectivity, agent status, or network isolation.", alt: "VMware Workstation device overview for the Wazuh VM showing Custom adapters VMnet0 and VMnet8." },
    },
    {
      id: "EV-L00-P02", title: "Kali – VMware-Geräteübersicht", source: "VMware Workstation · Kali", category: "VM-Konfiguration", capturedAt: "2026-12-04 14:00 · Zeitzone nicht dokumentiert",
      claim: "Die Geräteübersicht zeigt zwei konfigurierte Netzwerkadapter: Custom (VMnet0) und Custom (VMnet8).",
      caption: "Aktueller Screenshot der VM-Geräteübersicht. Er belegt die Adapterkonfiguration, nicht aktive Verbindungen oder die Erreichbarkeit eines bestimmten Ziels.",
      alt: "VMware Workstation-Geräteübersicht der Kali-VM mit Custom-Adaptern VMnet0 und VMnet8.", preview: "/evidence/labor-00/kali-vm-settings.png", publicationStatus: "review-required",
      english: { title: "Kali – VMware device overview", source: "VMware Workstation · Kali", category: "VM configuration", claim: "The device overview shows two configured network adapters: Custom (VMnet0) and Custom (VMnet8).", caption: "Current screenshot of the VM device overview. It proves the adapter configuration, not active connectivity or reachability of a particular target.", alt: "VMware Workstation device overview for the Kali VM showing Custom adapters VMnet0 and VMnet8." },
    },
    {
      id: "EV-L00-P03", title: "FreeRADIUS – VMware-Geräteübersicht", source: "VMware Workstation · FreeRADIUS", category: "VM-Konfiguration", capturedAt: "2026-12-04 13:58 · Zeitzone nicht dokumentiert",
      claim: "Die Geräteübersicht zeigt zwei konfigurierte Netzwerkadapter: Custom (VMnet0) und Custom (VMnet8).",
      caption: "Aktueller Screenshot der VM-Geräteübersicht. Er belegt die Adapterkonfiguration, nicht einen laufenden RADIUS-Dienst oder eine Netzwerk-Integration.",
      alt: "VMware Workstation-Geräteübersicht der FreeRADIUS-VM mit Custom-Adaptern VMnet0 und VMnet8.", preview: "/evidence/labor-00/freeradius-vm-settings.png", publicationStatus: "review-required",
      english: { title: "FreeRADIUS – VMware device overview", source: "VMware Workstation · FreeRADIUS", category: "VM configuration", claim: "The device overview shows two configured network adapters: Custom (VMnet0) and Custom (VMnet8).", caption: "Current screenshot of the VM device overview. It does not prove a running RADIUS service or network integration.", alt: "VMware Workstation device overview for the FreeRADIUS VM showing Custom adapters VMnet0 and VMnet8." },
    },
    {
      id: "EV-L00-P04", title: "Linux01 – dokumentierte Dienste", source: "VMware Workstation · Linux01-VM-Notizen", category: "VM-Beschreibung", capturedAt: "2026-12-04 13:46 · Zeitzone nicht dokumentiert",
      claim: "Die VMware-Beschreibung listet vorgesehene Dienste und Ports für Linux01.",
      caption: "Die Liste stammt aus dem Beschreibungstext der VM. Sie belegt nicht, dass die Dienste installiert sind, lauschen oder erreichbar sind.",
      alt: "VMware Workstation-Seitenleiste für Linux01 mit VM-Ressourcen, Netzwerkadaptern und einer Notiz zu Diensten und Ports.", preview: "/evidence/labor-00/linux01-vm-description.png", publicationStatus: "review-required",
      english: { title: "Linux01 – documented services", source: "VMware Workstation · Linux01 VM notes", category: "VM description", claim: "The VMware description lists intended services and ports for Linux01.", caption: "The list is in the VM description text. It does not prove that the services are installed, listening, or reachable.", alt: "VMware Workstation sidebar for Linux01 showing VM resources, network adapters, and service and port notes." },
    },
    {
      id: "EV-L00-P05", title: "Netzwerkdiagramm – Entwurfsansicht", source: "Portfolio-Abbildung · Original", category: "Architekturentwurf", capturedAt: "2026-11-30 · Zeitzone nicht dokumentiert",
      claim: "Das Bild zeigt eine frühere schematische Darstellung, keine verifizierte Netzwerktopologie.",
      caption: "Ältere schematische Abbildung. Sie ist kein vollständiges Ist-Diagramm und bleibt bis zur fachlichen Prüfung als Entwurf gekennzeichnet.",
      alt: "Frühere schematische Portfolio-Abbildung mit Kali, Windows-Domäne und Wazuh.", preview: "/evidence/labor-00/netzwerkdiagramm-probe.png", publicationStatus: "review-required",
      english: { title: "Network diagram – draft", source: "Portfolio diagram · original", category: "Architecture draft", claim: "The image shows an earlier schematic, not a verified network topology.", caption: "Older schematic. It is not a complete as-built diagram and remains marked as a draft pending review.", alt: "Earlier portfolio schematic showing Kali, the Windows domain, and Wazuh." },
    },
    {
      id: "EV-L00-P06", title: "DC01 – Windows Server 2019 / AD DS", source: "DC01 · Windows Server 2019", category: "Active Directory", claim: "Ausstehend: Screenshot der Active-Directory-Umgebung auf DC01.", caption: "Platzhalter. Nach Aufnahme einen geprüften Screenshot ergänzen, der den DC01-Kontext und die eingerichtete Domäne nachvollziehbar zeigt.", alt: "Platzhalter für den noch fehlenden DC01-Screenshot.", placeholder: true, publicationStatus: "review-required",
      english: { title: "DC01 – Windows Server 2019 / AD DS", source: "DC01 · Windows Server 2019", category: "Active Directory", claim: "Pending: screenshot of the Active Directory environment on DC01.", caption: "Placeholder. Add a reviewed screenshot showing the DC01 context and configured domain.", alt: "Placeholder for the missing DC01 screenshot." },
    },
    {
      id: "EV-L00-P07", title: "ALICE-PC – Domänenmitgliedschaft", source: "ALICE-PC · Windows 10", category: "Active Directory", claim: "Ausstehend: Screenshot zur Domänenmitgliedschaft von ALICE-PC.", caption: "Platzhalter. Den Screenshot erst nach Aufnahme und Prüfung als Nachweis eintragen.", alt: "Platzhalter für den noch fehlenden ALICE-PC-Screenshot.", placeholder: true, publicationStatus: "review-required",
      english: { title: "ALICE-PC – domain membership", source: "ALICE-PC · Windows 10", category: "Active Directory", claim: "Pending: screenshot of ALICE-PC domain membership.", caption: "Placeholder. Add the screenshot as evidence only after capture and review.", alt: "Placeholder for the missing ALICE-PC screenshot." },
    },
    {
      id: "EV-L00-P08", title: "BOB-PC – Domänenmitgliedschaft", source: "BOB-PC · Windows 10", category: "Active Directory", claim: "Ausstehend: Screenshot zur Domänenmitgliedschaft von BOB-PC.", caption: "Platzhalter. Den Screenshot erst nach Aufnahme und Prüfung als Nachweis eintragen.", alt: "Platzhalter für den noch fehlenden BOB-PC-Screenshot.", placeholder: true, publicationStatus: "review-required",
      english: { title: "BOB-PC – domain membership", source: "BOB-PC · Windows 10", category: "Active Directory", claim: "Pending: screenshot of BOB-PC domain membership.", caption: "Placeholder. Add the screenshot as evidence only after capture and review.", alt: "Placeholder for the missing BOB-PC screenshot." },
    },
    {
      id: "EV-L00-P09", title: "Wazuh-Telemetrie – ALICE-PC", source: "Wazuh · Ereignisübersicht", category: "SIEM-Telemetrie", claim: "Ausstehend: Screenshot mit nachvollziehbarer Telemetrie von ALICE-PC in Wazuh.", caption: "Platzhalter. Der Screenshot soll Quelle und ein tatsächlich eingegangenes Ereignis zeigen; Agentenstatus allein reicht dafür nicht.", alt: "Platzhalter für den noch fehlenden Wazuh-Telemetrie-Screenshot von ALICE-PC.", placeholder: true, publicationStatus: "review-required",
      english: { title: "Wazuh telemetry – ALICE-PC", source: "Wazuh · event view", category: "SIEM telemetry", claim: "Pending: screenshot showing traceable ALICE-PC telemetry in Wazuh.", caption: "Placeholder. The screenshot should show the source and an event that was actually received; agent status alone is not sufficient.", alt: "Placeholder for the missing Wazuh telemetry screenshot for ALICE-PC." },
    },
    {
      id: "EV-L00-P10", title: "Wazuh-Telemetrie – BOB-PC", source: "Wazuh · Ereignisübersicht", category: "SIEM-Telemetrie", claim: "Ausstehend: Screenshot mit nachvollziehbarer Telemetrie von BOB-PC in Wazuh.", caption: "Platzhalter. Der Screenshot soll Quelle und ein tatsächlich eingegangenes Ereignis zeigen; Agentenstatus allein reicht dafür nicht.", alt: "Platzhalter für den noch fehlenden Wazuh-Telemetrie-Screenshot von BOB-PC.", placeholder: true, publicationStatus: "review-required",
      english: { title: "Wazuh telemetry – BOB-PC", source: "Wazuh · event view", category: "SIEM telemetry", claim: "Pending: screenshot showing traceable BOB-PC telemetry in Wazuh.", caption: "Placeholder. The screenshot should show the source and an event that was actually received; agent status alone is not sufficient.", alt: "Placeholder for the missing Wazuh telemetry screenshot for BOB-PC." },
    },
    {
      id: "EV-L00-R01", title: "Labor-00-Prüfprotokoll", source: "LABOR-00-VALIDIERUNG.md", category: "Abschlussdokumentation", claim: "Ausstehend: Ergebnisse der offenen Prüfungen dokumentieren und den Abschlussstatus festhalten.", caption: "Platzhalter für die abgeschlossene Protokollierung. Die bestehende Validierung bleibt offen, bis Prüfmethode, tatsächliches Ergebnis und Evidenz für alle erforderlichen Punkte eingetragen und geprüft sind.", alt: "Platzhalter für das noch zu vervollständigende Labor-00-Prüfprotokoll.", placeholder: true, publicationStatus: "review-required",
      english: { title: "Labor 00 validation record", source: "LABOR-00-VALIDIERUNG.md", category: "Closure documentation", claim: "Pending: document open validation results and record the closure status.", caption: "Placeholder for the completed record. Validation remains open until method, actual result, and evidence are recorded and reviewed for all required checks.", alt: "Placeholder for the Labor 00 validation record to be completed." },
    },
  ],
};
