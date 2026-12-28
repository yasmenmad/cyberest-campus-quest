import React, { useState } from 'react';
import { Lang } from '../../data/types';
import { audio } from '../../engine/audio';
import { CheckCircle2, Network, Shield } from 'lucide-react';

interface Props {
  lang: Lang;
  onComplete: (score: number) => void;
  onBack: () => void;
}

export const NetworkLabGame: React.FC<Props> = ({ lang, onComplete, onBack }) => {
  const [ports, setPorts] = useState({
    pcIT: 'vlan10',
    pcCompta: 'vlan10', // should be vlan20
    uplink: 'access', // should be trunk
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

  const validate = () => {
    setChecked(true);
    if (vlanOk && fwOk) {
      audio.victory();
      onComplete(10);
    } else {
      audio.wrong();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5">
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

        {/* Live CLI preview */}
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
            className="p-4 rounded-2xl text-sm font-bold"
            style={{
              background: vlanOk && fwOk ? 'rgba(22,199,132,0.16)' : 'rgba(255,176,32,0.18)',
              border: `2px solid ${vlanOk && fwOk ? '#16C784' : '#FFB020'}`,
            }}
          >
            {vlanOk && fwOk
              ? lang === 'fr'
                ? '🏆 Bravo ! PC Compta isolé dans VLAN 20, lien Trunk 802.1Q actif, règle FortiGate limitée à HTTPS avec logs activés !'
                : '🏆 Awesome! Accounting isolated in VLAN 20, 802.1Q Trunk active, FortiGate restricted to HTTPS with logging ON!'
              : lang === 'fr'
              ? `Indice : ${!vlanOk ? 'mets PC Compta en VLAN 20 et le lien Switch↔Routeur en Trunk 802.1Q. ' : ''}${!fwOk ? 'Sur FortiGate, limite le service à HTTPS et active les logs !' : ''}`
              : `Hint: ${!vlanOk ? 'put PC2 in VLAN 20 and the Switch↔Router uplink as Trunk 802.1Q. ' : ''}${!fwOk ? 'On FortiGate, restrict service to HTTPS and enable logging!' : ''}`}
          </div>
        )}
      </div>
    </div>
  );
};
