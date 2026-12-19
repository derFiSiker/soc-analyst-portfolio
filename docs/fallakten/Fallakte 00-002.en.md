# CASE FILE 00-002 - Network discovery, telemetry, and detection in LAB-00

| Case attribute | Entry |
|---|---|
| **Case number** | CASE FILE 00-002 |
| **Case type** | Purple Team / SOC Detection Engineering |
| **Environment** | LAB-00 (`192.168.42.0/24` / domain `purpleteamlab.test`) |
| **Status** | ND-001 to ND-004 baseline complete; first PL-001 Purple Loop run pending |
| **Source system** | Kali Linux (`192.168.42.100`, interface `eth0`, Nmap `7.991`, `dig 9.20.30`) |
| **Target systems** | DC-01 (`192.168.42.40`), Alice-PC (`192.168.42.31`), Bob-PC (`192.168.42.30`) |
| **SIEM / telemetry** | Wazuh manager (`192.168.42.20`, v4.14.7), Windows Event Logs, Sysmon |

## 1. Executive summary

This case file examines the visibility and detectability of controlled network-discovery activity in the LAB-00 Active Directory environment. The objective is to validate the telemetry path from network activity through local Windows/Sysmon logs to Wazuh SIEM analysis, and to identify monitoring gaps.

**Baseline result (ND-001 to ND-004):** Four common reconnaissance phases were performed between 9 and 10 December 2026: host discovery (`ND-001`), TCP SYN port scanning (`ND-002`), service discovery (`ND-003`), and DNS/Active Directory enumeration (`ND-004`). All four steps yielded useful infrastructure information to the operator, while target-side visibility was limited. The local ARP sweep (`ND-001`), half-open SYN scan (`ND-002`), and unauthenticated UDP/53 DNS queries (`ND-004`) produced no target-side detection events. Active service probing (`ND-003`, `nmap -sV`) generated a useful Sysmon network event (`Event ID 3`) on DC-01 and triggered Wazuh rule `92110` / `T1021.006` when the probe reached WinRM (`5985/tcp`).

The completed baseline is the starting point, not the end of this case file. PL-001 now applies a repeatable Purple Loop to those findings: **Attack → Detect → Find the gap → Write the rule → Re-run → Prove the detection**. The loop scaffold is prepared; no first verified run has been recorded yet.

## 2. Environment and monitoring baseline

### 2.1 Systems and Wazuh agents

| System | Role | IP address | Wazuh agent ID | Agent version | State at check |
|---|---|---|---|---|---|
| **Kali Linux** | Scan source | `192.168.42.100` | `006` | `4.14.7` | Active (`eth0` UP) |
| **Wazuh manager** | Central SIEM | `192.168.42.20` | — | `4.14.7` | Active |
| **Bob-PC** | Windows client (pilot) | `192.168.42.30` | `009` | `4.14.7` | `active` |
| **Alice-PC** | Windows client | `192.168.42.31` | `007` | `4.14.7` | `active` |
| **DC-01** | Domain controller | `192.168.42.40` | `008` | `4.14.7` | `active` |

**Scope note:** IP `192.168.42.10` (`F4:A8:0D:B8:6D:91`) visible on the subnet belongs to the physical management adapter used for SSH access to the VMs. It is not an investigation target.

### 2.2 Validated monitoring path

Each activity was checked along this path:

`Network activity (Kali)` → `local OS / Sysmon log (host)` → `Wazuh agent` → `Wazuh manager / archive` → `decoder and detection rule (alert)`

## 3. Activities and telemetry analysis

### 3.1 ND-001 - Host discovery (`192.168.42.0/24`)

- **Time and duration:** 9 December 2026, approximately 12:23 CET; runtime `1.93` seconds.
- **Command:** `sudo nmap -sn -n -oA ND-001_Host_Discovery 192.168.42.0/24`
- **Result (evidence E-003):** Six reachable hosts were identified: `192.168.42.10`, `.20`, `.30`, `.31`, `.40`, and `.100`.
- **Target telemetry (Bob-PC / agent `009`):** The `wazuh-archives-4.x-2026.12.09` index contained two unrelated events in the surrounding period: Sysmon `EID 22` (`lsass.exe` DNS query for `BOB-PC` at `11:24:01.694Z`; unrelated because Nmap used `-n`) and Sysmon `EID 7` (`explorer.exe` loaded `taskschd.dll` at `11:29:37.190Z`; ordinary Windows activity).

**Assessment:** Kali and the targets share a Layer-2 segment, so privileged `nmap -sn` uses local ARP requests. Sysmon `Event ID 3` covers Layer 3/4 activity and therefore does not provide target-side visibility for this ARP sweep.

### 3.2 ND-002 - Port discovery (`192.168.42.30`, `.31`, `.40`)

- **Scan start evidence:** 9 December 2026 at `18:18:31` CET (`+01:00`) / `2026-12-09T17:18:31.822Z`, supported by the `sudo` archive entry from agent `006` (Kali) in `wazuh-archives-4.x-2026.12.09`, rule `5402` (`journald`); runtime `8.56` seconds.
- **Command:** `sudo nmap -sS -n --reason -oA ND-002_Port_Discovery 192.168.42.30 192.168.42.31 192.168.42.40`
- **Result (evidence E-006):**

| Target | IP address | Open TCP ports (`syn-ack`, `ttl 128`) | Filtered ports (`no-response`) | Assessment / fingerprint |
|---|---|---|---|---|
| **Bob-PC** | `192.168.42.30` | `135/tcp` (`msrpc`) | 999 | Windows client, active firewall |
| **Alice-PC** | `192.168.42.31` | `135/tcp` (`msrpc`) | 999 | Windows client, same exposure |
| **DC-01** | `192.168.42.40` | `53`, `88`, `135`, `139`, `389`, `445`, `464`, `593`, `636`, `3268`, `3269`, `5985` | 988 | Active Directory domain-controller profile |

- **Source telemetry (agent `006`):** The `sudo` command was verified in the archive through `journald`, rule `5402`, MITRE `T1548.003`.
- **Target telemetry (agents `007`, `008`, `009`):** During `18:18`–`18:21` CET, DC-01 showed ordinary authentication/Kerberos events and unrelated Sysmon activity (for example `EID 11`, `svchost.exe` / `lastalive0.dat` at `18:08:11` CET). No Sysmon network event (`EID 3`) or Wazuh alert for `192.168.42.100` was found. With `-sS`, Nmap sends an RST after a SYN-ACK instead of completing the TCP handshake.

### 3.3 ND-003 - Service discovery (LAB-00 targets)

- **Time:** Clients `.30` and `.31` were scanned on 10 December 2026 at `13:50:24` CET; Nmap started at `13:51 +0100` (runtime `6.69` seconds). DC-01 `.40` was scanned at `13:53:32` CET; Nmap started at `13:53 +0100` (runtime `6.77` seconds). Agent `006`, rule `5402`, recorded the latter at `2026-12-10T12:53:49.704Z` (`13:53:49 +01:00`).
- **Commands:**

```text
sudo nmap -sV -n --reason -p 135 -oA ND-003_Service_Discovery_Clients 192.168.42.30 192.168.42.31
sudo nmap -sV -n --reason -p 53,88,135,139,389,445,464,593,636,3268,3269,5985 -oA ND-003_Service_Discovery_DC01 192.168.42.40
```

- **Identified services (`syn-ack`, `ttl 128`, Windows):**
  - `192.168.42.30` (`00:0C:29:AD:6B:4E`): `135/tcp` (`msrpc`), Microsoft Windows RPC.
  - `192.168.42.31` (`00:0C:29:20:04:14`): `135/tcp` (`msrpc`), Microsoft Windows RPC.
  - DC-01 / `192.168.42.40` (`00:0C:29:36:EA:BE`): `53/tcp` Simple DNS Plus; `88/tcp` Microsoft Windows Kerberos (server time `12:53:53Z`); `135/tcp` Microsoft Windows RPC; `139/tcp` NetBIOS; `389/tcp` and `3268/tcp` Active Directory LDAP (`purpleteamlab.test`, `Default-First-Site-Name`); `593/tcp` RPC over HTTP 1.0; `5985/tcp` Microsoft HTTPAPI 2.0. Ports `445` (`microsoft-ds?`), `464` (`kpasswd5?`), `636` (`tcpwrapped`), and `3269` (`tcpwrapped`) were unconfirmed or wrapped.

- **Target telemetry (DC-01 / agent `008`):** Sysmon `Event ID 3` (`NetworkConnect`) at `2026-12-10 12:53:53.027 UTC` / `13:53:53 +01:00`, from `192.168.42.100:47192` to `192.168.42.40:5985` (`tcp`, `initiated: false`, `Image: System`).
- **Wazuh detection:** Rule `92110`, level `4`, “Detected WinRM activity from 192.168.42.100 to 192.168.42.40” (`MITRE T1021.006` / `T1021`).

**Assessment:** The completed connection and service probes from `-sV` produced the first target-side network and detection telemetry. The alert was caused by service probing on WinRM; it does not establish that a WinRM session or authentication took place. This is a false-positive context that the detection logic must account for.

### 3.4 ND-004 - DNS and Active Directory discovery (`purpleteamlab.test`)

- **Period:** 10 December 2026, `14:08:57`–`14:10:36` CET / `13:08:57Z`–`13:10:36Z`; individual queries at `14:09:32`, `14:09:58`, and `14:10:18` CET.
- **Commands:**

```text
dig @192.168.42.40 purpleteamlab.test SOA +time=2 +tries=1
dig @192.168.42.40 _ldap._tcp.dc._msdcs.purpleteamlab.test SRV +time=2 +tries=1
dig @192.168.42.40 _kerberos._tcp.purpleteamlab.test SRV +time=2 +tries=1
```

- **DNS and AD information returned:** UDP/53 responses were `NOERROR` and authoritative (`aa`). The zone `purpleteamlab.test` was served by `dc01.purpleteamlab.test.` (`192.168.42.40`), SOA serial `70`, contact `hostmaster.purpleteamlab.test.`. LDAP SRV resolved to `dc01.purpleteamlab.test.:389` (priority `0`, weight `100`); Kerberos SRV resolved to `dc01.purpleteamlab.test.:88` (priority `0`, weight `100`).
- **Target telemetry (DC-01 / agent `008`):** Eight archive entries appeared between `14:08:50` and `14:10:45` CET, all ordinary Windows logon/logoff events and none linked to `192.168.42.100` or UDP/53.
- **Source telemetry (Kali / agent `006`):** Six archive entries in the same period were related to `CRON` / `systemd` (`phpsessionclean.service`); no audit or command log for the unprivileged `dig` queries was present.

## 4. Findings and monitoring gaps

### F-001 - Layer-2 host discovery (ARP sweep) is not visible to endpoint telemetry

- **Observation:** An unauthenticated ARP host scan in the local subnet (`ND-001`) is not visible in Windows Event Logs / Sysmon and generated no Wazuh alert.
- **Impact:** Active hosts can be enumerated without endpoint telemetry.
- **Recommendation:** Add network sensors such as Suricata/Zeek on a SPAN port or gateway, or use ARP monitoring / NAC to detect Layer-2 reconnaissance.

### F-002 - No endpoint telemetry or detection for a half-open TCP SYN scan (`-sS`)

- **Observation:** The TCP SYN scan (`ND-002`) against DC-01, Alice-PC, and Bob-PC produced neither Sysmon `Event ID 3` nor a Wazuh detection alert despite active agents `007`, `008`, and `009`. Only the `sudo` command on the monitored source (Kali, agent `006`) was logged.
- **Impact:** An unmonitored source can map open services and domain-controller roles (`53`, `88`, `389`, `445`, `5985`) without a SIEM warning on the Windows targets.
- **Recommendation:** Enable Windows Firewall drop logging (`pfirewall.log`) and forward it to Wazuh; add a network IDS such as Suricata to identify SYN-scan patterns.

### F-003 - Service probing triggers WinRM rule `92110` / `T1021.006`

- **Observation:** During `ND-003`, `nmap -sV` against DC-01 generated Sysmon `Event ID 3` from `192.168.42.100:47192` and triggered Wazuh rule `92110` (level `4`, “Detected WinRM activity”, MITRE `T1021.006`) on agent `008`. No actual WinRM session or authentication was established.
- **Impact:** Service-discovery probes can trigger a lateral-movement alert, creating false positives or obscuring real WinRM activity.
- **Recommendation:** Add context to the detection (for example, correlate with HTTP/WinRM payloads or authentication/session events) and account for `nmap -sV` probes in SOC triage.

### F-004 - No telemetry for unauthenticated DNS and AD SRV discovery (`ND-004`)

- **Observation:** Targeted `dig` SOA, LDAP SRV, and Kerberos SRV queries against DC-01 (`192.168.42.40`, UDP/53) returned the zone, domain-controller hostname, and LDAP (`389/tcp`) / Kerberos (`88/tcp`) services without useful discovery or DNS-query events on DC-01 (`008`) or Kali (`006`).
- **Impact:** An operator can map Active Directory structure and critical services through unauthenticated DNS queries without endpoint or SIEM traces.
- **Recommendation:** Enable DNS query/analytical logging on the DNS server or add network DNS telemetry, and monitor unusual SRV and zone queries.

## 5. Baseline conclusion: ND-001 to ND-004

| Test | Activity and method | Result on Kali | Source telemetry (`006`) | Target telemetry (`007`–`009`) | Wazuh detection | Key finding |
|---|---|---|---|---|---|---|
| **ND-001** | Host discovery (`nmap -sn`, ARP) | Six active subnet hosts | `sudo` execution, not separately analyzed | No Sysmon `EID 3`; ARP is Layer 2 | None | Endpoint telemetry does not cover Layer-2 ARP sweeps (`F-001`). |
| **ND-002** | Port discovery (`nmap -sS`) | Clients: `135/tcp`; DC-01: 12 open AD ports | `sudo` log verified at `17:18:31.822Z`, rule `5402` | No Sysmon `EID 3`; half-open scan did not complete handshake | None | Half-open SYN scans remain invisible without firewall drop logs or NIDS (`F-002`). |
| **ND-003** | Service discovery (`nmap -sV`) | Services, banners, domain, and server time identified | `sudo` log verified at `12:53:49.704Z`, rule `5402` | Sysmon `EID 3` on DC-01 (`5985/tcp` from `.100:47192`) | **Rule `92110`**, level 4, `T1021.006` | Active service probes trigger the first target event and alert, with false-positive context (`F-003`). |
| **ND-004** | DNS and AD discovery (`dig`, UDP/53) | SOA, LDAP (`389`), and Kerberos SRV (`88`) returned | No `dig` trace; unprivileged command | No DNS/Sysmon event linked to `.100` | None | Unauthenticated DNS/AD discovery is invisible without DNS query logging (`F-004`). |

**Detection engineering conclusion:** Host-based Windows logs and Sysmon alone are insufficient to detect network reconnaissance early. Of four common discovery steps, only one probe (`ND-003`, `5985/tcp`) was visible on a target. Improving coverage requires (1) network sensors such as Suricata/Zeek for ARP, SYN scans, and DNS, (2) Windows Firewall drop logging for rejected scan traffic, and (3) DNS query logging on the domain controller.

## 6. Evidence register

| ID | Evidence / artefact | Source | Documented statement |
|---|---|---|---|
| **E-001** | Interface and route check (`ip -br addr`, `ip route`) | Kali Linux (`192.168.42.100`) | Network interface and route state |
| **E-002** | System time and tool version (`date -Is`, `nmap --version`) | Kali Linux (`Nmap 7.991`) | Test time and tool version |
| **E-003** | Nmap host-discovery output (`ND-001_Host_Discovery.*`) | Kali Linux | Hosts discovered during ND-001 |
| **E-004** | Wazuh agent overview and keepalives (`006`–`009`) | Wazuh dashboard | Agent state |
| **E-005** | Wazuh archive events (`EID 22`, `EID 7` for agent `009`) | `wazuh-archives-4.x-2026.12.09` | Unrelated events around ND-001 |
| **E-006** | Nmap port-discovery output (`ND-002_Port_Discovery.nmap`) | Kali Linux | ND-002 scan results |
| **E-007** | Kali `sudo` archive entry (`17:18:31.822Z`, rule `5402`, agent `006`) | `wazuh-archives-4.x-2026.12.09` | Source-side command record |
| **E-008** | Threat-hunting and alert review (ND-002, `18:18`–`18:21` CET) | Wazuh dashboard (`007`, `008`, `009`) | No corresponding target alert found |
| **E-009** | Nmap service-discovery output (`ND-003_Service_Discovery_Clients.*`, `_DC01.*`) | Kali Linux | ND-003 service results |
| **E-010** | Kali `sudo` archive entry (`12:53:49.704Z`, rule `5402`, agent `006`) | `wazuh-archives-4.x-2026.12.10` | Source-side command record |
| **E-011** | DC-01 Sysmon `EID 3` and Wazuh rule `92110` (`12:53:53.027Z`, `5985/tcp`) | `wazuh-archives-4.x-2026.12.10` | Target-side service-probe event and alert |
| **E-012** | DNS and AD SRV queries (`ND-004_DNS_Discovery.txt`, `dig` SOA/SRV) | Kali Linux | DNS query output |
| **E-013** | Threat-hunting review (ND-004, `14:08:50`–`14:10:45` CET, agents `006` and `008`) | Wazuh archives | No related discovery events found |

## 7. PL-001 Purple Loop - next investigation phase

The results of ND-001 to ND-004 are the documented **baseline**. PL-001 turns the findings into a repeatable detection-engineering cycle:

1. **Attack:** Repeat the same controlled reconnaissance step inside the authorized LAB-00.
2. **Detect:** Review source, host, and network-sensor telemetry in Wazuh / Suricata.
3. **Find the gap:** Compare expected telemetry with the events and alerts actually observed.
4. **Write the rule:** Create or tune a detection rule for the behavior supported by evidence.
5. **Re-run:** Repeat the same activity with the rule in place and check for regressions.
6. **Prove the detection:** Record the time window, rule ID, result, and raw evidence in the PL-001 loop log and evidence register.

**Current state:** The runner and test scaffold are in place. The first run and its corresponding re-run are still pending, so none of the new rules is presented as successfully validated. Findings F-001 to F-004 and the ND-001 to ND-004 results remain the verified starting point.
