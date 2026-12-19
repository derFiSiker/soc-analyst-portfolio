# CASE FILE 00-001 - LAB-00 setup and technical validation

| Case attribute | Entry |
|---|---|
| **Case number** | CASE FILE 00-001 |
| **Case type** | Purple Team / Lab Foundation |
| **Project** | Purple Team Home Lab |
| **Environment** | LAB-00 / domain `purpleteamlab.test` |
| **Documentation date** | 4 November 2026 |
| **Status** | Lab setup and partial validation documented; the complete monitoring chain has not yet been demonstrated |
| **Scope** | Virtualized Windows Active Directory lab and initial telemetry components |

## 1. Executive summary

This case file documents the setup of LAB-00 as a virtualized environment for controlled attack simulations and subsequent technical and security investigations.

At the documented point, the environment consists of a Windows Active Directory domain with DC-01 as the domain controller and Alice-PC and Bob-PC as clients. The Wazuh agent and Sysmon were installed on Alice-PC. Domain-controller discovery succeeded after DC-01 was powered on.

**Result:** The basic Windows lab is in place. Local telemetry components are installed on Alice-PC, and the Wazuh agent service started successfully. The available evidence does not yet demonstrate the complete monitoring chain from local event generation to centralized detection.

## 2. Environment and technical baseline

### 2.1 Systems

| System | Role | Documented state |
|---|---|---|
| **DC-01** | Windows Server / domain controller | Virtual machine configured; domain-controller discovery succeeded after startup |
| **Alice-PC** | Windows client | Windows 10 Pro for Workstations, build `19045`; domain member; Sysmon and Wazuh agent installed |
| **Bob-PC** | Windows client | Virtual machine configured; further technical validation is not documented in this case file |
| **Wazuh manager** | Central monitoring | Manager address `192.168.42.20` configured during agent installation on Alice-PC |

### 2.2 Validated Alice-PC and Active Directory details

| Attribute | Observation |
|---|---|
| Computer name | `ALICE-PC` |
| Operating system | Windows 10 Pro for Workstations |
| Build | `19045` |
| User context | `alice-pc\alice` |
| Domain | `purpleteamlab.test` |
| `PartOfDomain` | `True` |
| Primary DNS suffix | `purpleteamlab.test` |
| IPv4 address | `192.168.42.31` |
| Subnet mask | `255.255.255.0` |
| DNS server | `192.168.42.40` |
| Default gateway | Not configured in the recorded output |
| Group policy | `Default Domain Policy` shown as applied; source `DC01.purpleteamlab.test` |

### 2.3 Monitoring chain

The monitoring path must be validated in separate steps:

`Windows / Sysmon` → `local event log` → `Wazuh agent` → `Wazuh manager` → `decoder / detection rule` → `alert`

Installing a component or successfully starting a service does not, by itself, prove that the entire chain works.

## 3. Implementation and technical checks

### LAB-001 - Validate Alice-PC domain connectivity

- **Documented check date:** 4 November 2026
- **Checks:** Hostname, operating system, user context, IP and DNS configuration, domain state, domain-controller discovery, and group policy.
- **Observation:** `PartOfDomain = True`; domain `purpleteamlab.test`; DNS server `192.168.42.40`.

The initial `nltest /dsgetdc:purpleteamlab.test` command failed with `1355 - ERROR_NO_SUCH_DOMAIN`. DC-01 was powered off at the time.

After DC-01 was powered on, the query was repeated. Alice-PC located `DC01.purpleteamlab.test` at `192.168.42.40`, and the command completed successfully.

**Assessment:** The initial failure is explained by the virtual machine's state. The successful retry confirms domain-controller discovery while DC-01 is running; a persistent domain-configuration problem is not established.

### LAB-002 - Install the Wazuh agent on Alice-PC

- **Agent version:** `4.14.7-1`
- **Configured manager:** `192.168.42.20`
- **Agent name:** `Alice-PC`

Download:

```powershell
Invoke-WebRequest -Uri https://packages.wazuh.com/4.x/windows/wazuh-agent-4.14.7-1.msi -OutFile $env:tmp\wazuh-agent
```

Installation:

```powershell
msiexec.exe /i $env:tmp\wazuh-agent /q WAZUH_MANAGER='192.168.42.20' WAZUH_AGENT_NAME='Alice-PC'
```

Start the service:

```powershell
NET START Wazuh
```

The recorded output confirms that the Wazuh service started successfully.

**Assessment:** The local installation, supplied parameters, and successful service start are documented. Registration with the manager and transmission of specific events are not proven by these steps.

### LAB-003 - Install Sysmon on Alice-PC

The `C:\Sysmon` directory was created. The Sysinternals package was downloaded and extracted. `sysmonconfig-15.21.xml` from Sysmon Modular was used as the configuration baseline and saved as `C:\Sysmon\sysmonconfig.xml`.

```powershell
$dir = "C:\Sysmon"
New-Item -ItemType Directory -Path $dir -Force

Invoke-WebRequest -Uri "https://download.sysinternals.com/files/Sysmon.zip" -OutFile "$dir\Sysmon.zip"

Expand-Archive "$dir\Sysmon.zip" -DestinationPath $dir -Force
```

Configuration source:

```text
https://github.com/olafhartong/sysmon-modular/releases/download/configs-a45dedb13a43/sysmonconfig-15.21.xml
```

Installation:

```powershell
Set-Location C:\Sysmon
.\Sysmon64.exe -accepteula -i .\sysmonconfig.xml
```

**Assessment:** Sysmon installation and its configuration baseline are documented. The installed binary version, local event generation, and forwarding to Wazuh have not been conclusively confirmed by the available evidence.

### Result overview

| Component / check | Result |
|---|---|
| Windows Active Directory environment | DC-01 and two Windows clients configured |
| Alice-PC domain membership | `PartOfDomain = True` |
| Domain-controller discovery while DC-01 was off | Error `1355` |
| Domain-controller discovery while DC-01 was on | Successful |
| Group policy | `Default Domain Policy` displayed |
| Wazuh agent on Alice-PC | Version `4.14.7-1` installed |
| Wazuh service | Started successfully |
| Wazuh manager address | `192.168.42.20` configured during installation |
| Sysmon on Alice-PC | Installation documented |
| Sysmon configuration baseline | Sysmon Modular `15.21` |

## 4. Findings and technical assessment

### F-001 - Domain-controller discovery while the virtual machine was off

- **Observation:** `nltest /dsgetdc:purpleteamlab.test` initially returned error `1355`.
- **Cause:** DC-01 was powered off at the time of the check.
- **Counter-check:** After DC-01 was powered on, it was successfully located at `192.168.42.40`.
- **Assessment:** No persistent domain-configuration issue is confirmed. The error is explained by the VM's state.

### F-002 - Wazuh agent installed locally; central communication not yet demonstrated

- **Observation:** Wazuh agent `4.14.7-1` was installed on Alice-PC, and the service started successfully.
- **Assessment:** Local installation and service state are documented. Manager registration, event transmission, and central processing require separate evidence.

### F-003 - Sysmon installed; telemetry generation not yet validated

- **Observation:** Sysmon was installed on Alice-PC using the Sysmon Modular `15.21` configuration baseline.
- **Assessment:** Installation is documented. The available evidence does not yet show that expected events are generated locally and available centrally in Wazuh.

## 5. Open validation and relevance to SOC investigations

The following functions must be checked separately to establish a reliable technical baseline:

| Function | Required evidence | State in this case file |
|---|---|---|
| Network | Actual IP configuration and reachability | Partially documented for Alice-PC |
| DNS | Name resolution and required DNS records | DNS server assignment documented; full check open |
| Active Directory | Successful domain-controller discovery and domain communication | Domain-controller discovery succeeded on retry |
| Sysmon | Service state and local event generation | Installation documented; event generation not demonstrated |
| Wazuh agent | Service state and connection to the manager | Service start documented; central connection not confirmed by this evidence |
| Wazuh processing | Receipt and availability of forwarded events | Not demonstrated by this case file |
| Detection | Reproducible rule condition and trigger behavior | Not examined |

LAB-00 provides the technical foundation for later SOC investigations. Its analytical value comes from connecting controlled activity, local and central telemetry, detection analysis, and a technical assessment.

Specific attack simulations and their detection results are documented in separate case files. This file remains limited to lab setup and the validation state supported by the available evidence.

## 6. Evidence register

| ID | Evidence / artefact | Source | Documented statement |
|---|---|---|---|
| **E-001** | System and network output | Alice-PC, PowerShell | Hostname, operating system, IP and DNS configuration |
| **E-002** | Domain state | Alice-PC, PowerShell/CIM | `PartOfDomain = True`, domain name |
| **E-003** | Initial domain-controller discovery | Alice-PC, `nltest` | Error `1355` while DC-01 was off |
| **E-004** | Group policy output | Alice-PC, `gpresult /r` | Computer GPO from `DC01.purpleteamlab.test`; `Default Domain Policy` displayed |
| **E-005** | Service query before installation | Alice-PC, PowerShell | No matching Sysmon/Wazuh services returned |
| **E-006** | Successful domain-controller discovery | Alice-PC, `nltest` | DC-01 found successfully while the VM was running |
| **E-007** | Wazuh installation and service start | Alice-PC, PowerShell | Agent installed; service started successfully |
| **E-008** | Sysmon installation | Alice-PC, PowerShell | Sysmon package, configuration file, and install command documented |

**Evidence quality note:** The existing project documentation describes the outputs and installation steps. This does not automatically establish that separate original screenshots or exported raw files have been retained. Archive the original artefacts under their evidence IDs before using this as a technical reference or publication record.
