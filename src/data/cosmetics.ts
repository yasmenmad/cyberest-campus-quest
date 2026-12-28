import { BadgeDef, CosmeticItem } from './types';

export const COSMETICS: CosmeticItem[] = [
  // Outfits
  {
    id: 'outfit-cobalt',
    category: 'outfit',
    name: { fr: 'Hoodie ESTK Cobalt', en: 'ESTK Cobalt Hoodie' },
    price: 0,
    swatch: '#3578E5',
    desc: { fr: 'Tenue de départ du gardien.', en: 'Starter guardian hoodie.' },
  },
  {
    id: 'outfit-amethyst',
    category: 'outfit',
    name: { fr: 'Armure Améthyste', en: 'Amethyst Armor' },
    price: 120,
    swatch: '#7C3AED',
    desc: { fr: 'Reflet violet néon du Labo.', en: 'Neon purple Lab sheen.' },
  },
  {
    id: 'outfit-emerald',
    category: 'outfit',
    name: { fr: 'Veste Pare-Feu Émeraude', en: 'Emerald Firewall Jacket' },
    price: 160,
    swatch: '#10B981',
    desc: { fr: 'Style VLAN sécurisé.', en: 'Segmented VLAN style.' },
  },
  {
    id: 'outfit-solar',
    category: 'outfit',
    name: { fr: 'Cape d’Or du Campus', en: 'Campus Gold Suit' },
    price: 250,
    swatch: '#F59E0B',
    desc: { fr: 'Réservée aux champions de Kénitra.', en: 'For Kénitra campus champions.' },
  },
  // Shields
  {
    id: 'shield-cyan',
    category: 'shield',
    name: { fr: 'Bouclier Holo Cyan', en: 'Cyan Holo Shield' },
    price: 0,
    swatch: '#22D3EE',
    desc: { fr: 'Protection holographique standard.', en: 'Standard holographic barrier.' },
  },
  {
    id: 'shield-ruby',
    category: 'shield',
    name: { fr: 'Égide Anti-DDoS', en: 'Anti-DDoS Aegis' },
    price: 140,
    swatch: '#F43F5E',
    desc: { fr: 'Absorbe les tempêtes de paquets.', en: 'Absorbs packet storms.' },
  },
  {
    id: 'shield-prisma',
    category: 'shield',
    name: { fr: 'Prisme Zéro-Trust', en: 'Zero-Trust Prism' },
    price: 220,
    swatch: '#A855F7',
    desc: { fr: 'Vérifie chaque requête en beauté.', en: 'Stylish continuous verification.' },
  },
  // Capes
  {
    id: 'cape-coral',
    category: 'cape',
    name: { fr: 'Cape Corail', en: 'Coral Cape' },
    price: 0,
    swatch: '#FF5D7A',
    desc: { fr: 'Dynamique et visible sur la carte.', en: 'Bright and visible on the map.' },
  },
  {
    id: 'cape-midnight',
    category: 'cape',
    name: { fr: 'Cape Cyber-Nuit', en: 'Cyber-Night Cape' },
    price: 100,
    swatch: '#312E81',
    desc: { fr: 'Parfaite en mode Alerte Rouge.', en: 'Ideal for Red Alert mode.' },
  },
  {
    id: 'cape-aurora',
    category: 'cape',
    name: { fr: 'Cape Aurore', en: 'Aurora Cape' },
    price: 200,
    swatch: '#06B6D4',
    desc: { fr: 'Scintille entre les îles flottantes.', en: 'Shimmers across floating islands.' },
  },
];

export const BADGES: BadgeDef[] = [
  {
    id: 'badge-cia',
    name: { fr: 'Gardien CID', en: 'CIA Guardian' },
    desc: { fr: 'Maîtriser l’Entrée de l’EST.', en: 'Clear the EST Entrance.' },
    color: '#FFB020',
  },
  {
    id: 'badge-phish',
    name: { fr: 'Œil de Lynx', en: 'Eagle Eye' },
    desc: { fr: 'Démasquer Phishko à la Scolarité.', en: 'Defeat Phishko at Student Office.' },
    color: '#22C1F5',
  },
  {
    id: 'badge-spoof',
    name: { fr: 'Chasseur de Masques', en: 'Mask Hunter' },
    desc: { fr: 'Vaincre Le Masque (ARP/DNS/IP).', en: 'Defeat Le Masque (ARP/DNS/IP).' },
    color: '#A855F7',
  },
  {
    id: 'badge-ddos',
    name: { fr: 'Mur Anti-Horde', en: 'Flood Breaker' },
    desc: { fr: 'Protéger Apache face à La Horde.', en: 'Protect Apache from La Horde.' },
    color: '#FF4D6A',
  },
  {
    id: 'badge-net',
    name: { fr: 'Architecte VLAN', en: 'VLAN Architect' },
    desc: { fr: 'Sécuriser le Labo réseau & FortiGate.', en: 'Secure Network Lab & FortiGate.' },
    color: '#16C784',
  },
  {
    id: 'badge-dev',
    name: { fr: 'Code Blindé', en: 'Hardened Coder' },
    desc: { fr: 'Bloquer Injecto & Script-Fantôme.', en: 'Stop Injecto & Script-Fantôme.' },
    color: '#FF8A3D',
  },
  {
    id: 'badge-crisis',
    name: { fr: 'Chef de Crise ISO', en: 'ISO Crisis Lead' },
    desc: { fr: 'Résoudre l’incident ISO 27001:2022.', en: 'Resolve the ISO 27001:2022 incident.' },
    color: '#FACC15',
  },
  {
    id: 'badge-champion',
    name: { fr: 'Héros de l’EST', en: 'EST Champion' },
    desc: { fr: 'Vaincre Rançonix sur le Toit du campus.', en: 'Defeat Rançonix on the Rooftop.' },
    color: '#EC4899',
  },
  {
    id: 'badge-streak',
    name: { fr: 'Série de Feu x5', en: 'Fire Streak x5' },
    desc: { fr: '5 bonnes réponses consécutives.', en: '5 correct answers in a row.' },
    color: '#FF5D7A',
  },
  {
    id: 'badge-memory',
    name: { fr: 'Mémoire Cyber', en: 'Cyber Memory' },
    desc: { fr: 'Terminer le jeu Mémoire Cyber.', en: 'Finish the Cyber Memory game.' },
    color: '#8B5CF6',
  },
];
