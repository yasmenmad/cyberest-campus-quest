import { CaseFile } from './types';

export const CASE_FILES: CaseFile[] = [
  {
    id: 'cnss-2025',
    islandNumber: 1,
    title: { fr: 'Fuite de données CNSS Maroc', en: 'CNSS Morocco Data Leak' },
    year: 'Avril / April 2025',
    location: { fr: 'Maroc', en: 'Morocco' },
    attackType: { fr: 'Atteinte à la confidentialité', en: 'Confidentiality Breach' },
    color: '#FFB020',
    summary: {
      fr: 'En avril 2025, un groupe se présentant comme « Jabaroot » a revendiqué la publication de fichiers attribués à la CNSS sur des forums et Telegram, exposant des données de salariés et d’entreprises.',
      en: 'In April 2025, a group calling itself “Jabaroot” claimed responsibility for publishing files attributed to Morocco’s CNSS on forums and Telegram, exposing employee and company records.',
    },
    disclosureNote: {
      fr: 'Transparence : la méthode technique exacte d’intrusion n’a PAS été rendue publique officiellement par la CNSS ou la DGSSI. Des analystes tiers ont évoqué de possibles erreurs de configuration web/base de données. Aucune donnée divulguée n’est affichée ici, et télécharger ou diffuser ces fichiers contrevient à la loi marocaine 09-08.',
      en: 'Transparency: the exact initial technical intrusion method was NOT publicly confirmed by CNSS or DGSSI. Third-party observers pointed to possible web/database misconfiguration. No leaked data is displayed here, and downloading or redistributing such files violates Moroccan Law 09-08.',
    },
    comicPanels: [
      {
        title: { fr: '1. Alerte publique', en: '1. Public Claim' },
        caption: { fr: 'Le 8 avril 2025, un message annonce des archives sociales sur BreachForums puis Telegram.', en: 'On April 8, 2025, posts announce social-security archives on BreachForums and Telegram.' },
        emoji: '📢',
      },
      {
        title: { fr: '2. Vérification officielle', en: '2. Official Review' },
        caption: { fr: 'La CNSS ouvre des audits internes et rappelle que certains fichiers circulants sont inexacts ou anciens.', en: 'CNSS opens internal audits and notes some circulating records may be inaccurate or outdated.' },
        emoji: '🔎',
      },
      {
        title: { fr: '3. Rappel légal', en: '3. Legal Reminder' },
        caption: { fr: 'Les autorités rappellent la loi 09-08 : la protection des données personnelles est une obligation pour tous.', en: 'Authorities recall Law 09-08: protecting personal data is everyone’s legal obligation.' },
        emoji: '⚖️',
      },
    ],
    timeline: [
      { time: { fr: '8 avril 2025', en: 'April 8, 2025' }, event: { fr: 'Revendication et diffusion d’archives attribuées à la CNSS.', en: 'Claim and release of archives attributed to CNSS.' } },
      { time: { fr: 'Avril 2025', en: 'April 2025' }, event: { fr: 'Audits de sécurité, mobilisation institutionnelle (DGSSI / maCERT) et avertissements légaux.', en: 'Security audits, institutional response (DGSSI / maCERT), and legal warnings.' } },
    ],
    decision: {
      question: {
        fr: 'Un ami vous envoie un lien vers des fichiers censés provenir d’une fuite de données. Que faites-vous ?',
        en: 'A friend sends you a link to files supposedly from a data breach. What do you do?',
      },
      options: [
        { fr: 'Les télécharger par curiosité', en: 'Download them out of curiosity' },
        { fr: 'Ne pas télécharger, ne pas partager et rappeler le risque légal (loi 09-08)', en: 'Do not download or share, and remind them of the legal risk (Law 09-08)' },
        { fr: 'Les republier sur un groupe étudiant', en: 'Repost them in a student group chat' },
      ],
      bestIndex: 1,
      feedback: {
        fr: 'Exact ! Télécharger ou rediffuser des données personnelles volées porte atteinte à la vie privée et est sanctionné par la loi marocaine 09-08.',
        en: 'Correct! Downloading or redistributing stolen personal data violates privacy and Moroccan Law 09-08.',
      },
    },
    lesson: {
      fr: 'La confidentialité exige contrôle d’accès strict, audits réguliers, chiffrement au repos et respect du principe du moindre privilège.',
      en: 'Confidentiality demands strict access control, regular audits, encryption at rest, and least privilege.',
    },
    sourceLabel: 'INCIBE-CERT / L’Économiste (rapport public)',
    sourceUrl: 'https://www.leconomiste.com/',
  },
  {
    id: 'twitter-2020',
    islandNumber: 2,
    title: { fr: 'Détournement de comptes Twitter', en: 'Twitter Account Takeover' },
    year: 'Juillet / July 2020',
    location: { fr: 'États-Unis (global)', en: 'United States (global)' },
    attackType: { fr: 'Vishing & ingénierie sociale', en: 'Vishing & Social Engineering' },
    color: '#22C1F5',
    summary: {
      fr: 'Le 15 juillet 2020, des attaquants ont compromis 130 comptes vérifiés (personnalités et entreprises) pour diffuser une arnaque crypto, récoltant environ 118 000 $ en Bitcoin.',
      en: 'On July 15, 2020, attackers hijacked 130 verified accounts (public figures and firms) to push a crypto scam, stealing roughly $118,000 in Bitcoin.',
    },
    comicPanels: [
      { title: { fr: '1. Faux appel IT', en: '1. Fake IT Call' }, caption: { fr: 'Des employés en télétravail reçoivent un appel imitant le support technique (vishing).', en: 'Remote employees receive a phone call impersonating internal IT support (vishing).' }, emoji: '📞' },
      { title: { fr: '2. Faux portail VPN', en: '2. Fake VPN Portal' }, caption: { fr: 'Ils saisissent identifiants et codes MFA sur une fausse page de connexion.', en: 'They enter credentials and MFA codes on a spoofed login page.' }, emoji: '🎣' },
      { title: { fr: '3. Outils internes', en: '3. Admin Panel Access' }, caption: { fr: 'Les pirates prennent la main sur des outils d’administration internes et détournent 130 comptes.', en: 'Attackers reach internal support tools and hijack 130 accounts.' }, emoji: '🚨' },
    ],
    timeline: [
      { time: { fr: '15 juillet 2020', en: 'July 15, 2020' }, event: { fr: 'Compromission par vishing et publication des faux messages.', en: 'Vishing compromise and fake scam posts published.' } },
      { time: { fr: 'Octobre 2020', en: 'October 2020' }, event: { fr: 'Rapport du régulateur NYDFS critiquant les contrôles internes.', en: 'NYDFS regulator report flags weak internal access controls.' } },
      { time: { fr: '2021', en: '2021' }, event: { fr: 'Condamnation de l’auteur principal (Graham Ivan Clark).', en: 'Mastermind Graham Ivan Clark sentenced to prison.' } },
    ],
    decision: {
      question: {
        fr: 'Un « technicien IT » vous appelle et demande votre mot de passe et votre code 2FA pour « réparer le VPN ». Que faites-vous ?',
        en: 'An “IT technician” calls asking for your password and 2FA code to “fix the VPN.” What do you do?',
      },
      options: [
        { fr: 'Lui donner le code vite fait', en: 'Give the code quickly' },
        { fr: 'Raccrocher et rappeler le support IT par le numéro officiel interne', en: 'Hang up and call IT back via the official internal number' },
        { fr: 'Envoyer le mot de passe par SMS', en: 'Send the password by SMS' },
      ],
      bestIndex: 1,
      feedback: {
        fr: 'Parfait ! Un vrai support informatique ne demande JAMAIS votre mot de passe ni votre code temporaire MFA.',
        en: 'Spot on! Real IT support NEVER asks for your password or temporary MFA code.',
      },
    },
    lesson: {
      fr: 'La sécurité humaine compte autant que la technique : les passkeys/clés FIDO2 résistent mieux au phishing qu’un simple code SMS.',
      en: 'Human defense matters as much as code: FIDO2 security keys/passkeys resist phishing far better than SMS codes.',
    },
    sourceLabel: 'NYDFS Official Report (2020)',
    sourceUrl: 'https://www.dfs.ny.gov/reports_and_publications/press_releases/pr202010141',
  },
  {
    id: 'mew-2018',
    islandNumber: 3,
    title: { fr: 'Détournement DNS/BGP MyEtherWallet', en: 'MyEtherWallet DNS/BGP Hijack' },
    year: 'Avril / April 2018',
    location: { fr: 'Internet (global)', en: 'Global Internet' },
    attackType: { fr: 'BGP & DNS Hijacking', en: 'BGP & DNS Hijacking' },
    color: '#A855F7',
    summary: {
      fr: 'Le 24 avril 2018, sans pirater les serveurs de MyEtherWallet, des attaquants ont détourné des routes Internet (BGP) visant le DNS Amazon Route 53 pour rediriger les utilisateurs vers un faux site.',
      en: 'On April 24, 2018, without breaching MyEtherWallet’s servers, attackers hijacked internet routing (BGP) targeting Amazon Route 53 DNS to send users to a fake site.',
    },
    comicPanels: [
      { title: { fr: '1. Routes falsifiées', en: '1. Hijacked Routes' }, caption: { fr: 'Le trafic destiné à l’annuaire DNS est dévié via de fausses annonces BGP.', en: 'Traffic headed for the DNS directory is rerouted via forged BGP announcements.' }, emoji: '🗺️' },
      { title: { fr: '2. Alerte certificat', en: '2. Cert Warning' }, caption: { fr: 'Le navigateur affiche une alerte SSL/TLS invalide — certains l’ignorent !', en: 'Browsers show an invalid SSL/TLS warning — some users click through!' }, emoji: '⚠️' },
      { title: { fr: '3. Vol de clés', en: '3. Keys Stolen' }, caption: { fr: 'Environ 152 000 $ (~215 ETH) sont dérobés avant la correction de la route.', en: 'About $152,000 (~215 ETH) is drained before the route leak is fixed.' }, emoji: '🎭' },
    ],
    timeline: [
      { time: { fr: '24 avril 2018 (~11h UTC)', en: 'April 24, 2018 (~11:00 UTC)' }, event: { fr: 'Détournement de routes vers un faux serveur web.', en: 'Routes hijacked toward a rogue web server.' } },
      { time: { fr: '~2 heures plus tard', en: '~2 hours later' }, event: { fr: 'Rétablissement des routes BGP légitimes.', en: 'Legitimate BGP routes restored.' } },
    ],
    decision: {
      question: {
        fr: 'Votre navigateur affiche soudain « Certificat de sécurité invalide » sur votre banque ou portail étudiant. Quelle réaction ?',
        en: 'Your browser suddenly warns “Invalid security certificate” on your bank or student portal. What do you do?',
      },
      options: [
        { fr: 'Cliquer sur « Continuer quand même »', en: 'Click “Proceed anyway”' },
        { fr: 'Fermer l’onglet immédiatement et ne saisir aucun identifiant', en: 'Close the tab immediately and enter no credentials' },
        { fr: 'Désactiver l’antivirus', en: 'Turn off antivirus' },
      ],
      bestIndex: 1,
      feedback: {
        fr: 'Bravo ! Un certificat invalide signale souvent une interception ou une redirection vers un serveur usurpé.',
        en: 'Well done! An invalid certificate often signals interception or redirection to a spoofed server.',
      },
    },
    lesson: {
      fr: 'Ne contournez JAMAIS une alerte TLS/SSL ; côté réseau, DNSSEC et RPKI protègent les annuaires et routes Internet.',
      en: 'NEVER bypass a TLS/SSL warning; at network level, DNSSEC and RPKI help secure directories and routing.',
    },
    sourceLabel: 'ESET WeLiveSecurity Analysis',
    sourceUrl: 'https://www.welivesecurity.com/',
  },
  {
    id: 'mirai-2016',
    islandNumber: 4,
    title: { fr: 'Attaque Mirai sur Dyn', en: 'Mirai Attack on Dyn' },
    year: 'Octobre / October 2016',
    location: { fr: 'USA & Europe', en: 'USA & Europe' },
    attackType: { fr: 'DDoS par Botnet IoT', en: 'IoT Botnet DDoS' },
    color: '#FF4D6A',
    summary: {
      fr: 'Le 21 octobre 2016, le botnet Mirai — constitué d’objets connectés (caméras IP, routeurs) utilisant des mots de passe par défaut — a submergé le fournisseur DNS Dyn, rendant indisponibles Twitter, Netflix, Spotify, PayPal et Reddit.',
      en: 'On October 21, 2016, the Mirai botnet — built from IoT devices (IP cameras, routers) using default passwords — flooded DNS provider Dyn, disrupting Twitter, Netflix, Spotify, PayPal, and Reddit.',
    },
    comicPanels: [
      { title: { fr: '1. Objets vulnérables', en: '1. Weak IoT Devices' }, caption: { fr: 'Caméras et routeurs gardent leurs identifiants d’usine par défaut.', en: 'Cameras and routers keep factory-default credentials.' }, emoji: '📷' },
      { title: { fr: '2. Armée zombie', en: '2. Zombie Swarm' }, caption: { fr: 'Mirai les regroupe en botnet piloté à distance (C2).', en: 'Mirai recruits them into a remotely commanded botnet (C2).' }, emoji: '🤖' },
      { title: { fr: '3. Panne DNS', en: '3. DNS Outage' }, caption: { fr: 'Des millions d’internautes ne peuvent plus joindre de grands services.', en: 'Millions cannot reach major online platforms.' }, emoji: '🌊' },
    ],
    timeline: [
      { time: { fr: 'Sept. 2016', en: 'Sept. 2016' }, event: { fr: 'Publication du code source Mirai sur un forum.', en: 'Mirai source code leaked publicly.' } },
      { time: { fr: '21 oct. 2016', en: 'Oct. 21, 2016' }, event: { fr: 'Vagues DDoS massives contre Dyn DNS.', en: 'Massive DDoS waves strike Dyn DNS.' } },
      { time: { fr: 'Déc. 2020', en: 'Dec. 2020' }, event: { fr: 'Plaider-coupable annoncé par le DOJ américain.', en: 'Guilty plea announced by the U.S. DOJ.' } },
    ],
    decision: {
      question: {
        fr: 'Vous installez une caméra Wi-Fi ou un routeur au labo. Quelle action évite de rejoindre un botnet ?',
        en: 'You set up a Wi-Fi camera or router in the lab. What keeps it out of a botnet?',
      },
      options: [
        { fr: 'Changer immédiatement le mot de passe par défaut, mettre à jour et isoler sur un VLAN dédié', en: 'Change default password immediately, update firmware, and isolate on a dedicated VLAN' },
        { fr: 'Laisser admin/admin pour aller plus vite', en: 'Keep admin/admin for convenience' },
        { fr: 'Exposer le port Telnet sur Internet', en: 'Expose Telnet directly to the Internet' },
      ],
      bestIndex: 0,
      feedback: {
        fr: 'Exact ! Mirai scannait précisément les identifiants par défaut et les services non sécurisés.',
        en: 'Correct! Mirai specifically hunted for default credentials and exposed insecure services.',
      },
    },
    lesson: {
      fr: 'Un DDoS vise la disponibilité et exploite l’échelle : défense en couches, filtrage comportemental et hygiène IoT.',
      en: 'DDoS targets availability through scale: defend in layers, filter by behavior, and harden IoT devices.',
    },
    sourceLabel: 'CISA Alert / U.S. Department of Justice',
    sourceUrl: 'https://www.cisa.gov/',
  },
  {
    id: 'colonial-2021',
    islandNumber: 5,
    title: { fr: 'Rançongiciel Colonial Pipeline', en: 'Colonial Pipeline Ransomware' },
    year: 'Mai / May 2021',
    location: { fr: 'États-Unis', en: 'United States' },
    attackType: { fr: 'VPN sans MFA + Rançongiciel', en: 'No-MFA VPN + Ransomware' },
    color: '#16C784',
    summary: {
      fr: 'En mai 2021, un ancien compte VPN actif sans authentification multifacteur (MFA) a permis à des attaquants d’entrer dans le réseau de Colonial Pipeline (~45 % du carburant de la côte Est US).',
      en: 'In May 2021, a legacy active VPN account without multi-factor authentication (MFA) let attackers breach Colonial Pipeline (~45% of U.S. East Coast fuel supply).',
    },
    comicPanels: [
      { title: { fr: '1. Mot de passe fuité', en: '1. Exposed Password' }, caption: { fr: 'Un ancien compte VPN reste actif sans deuxième preuve (MFA).', en: 'An old VPN account remains active without MFA.' }, emoji: '🔑' },
      { title: { fr: '2. Arrêt préventif', en: '2. Pipeline Halted' }, caption: { fr: 'L’entreprise stoppe l’exploitation pour éviter une propagation vers l’industriel.', en: 'Operations are halted to prevent spread into industrial systems.' }, emoji: '⛔' },
      { title: { fr: '3. Crise carburant', en: '3. Fuel Disruption' }, caption: { fr: 'Des files d’attente se forment pendant plusieurs jours.', en: 'Fuel shortages and long queues persist for days.' }, emoji: '⛽' },
    ],
    timeline: [
      { time: { fr: '7 mai 2021', en: 'May 7, 2021' }, event: { fr: 'Attaque par rançongiciel et arrêt du pipeline.', en: 'Ransomware attack and pipeline shutdown.' } },
      { time: { fr: '12 mai 2021', en: 'May 12, 2021' }, event: { fr: 'Reprise progressive des opérations.', en: 'Gradual restart of operations.' } },
    ],
    decision: {
      question: {
        fr: 'Quelle mesure aurait bloqué l’entrée initiale malgré le mot de passe compromis ?',
        en: 'Which control would have blocked initial entry despite the leaked password?',
      },
      options: [
        { fr: 'Désactiver les comptes inutilisés ET imposer la MFA sur le VPN', en: 'Disable unused accounts AND enforce MFA on the VPN' },
        { fr: 'Changer la couleur du portail VPN', en: 'Change the VPN portal theme color' },
        { fr: 'Augmenter la taille du disque dur', en: 'Increase hard drive size' },
      ],
      bestIndex: 0,
      feedback: {
        fr: 'Oui ! Supprimer les comptes orphelins et activer la MFA coupe net la plupart des compromissions VPN.',
        en: 'Yes! Removing stale accounts and enforcing MFA stops most credential-based VPN breaches.',
      },
    },
    lesson: {
      fr: 'Segmenter IT/OT (VLAN + pare-feu), désactiver les comptes anciens et imposer la MFA sont essentiels.',
      en: 'IT/OT segmentation (VLAN + firewall), account hygiene, and MFA are non-negotiable.',
    },
    sourceLabel: 'CISA Joint Cybersecurity Advisory',
    sourceUrl: 'https://www.cisa.gov/news-events/alerts/2021/05/11/darkside-ransomware-best-practices-preventing-business-disruption-ransomware-attacks',
  },
  {
    id: 'talktalk-2015',
    islandNumber: 6,
    title: { fr: 'Injection SQL TalkTalk', en: 'TalkTalk SQL Injection' },
    year: 'Octobre / October 2015',
    location: { fr: 'Royaume-Uni', en: 'United Kingdom' },
    attackType: { fr: 'Injection SQL', en: 'SQL Injection' },
    color: '#FF8A3D',
    summary: {
      fr: 'En octobre 2015, une faille d’injection SQL sur d’anciennes pages web héritées de Tiscali a exposé les données de 156 959 clients de l’opérateur TalkTalk. L’ICO a infligé une amende record de 400 000 £ en 2016.',
      en: 'In October 2015, an SQL injection flaw in legacy web pages inherited from Tiscali exposed personal data of 156,959 TalkTalk customers. The UK ICO issued a record £400,000 fine in 2016.',
    },
    comicPanels: [
      { title: { fr: '1. Vieille page oubliée', en: '1. Forgotten Legacy Page' }, caption: { fr: 'Un ancien formulaire hérité d’un rachat n’est jamais corrigé.', en: 'An inherited legacy form goes unpatched.' }, emoji: '🏚️' },
      { title: { fr: '2. Injection SQL', en: '2. SQL Injection' }, caption: { fr: 'Les entrées utilisateur sont concaténées directement dans la requête SQL.', en: 'User input is concatenated directly into SQL queries.' }, emoji: '💉' },
      { title: { fr: '3. Sanction & coût', en: '3. Fine & Fallout' }, caption: { fr: '156 959 clients touchés, 400 000 £ d’amende et lourdes pertes commerciales.', en: '156,959 customers affected, £400,000 fine, and major subscriber loss.' }, emoji: '💸' },
    ],
    timeline: [
      { time: { fr: 'Octobre 2015', en: 'October 2015' }, event: { fr: 'Détection de l’attaque SQLi sur le site web.', en: 'SQLi breach detected on website.' } },
      { time: { fr: 'Octobre 2016', en: 'October 2016' }, event: { fr: 'Amende de 400 000 £ prononcée par l’ICO britannique.', en: '£400,000 fine issued by UK ICO.' } },
    ],
    decision: {
      question: {
        fr: 'Quelle défense empêche définitivement les données utilisateur d’être exécutées comme du SQL ?',
        en: 'Which defense permanently prevents user input from executing as SQL code?',
      },
      options: [
        { fr: 'Les requêtes préparées (paramétrées) / PDO', en: 'Prepared (parameterized) statements / PDO' },
        { fr: 'Cacher le champ formulaire avec du CSS', en: 'Hide the input field using CSS' },
        { fr: 'Mettre le mot de passe en majuscules', en: 'Require uppercase letters in passwords' },
      ],
      bestIndex: 0,
      feedback: {
        fr: 'Exact ! Les requêtes préparées séparent strictement le code SQL des données utilisateur.',
        en: 'Correct! Prepared statements strictly separate SQL code from user-supplied data.',
      },
    },
    lesson: {
      fr: 'Inventorier le code hérité, utiliser des requêtes préparées, appliquer le moindre privilège DB et le DevSecOps.',
      en: 'Inventory legacy assets, use prepared statements, enforce DB least privilege, and adopt DevSecOps.',
    },
    sourceLabel: 'UK Information Commissioner’s Office (ICO)',
    sourceUrl: 'https://ico.org.uk/',
  },
  {
    id: 'samy-2005',
    islandNumber: 6,
    title: { fr: 'Le ver XSS Samy (MySpace)', en: 'The Samy XSS Worm (MySpace)' },
    year: 'Octobre / October 2005',
    location: { fr: 'MySpace (global)', en: 'MySpace (global)' },
    attackType: { fr: 'XSS stocké auto-propageant', en: 'Self-propagating Stored XSS' },
    color: '#10B981',
    summary: {
      fr: 'En moins de 20 heures, un script XSS stocké dans des profils MySpace a infecté plus d’un million d’utilisateurs en s’auto-recopiant à chaque visite et en ajoutant la phrase « samy is my hero ».',
      en: 'In under 20 hours, a stored XSS payload on MySpace profiles infected over 1 million users by copying itself whenever someone viewed a page, adding “samy is my hero.”',
    },
    comicPanels: [
      { title: { fr: '1. Filtre contourné', en: '1. Filter Bypassed' }, caption: { fr: 'Le filtrage naïf par liste noire laisse passer du JavaScript déguisé.', en: 'A naive blacklist filter lets disguised JavaScript slip through.' }, emoji: '👻' },
      { title: { fr: '2. 1 million en 20 h', en: '2. 1M Users in 20h' }, caption: { fr: 'Chaque visiteur copie automatiquement le script sur son propre profil.', en: 'Every visitor automatically copies the script onto their own profile.' }, emoji: '⚡' },
      { title: { fr: '3. Site arrêté', en: '3. Site Taken Offline' }, caption: { fr: 'MySpace doit couper le site pour corriger la faille.', en: 'MySpace had to take the platform offline to patch it.' }, emoji: '🛑' },
    ],
    timeline: [
      { time: { fr: '4 oct. 2005', en: 'Oct. 4, 2005' }, event: { fr: 'Diffusion et propagation exponentielle (>1 million de profils).', en: 'Exponential spread (>1 million profiles).' } },
      { time: { fr: '2007', en: '2007' }, event: { fr: 'Plaider-coupable et condamnation judiciaire de l’auteur.', en: 'Author pleads guilty to felony computer crime.' } },
    ],
    decision: {
      question: {
        fr: 'Comment bloquer proprement le XSS dans une page affichant un commentaire utilisateur ?',
        en: 'How do you properly block XSS when rendering a user comment?',
      },
      options: [
        { fr: 'Supprimer uniquement le mot "<script>" avec str_replace', en: 'Only strip "<script>" using str_replace' },
        { fr: 'Encoder systématiquement les sorties selon le contexte (ex. htmlspecialchars ENT_QUOTES) + CSP', en: 'Context-aware output encoding (e.g., htmlspecialchars ENT_QUOTES) + CSP' },
        { fr: 'Désactiver le CSS du site', en: 'Disable site CSS' },
      ],
      bestIndex: 1,
      feedback: {
        fr: 'Parfait ! Le filtre par mot-clé se contourne facilement (<svg onload=...>, <ScRiPt>). L’encodage de sortie neutralise le script.',
        en: 'Perfect! Keyword blacklists are trivially bypassed. Output encoding renders input safely as plain text.',
      },
    },
    lesson: {
      fr: 'Ne jamais faire confiance aux entrées utilisateur : encoder à la sortie, utiliser `textContent`, cookies `HttpOnly/Secure/SameSite` et CSP.',
      en: 'Never trust user input: encode output, use `textContent`, set `HttpOnly/Secure/SameSite` cookies, and apply CSP.',
    },
    sourceLabel: 'Samy Kamkar Technical Archive / CSO Online',
    sourceUrl: 'https://samy.pl/myspace/',
  },
  {
    id: 'wannacry-2017',
    islandNumber: 7,
    title: { fr: 'Rançongiciel WannaCry', en: 'WannaCry Ransomware' },
    year: 'Mai / May 2017',
    location: { fr: '150+ pays (incl. Renault Tanger)', en: '150+ countries (incl. Renault Tangier)' },
    attackType: { fr: 'Ver rançongiciel (SMBv1)', en: 'Cryptoworm Ransomware (SMBv1)' },
    color: '#FACC15',
    summary: {
      fr: 'En mai 2017, WannaCry a infecté des centaines de milliers de postes Windows dans plus de 150 pays (dont le NHS britannique et l’usine Renault de Tanger, citée dans le cours) en exploitant une faille SMBv1 déjà corrigée par Microsoft.',
      en: 'In May 2017, WannaCry hit hundreds of thousands of Windows machines across 150+ countries (including UK NHS and Renault Tangier, cited in course slides) by exploiting an already-patched SMBv1 flaw.',
    },
    comicPanels: [
      { title: { fr: '1. Correctif ignoré', en: '1. Missed Patch' }, caption: { fr: 'Microsoft avait publié le correctif MS17-010 deux mois plus tôt.', en: 'Microsoft had already released patch MS17-010 two months earlier.' }, emoji: '🧩' },
      { title: { fr: '2. Propagation éclair', en: '2. Rapid Spread' }, caption: { fr: 'Le ver se propage sur les réseaux locaux et chiffre les fichiers (rançon 300–600 $).', en: 'The worm spreads across LANs encrypting files ($300–$600 ransom).' }, emoji: '🔒' },
      { title: { fr: '3. Kill Switch', en: '3. Kill Switch' }, caption: { fr: 'Un chercheur (Marcus Hutchins) freine la pandémie mondiale en enregistrant un domaine caché.', en: 'Researcher Marcus Hutchins slows the global outbreak by registering a hardcoded domain.' }, emoji: '🦸' },
    ],
    timeline: [
      { time: { fr: 'Mars 2017', en: 'March 2017' }, event: { fr: 'Microsoft publie le correctif de sécurité MS17-010.', en: 'Microsoft releases security patch MS17-010.' } },
      { time: { fr: '12 mai 2017', en: 'May 12, 2017' }, event: { fr: 'Épidémie mondiale WannaCry (150+ pays).', en: 'Global WannaCry outbreak (150+ countries).' } },
    ],
    decision: {
      question: {
        fr: 'Un poste affiche un écran de rançon au campus. Quel est votre PREMIER réflexe ?',
        en: 'A campus PC displays a ransom screen. What is your FIRST action?',
      },
      options: [
        { fr: 'Payer la rançon immédiatement', en: 'Pay the ransom immediately' },
        { fr: 'Isoler le poste du réseau SANS l’éteindre pour stopper la propagation et préserver les preuves', en: 'Isolate it from the network WITHOUT powering off to stop spread and preserve evidence' },
        { fr: 'Le redémarrer plusieurs fois', en: 'Reboot it several times' },
      ],
      bestIndex: 1,
      feedback: {
        fr: 'Excellent ! Isoler stoppe la propagation du ver ; ne pas éteindre préserve la mémoire vive (RFC 3227, ISO 27001 A.5.28).',
        en: 'Excellent! Isolation stops worm spread; keeping power on preserves volatile RAM evidence (RFC 3227, ISO 27001 A.5.28).',
      },
    },
    lesson: {
      fr: 'Mises à jour rapides, sauvegardes hors ligne testées (RPO/RTO), segmentation réseau et plan de réponse ISO 27001.',
      en: 'Rapid patching, tested offline backups (RPO/RTO), segmentation, and an ISO 27001 response plan.',
    },
    sourceLabel: 'CISA WannaCry Advisory',
    sourceUrl: 'https://www.cisa.gov/news-events/alerts/2017/05/12/indicators-associated-wannacry-ransomware',
  },
];
