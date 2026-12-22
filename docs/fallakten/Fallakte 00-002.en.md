# CASE FILE 00-002 - Network discovery, telemetry, and detection in LAB-00

| Case attribute | Entry |
|---|---|
| **Case number** | CASE FILE 00-002 |
| **Case type** | Purple Team / SOC Detection Engineering |
| **Environment** | LAB-00 (`192.168.42.0/24` / domain `purpleteamlab.test`) |
| **Status** | 21.12.2026 - baseline ND-001 to ND-004 re-run and verified via Wazuh API. Sysmon installed on DC-01 and Alice-PC and centrally confirmed. L3 re-run at `15:30Z`: rule `92110` reproduced with 9 hits; FP and negative tests documented. PL-001 rules remain `DRAFT`. |
| **Source system** | Kali Linux (`192.168.42.100`, interface `eth0`, Nmap `7.991`, `dig 9.20.31`) |
| **Target systems** | DC-01 (`192.168.42.40`), Alice-PC (`192.168.42.31`), Bob-PC (`192.168.42.30`) |
| **SIEM / telemetry** | Wazuh Manager (`192.168.42.20`, v4.14.7), Windows Event Logs, Sysmon (Bob-PC, DC-01, and Alice-PC centrally confirmed), Suricata on `ubuntu-wazuh` |

> **Telemetry restored and L3 re-run evidenced:**
> In the 2nd run (`10:07Z`) the Wazuh archive contained no `Microsoft-Windows-Sysmon/Operational` channel for DC-01 (`Agent 011`) or Alice-PC (`Agent 009`); Sysmon events came only from Bob-PC (`E-021`). After reinstalling Sysmon, central arrival is confirmed (`E-026`): Alice-PC delivers Sysmon from `11:29:25Z`, DC-01 from `14:51:02Z`; in the L3 window `15:30:42`–`15:31:11Z`, 14 Sysmon events from DC-01 and 8 from Alice-PC arrived.
> The L3 re-run (`RUN_ID 20261221T153042Z`) triggered the expected rule `92110` **9×** on DC-01 (`15:30:51`–`15:30:58Z`, destination `192.168.42.40:5985`). The first verification at `15:30:59Z` ran before the indexing buffer and reported `miss`; the repeat at `15:34:01Z` proves `hit` (`E-027`). A single non-scan WinRM request triggers the same rule (`E-028`), while connections to `445/tcp`/`389/tcp` remain without an `92110` hit (`E-029`). The telemetry gap is closed, but the rule's missing scan specificity is confirmed as `F-003`; the PL-001 draft rules remain `DRAFT`.

---

## 1. Executive summary

This case file examines the visibility and detectability of controlled network-discovery activity in the Active Directory lab **LAB-00**. The objective is to validate the telemetry chain from network activity through local Windows/Sysmon logs to Wazuh SIEM analysis and to identify monitoring gaps.

**Overall result (ND-001 to ND-004, run on 21.12.2026):** On 21.12.2026 all four discovery phases were performed again: host discovery (`ND-001`, `10:07:51`–`10:07:53Z`), TCP SYN port scanning (`ND-002`, `10:07:53`–`10:08:04Z`), service discovery (`ND-003`, `10:08:04`–`10:08:11Z`), and DNS/AD enumeration (`ND-004`, `10:08:11Z`). From the attacker's perspective, all steps yielded a complete infrastructure and Active Directory picture: 6 reachable hosts, 13 open TCP ports on DC-01 (including `22/tcp`), service banners including domain `purpleteamlab.test`, and DNS SRV data with SOA serial `89`.

In the 2nd run, **none** of the expected Wazuh rules produced a hit. In particular, the WinRM rule `92110` known from the earlier baseline was expected in `PL-001-L3` but was **not reproduced**, because DC-01 and Alice-PC had no Sysmon events; Sysmon telemetry was present only from Bob-PC. The only observed detection came from the Suricata sensor on `ubuntu-wazuh`: Wazuh default rule `86601` captured 5 alerts for the service probes from `PL-001-L3` (4× Nmap User-Agent on `5985/tcp`, 1× Applayer mismatch on `135/tcp`). These alerts are clearly attributable to `L3` and do not count as hits for `L2` or `L4`; due to the 15-second indexing buffer they fall into overlapping query windows.

After the Sysmon reinstallation, `L3` was repeated at `15:30Z`: central Sysmon arrival is confirmed (`E-026`), and rule `92110` hit **9×** on DC-01 (`E-027`). A single non-scan WinRM request triggered the same rule (`E-028`, FP evidence), while connections to `445/tcp`/`389/tcp` stayed without an `92110` hit (`E-029`, negative test). Endpoint telemetry for `L3` therefore works, but the rule is not scan-specific. `L1`, `L2`, and `L4` remain expected `miss` results from the baseline run. The PL-001 draft rules remain `DRAFT` until tuning and a complete re-run are evidenced.

---

## 2. Environment and monitoring baseline

### 2.1 Systems and Wazuh agents

| System | Role | IP address | Wazuh agent ID | Agent version | State at check (21.12.2026) |
|---|---|---|---|---|---|
| **Kali Linux** | Attacker / scan source | `192.168.42.100` | `006` | `4.14.7` | Active (`eth0` UP) |
| **Wazuh Manager / Sensor** | Central SIEM instance, Suricata log source (`ubuntu-wazuh`) | `192.168.42.20` | `000` | `4.14.7` | Active; `/var/log/suricata/eve.json` |
| **Bob-PC** | Windows client (pilot system) | `192.168.42.30` | `010` | `4.14.7` | `active`; Sysmon telemetry present |
| **Alice-PC** | Windows client | `192.168.42.31` | `009` | `4.14.7` | `active`; Sysmon reinstalled, centrally confirmed from `11:29Z` (`E-026`) |
| **DC-01** | Domain controller | `192.168.42.40` | `011` | `4.14.7` | `active`; Sysmon reinstalled, centrally confirmed from `14:51Z` (`E-026`) |

The agent IDs were updated after the endpoints re-enrolled (`009`, `010`, `011`). Verification therefore filters by stable agent names `Alice-PC`, `BOB-PC`, and `DC01`; the sensor is queried separately via `ubuntu-wazuh` and `/var/log/suricata/eve.json`.

*Scope note:* IP `192.168.42.10` (`F4:A8:0D:B8:6D:91`) visible on the subnet belongs to the physical management adapter used for SSH access to the VMs and is not an investigation target.

### 2.2 Validated monitoring path

Each activity was checked along this chain:

`Network activity (Kali)` -> `local OS / Sysmon log (host)` -> `Wazuh agent` -> `Wazuh Manager / archive` -> `decoder & detection rule (alert)`

In addition, network-based visibility via the Suricata sensor on `ubuntu-wazuh` (rule `86601`) was evaluated. The Wazuh Manager API port `:55000` does not expose alerts; queries use the indexer through the dashboard proxy (`/api/console/proxy`) against `wazuh-alerts-*` and `wazuh-archives-*`.

---

## 3. Activities and telemetry analysis

### 3.1 ND-001 Host Discovery (`192.168.42.0/24`)

* **Time and duration:** 21.12.2026, `10:07:51Z`–`10:07:53Z` (`11:07:51`–`11:07:53` CET); Nmap runtime `1.95` s, recorded loop duration `2` s.
* **Command:** `sudo nmap -sn -n -oA ND-001_Host_Discovery 192.168.42.0/24`
* **Result (evidence E-014):** 6 reachable hosts identified: `192.168.42.10` (`F4:A8:0D:B8:6D:91`), `192.168.42.20` (`00:0C:29:06:4C:83`), `192.168.42.30` (`00:0C:29:AD:6B:4E`), `192.168.42.31` (`00:0C:29:20:04:14`), `192.168.42.40` (`00:0C:29:DC:13:B5`), and `192.168.42.100` (the scan source itself).
* **Telemetry and detection (evidence E-015, E-021):**
  * API verification for the window `10:07:51Z`–`10:08:08Z` (attack plus 15-s buffer): expectation `miss`, result `miss`, rule hits `0`, target context `0`, sensor context `0`.
  * Archive window: DC-01 had two system events; Alice-PC and Bob-PC had none; there was no Sysmon network event.
  * **Assessment:** Because Kali and the targets share a Layer-2 segment, privileged `nmap -sn` uses local ARP requests. Sysmon `Event ID 3` only applies from Layer 3/4; for L1 no active PL-001 rule is deployed yet.

### 3.2 ND-002 Port Discovery (`192.168.42.30`, `192.168.42.31`, `192.168.42.40`)

* **Time and duration:** 21.12.2026, `10:07:53Z`–`10:08:04Z` (`11:07:53`–`11:08:04` CET); Nmap runtime `10.72` s, recorded loop duration `11` s.
* **Command:** `sudo nmap -sS -n --reason -oA ND-002_Port_Discovery 192.168.42.30 192.168.42.31 192.168.42.40`
* **Result (evidence E-016):**

| Target | IP address | Open TCP ports (`syn-ack`, `ttl 128`) | Filtered/closed ports | Assessment / fingerprint |
|---|---|---|---|---|
| **Bob-PC** | `192.168.42.30` | none | 1000 filtered (`no-response`) | Windows client, active firewall; MAC `00:0C:29:AD:6B:4E` |
| **Alice-PC** | `192.168.42.31` | none | 1000 filtered (`no-response`) | Windows client, identical exposure; MAC `00:0C:29:20:04:14` |
| **DC-01** | `192.168.42.40` | `22`, `53`, `88`, `135`, `139`, `389`, `445`, `464`, `593`, `636`, `3268`, `3269`, `5985` | 987 closed (`reset`) | Active Directory domain-controller profile; MAC `00:0C:29:DC:13:B5`; `22/tcp` (`ssh`) newly observed compared with the earlier baseline |

* **Telemetry and detection (evidence E-017, E-021):**
  * Rule query `100111` in window `10:07:53Z`–`10:08:19Z`: `0` hits; expectation `miss`, result `miss` (matched).
  * Target context: `1` alert on DC-01 (rule `61102`, *Windows System error event*, `10:08:11.871Z`); no relation to the scan.
  * Sensor context: `5` alerts of rule `86601` in the window, which temporally and semantically belong to the service probes in `PL-001-L3` (see section 3.3) and not to SYN scan `L2`.
  * Archive window: DC-01 `5` system events, Alice-PC and Bob-PC `0`; no Sysmon network event (`Event ID 3`).

### 3.3 ND-003 Service Discovery (LAB-00 targets)

* **Time and duration:** Clients (`.30`, `.31`) and DC-01 (`.40`) started on 21.12.2026 at `10:08:04Z` (`11:08:04` CET). Nmap runtime clients `0.73` s, DC-01 `6.73` s; recorded loop duration `7` s (`10:08:04Z`–`10:08:11Z`).
* **Commands:**
  * `sudo nmap -sV -n --reason -p 135 -oA ND-003_Service_Discovery_Clients 192.168.42.30 192.168.42.31`
  * `sudo nmap -sV -n --reason -p 53,88,135,139,389,445,464,593,636,3268,3269,5985 -oA ND-003_Service_Discovery_DC01 192.168.42.40`
* **Result (evidence E-018, E-019):**
  * **Bob-PC (`192.168.42.30`):** `135/tcp` filtered (`no-response`).
  * **Alice-PC (`192.168.42.31`):** `135/tcp` filtered (`no-response`).
  * **DC-01 / `192.168.42.40` (`00:0C:29:DC:13:B5`):** host `DC01`, OS Windows.
    * `53/tcp` Simple DNS Plus
    * `88/tcp` Microsoft Windows Kerberos (`server time: 2026-12-21 10:08:10Z`)
    * `135/tcp` Microsoft Windows RPC
    * `139/tcp` Microsoft Windows netbios-ssn
    * `389/tcp` and `3268/tcp` Microsoft Windows Active Directory LDAP (domain `purpleteamlab.test`, site `Default-First-Site-Name`)
    * `593/tcp` Microsoft Windows RPC over HTTP 1.0
    * `5985/tcp` Microsoft HTTPAPI httpd 2.0 (SSDP/UPnP)
    * `445/tcp` (`microsoft-ds?`), `464/tcp` (`kpasswd5?`) unconfirmed; `636/tcp` and `3269/tcp` `tcpwrapped`
* **Telemetry and detection (evidence E-020, E-021, E-025):**
  * Rule query `92110` in window `10:08:04Z`–`10:08:26Z`: `0` hits; expectation `hit`, result `miss` (deviation, exit 3).
  * Target context: `3` alerts on DC-01, exclusively background events: rule `61102` (*Windows System error event*, `10:08:11.871Z`), rule `60106` (*Windows Logon Success*, `10:08:24.776Z`), and rule `60137` (*Windows User Logoff*, `10:08:24.784Z`). No relation to the scan source.
  * Archive window: DC-01 `8` events (`5` System, `3` Security), Alice-PC and Bob-PC `0`. Across the entire 21.12.2026 there were **no Sysmon events** for DC-01 or Alice-PC; Sysmon was present only from Bob-PC (`847` events, channel `Microsoft-Windows-Sysmon/Operational`). The expected Sysmon-EID-3-based rule `92110` was therefore not reproducible in this run.
  * **Network sensor (default rule `86601`, not a PL-001 custom rule):** `5` alerts on `ubuntu-wazuh` (agent `000`, `/var/log/suricata/eve.json`). The Suricata events are at `10:08:11.739685Z`–`10:08:11.907328Z`; Wazuh ingestion into the index occurred about 2 s later at `10:08:13.248Z`–`10:08:13.249Z`.
    * 4× SID `2024364` *ET SCAN Possible Nmap User-Agent Observed*: `192.168.42.100` (ports `57004`, `57008`, `57010`, `57024`) -> `192.168.42.40:5985`; HTTP `GET /nmaplowercheck1797847691`, `POST /sdk`, `GET /evox/about`, `GET /HNAP1`; User-Agent `Nmap Scripting Engine`; response `404`.
    * 1× SID `2260000` *SURICATA Applayer Mismatch protocol both directions*: `192.168.42.100:33365` -> `192.168.42.40:135`.
  * **Assessment:** The sensor alerts clearly originate from the service probing in `PL-001-L3`. Due to the 15-s tail buffer they also appear in the query windows of `L2` and `L4`; they are not L2 SYN or L4 DNS detections. The earlier observation of a `92110` alert from the first baseline was not reproducible in the 2nd run due to missing DC-01 Sysmon telemetry; after the reinstallation it was reproduced in the re-run (section 3.3.1).

#### 3.3.1 L3 re-run after Sysmon reinstallation (Run `20261221T153042Z`)

* **Time and duration:** 21.12.2026, `15:30:42Z`–`15:30:56Z`; recorded loop duration `14` s.
* **Command:** `attack/nd-003-service-discovery.sh` (unchanged from the 2nd run): `nmap -sV` against Bob-PC/Alice-PC (`135/tcp`) and DC-01 (`53,88,135,139,389,445,464,593,636,3268,3269,5985`).
* **Result (raw data in the run directory):** DC-01 again with 13 open ports including `5985/tcp` (Microsoft HTTPAPI httpd 2.0); clients `135/tcp` filtered.
* **Central telemetry (evidence E-026):** In the L3 window `15:30:42`–`15:31:11Z`, `14` Sysmon events from DC-01 and `8` from Alice-PC arrived. For the full day 21.12.2026 the archive holds `2262` Sysmon events from Alice-PC (from `11:29:25Z`) and `243` from DC-01 (from `14:51:02Z`), including `EID 3` (network connection), `EID 1` (process), and `EID 22` (DNS query).
* **Detection (evidence E-027):** Rule `92110` (*Detected WinRM activity from 192.168.42.10 to 192.168.42.40*) hit **9×** on DC-01 between `15:30:51.588Z` and `15:30:58.255Z`, each time `EID 3` on destination port `5985`. Window verification: `hit` expected/observed, `9` rule hits, `12` endpoint context, `5` sensor context, `matched=true`.
  * **Indexing buffer:** The first verification at `15:30:59Z` ran before the indexing buffer and reported `miss` (0 hits). The repeat at `15:34:01Z` against the same window proves `hit`; both are documented in the loop log.
  * **Source IP:** The alerts name `192.168.42.10` (NAT/management view), not the Kali address `192.168.42.100`. The rule therefore does not attribute the attacker host.
* **False-positive test (evidence E-028, run `20261221T153439Z`):** A single non-scan WinRM client request (`curl` HTTP `GET /wsman` on `5985/tcp`, response `405`) triggered rule `92110` **1×**. This proves the rule captures any WinRM connection and does not separate scan behavior from normal WinRM traffic (`F-003`).
* **Negative test (evidence E-029, run `20261221T153519Z`):** TCP connections to `445/tcp` and `389/tcp` on DC-01 produced `8` endpoint context events but **0** hits of rule `92110` (`miss` expected/observed, `matched=true`). An earlier negative run in the same window as the FP test was discarded due to window overlap; the correction note is in the loop log.

### 3.4 ND-004 DNS & Active Directory Discovery (`purpleteamlab.test`)

* **Time and duration:** 21.12.2026, `10:08:11Z` (`11:08:11` CET); three queries, recorded loop duration `0` s.
* **Commands:**
  * `dig @192.168.42.40 purpleteamlab.test SOA +time=2 +tries=1`
  * `dig @192.168.42.40 _ldap._tcp.dc._msdcs.purpleteamlab.test SRV +time=2 +tries=1`
  * `dig @192.168.42.40 _kerberos._tcp.purpleteamlab.test SRV +time=2 +tries=1`
* **Result (evidence E-022):** All responses via UDP/53 with `NOERROR` and authoritative (`aa`):
  * **Zone / DC hostname:** `purpleteamlab.test` is served by `dc01.purpleteamlab.test.`; `SOA` serial `89`, contact `hostmaster.purpleteamlab.test.`; additional A records `dc01.purpleteamlab.test.` -> `192.168.42.40` and `192.168.134.134`.
  * **LDAP SRV:** `_ldap._tcp.dc._msdcs.purpleteamlab.test` -> `dc01.purpleteamlab.test.:389` (priority `0`, weight `100`).
  * **Kerberos SRV:** `_kerberos._tcp.purpleteamlab.test` -> `dc01.purpleteamlab.test.:88` (priority `0`, weight `100`).
* **Telemetry and detection (evidence E-023, E-021):**
  * No rule mapping for L4 (draft rules still `DRAFT`); expected and observed: `miss`, rule hits `0`.
  * Target context: the same `3` DC-01 background alerts as in `L3` (rules `61102`, `60106`, `60137`); no DNS/query relation.
  * Archive window: DC-01 `6` events (`3` Security, `3` System), Alice-PC and Bob-PC `0`; no Sysmon events on DC-01.
  * Sensor context: `5` alerts of rule `86601` originating from `PL-001-L3` (see section 3.3); no DNS-related alerts.
  * On the source side, the unprivileged `dig` invocations leave no audit or command trace.

---

## 4. Findings and monitoring gaps

* **F-001 Blind spot for Layer-2 host discovery (ARP sweep):**
  * **Observation:** The ARP host scan (`ND-001`) enumerated 6 hosts in the subnet but generated neither target context nor sensor alerts in the Wazuh window (`E-015`: `0/0/0`).
  * **Impact:** Active hosts in the segment can be enumerated without endpoint or network telemetry.
  * **Recommendation:** Add network sensing with ARP capture (Suricata ARP events/Zeek/ARP watch) or NAC/inventory reconciliation; reserved PL-001 SID `1000001` remains untested until proven.

* **F-002 Missing target detection for half-open TCP SYN scan (`-sS`):**
  * **Observation:** The SYN scan (`ND-002`) found no open ports on the clients (1000 filtered) and 13 open ports on DC-01. Rule `100111` remained without a hit (`0` hits); no Sysmon `EID 3` occurred on DC-01. The `5` sensor alerts in the L2 window originate from `L3`, not from the SYN scan.
  * **Impact:** An attacker can map open services and domain-controller roles (`22`, `53`, `88`, `389`, `445`, `5985`) without triggering a SIEM warning on the Windows targets.
  * **Recommendation:** Enable Windows Firewall drop logging (`pfirewall.log`) with forwarding to Wazuh, test draft rules `100110`/`100111` against real telemetry, and introduce Suricata SYN rule `1000002`.

* **F-003 WinRM rule `92110` fires but is not scan-specific (FP confirmed); missing telemetry from the 2nd run is now resolved:**
  * **Observation:** In the 2nd run, `PL-001-L3` expected a `92110` hit but observed `0` hits because DC-01 and Alice-PC delivered no Sysmon events to Wazuh (`E-021`). After `Sysmon` was reinstalled, central arrival is confirmed (`E-026`) and the L3 re-run triggered `92110` **9×** on DC-01 (`E-027`). A single WinRM client request without a scan triggered the same rule **1×** (`E-028`), while connections to `445/tcp`/`389/tcp` remained without an `92110` hit (`E-029`). The alerts name `192.168.42.10` as the source (NAT/management view). In addition, Wazuh default rule `86601` captured five Suricata alerts for the Nmap service probes in the 2nd run (`E-025`).
  * **Impact:** Endpoint visibility for WinRM now works, but `92110` reacts to any connection to `5985/tcp`; legitimate administrative WinRM use produces the same alert picture (false-positive noise), and a source allowlist for `.10` would also hide the scan due to the NAT view. The network sensor sees the probe character (`86601`, Nmap UA) but provides no session/authentication correlation and creates duplicate assignments through overlapping 15-s windows.
  * **Recommendation:** Tune `92110` with local child rules (draft `100120`/`100121`), keyed not on source IP but on connection patterns/scan indicators (connection bursts, Nmap UA, missing session). Add Suricata rule `1000004` (`DRAFT`) and default `86601` as network context. Validate every change with another FP and negative test in the loop log.

* **F-004 Missing telemetry for unauthenticated DNS and AD SRV discovery (`ND-004`):**
  * **Observation:** The three `dig` queries returned zone, DC hostname (`dc01.purpleteamlab.test`), SOA serial `89`, and LDAP (`389/tcp`) and Kerberos SRV (`88/tcp`). No DNS/Sysmon event occurred on DC-01; the L4 window contained only background context and the sensor alerts originating from L3.
  * **Impact:** Active Directory structures and critical services can be mapped via unauthenticated DNS queries without endpoint or SIEM traces.
  * **Recommendation:** Enable DNS diagnostic logging on DC-01 (`setup/02-dc-enable-dns-logging.ps1`), test draft rules `100130`–`100132` and Sigma/`1000003` against real logs, or add network-based DNS telemetry.

---

## 5. Baseline conclusion - ND-001 to ND-004 overview

| Test ID | Activity & method | Attacker result (Kali) | Target telemetry & Wazuh rule | Sensor telemetry (`ubuntu-wazuh`) | Key insight |
|---|---|---|---|---|---|
| **ND-001** | Host discovery (`nmap -sn`, ARP) | 6 active hosts identified in subnet | `miss`, rule hits `0`, target context `0`; no Sysmon EID 3 | `0` alerts | Endpoint telemetry does not cover Layer-2 ARP sweeps (`F-001`). |
| **ND-002** | Port discovery (`nmap -sS`) | Clients: 1000 ports filtered; DC-01: 13 open ports incl. `22` and `5985` | Rule `100111`: `0` hits, expected/observed `miss`; context `1` (background); no Sysmon EID 3 | `5` alerts (`86601`) originating from L3 | Half-open SYN scans remain blind without firewall drop logging/NIDS (`F-002`). |
| **ND-003** | Service discovery (`nmap -sV`) | Banners, domain, OS, and server time identified | 2nd run: `92110` `0` hits (Sysmon missing); re-run `15:30Z`: `92110` **`9` hits** (`hit`), context `12`, sensor `5`; FP test `1` hit, negative test `0` hits | `5` alerts (`86601`: 4× Nmap UA, 1× Applayer mismatch) in the 2nd run; `5` in the re-run | Telemetry confirmed after Sysmon reinstall; `92110` fires but is not scan-specific (FP confirmed, `F-003`). |
| **ND-004** | DNS/AD discovery (`dig`, UDP/53) | `SOA` serial `89`, LDAP (`389`) and Kerberos SRV (`88`) received | No rule mapping; expected/observed `miss`; context `3` (background); no DNS event | `5` alerts (`86601`) from L3, no DNS alerts | Unauthenticated DNS/AD reconnaissance is blind without DNS query logging (`F-004`). |

**Overall conclusion for detection engineering in LAB-00:** The second baseline confirms gaps F-001, F-002, and F-004. For F-003, the expected Wazuh hit `92110` was not reproducible in the 2nd run due to missing DC-01 Sysmon telemetry; after the Sysmon reinstallation, central telemetry is confirmed and `92110` was reproduced with 9 hits in the re-run. However, the FP test shows the rule captures any WinRM traffic and is not scan-specific. The Suricata sensor on `ubuntu-wazuh` sees the service probes via default rule `86601`. For reliable detection, LAB-00 needs (1) `92110` tuning with FP and negative tests, (2) Windows Firewall drop logging for rejected scan packets, (3) DNS query logging on the domain controller, and (4) the controlled re-run of the PL-001 draft rules with hit and negative tests.

---

## 6. Evidence register

**Note on numbering:** E-001 to E-013 document the earlier measurement series from 09–10 December 2026 and are superseded by the second run on 21.12.2026; the raw data from that period no longer exists. Current evidence is E-014 to E-029. Evidence IDs are not reused. **Convention:** `E-xxx` denotes evidence (proof artifact, also in the CSILinux CMS); `F-xxx` denotes a finding or monitoring gap. The two number ranges are separate.

| ID | Evidence / artefact | Source | Documented statement / status |
|---|---|---|---|
| **E-001** | Interface & routing check (`ip -br addr`, `ip route`) | Kali Linux (`192.168.42.100`) | Historical predecessor evidence (1st run); no longer current proof |
| **E-002** | System time & tool version (`date -Is`, `nmap --version`) | Kali Linux (`Nmap 7.991`) | Historical predecessor evidence (1st run); tool state confirmed in 2nd run |
| **E-003** | Nmap host-discovery output (`ND-001_Host_Discovery.*`) | Kali Linux | Historical predecessor evidence; superseded by E-014 |
| **E-004** | Wazuh Agent Overview & Keepalives | Wazuh Dashboard | Historical predecessor evidence; current agent IDs `006`, `009`, `010`, `011`, `000` |
| **E-005** | Wazuh archive events from the first series | `wazuh-archives-4.x-2026.12.09` | Historical predecessor evidence; superseded by E-015/E-021 |
| **E-006** | Nmap port-discovery output (`ND-002_Port_Discovery.nmap`) | Kali Linux | Historical predecessor evidence; superseded by E-016 |
| **E-007** | Kali `sudo` archive entry (Rule `5402`, Agent `006`) | `wazuh-archives-4.x-2026.12.09` | Historical predecessor evidence; not separately curated in 2nd run |
| **E-008** | Threat-hunting & alert review ND-002 | Wazuh Dashboard | Historical predecessor evidence; superseded by E-017 |
| **E-009** | Nmap service-discovery outputs | Kali Linux | Historical predecessor evidence; superseded by E-018/E-019 |
| **E-010** | Kali `sudo` archive entry ND-003 | `wazuh-archives-4.x-2026.12.10` | Historical predecessor evidence; not separately curated in 2nd run |
| **E-011** | DC-01 Sysmon `EID 3` & Wazuh Rule `92110` | First measurement series | Historical predecessor evidence; not reproduced in 2nd run (see E-020/E-021), reproduced in the L3 re-run (E-027) |
| **E-012** | DNS & AD SRV queries (`ND-004_DNS_Discovery.txt`) | Kali Linux | Historical predecessor evidence; superseded by E-022 |
| **E-013** | Threat-hunting review ND-004 | Wazuh Archives | Historical predecessor evidence; superseded by E-023/E-025 |
| **E-014** | Nmap host-discovery output (`E-014-nd-001-host-discovery.nmap`) | Kali Linux | 6 reachable hosts on 21.12.2026; runtime `1.95` s |
| **E-015** | Wazuh verification ND-001 (`E-015-nd-001-wazuh-verify.json`) | Dashboard proxy (`wazuh-alerts-*`) | Window `10:07:51`–`10:08:08Z`: `miss` expected/observed, rule hits `0`, target context `0`, sensor `0` |
| **E-016** | Nmap port-discovery output (`E-016-nd-002-port-discovery.nmap`) | Kali Linux | Clients 1000 ports filtered; DC-01 13 open ports incl. `22/tcp`; runtime `10.72` s |
| **E-017** | Wazuh verification ND-002 (`E-017-nd-002-wazuh-verify.json`) | Dashboard proxy | Rule `100111`: `0` hits, `miss` expected/observed; target context `1`, sensor `5` (from L3) |
| **E-018** | Nmap service-discovery clients (`E-018-nd-003-service-discovery-clients.nmap`) | Kali Linux | `135/tcp` on Bob-PC and Alice-PC filtered (`no-response`) |
| **E-019** | Nmap service-discovery DC-01 (`E-019-nd-003-service-discovery-dc01.nmap`) | Kali Linux | Services/banners incl. domain `purpleteamlab.test`, host `DC01`, OS Windows; runtime `6.73` s |
| **E-020** | Wazuh verification ND-003 (`E-020-nd-003-wazuh-verify.json`) | Dashboard proxy | Rule `92110`: `0` hits, expected `hit` / observed `miss`; target context `3`, sensor `5` (`86601`) |
| **E-021** | Sysmon coverage 21.12.2026 (`E-021-nd-003-sysmon-coverage-2026-12-21.json`) | `wazuh-archives-*` | DC-01 and Alice-PC without Sysmon events; only Bob-PC with `847` Sysmon events; explains L3 deviation |
| **E-022** | DNS/AD SRV queries (`E-022-nd-004-dns-discovery.txt`) | Kali Linux (`dig 9.20.31`) | `NOERROR`/`aa`; SOA serial `89`; LDAP SRV `:389`, Kerberos SRV `:88` on `dc01.purpleteamlab.test.` |
| **E-023** | Wazuh verification ND-004 (`E-023-nd-004-wazuh-verify.json`) | Dashboard proxy | No rule mapping; `miss`; target context `3` (background), sensor `5` (from L3) |
| **E-024** | PL-001 verification overview (`E-024-pl-001-verify-run-20261221T100751Z.json`) | Dashboard proxy | L1/L2/L4 `matched=true`, L3 `matched=false`; valid name-based check `10:16:25`–`10:16:27Z` |
| **E-025** | Suricata default alerts L3 (`E-025-pl-001-l3-suricata-86601-extract.json`) | `wazuh-alerts-*`, `ubuntu-wazuh` | 5× rule `86601`: 4× Nmap UA on `5985/tcp`, 1× Applayer mismatch on `135/tcp`; event time `10:08:11.739`–`.907Z` |
| **E-026** | Sysmon central coverage 21.12.2026 (`E-026-sysmon-central-coverage-2026-12-21.json`) | `wazuh-archives-*` | Alice-PC `2262` Sysmon events (from `11:29:25Z`), DC-01 `243` (from `14:51:02Z`); L3 window: `14` DC-01 + `8` Alice-PC; channels/EIDs incl. `3`, `1`, `22` |
| **E-027** | PL-001-L3 hit `92110` (`E-027-pl-001-l3-92110-hit-20261221T153042Z.json`) | `wazuh-alerts-*`, run `20261221T153042Z` | Re-run `15:30Z`: rule `92110` **9×** on DC-01 (`15:30:51`–`15:30:58Z`, `5985/tcp`, source IP `192.168.42.10`); `hit`, context `12`, sensor `5`, `matched=true` |
| **E-028** | PL-001-L3 FP test `92110` (`E-028-pl-001-l3-fp-92110-20261221T153439Z.json`) | `wazuh-alerts-*`, run `20261221T153439Z` | Single WinRM request (`GET /wsman`, HTTP `405`) → **1×** `92110`; proves missing scan specificity (`F-003`) |
| **E-029** | PL-001-L3 negative test `92110` (`E-029-pl-001-l3-negative-92110-20261221T153519Z.json`) | `wazuh-alerts-*`, run `20261221T153519Z` | `445/tcp` + `389/tcp` → **0** `92110` hits with `8` endpoint context events; `miss`, `matched=true` |

### 6.1 Mapping finding (F) ↔ evidence (E) and CSILinux CMS

In the CSILinux CMS, proof files carry the prefix `E` (evidence). This matches the evidence register of this case file; findings remain separate and carry `F`.

| Finding | Core statement | Supporting evidence (CMS `E-xxx`) |
|---|---|---|
| **F-001** | ARP-based host discovery remains blind at endpoint/sensor level | `E-014`, `E-015` |
| **F-002** | Half-open SYN scan produces no target event; `100111` without a hit | `E-016`, `E-017` |
| **F-003** | `92110` fires after telemetry proof but is not scan-specific (FP) | `E-020`, `E-021`, `E-025`, `E-026`, `E-027`, `E-028`, `E-029` |
| **F-004** | Unauthenticated DNS/AD SRV discovery stays blind without DNS query logging | `E-022`, `E-023` |

---

## 7. PL-001 Purple Loop - baseline run and next iteration

The documented state from ND-001 to ND-004 is the **baseline**. PL-001 turns it into an iterative detection-engineering process:

1. **Attack:** Repeat the same controlled reconnaissance step inside the authorized LAB-00.
2. **Detect:** Review source, host, and network-sensor telemetry as well as Wazuh/Suricata.
3. **Find the gap:** Compare expected against actually observed events and alerts.
4. **Write the rule:** Create or specifically refine a detection rule for the evidenced behavior.
5. **Re-run:** Repeat the same attack with the new rule in place and check for regressions.
6. **Secure proof:** Record time window, rule ID, result, and raw data in the PL-001 loop log and evidence register.

### 7.1 Completed baseline run (Run ID `20261221T100751Z`)

`run-all.sh` executed ND-001 to ND-004 on 21.12.2026 between `10:07:51Z` and `10:08:11Z`. `verify-run.sh` switched verification to stable agent names (`Alice-PC`, `BOB-PC`, `DC01`) and additionally queried the sensor `ubuntu-wazuh` (`/var/log/suricata/eve.json`). The first API query around `10:12:50`–`10:12:51Z` still filtered on old agent IDs (`007`, `008`, `009`) and was corrected in `loop-log.md` as invalid; the valid query is from `10:16:25`–`10:16:27Z` (`E-024`).

| Loop | Finding | Attack | Expectation / rule | Result | Rule hits | Target context | Sensor context | Query window UTC |
|---|---|---|---|---|---|---|---|---|
| **L1** | F-001 | `nd-001-host-discovery.sh` | `miss` / no rule | `miss` (matched) | `0` | `0` | `0` | `10:07:51`–`10:08:08Z` |
| **L2** | F-002 | `nd-002-port-discovery.sh` | `miss` / `100111` | `miss` (matched) | `0` | `1` (background) | `5` (from L3) | `10:07:53`–`10:08:19Z` |
| **L3** | F-003 | `nd-003-service-discovery.sh` | `hit` / `92110` | `miss` (deviation) | `0` | `3` (background) | `5` (`86601`) | `10:08:04`–`10:08:26Z` |
| **L4** | F-004 | `nd-004-dns-discovery.sh` | `miss` / no rule | `miss` (matched) | `0` | `3` (background) | `5` (from L3) | `10:08:11`–`10:08:26Z` |

**Window and sensor note:** The query window includes a 15-second indexing buffer after attack end. As a result, consecutive loop windows overlap (L2/L3 from `10:08:04`–`10:08:19Z`, L3/L4 from `10:08:11`–`10:08:26Z`). Target context (DC-01 rules `61102`, `60106`, `60137`) and sensor alerts (`86601`) are therefore listed separately and do not decide the verdict for loops without a rule ID. The five `86601` alerts temporally and semantically belong to the L3 service probes.

### 7.2 L3 re-run and rule validation (runs `20261221T153042Z`, `20261221T153439Z`, `20261221T153519Z`)

After the Sysmon reinstallation, `L3` was repeated in a targeted way and extended with an FP and a negative test:

| Test | Run ID | Attack | Expectation / rule | Result | Rule hits | Target context | Sensor context | Evidence |
|---|---|---|---|---|---|---|---|---|
| **Positive (L3 re-run)** | `20261221T153042Z` | `nd-003-service-discovery.sh` | `hit` / `92110` | `hit` (`matched`) | **`9`** | `12` | `5` | `E-026`, `E-027` |
| **False positive** | `20261221T153439Z` | `nd-003-fp-winrm.sh` | `hit` / `92110` (FP evidence) | `hit` | **`1`** | `2` | `2` | `E-028` |
| **Negative** | `20261221T153519Z` | `nd-003-negative.sh` | `miss` / `92110` | `miss` (`matched`) | **`0`** | `8` | `0` | `E-029` |

**Notes:** The first L3 verification at `15:30:59Z` ran before the indexing buffer (`0` hits) and was corrected at `15:34:01Z` against the same window with `9` hits. An earlier negative run in the same window as the FP test was discarded as an overlap; the valid run is the isolated `20261221T153519Z`. The `92110` alerts name `192.168.42.10` as the source (NAT view).

### 7.3 Status and next steps

**Status:** The PL-001 baseline run and API verification are complete. Central Sysmon arrival from DC-01 and Alice-PC is confirmed (`E-026`), the L3 hit `92110` is reproduced (`E-027`), and FP and negative tests are documented (`E-028`, `E-029`). None of the PL-001 draft rules is `TESTED`; all rules in `detection/` remain `DRAFT`. `92110` is an existing Wazuh rule, not a PL-001 custom rule.

**Next steps:**

1. Tune `92110` with draft child rules `100120`/`100121` (connection patterns/scan indicators instead of a source allowlist) and evidence another FP and negative test.
2. Re-check baseline `L1`/`L2`/`L4` with the now-available Sysmon telemetry: whether `L2` now produces Sysmon `EID 3` on DC-01 and whether `L4` becomes visible as Sysmon `EID 22` (DNS query).
3. Test firewall drop logging (`setup/01`), DNS logging (`setup/02`), and the PL-001 rules (`100110`/`100111`, `100120`/`100121`, `100130`–`100132`, Suricata `1000002`–`1000004`) against real telemetry and document in the loop log.
4. Keep raw evidence in `lab/fallakten/00-002/runs/` (gitignored); curated extracts are under `docs/fallakten/evidence/00-002/`.
