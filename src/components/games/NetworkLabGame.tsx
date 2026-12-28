import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { CheckCircle2, Network, Shield, ShieldCheck } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export const NetworkLabGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [ports, setPorts] = useState({
    pcIT: 'vlan10',
    pcCompta: 'vlan10',
    uplink: 'access',
  });
  const [fw, setFw] = useState({
    srcintf: 'lan',
    dstintf: 'wan1',
    service: 'ALL',
    logs: false,
    action: 'accept',
  });
  const [checked, setChecked] = useState(false);

  const vlanOk = ports.pcIT === 'vlan10' && ports.pcCompta === 'vlan20' && ports.uplink === 'trunk';
  const fwOk = fw.srcintf === 'lan' && fw.dstintf === 'wan1' && fw.service === 'HTTPS' && fw.logs && fw.action === 'accept';
  const allOk = vlanOk && fwOk;

  const validate = () => {
    setChecked(true);
    if (allOk) {
      audio.victory();
      onComplete(10);
    } else {
      audio.wrong();
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      {/* LIVE Interactive SVG Network Topology */}
      <div className="gloss-card p-5 overflow-hidden" style={{ background: 'linear-gradient(145deg, #0F172A, #1E1B4B)' }}>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <span className="pill-badge text-xs" style={{ background: 'rgba(255,255,255,0.12)', color: '#E2E8F0', borderColor: 'rgba(255,255,255,0.18)' }}>
            {lang === 'fr' ? 'Topologie en direct — change les règles ci-dessous !' : 'Live Topology — watch cables react as you edit!'}
          </span>
          <span
            className="pill-badge text-xs"
            style={{
              background: allOk ? 'rgba(22,199,132,0.22)' : 'rgba(250,204,21,0.2)',
              color: allOk ? '#34D399' : '#FDE047',
              border: 'none',
            }}
          >
            {allOk ? (lang === 'fr' ? 'ARCHITECTURE SÉCURISÉE' : 'HARDENED TOPOLOGY') : (lang === 'fr' ? 'EN COURS' : 'TUNING...')}
          </span>
        </div>

        <svg viewBox="0 0 760 210" className="w-full h-auto">
          {/* Links */}
          <line x1="120" y1="62" x2="290" y2="105" stroke={ports.pcIT === 'vlan10' ? '#38BDF8' : '#F59E0B'} strokeWidth="5" strokeLinecap="round" />
          <line x1="120" y1="150" x2="290" y2="105" stroke={ports.pcCompta === 'vlan20' ? '#A855F7' : '#FF4D6A'} strokeWidth="5" strokeDasharray={ports.pcCompta === 'vlan20' ? undefined : '8 6'} strokeLinecap="round" />
          <line x1="350" y1="105" x2="500" y2="105" stroke={ports.uplink === 'trunk' ? '#16C784' : '#FF4D6A'} strokeWidth="7" strokeDasharray={ports.uplink === 'trunk' ? '10 6' : undefined} strokeLinecap="round">
            {ports.uplink === 'trunk' && <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1.2s" repeatCount="indefinite" />}
          </line>
          <line x1="560" y1="105" x2="680" y2="105" stroke={fwOk ? '#16C784' : fw.service === 'ALL' ? '#F59E0B' : '#FF4D6A'} strokeWidth="6" strokeDasharray="8 6">
            <animate attributeName="stroke-dashoffset" from="28" to="0" dur="1s" repeatCount="indefinite" />
          </line>

          {/* PC0 IT */}
          <g transform="translate(30,32)">
            <rect width="120" height="58" rx="14" fill="#1E293B" stroke="#38BDF8" strokeWidth="3" />
            <text x="60" y="25" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">PC0 · IT</text>
            <text x="60" y="44" textAnchor="middle" fill="#7DD3FC" fontSize="10" fontFamily="monospace">{ports.pcIT.toUpperCase()}</text>
          </g>

          {/* PC2 Compta */}
          <g transform="translate(30,120)">
            <rect width="120" height="58" rx="14" fill="#1E293B" stroke={ports.pcCompta === 'vlan20' ? '#A855F7' : '#FF4D6A'} strokeWidth="3" />
            <text x="60" y="25" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">PC2 · Compta</text>
            <text x="60" y="44" textAnchor="middle" fill={ports.pcCompta === 'vlan20' ? '#D8B4FE' : '#FDA4AF'} fontSize="10" fontFamily="monospace">
              {ports.pcCompta.toUpperCase()}
            </text>
          </g>

          {/* Switch */}
          <g transform="translate(260,72)">
            <rect width="120" height="66" rx="14" fill="#312E81" stroke="#818CF8" strokeWidth="3" />
            <text x="60" y="28" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">Cisco 2960</text>
            <text x="60" y="48" textAnchor="middle" fill="#C7D2FE" fontSize="10" fontFamily="monospace">
              {ports.uplink === 'trunk' ? 'TRUNK 802.1Q' : 'ACCESS (!)'}
            </text>
          </g>

          {/* FortiGate */}
          <g transform="translate(470,68)">
            <rect width="120" height="74" rx="14" fill="#064E3B" stroke={fwOk ? '#16C784' : '#FACC15'} strokeWidth="3" />
            <text x="60" y="28" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">FortiGate</text>
            <text x="60" y="46" textAnchor="middle" fill="#A7F3D0" fontSize="10" fontFamily="monospace">{fw.service}</text>
            <text x="60" y="61" textAnchor="middle" fill={fw.logs ? '#6EE7B7' : '#FCA5A5'} fontSize="9" fontFamily="monospace">
              LOG: {fw.logs ? 'ON' : 'OFF'}
            </text>
          </g>

          {/* Internet */}
          <g transform="translate(650,76)">
            <circle cx="42" cy="29" r="30" fill="#1D4ED8" stroke="#60A5FA" strokeWidth="3" />
            <text x="42" y="33" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800">WAN</text>
          </g>
        </svg>
      </div>

      {/* VLAN Switch Builder */}
      <div className="gloss-card p-6 space-y-4">
        <h3 className="text-xl font-display font-bold flex items-center gap-2">
          <Network color="#16C784" />
          {lang === 'fr' ? '1. Configuration Switch Cisco 2960 (VLAN & 802.1Q)' : '1. Switch Cisco 2960 Config (VLAN & 802.1Q)'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <div className="text-xs font-extrabold mb-2">PC0 — Informatique</div>
            <select
              value={ports.pcIT}
              onChange={(e) => setPorts({ ...ports, pcIT: e.target.value })}
              className="w-full p-2 rounded-xl font-mono text-xs"
              style={{ background: 'var(--bg-card-solid)', color: 'var(--text-main)' }}
            >
              <option value="vlan10">Access · VLAN 10 (IT)</option>
              <option value="vlan20">Access · VLAN 20 (Compta)</option>
              <option value="trunk">Trunk 802.1Q</option>
            </select>
          </div>
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <div className="text-xs font-extrabold mb-2">PC2 — Comptabilité</div>
            <select
              value={ports.pcCompta}
              onChange={(e) => setPorts({ ...ports, pcCompta: e.target.value })}
              className="w-full p-2 rounded-xl font-mono text-xs"
              style={{ background: 'var(--bg-card-solid)', color: 'var(--text-main)' }}
            >
              <option value="vlan10">Access · VLAN 10 (IT)</option>
              <option value="vlan20">Access · VLAN 20 (Compta)</option>
              <option value="trunk">Trunk 802.1Q</option>
            </select>
          </div>
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <div className="text-xs font-extrabold mb-2">
              {lang === 'fr' ? 'Lien Switch ↔ Routeur' : 'Switch ↔ Router Uplink'}
            </div>
            <select
              value={ports.uplink}
              onChange={(e) => setPorts({ ...ports, uplink: e.target.value })}
              className="w-full p-2 rounded-xl font-mono text-xs"
              style={{ background: 'var(--bg-card-solid)', color: 'var(--text-main)' }}
            >
              <option value="access">Access (1 seul VLAN)</option>
              <option value="trunk">Trunk (IEEE 802.1Q)</option>
            </select>
          </div>
        </div>
      </div>

      {/* FortiGate Policy Builder */}
      <div className="gloss-card p-6 space-y-4">
        <h3 className="text-xl font-display font-bold flex items-center gap-2">
          <Shield color="#22C1F5" />
          {lang === 'fr' ? '2. Règle Pare-feu FortiGate (moindre privilège)' : '2. FortiGate Firewall Policy (Least Privilege)'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-2xl" style={{ background: 'var(--bg-soft)' }}>
            <label className="text-xs font-extrabold block mb-2">
              {lang === 'fr' ? 'Service autorisé LAN → WAN' : 'Allowed LAN → WAN Service'}
            </label>
            <select
              value={fw.service}
              onChange={(e) => setFw({ ...fw, service: e.target.value })}
              className="w-full p-2 rounded-xl font-mono text-xs"
              style={{ background: 'var(--bg-card-solid)', color: 'var(--text-main)' }}
            >
              <option value="ALL">ALL (trop large en prod !)</option>
              <option value="TELNET">TELNET (non chiffré)</option>
              <option value="HTTPS">HTTPS (443 · moindre privilège)</option>
            </select>
          </div>
          <label className="p-4 rounded-2xl flex items-center gap-3 cursor-pointer" style={{ background: 'var(--bg-soft)' }}>
            <input type="checkbox" checked={fw.logs} onChange={(e) => setFw({ ...fw, logs: e.target.checked })} />
            <span className="text-sm font-bold">
              {lang === 'fr' ? 'Activer la journalisation (logtraffic all)' : 'Enable Traffic Logging (logtraffic all)'}
            </span>
          </label>
        </div>

        <pre className="p-4 rounded-2xl text-xs font-mono overflow-x-auto" style={{ background: '#0F172A', color: '#A7F3D0' }}>
{`config firewall policy
  edit 1
    set name "LAN-to-Internet-ESTK"
    set srcintf "${fw.srcintf}"
    set dstintf "${fw.dstintf}"
    set service "${fw.service}"
    set action ${fw.action}
    set nat enable
    set logtraffic ${fw.logs ? 'all' : 'disable'}
  next
end`}
        </pre>

        <div className="flex flex-wrap gap-3">
          <button className="game-btn success" onClick={validate}>
            <CheckCircle2 size={18} />
            {lang === 'fr' ? 'Déployer la config' : 'Deploy Configuration'}
          </button>
          <button className="game-btn secondary" onClick={onBack}>
            {lang === 'fr' ? 'Retour à l’île' : 'Back to Island'}
          </button>
        </div>

        {checked && (
          <div
            className="p-4 rounded-2xl text-sm font-bold flex items-center gap-2.5"
            style={{
              background: allOk ? 'rgba(22,199,132,0.16)' : 'rgba(255,176,32,0.18)',
              border: `2px solid ${allOk ? '#16C784' : '#FFB020'}`,
            }}
          >
            {allOk && <ShieldCheck size={20} color="#16C784" className="shrink-0" />}
            <span>
              {allOk
                ? lang === 'fr'
                  ? 'Bravo ! PC Compta isolé dans VLAN 20, lien Trunk 802.1Q actif, FortiGate limité à HTTPS avec logs activés.'
                  : 'Awesome! Accounting isolated in VLAN 20, 802.1Q Trunk active, FortiGate restricted to HTTPS with logging ON.'
                : lang === 'fr'
                ? `Indice : ${!vlanOk ? 'mets PC Compta en VLAN 20 et le lien Switch↔Routeur en Trunk 802.1Q. ' : ''}${!fwOk ? 'Sur FortiGate, limite le service à HTTPS et active les logs !' : ''}`
                : `Hint: ${!vlanOk ? 'put PC2 in VLAN 20 and the Switch↔Router uplink as Trunk 802.1Q. ' : ''}${!fwOk ? 'On FortiGate, restrict service to HTTPS and enable logging!' : ''}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
