{
const app = document.getElementById('app'), KEY = 'myslim-v1', BODY = [100, 80, 60, 40, 20];
const START = Date.UTC(2026, 11, 23); // hra č. 1 = 23. 12. 2026
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const plural = (n, a, b, c) => n + ' ' + (n === 1 ? a : n > 1 && n < 5 ? b : c);
const body = n => plural(n, 'bod', 'body', 'bodov');

/* ---------- dni a výber hádaniek ---------- */
const dnes = () => { const d = new Date(); return Math.max(1, Math.round((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - START) / 864e5) + 1); };
const datum = n => new Date(START + (n - 1) * 864e5);
const kluc = n => { const d = datum(n); return String(d.getUTCMonth() + 1).padStart(2, '0') + '-' + String(d.getUTCDate()).padStart(2, '0'); };
const pocetDni = Math.floor(BEZNE.length / 3);
function trojica(n) {
  if (SVIATKY[kluc(n)]) return SVIATKY[kluc(n)];
  let i = 0; for (let k = 1; k < n; k++) if (!SVIATKY[kluc(k)]) i++;
  i %= pocetDni; return BEZNE.slice(i * 3, i * 3 + 3);
}
const denText = n => datum(n).toLocaleDateString('sk-SK', { timeZone: 'UTC', day: 'numeric', month: 'long' });

/* ---------- vyhodnotenie tipu ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function lev(a, b) {
  let p = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; }
  return p[b.length];
}
function slovo(t, k) {
  if (k.endsWith('*')) return t.startsWith(k.slice(0, -1));
  if (k.length <= 3) return t === k;
  if (t.startsWith(k)) return true;
  if (k.length < 6 || t[0] !== k[0]) return false;
  return [k.length - 1, k.length, k.length + 1].some(l => l <= t.length && lev(t.slice(0, l), k) <= 1);
}
const sedi = (tip, vzor) => { const ts = norm(tip).split(' '); return vzor.split('|').some(v => v.split('+').every(k => ts.some(t => slovo(t, k)))); };
function posud(tip, h) { return sedi(tip, h[4]) || norm(tip) === norm(h[3]) ? 'ano' : sedi(tip, h[5]) ? 'blizko' : 'nie'; }

/* ---------- kreslenie postáv ---------- */
const VLASY = { hn: '#6b3f24', cr: '#241c2b', bl: '#f2c14b', rz: '#d1562a', sd: '#cfd0da' };
const TRICKO = { r: '#e8414f', y: '#ffd23f', b: '#2f6fe4', g: '#1fa37a', p: '#ff7eb6', w: '#f4f1fb', o: '#ff8a3d' };
const PLET = ['#f6c9a4', '#e9b083', '#fbd9bd', '#c98a5e'];
const oci = (x1, x2, y, r = 13) => [x1, x2].map(x => `<g class="eye"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x + r * .28}" cy="${y - r * .38}" r="${r * .5}" fill="#22163a"/></g>`).join('');
const usta = (x, y, m, s = 1) => m === 'hit' ? `<path d="M${x - 17 * s} ${y - 4}h${34 * s}q-3 ${20 * s} -${17 * s} ${20 * s}t-${17 * s} -${20 * s}z" fill="#8e1f3b"/>`
  : `<path d="M${x - 11 * s} ${m === 'miss' ? y + 7 : y + 1}q${11 * s} ${m === 'miss' ? -13 : 7} ${22 * s} 0" fill="none" stroke="#22163a" stroke-width="4.5" stroke-linecap="round"/>`;
function clovek(a, m, seed) {
  const [, uces, fv, ft, ...x] = a, V = VLASY[fv], T = TRICKO[ft], S = PLET[seed % 4], ma = k => x.includes(k);
  const D = 'rgba(34,22,58,.13)';
  const vzadu = { dlhe: `<path d="M84 110q0-76 76-76t76 76v128H84z" fill="${V}"/>`, kucery: [[92, 100], [84, 138], [98, 172], [228, 100], [236, 138], [222, 172], [120, 62], [160, 46], [200, 62]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="33" fill="${V}"/>`).join(''), drdol: `<circle cx="160" cy="36" r="29" fill="${V}"/>`, culiky: `<path d="M94 118q-54-8-52 58 30 8 58-26zM226 118q54-8 52 58-30 8-58-26z" fill="${V}"/>` }[uces] || '';
  const vpredu = {
    kratke: `<path d="M97 122q-10-78 63-80t63 80q-12-32-34-40-34 16-74 4-12 12-18 36z" fill="${V}"/>`,
    dlhe: `<path d="M97 128q-8-84 63-86t63 86q-10-40-52-58-20 40-74 58z" fill="${V}"/>`,
    kucery: `<path d="M98 112q4-66 62-66t62 66q-14-22-30-14-14-20-32-4-18-16-32 4-16-8-30 14z" fill="${V}"/>`,
    drdol: `<path d="M97 120q-4-76 63-76t63 76q-16-42-63-42t-63 42z" fill="${V}"/>`,
    culiky: `<path d="M97 120q-4-76 63-76t63 76q-12-34-60-46-54 12-66 46z" fill="${V}"/>`,
    lysy: `<path d="M97 128q-9 4-9 26l11 10zM223 128q9 4 9 26l-11 10z" fill="${V}"/><path d="M130 66q16-14 34-10" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".5" fill="none"/>`,
    ciapka: `<path d="M97 150v-34h10v26zM223 150v-34h-10v26z" fill="${V}"/><path d="M95 108q0-70 65-70t65 70z" fill="${T}"/><path d="M95 108q0-70 65-70 12 0 22 3-50 14-52 67z" fill="#fff" opacity=".2"/><path d="M90 104h150q22 2 24 15-90 6-174-1z" fill="#22163a"/>`
  }[uces];
  return `${vzadu}<path d="M48 300q2-76 82-84h60q80 8 82 84z" fill="${T}"/><path d="M196 217q74 10 76 83h-52q2-52-24-83z" fill="${D}"/>
  <path d="M136 188h48v32q-24 26-48 0z" fill="${S}"/><path d="M136 200q24 18 48 0v12q-24 14-48 0z" fill="${D}"/>
  <circle cx="98" cy="140" r="14" fill="${S}"/><circle cx="222" cy="140" r="14" fill="${S}"/>
  <rect x="98" y="54" width="124" height="150" rx="60" fill="${S}"/><path d="M196 66q26 20 26 54v28q0 48-46 55 24-24 24-70t-4-67z" fill="${D}"/>
  <circle cx="117" cy="162" r="11" fill="#f0607a" opacity=".35"/><circle cx="203" cy="162" r="11" fill="#f0607a" opacity=".35"/>
  ${ma('br') ? `<path d="M99 146q8 14 26 14 35-8 70 0 18 0 26-14 6 66-61 66t-61-66z" fill="${V}"/>` : ''}
  ${oci(136, 184, 128)}<path d="M122 107q13-9 26-3M172 104q13-6 26 3" stroke="${uces === 'lysy' || V === VLASY.bl ? '#6b4a2f' : V}" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M160 134q11 18-3 20" stroke="#22163a" stroke-opacity=".45" stroke-width="4" stroke-linecap="round" fill="none"/>
  ${ma('br') ? `<rect x="138" y="164" width="44" height="24" rx="12" fill="${S}"/>` : ''}${usta(160, 176, m, ma('ru') ? 1.05 : 1)}
  ${ma('fu') ? `<path d="M160 160q-14-8-32 8 18 8 32 0 14 8 32 0-18-16-32-8z" fill="${V === VLASY.bl ? '#c98d22' : V}"/>` : ''}
  ${ma('ru') && m !== 'hit' ? `<path d="M147 177q7-7 13-3 6-4 13 3-13 14-26 0z" fill="#d4214d"/>` : ''}${vpredu}
  ${ma('ok') ? `<g fill="none" stroke="#22163a" stroke-width="5"><circle cx="136" cy="128" r="21"/><circle cx="184" cy="128" r="21"/><path d="M157 126h6M115 124l-15-3M205 124l15-3"/></g>` : ''}
  ${ma('kr') ? `<path d="M136 214l24 20 24-20 10 14-22 20-12-14-12 14-22-20z" fill="#fff"/><path d="M151 234h18l-4 14 10 52h-30l10-52z" fill="#c3203f"/>` : ''}
  ${ma('sa') ? `<path d="M116 204q44 28 88 0l8 22q-52 30-104 0z" fill="#fff"/><path d="M128 210l4 26M150 218v25M174 218v25M194 210l-4 26" stroke="#2f6fe4" stroke-width="10"/>` : ''}
  ${ma('sl') ? `<path d="M96 134q-2-96 64-96t64 96" fill="none" stroke="#22163a" stroke-width="9"/><rect x="84" y="122" width="22" height="42" rx="11" fill="#22163a"/><rect x="214" y="122" width="22" height="42" rx="11" fill="#22163a"/>` : ''}`;
}
const TIEN = 'rgba(34,22,58,.14)';
const VEC = {
  pes: m => `<path d="M70 300q4-92 90-92t90 92z" fill="#c67f43"/><path d="M122 300q0-60 38-60t38 60z" fill="#fff1dc"/><path d="M92 90q-52-8-46 84 26 22 50-20zM228 90q52-8 46 84-26 22-50-20z" fill="#7b4526"/><rect x="88" y="62" width="144" height="150" rx="66" fill="#d8924f"/><path d="M200 74q32 24 32 66 0 62-50 70 26-30 26-72t-8-64z" fill="${TIEN}"/><circle cx="192" cy="122" r="31" fill="#fff1dc"/><ellipse cx="160" cy="174" rx="42" ry="32" fill="#fff1dc"/>${oci(130, 190, 122, 15)}<path d="M140 154q20-12 40 0-4 20-20 20t-20-20z" fill="#22163a"/>${usta(160, 186, m)}<path d="M104 214q56 26 112 0l3 17q-58 28-118 0z" fill="#e8414f"/><circle cx="160" cy="246" r="12" fill="#ffd23f"/>`,
  macka: m => `<path d="M240 300q58-30 34-96" stroke="#4a4458" stroke-width="22" stroke-linecap="round" fill="none"/><path d="M76 300q4-88 84-88t84 88z" fill="#4a4458"/><path d="M128 300q0-52 32-52t32 52z" fill="#fff"/><path d="M84 120l2-82 54 34zM236 120l-2-82-54 34z" fill="#4a4458"/><path d="M96 88l2-30 24 18zM224 88l-2-30-24 18z" fill="#ff9db5"/><ellipse cx="160" cy="138" rx="82" ry="72" fill="#575069"/><path d="M208 80q34 24 34 58 0 56-56 68 34-32 34-72 0-30-12-54z" fill="${TIEN}"/><ellipse cx="160" cy="174" rx="36" ry="24" fill="#fff"/>${[126, 194].map(x => `<g class="eye"><circle cx="${x}" cy="130" r="19" fill="#c9ee5a"/><ellipse cx="${x + 3}" cy="126" rx="6" ry="13" fill="#22163a"/></g>`).join('')}<path d="M151 160h18l-9 10z" fill="#ff7f9f"/>${usta(160, 180, m, .8)}<path d="M112 168l-46-8M112 178l-44 6M208 168l46-8M208 178l44 6" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  kapor: m => `<path d="M70 132L14 74q-6 58 14 72-22 18-10 70z" fill="#d9772b"/><path d="M118 74q36-52 96-34l-14 42z" fill="#d9772b"/><path d="M54 138q50-84 142-80 88 6 104 74-18 76-108 80-90 2-138-74z" fill="#f4a340"/><path d="M62 152q56 40 130 34 74-6 106-44-22 66-106 70-84 2-130-60z" fill="#ffd9a0"/><g fill="none" stroke="#d9772b" stroke-width="5" stroke-linecap="round"><path d="M100 112q14 12 0 28M126 98q14 12 0 28M126 134q14 12 0 28M152 84q14 12 0 28M152 120q14 12 0 28"/><path d="M196 72q30 60-4 124"/></g><path d="M178 150q-44 0-52 34 38 10 58-14z" fill="#d9772b"/>${oci(232, 274, 108, 19)}<path d="M280 160q18 4 20 22M262 168q8 8 4 24" stroke="#d9772b" stroke-width="5" stroke-linecap="round" fill="none"/>${usta(268, 148, m, 1)}<path d="M20 204h280v36q0 60-60 60H80q-60 0-60-60z" fill="#fff"/><path d="M246 204h54v36q0 60-60 60h-34q40-20 40-96z" fill="${TIEN}"/><path d="M20 206q0-14 24-12 28 10 56 0t58 0 58 0 58 0q26-4 26 12-140 22-280 0z" fill="#4fb3e8"/>`,
  sliepka: m => `<path d="M62 300q-6-112 98-112t98 112z" fill="#fff"/><path d="M210 206q50 26 48 94h-50q20-46 2-94z" fill="${TIEN}"/><path d="M80 250q28 34 62 10-4 38-40 38t-22-48z" fill="#ece4f2"/><path d="M128 58q-10-30 12-30 8-22 22-4 18-14 24 8 18 2 6 28z" fill="#e8414f"/><rect x="104" y="48" width="112" height="166" rx="56" fill="#fff"/><path d="M190 60q26 18 26 48v50q0 40-30 54 14-90 4-152z" fill="${TIEN}"/>${oci(136, 186, 106, 15)}<path d="M138 128q22-12 46 0l-23 26z" fill="#ff9d2e"/><path d="M161 152q-16 30 0 36 16-6 0-36z" fill="#e8414f"/>${m === 'hit' ? '<path d="M140 134h42l-21 24z" fill="#8e1f3b"/>' : ''}`,
  chladnicka: m => `<rect x="82" y="22" width="156" height="272" rx="26" fill="#dff4f4"/><path d="M206 22h6q26 0 26 26v220q0 26-26 26h-22q16-120 16-272z" fill="${TIEN}"/><path d="M82 194h156" stroke="#22163a" stroke-width="5"/><rect x="98" y="152" width="9" height="32" rx="4" fill="#22163a"/><rect x="98" y="206" width="9" height="46" rx="4" fill="#22163a"/><rect x="176" y="214" width="42" height="48" rx="3" fill="#ffd23f" transform="rotate(6 197 238)"/><path d="M184 230l26 3M183 242l20 2" stroke="#22163a" stroke-width="3"/><circle cx="198" cy="214" r="7" fill="#e8414f"/>${oci(134, 188, 90, 16)}${usta(161, 134, m, 1.2)}<rect x="100" y="286" width="26" height="14" fill="#22163a"/><rect x="194" y="286" width="26" height="14" fill="#22163a"/>`,
  ponozka: m => `<path d="M112 40h100v136q0 24 26 38l28 16q26 22 6 48-16 18-48 12l-84-26q-36-14-34-56z" fill="#2f6fe4"/><path d="M190 40h22v136q0 24 26 38l28 16q26 22 6 48-10 12-28 13 16-34-20-54-34-20-34-60z" fill="${TIEN}"/><path d="M112 58h100v20H112zM112 92h100v14H112z" fill="#ffd23f"/><path d="M106 24h112v26H106z" fill="#fff"/><path d="M264 230q28 22 8 48-14 16-40 13 0-46 32-61z" fill="#ffd23f"/><path d="M107 232q4 24 32 34l12 4q0-40-44-38z" fill="#ffd23f"/>${oci(138, 184, 138, 15)}${usta(161, 178, m)}`,
  budik: m => `<path d="M108 270l-20 30M212 270l20 30" stroke="#22163a" stroke-width="16" stroke-linecap="round"/><path d="M62 104q-10-50 38-62 26-2 34 20zM258 104q10-50-38-62-26-2-34 20z" fill="#ffd23f"/><path d="M160 58V30M138 28h44" stroke="#22163a" stroke-width="10" stroke-linecap="round"/><circle cx="160" cy="178" r="114" fill="#e8414f"/><path d="M226 86a114 114 0 0 1-60 206q74-50 60-206z" fill="${TIEN}"/><circle cx="160" cy="178" r="88" fill="#fff"/><path d="M160 100v14M160 242v14M82 178h14M224 178h14" stroke="#22163a" stroke-width="7" stroke-linecap="round"/>${oci(128, 192, 160, 18)}${usta(160, 210, m, 1.4)}`,
  stromcek: m => `<rect x="140" y="262" width="40" height="38" fill="#7b4526"/><path d="M160 34l64 88h-24l48 66h-26l48 82H50l48-82H72l48-66H96z" fill="#168a5e"/><path d="M160 34l64 88h-24l48 66h-26l48 82h-70q16-130-40-236z" fill="${TIEN}"/><path d="M160 6l9 20 22 2-17 14 6 22-20-12-20 12 6-22-17-14 22-2z" fill="#ffd23f"/><path d="M96 200q66 34 130-8" stroke="#ffd23f" stroke-width="5" fill="none"/><g fill="#e8414f"><circle cx="92" cy="246" r="13"/><circle cx="226" cy="244" r="13"/><circle cx="118" cy="116" r="10"/></g><g fill="#7fd0ff"><circle cx="196" cy="108" r="10"/><circle cx="160" cy="250" r="12"/></g>${oci(136, 184, 156, 15)}${usta(160, 192, m)}`,
  mobil: m => `<g transform="rotate(-6 160 160)"><rect x="88" y="20" width="148" height="270" rx="28" fill="#22163a"/><rect x="99" y="33" width="126" height="244" rx="17" fill="#7fd0ff"/><path d="M99 210q60-40 126 6v44q0 17-17 17h-92q-17 0-17-17z" fill="#ff7eb6"/><rect x="138" y="42" width="48" height="13" rx="7" fill="#22163a"/><rect x="190" y="62" width="25" height="12" rx="3" fill="none" stroke="#22163a" stroke-width="3"/><rect x="193" y="65" width="5" height="6" fill="#c3203f"/>${oci(134, 190, 126, 18)}${usta(162, 176, m, 1.3)}</g>`,
  kvet: m => `<path d="M160 214q-6-60 0-100" stroke="#168a5e" stroke-width="13" fill="none"/><path d="M158 206q-66 4-74-48 58-4 74 48zM162 196q62-6 66-52-56 4-66 52z" fill="#1fa37a"/>${[0, 60, 120, 180, 240, 300].map(r => `<ellipse cx="160" cy="44" rx="27" ry="36" fill="#ff7eb6" transform="rotate(${r} 160 88)"/>`).join('')}<circle cx="160" cy="88" r="43" fill="#ffd23f"/>${oci(145, 177, 80, 11)}${usta(161, 104, m, .8)}<path d="M94 212h132l-16 88H110z" fill="#d1562a"/><path d="M190 212h36l-16 88h-34z" fill="${TIEN}"/><rect x="84" y="200" width="152" height="28" rx="8" fill="#e76f3d"/>`,
  auto: m => `<rect x="54" y="246" width="44" height="50" rx="12" fill="#22163a"/><rect x="222" y="246" width="44" height="50" rx="12" fill="#22163a"/><path d="M78 142l26-72q6-16 24-16h64q18 0 24 16l26 72z" fill="#c22b3d"/><path d="M96 138l20-54q3-10 14-10h60q11 0 14 10l20 54z" fill="#dff4f4"/><path d="M36 172q0-38 40-38h168q40 0 40 38v82q0 14-14 14H50q-14 0-14-14z" fill="#e8414f"/><path d="M236 134h8q40 0 40 38v82q0 14-14 14h-40q26-60 6-134z" fill="${TIEN}"/>${oci(82, 238, 188, 24)}${usta(160, 200, m, 1.8)}<rect x="122" y="234" width="76" height="22" rx="4" fill="#fff"/><path d="M134 245h52" stroke="#22163a" stroke-width="6" stroke-dasharray="8 5"/>`,
  vysavac: m => `<ellipse cx="160" cy="284" rx="132" ry="14" fill="${TIEN}"/><path d="M30 196h260v46q0 40-40 40H70q-40 0-40-40z" fill="#3d3650"/><ellipse cx="160" cy="194" rx="130" ry="70" fill="#5b5272"/><ellipse cx="160" cy="184" rx="112" ry="55" fill="#f4f1fb"/><path d="M160 124v-34" stroke="#22163a" stroke-width="8"/><circle cx="160" cy="80" r="16" fill="#1fa37a"/>${oci(122, 198, 174, 20)}${usta(160, 212, m, 1.4)}<path d="M52 272l-26 20M66 280l-16 18M268 272l26 20M254 280l16 18" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"/>`,
  holub: m => `<path d="M66 300q-10-110 94-116t94 116z" fill="#8f97b8"/><path d="M212 206q46 26 42 94h-44q20-46 2-94z" fill="${TIEN}"/><path d="M74 230q46 4 44 70H66q-4-40 8-70z" fill="#6c7397"/><path d="M106 168q54 28 108 0l8 40q-60 36-124 0z" fill="#1fa37a"/><path d="M103 186q56 28 114 0l4 18q-60 32-122 0z" fill="#9a5fd0"/><rect x="104" y="44" width="112" height="146" rx="56" fill="#a5adcc"/><path d="M190 56q26 18 26 48v36q0 34-28 48 14-80 2-132z" fill="${TIEN}"/>${[136, 186].map(x => `<g class="eye"><circle cx="${x}" cy="102" r="17" fill="#ff9d2e"/><circle cx="${x + 3}" cy="97" r="8" fill="#22163a"/></g>`).join('')}<path d="M146 126q15-12 30 0l-15 34z" fill="#22163a"/><ellipse cx="161" cy="124" rx="15" ry="7" fill="#fff"/>${m === 'hit' ? '<path d="M112 128q10 8 20 0M190 128q10 8 20 0" stroke="#22163a" stroke-width="4" fill="none" stroke-linecap="round"/>' : ''}`
};
const sprite = (h, m = '') => { const a = h[2].split(' '); return `<svg viewBox="0 0 320 300" aria-hidden="true">${VEC[a[0]] ? VEC[a[0]](m) : clovek(a, m, h[0].length + h[3].length)}</svg>`; };
const POLIA = [['#ffc93c', '#4a3600'], ['#7fd0ff', '#0d3f5e'], ['#ff8a70', '#6b2418'], ['#c9b1ff', '#3d2a75'], ['#ffa6cd', '#6a1f45'], ['#7fe0c0', '#0b4a3a']];
const pole = i => { const [a, b] = POLIA[i % POLIA.length]; return `style="--field:light-dark(${a},${b})"`; };

/* ---------- uložený stav ---------- */
const prazdny = () => ({ v: 1, dni: {}, tr: {} });
let S = prazdny();
try { const o = JSON.parse(localStorage.getItem(KEY)); if (o && o.v === 1) S = { ...prazdny(), ...o }; } catch { }
const uloz = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { } };
const nove = () => ({ n: 1, stav: '', zle: [] });
/* hra = {typ:'den', n} alebo {typ:'tr', i}; jedna otázka má záznam {n: počet myšlienok, stav: ''|'hit'|'miss', zle: []} */
let hra = null, idx = 0, sprava = null, casovac = 0;
const zoznam = () => hra.typ === 'den' ? trojica(hra.n) : [TRENING[hra.i]];
function zaznam() {
  if (hra.typ === 'tr') return S.tr[hra.i] ||= nove();
  const d = S.dni[hra.n] ||= { q: [nove(), nove(), nove()], vcas: hra.n === dnes() };
  return d.q[idx];
}
const bodyZa = z => z.stav === 'hit' ? BODY[z.n - 1] : 0;
const spolu = d => d.q.reduce((s, z) => s + bodyZa(z), 0);
const hotovy = d => !!d && d.q.every(z => z.stav);
function statistika() {
  const h = Object.entries(S.dni).filter(([, d]) => hotovy(d)), b = h.map(([, d]) => spolu(d));
  const ok = n => hotovy(S.dni[n]) && S.dni[n].vcas;
  let n = dnes(), s = 0; if (!ok(n)) n--; while (n > 0 && ok(n)) { s++; n--; }
  return { dni: h.length, seria: s, naj: b.length ? Math.max(...b) : 0, priemer: b.length ? Math.round(b.reduce((x, y) => x + y, 0) / b.length) : 0 };
}

/* ---------- obrazovky ---------- */
const riadok = (h, attr, vpravo) => `<button class="row" ${attr}>${sprite(h)}<span>${h[0]}<small>${h[1]}</small></span><em>${vpravo}</em></button>`;
function domov() {
  hra = null; clearInterval(casovac);
  const n = dnes(), t = trojica(n), d = S.dni[n], st = statistika(), rozohrane = d && !hotovy(d);
  const archiv = []; for (let k = n - 1; k > 0 && k > n - 1 - pocetDni; k--) archiv.push(k);
  app.innerHTML = `<main>
  <section class="hero" ${pole(n)}><div class="wrap">
    <p>Hra č. ${n}, ${denText(n)}</p><h1>Hádaj, na čo myslím</h1>
    <p>Čítaj mi myšlienky. Čím menej ich potrebuješ, tým viac bodov máš.</p>
    <button class="cta" id="start">${hotovy(d) ? 'Pozrieť dnešný výsledok' : rozohrane ? 'Pokračovať' : 'Hrať dnešné tri'}</button>
    <p class="under">${hotovy(d) ? `Dnes máš ${body(spolu(d))} z 300.` : 'Zadarmo a bez registrácie, asi tri minúty.'}</p>
    <div class="crowd">${t.map((h, i) => `<div><span class="puff">${['Hmm…', '…?', 'Ach…'][i]}</span>${sprite(h, d?.q[i].stav)}</div>`).join('')}</div>
  </div></section>
  ${st.dni ? `<section class="band"><div class="wrap"><h2>Ako ti to ide</h2><div class="nums">
    <div><b>${st.seria}</b><span>dní po sebe</span></div><div><b>${st.dni}</b><span>odohraných hier</span></div>
    <div><b>${st.priemer}</b><span>bodov v priemere</span></div><div><b>${st.naj}</b><span>najviac bodov</span></div></div></div></section>` : ''}
  <section class="how band" ${pole(n + 3)}><div class="wrap"><h2>Ako sa hrá</h2><ol>
    <li><b>Prečítaj si myšlienku</b>Prvá je záhadná. Každá ďalšia prezradí viac.</li>
    <li><b>Napíš, na čo myslí</b>Stačí jedno či dve slová, pokojne aj bez diakritiky.</li>
    <li><b>Vedľa? Nevadí</b>Zlý tip odkryje ďalšiu myšlienku. Blízky tip ťa nestojí nič.</li></ol>
    <div class="pts" role="img" aria-label="Body podľa počtu myšlienok: 100, 80, 60, 40, 20">${BODY.map(b => `<div style="height:${b * .8 + 30}px">${b}</div>`).join('')}</div>
    <p style="margin-top:8px;font-weight:700">Body za uhádnutie na 1. až 5. myšlienku</p></div></section>
  <section class="band"><div class="wrap"><h2>Tréning</h2><p class="mute" style="margin-bottom:16px">Hraj kedykoľvek. Do štatistík sa nepočíta.</p>
    <div class="list">${TRENING.map((h, i) => riadok(h, `data-tr="${i}"`, S.tr[i]?.stav === 'hit' ? body(bodyZa(S.tr[i])) : S.tr[i]?.stav ? 'Znova' : 'Hrať')).join('')}</div></div></section>
  ${archiv.length ? `<section class="band" style="padding-top:0"><div class="wrap"><h2>Zmeškané a staršie dni</h2><div class="list">${archiv.map(k => riadok(['Hra č. ' + k, denText(k), ...trojica(k)[0].slice(2)], `data-den="${k}"`, hotovy(S.dni[k]) ? body(spolu(S.dni[k])) : S.dni[k] ? 'Dohrať' : 'Hrať')).join('')}</div></div></section>` : ''}
  <footer><div class="wrap">Výsledky sa ukladajú iba v tvojom zariadení. ${Object.keys(S.dni).length || Object.keys(S.tr).length ? '<button id="zmaz">Vymazať moje výsledky</button>' : ''}</div></footer></main>`;
  document.getElementById('start').onclick = () => otvorDen(n);
  app.querySelectorAll('[data-tr]').forEach(b => b.onclick = () => { const i = +b.dataset.tr; if (S.tr[i]?.stav) delete S.tr[i]; hra = { typ: 'tr', i }; idx = 0; sprava = null; hraj(true); });
  app.querySelectorAll('[data-den]').forEach(b => b.onclick = () => otvorDen(+b.dataset.den));
  const z = document.getElementById('zmaz'); if (z) z.onclick = () => document.getElementById('ask').showModal();
  scrollTo(0, 0);
}
function otvorDen(n) {
  hra = { typ: 'den', n }; sprava = null; const d = S.dni[n];
  if (hotovy(d)) return vysledok();
  idx = d ? d.q.findIndex(z => !z.stav) : 0; hraj(true);
}
function hraj(hore, koncept = '') {
  const h = zoznam()[idx], z = zaznam(), den = hra.typ === 'den', koniec = z.stav;
  const farba = den ? (hra.n + idx) : hra.i;
  app.innerHTML = `<main class="play" ${pole(farba)}>
  <div class="wrap top"><button id="spat">Domov</button><div class="steps" role="img" aria-label="${den ? `Postava ${idx + 1} z 3` : 'Tréning'}">${den ? [0, 1, 2].map(i => `<i class="${i <= idx ? 'on' : ''}"></i>`).join('') : ''}</div><b>${den ? body(spolu(S.dni[hra.n])) : 'Tréning'}</b></div>
  <div class="wrap stage"><div class="who"><h2>${h[0]}</h2><p>${h[1]}</p></div>
    <ol class="thoughts" aria-live="polite">${h[6].slice(0, z.n).map(t => `<li>${t}</li>`).join('')}</ol>
    <div class="guy">${sprite(h, z.stav || (sprava?.typ === 'miss' ? 'miss' : ''))}</div></div>
  <div class="desk"><div class="wrap">${koniec ? `<div class="reveal" role="status"><p class="msg ${z.stav}">${z.stav === 'hit' ? ['Čítaš myšlienky! ', 'Výborne! ', 'Pekne! ', 'Máš to! ', 'V poslednej chvíli! '][z.n - 1] + '+' + body(bodyZa(z)) : 'Tentoraz nie. Myslí na toto:'}</p>
      <h3>${h[3][0].toUpperCase() + h[3].slice(1)}</h3><p>${h[7]}</p>
      <button class="cta" id="dalej">${!den ? 'Ďalší tréning' : idx < 2 ? 'Ďalšia postava' : 'Môj výsledok'}</button></div>`
    : `<form id="f" autocomplete="off"><label class="sr" for="tip">Na čo myslí?</label><input id="tip" maxlength="50" placeholder="Na čo myslí?" enterkeyhint="send" autocapitalize="none"><button class="cta">Hádaj</button></form>
      <p class="msg ${sprava?.typ || ''}" role="status">${sprava ? esc(sprava.t) : ''}</p>
      <button class="more" id="viac">${z.n < 5 ? `Ukáž ďalšiu myšlienku (potom za ${BODY[z.n]})` : 'Vzdávam sa, prezraď to'}</button>`}</div></div></main>`;
  document.getElementById('spat').onclick = domov;
  if (hore) scrollTo(0, 0);
  if (koniec) {
    const b = document.getElementById('dalej'); b.focus({ preventScroll: true });
    b.scrollIntoView({ block: 'nearest' });
    b.onclick = () => { sprava = null; if (!den) { const k = TRENING.map((_, i) => (hra.i + 1 + i) % TRENING.length).find(i => !S.tr[i]?.stav); if (k === undefined) return domov(); hra = { typ: 'tr', i: k }; hraj(true); } else if (idx < 2) { idx++; hraj(true); } else vysledok(); };
    return;
  }
  const inp = document.getElementById('tip'); inp.value = koncept;
  if (!hore || matchMedia('(pointer:fine)').matches) inp.focus({ preventScroll: true });
  document.getElementById('viac').onclick = () => { sprava = null; dalsia(z); };
  document.getElementById('f').onsubmit = e => {
    e.preventDefault(); const tip = inp.value.trim(), k = norm(tip);
    if (!k) return inp.focus();
    const hlas = (typ, t, nechaj) => { sprava = { typ, t }; const m = app.querySelector('.msg'); m.className = 'msg ' + typ; m.textContent = t; inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); nechaj ? inp.focus() : inp.select(); };
    if (k.split(' ').length > 7) return hlas('', 'Skús to kratšie, stačí pár slov.', true);
    if (z.zle.includes(k)) return hlas('', 'Tento tip tu už bol. Máš iný nápad?');
    const v = posud(tip, h);
    if (v === 'blizko') return hlas('hit', 'Si blízko! Skús to presnejšie, tento tip je zadarmo.');
    if (v === 'ano') { z.stav = 'hit'; sprava = null; uloz(); return hraj(); }
    z.zle.push(k); sprava = { typ: 'miss', t: `„${tip}“ to nie je.` }; dalsia(z);
  };
}
function dalsia(z) { if (z.n < 5) z.n++; else z.stav = 'miss'; uloz(); hraj(); }

function textZdielania(n, d) {
  const r = d.q.map(z => z.stav === 'hit' ? '💭'.repeat(z.n) + '✅' : '💭💭💭💭💭❌').join('\n');
  let url = ''; try { if (window.top === window && location.protocol === 'https:') url = '\n' + location.origin + location.pathname; } catch { }
  return `Hádaj, na čo myslím č. ${n}\n${r}\n${spolu(d)}/300${url}`;
}
function vysledok() {
  const n = hra.n, d = S.dni[n], t = trojica(n), b = spolu(d), st = statistika(), jeDnes = n === dnes();
  const slovom = b === 300 ? 'Toto už nie je normálne.' : b >= 220 ? 'Vidíš ľuďom do hlavy.' : b >= 140 ? 'Máš na to nos.' : b > 0 ? 'Občas im rozumieš.' : 'Dnes boli nečitateľní.';
  app.innerHTML = `<main class="hero" style="min-height:100%"><div class="wrap">
    <p>Hra č. ${n}, ${denText(n)}</p><div class="score big">${b}</div><h1 style="font-size:clamp(28px,7vw,40px)">${slovom}</h1>
    <p>${body(b)} z 300${jeDnes && st.seria > 1 ? `, ${plural(st.seria, 'deň', 'dni', 'dní')} po sebe` : ''}</p>
    <div class="acts"><button class="cta" id="zdiel">Zdieľať výsledok</button><button class="sec" id="dom">Domov</button></div>
    <p id="stat" class="under" role="status"></p><p class="under" id="odpocet"></p>
    <div class="sum">${t.map((h, i) => { const z = d.q[i]; return `<div class="row">${sprite(h, z.stav)}<span>${h[3][0].toUpperCase() + h[3].slice(1)}<small>${h[0]}, ${z.stav === 'hit' ? plural(z.n, 'myšlienka', 'myšlienky', 'myšlienok') : 'neuhádnuté'}</small></span><em>${bodyZa(z)}</em></div>`; }).join('')}</div></div></main>`;
  app.querySelector('main').style.setProperty('--field', `light-dark(${POLIA[(n + 3) % 6]})`);
  document.getElementById('dom').onclick = domov;
  document.getElementById('zdiel').onclick = async () => {
    const txt = textZdielania(n, d), s = document.getElementById('stat');
    if (navigator.share && matchMedia('(pointer:coarse)').matches) { try { await navigator.share({ text: txt }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    try { await navigator.clipboard.writeText(txt); s.textContent = 'Skopírované. Vlož to do správy.'; }
    catch { if (!document.getElementById('copybox')) { s.textContent = 'Označ a skopíruj:'; s.insertAdjacentHTML('afterend', '<textarea id="copybox" rows="6" readonly aria-label="Výsledok na skopírovanie"></textarea>'); } const c = document.getElementById('copybox'); c.value = txt; c.select(); }
  };
  clearInterval(casovac);
  const tik = () => { const e = document.getElementById('odpocet'); if (!e) return clearInterval(casovac); if (n < dnes()) { e.textContent = 'Nové tri postavy už čakajú na úvode.'; return; } const x = new Date(), z = Math.max(0, new Date(x.getFullYear(), x.getMonth(), x.getDate() + 1) - x) / 1000 | 0; e.textContent = `Nové postavy o ${z / 3600 | 0} h ${z / 60 % 60 | 0} min`; };
  tik(); casovac = setInterval(tik, 5000); scrollTo(0, 0);
}

/* ---------- štart ---------- */
document.getElementById('askno').onclick = () => document.getElementById('ask').close();
document.getElementById('askyes').onclick = () => { S = prazdny(); try { localStorage.removeItem(KEY); } catch { } document.getElementById('ask').close(); domov(); };
let videny = dnes();
document.addEventListener('visibilitychange', () => { if (!document.hidden && dnes() !== videny) { videny = dnes(); if (!hra) domov(); } });
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ hra, idx, S, tip: document.getElementById('tip')?.value || '' }));
const start = d => {
  if (d?.S?.v === 1) S = d.S;
  if (d?.hra) { hra = d.hra; idx = d.idx; return hra.typ === 'den' && hotovy(S.dni[hra.n]) && idx > 1 ? vysledok() : hraj(true, d.tip); }
  domov();
};
hot?.ready ? hot.ready(start) : start(hot?.data);
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => { }); } catch { } }
}
