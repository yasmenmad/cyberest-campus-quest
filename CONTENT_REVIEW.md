# CyberEST : Revue de Contenu & Traçabilité / Content Review & Source Audit

> **Langue / Language**: Bilingual FR / EN reference audit of every course slide and team presentation found in the project archives (`Cours-20261228T201229Z-1-001.zip`, `Présentations-20261228T201211Z-1-001.zip`, `Presentation_Cyber_avec_jeu.pptx`, `memoire_cyber.html`, and `CyberEST.zip`).

## 1. Sources vérifiées / Audited Sources

| Source File | Type | Pages / Slides | Author(s) | Topics Covered |
|---|---|---|---|---|
| `cours_sécurité1_27.pdf` | Course PDF | 57 pages | Pr. Younes CHIHAB | Security fundamentals, CIA triad, risk equation, history, password attacks (dictionary, brute force, rainbow tables, MD5/salt), keyloggers, SQLi, XSS (Stored, Reflected, DOM, attributes), cookies (`HttpOnly`, `Secure`, `SameSite`), XST, CSRF, DNS spoofing, Null Byte, LFI/RFI, DDoS, OWASP Top 10, Security by Design |
| `cours_sécurité_27.pdf` | Course PDF | 29 pages | Pr. Younes CHIHAB | Hostile environment, CIA triad definitions, vulnerability/threat/attack, passive vs active threats, attack phases, port scans, TCP hijack, IP spoofing, DoS/DDoS, WannaCry (150 countries, Renault Tangier), pentest (Black/White/Grey box) vs audit, 9 audit phases, Nginx vs Apache, FTP/SFTP, Telnet/SSH, Wireshark/tcpdump |
| `Le phishing issam et Riad.pptx` | Team PPTX | 15 slides | Riad Oustani, Issam Aloui | Phishing definition, attack flow, email/smishing/vishing/spear phishing, warning signs (urgency, sender/URL, fake logo & HTTPS), protections (MFA, passkeys, unique passwords), post-incident actions |
| `DICTIONARY-ATTACK.pptx` | Team PPTX | 11 slides | Obayda Amrane, Mohamed Taidi, Youssef El Archaoui | Dictionary vs brute force comparison, local Python simulation (`soleil123`), risks, defenses (MFA, rate limiting, progressive delays, **Argon2id/bcrypt + unique salt**) |
| `ARP_Spoofing_ESTK_anime.pptx` | Team PPTX | 18 slides | Zineb Adli, Bassma Ben Amar, Heba Dahbi-Essakli | ARP role & analogy, ARP table poisoning, legal notice (Moroccan Law 07-03), detection (`arpwatch`, Wireshark, duplicate MAC/IP), prevention (**DAI**, Port Security, static ARP, VLAN, HTTPS, VPN) |
| `Presentation_DNS_Spoofing_corrigee.pptx` | Team PPTX | 20 slides | Team ESTK | Isolated lab (`192.168.56.101` / `lab.test`), `dnsmasq`, `dig`/`nslookup` verification, HTTP redirection concept |
| `L_usurpation d_adresse IP (IP Spoofing) (2).pdf` | Team PDF | 13 pages | Aymane El-Khair, Adam El Alaoui El Hanafi | IP packet header, letter-sender analogy, blind spoofing, DoS/DDoS/SYN flood/amplification, detection, defenses (**BCP 38**, TLS/VPN, SYN cookies, firewall/IDS) |
| `DoS_DDoS_UIT.pptx` | Team PPTX | 22 slides | Daifi Mohammed ElMahdi, Mohamed Azelmad | Cloudflare 2025 stats (31.4 Tbps, +358%), attackers/motivations, direct vs botnet C2, L4 vs L7, Slowloris lab (50 Apache prefork workers), defenses (**`connlimit`** 20 DoS / 10 DDoS + **`reqtimeout`** 10s), Law 07-03 |
| `VLAN_Presentation.pptx` | Team PPTX | 10 slides | Salman Aitboussalem, Aymen El-Mornan | Broadcast domain, VLAN 10/20 isolation, **Access vs Trunk (IEEE 802.1Q)**, inter-VLAN routing, ACL/firewall ("a VLAN is not a firewall"), best practices |
| `Presentation_FortiGate_v2Final.pptx` | Team PPTX | 14 slides | Moad Chouki, Zouhair BelamadAeb | NGFW functions (IPS, AV, Web/DNS filter, App Control, IPsec VPN), packet flow, **implicit deny**, LAN→WAN policy (`192.168.10.0/24`), least privilege, logging, MFA on admin |
| `sql injection pr cyber aya belkacem et noura chihab.pdf` | Team PDF | 14 pages | Aya Belkacem, Noura Chihab | SQLi definition, In-band (Error/UNION), Blind (Boolean/Time), Out-of-band, TalkTalk 2015 case, `PreparedStatement`, validation, least privilege, DevSecOps |
| `Attaques XSS.pdf` | Team PDF | 11 pages | Rajaa Mahroug, Malak Lakraa | XSS definition, JavaScript capabilities, Stored/Reflected/DOM XSS, impacts, output encoding, templating frameworks, server + client validation |
| `Presentation_Cyber_avec_jeu.pptx` + `memoire_cyber.html` | Team PPTX + Game | 26 slides + HTML | User's team | **ISO/IEC 27001:2022** (articles 4–10, Annex A: A.5.15, A.5.24–A.5.30, **A.5.28**, A.5.31, A.5.34, A.6.3, A.6.8, A.8.5, A.8.13–A.8.17), **Moroccan Law 05-20** & **09-08** vs GDPR 72h, RFC 3227, **SHA-256**, **RPO/RTO**, **MTTD**, P1–P4 illustrative SLA, Friday→Monday EST Kénitra fictional crisis scenario, 6-pair memory game |

---

## 2. Correspondance Îles ↔ Sources / Island-to-Source Mapping

| # | Island (FR / EN) | Core Course References | Game Mechanics |
|---|---|---|---|
| 1 | Entrée de l'EST / EST Entrance | `cours_sécurité_27.pdf` p.4–8; `cours_sécurité1_27.pdf` p.3–4, 55 | CIA Triad interactive sorter + Quiz Duel vs **Le Curieux** |
| 2 | Scolarité / Student Office | `Le phishing issam et Riad.pptx` s.3–14; `DICTIONARY-ATTACK.pptx` s.3–10; `cours_sécurité1_27.pdf` p.8–14 | Interactive **Phishing Email Inspector** + **Password Policy & Dictionary Simulator** + Boss **Phishko** |
| 3 | Salle réseau / Network Room | `ARP_Spoofing_ESTK_anime.pptx` s.3–17; `Presentation_DNS_Spoofing_corrigee.pptx` s.12–18; `L_usurpation d_adresse IP.pdf` p.3–10 | **Packet & Table Inspector** (ARP/DNS/IP Spoofing) + Boss **Le Masque** |
| 4 | Salle serveurs / Server Room | `DoS_DDoS_UIT.pptx` s.4–21; `cours_sécurité_27.pdf` p.15–16; `cours_sécurité1_27.pdf` p.43 | Real-time **DDoS Defense Tower / Filter Arcade** (50 Apache workers, `connlimit`, `reqtimeout`, SYN cookies) + Boss **La Horde** |
| 5 | Labo réseau / Network Lab | `VLAN_Presentation.pptx` s.2–10; `Presentation_FortiGate_v2Final.pptx` s.3–14 | **VLAN Access/Trunk & FortiGate Policy Builder** + Boss **L'Intrus** |
| 6 | Labo développement / Dev Lab | `sql injection...pdf` p.3–12; `Attaques XSS.pdf` p.3–10; `cours_sécurité1_27.pdf` p.16–36, 48 | **Vulnerable Code Fixer** (SQLi + XSS + Cookie Flags) + Boss **Injecto & Script-Fantôme** |
| 7 | Salle de crise / Crisis Room | `Presentation_Cyber_avec_jeu.pptx` s.2–25; `memoire_cyber.html`; `cours_sécurité_27.pdf` p.17 | **Branching Timed ISO 27001:2022 Incident Story** + **Memory Match** + Boss **Le Chaos** |
| 8 | Toit du campus / Campus Rooftop | Cross-module synthesis (Islands 1–7) | **Multi-Phase Final Boss** vs **Rançonix** |

---

## 3. Contradictions, Obsolete Details & Gaps Found

1. **Password hashing — MD5 vs Argon2id/bcrypt (CONTRADICTION RESOLVED)**
   - `cours_sécurité1_27.pdf` (p.14) uses `hashlib.md5(salt + password.encode())` as a minimal classroom illustration of salting.
   - `DICTIONARY-ATTACK.pptx` (s.9) specifies **Argon2id or bcrypt** with a unique salt per password.
   - **Game decision**: Teach **Argon2id / bcrypt + unique salt** as the secure standard; explicitly clarify in explanations that MD5 is obsolete for password storage due to extreme speed and collisions.

2. **Legacy PHP directive `safe_mode` (OBSOLETE)**
   - `cours_sécurité1_27.pdf` (p.52) mentions enabling PHP `safe_mode` (before PHP 5.3). It was removed in PHP 5.4.
   - **Game decision**: Focus on modern, accurate defenses (PDO prepared statements, `htmlspecialchars(..., ENT_QUOTES, 'UTF-8')`, disabling `allow_url_include`, error logging instead of displaying errors).

3. **High Availability (HA) active-passive (NOT IN ATTACHED SLIDES)**
   - The v1 starter `CyberEST/data.js` asks a question about active-passive HA clusters.
   - Neither `Presentation_FortiGate_v2Final.pptx` nor `VLAN_Presentation.pptx` explicitly covers HA clustering.
   - **Game decision**: Keep HA flagged as supplemental industry knowledge (`[Complément / Bonus]`) in Island 5, focusing primary scored content on verified VLAN & FortiGate slides.

4. **Notification deadlines — Law 05-20 / Law 09-08 / GDPR (PRECISION)**
   - As clearly documented in `Presentation_Cyber_avec_jeu.pptx` (s.18):
     - **GDPR art. 33**: 72 hours (only when GDPR applies).
     - **Moroccan Law 05-20 (art. 8)**: declaration upon knowledge of the incident (no 72 h figure invented).
     - **Moroccan Law 09-08**: does NOT establish a 72 h breach notification rule.
     - **P1 = 15 min / P3 = 4 h**: illustrative internal SLA examples, NOT imposed by ISO/IEC 27001:2022.

5. **Offensive tooling safety (ETHICS & SAFETY)**
   - Several slides mention tools such as `nmap`, `hping3`, `ettercap`, `arpspoof`, `slowhttptest`, `Metasploit`, `Empire`, `Mimikatz` strictly for isolated VM lab demos under **Moroccan Law 07-03**.
   - **Game decision**: ZERO actionable attack commands against real systems are provided or encouraged. All scenarios at EST Kénitra are explicitly labelled **FICTIONAL**.

6. **Real-world case file verification (CNSS Morocco, April 2025)**
   - Per public statements and press reports (April 2025), Jabaroot claimed responsibility for leaking CNSS Morocco records on BreachForums/Telegram. The **exact initial technical intrusion method was NOT officially confirmed publicly** by CNSS or DGSSI (third-party observers noted likely misconfiguration/exposure). We present this neutrally, without political speculation, without leaked data, and referencing Moroccan Law 09-08.

7. **DNS Spoofing presentation slides 1–11 & 19–20**
   - Slides 1–11 and 19–20 of `Presentation_DNS_Spoofing_corrigee.pptx` contained embedded graphics/images rather than selectable text; extracted facts rely on text slides 12–18 plus `cours_sécurité1_27.pdf` p.38.
