const $ = (id) => document.getElementById(id), NS = 'http://www.w3.org/2000/svg';
const sv = (t, a, p) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p?.append(e); return e; };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
const usd = (n) => `$${new Intl.NumberFormat('en-US').format(Math.round(n))}`;

const T = {
  en: {
    h1: 'Tap your teeth, see the price', lead: 'Choose a treatment, then tap the teeth that need it.', try: 'Or start with an example', ex1: 'Two implants', ex2: 'Eight veneers', ex3: 'Full upper arch', est: 'Your estimate', empty: 'Nothing chosen yet. Tap a tooth and the cost, days and travel appear here.',
    flight: 'Flights per trip', hotel: 'Hotel per night', send: 'Ask the clinic on WhatsApp', name: 'Your name', when: 'When would you like to come?', open: 'Open WhatsApp with this message', copy: 'Copy link to this estimate', copied: 'Link copied', clear: 'Start again', get: 'Get this for your clinic', by: 'Made by', soon: 'Not sure yet',
    note: 'The clinic, prices, days and US figures are samples. This is a cost estimate and not medical advice. A dentist confirms the plan and the final price after an exam and X-ray.',
    demo: 'In this demo no clinic is connected, so WhatsApp asks who to send it to. Nothing you enter is stored.', live: 'Nothing you enter here is stored.',
    names: { crown: 'Crown', veneer: 'Veneer', implant: 'Implant with crown', root: 'Root canal with crown', extract: 'Extraction', arch: 'Full arch on implants' }, each: (p) => `${p} each`, arch1: (p) => `${p} per arch`,
    teeth: (l) => `${l.length > 1 ? 'Teeth' : 'Tooth'} ${l.join(', ')}`, upper: 'Upper arch', lower: 'Lower arch', tooth: (n) => `Tooth ${n}`, right: 'Your right', left: 'Your left', noVeneer: 'Veneers are for front teeth. Try a crown for this one.', onArch: 'This arch already has full arch treatment. Tap it again with that treatment to remove it.',
    trip: (n, two) => (two ? `Trip ${n}` : 'One trip'), days: (n) => `${n} days`, wait: (m) => `about ${m} months to heal`, here: 'Treatment and travel', us: 'Same treatment in the US', split: (a, b) => `${a} treatment, ${b} travel`, save: (s) => `You would keep about ${s}, with travel paid.`, lose: 'For this treatment, travel costs more than you would save.', view: 'See estimate',
    msg: (o) => `Hello${o.name ? `, I'm ${o.name}` : ''}. I used the estimate on your website.\n\n${o.lines}\n\nEstimate: ${o.total}\n${o.trips}${o.month ? `\nI'd like to come in ${o.month}.` : ''}\n\nCan you confirm the plan if I send my X-ray?`, tripLine: (t) => (t[1] ? `Two trips: ${t[0]} days, then ${t[1]} days` : `One trip: ${t[0]} days`),
  },
  es: {
    h1: 'Toca tus dientes y ve el precio', lead: 'Elige un tratamiento y toca los dientes que lo necesitan.', try: 'O empieza con un ejemplo', ex1: 'Dos implantes', ex2: 'Ocho carillas', ex3: 'Arcada superior', est: 'Tu presupuesto', empty: 'Aún no has elegido nada. Toca un diente y aquí verás el costo, los días y el viaje.',
    flight: 'Vuelos por viaje', hotel: 'Hotel por noche', send: 'Pregunta a la clínica por WhatsApp', name: 'Tu nombre', when: '¿Cuándo te gustaría venir?', open: 'Abrir WhatsApp con este mensaje', copy: 'Copiar enlace', copied: 'Enlace copiado', clear: 'Empezar de nuevo', get: 'Para tu clínica', by: 'Hecho por', soon: 'Aún no lo sé',
    note: 'La clínica, los precios, los días y las cifras de EE. UU. son ejemplos. Es una estimación de costos, no un consejo médico. El dentista confirma el plan y el precio final después de un examen y una radiografía.',
    demo: 'En esta demo no hay una clínica conectada, por eso WhatsApp pregunta a quién enviarlo. No se guarda nada de lo que escribes.', live: 'No se guarda nada de lo que escribes aquí.',
    names: { crown: 'Corona', veneer: 'Carilla', implant: 'Implante con corona', root: 'Endodoncia con corona', extract: 'Extracción', arch: 'Arcada completa sobre implantes' }, each: (p) => `${p} c/u`, arch1: (p) => `${p} por arcada`,
    teeth: (l) => `${l.length > 1 ? 'Dientes' : 'Diente'} ${l.join(', ')}`, upper: 'Arcada superior', lower: 'Arcada inferior', tooth: (n) => `Diente ${n}`, right: 'Tu derecha', left: 'Tu izquierda', noVeneer: 'Las carillas son para dientes frontales. Prueba una corona.', onArch: 'Esta arcada ya tiene tratamiento completo. Tócala otra vez con ese tratamiento para quitarlo.',
    trip: (n, two) => (two ? `Viaje ${n}` : 'Un viaje'), days: (n) => `${n} días`, wait: (m) => `unos ${m} meses para sanar`, here: 'Tratamiento y viaje', us: 'El mismo tratamiento en EE. UU.', split: (a, b) => `${a} tratamiento, ${b} viaje`, save: (s) => `Ahorrarías unos ${s}, con el viaje pagado.`, lose: 'Para este tratamiento, el viaje cuesta más de lo que ahorrarías.', view: 'Ver presupuesto',
    msg: (o) => `Hola${o.name ? `, soy ${o.name}` : ''}. Usé el presupuesto de su página web.\n\n${o.lines}\n\nEstimación: ${o.total}\n${o.trips}${o.month ? `\nMe gustaría ir en ${o.month}.` : ''}\n\n¿Pueden confirmar el plan si les envío mi radiografía?`, tripLine: (t) => (t[1] ? `Dos viajes: ${t[0]} días y luego ${t[1]} días` : `Un viaje: ${t[0]} días`),
  },
};
const KIND = { crown: ['C', '#ffb829', 'c'], veneer: ['V', '#ffe08a', 'v'], implant: ['I', '#ff8f6b', 'i'], root: ['R', '#8fe0c4', 'r'], extract: ['X', '#ffffff', 'x'], arch: ['A', '#ff8f6b', 'a'] };
const [csv, cfg] = await Promise.all([fetch('prices.csv', { cache: 'no-cache' }).then((r) => r.text()), fetch('config.json', { cache: 'no-cache' }).then((r) => r.json())]);
const PRICE = Object.fromEntries(csv.trim().split(/\r?\n/).slice(1).map((l) => { const [k, ...n] = l.split(','); const [here, us, d1, d2, wait] = n.map(Number); return [k, { here, us, d1, d2, wait }]; }));
const q = new URLSearchParams(location.search), st = { lang: q.get('lang') === 'es' ? 'es' : 'en', tool: 'implant', teeth: {}, arch: { u: false, l: false }, flight: cfg.flight_default, hotel: cfg.hotel_per_night };
const t = () => T[st.lang], archOf = (n) => (n <= 16 ? 'u' : 'l');

/* ---------- mouth: teeth placed by width along half ellipses, sizes in millimetres ---------- */
const UP = [[8.5, 7.2], [6.6, 6.4], [7.6, 8], [7, 9], [6.9, 9], [10.3, 11], [9.7, 11], [8.6, 10]], LOW = [[5.4, 6], [5.9, 6.3], [6.9, 7.6], [7, 7.8], [7.2, 8.2], [11, 10.4], [10.4, 10.1], [9.4, 9.5]], TOOTH = {};
function arc(a, b) { const P = []; let s = 0, px = 0, py = b; for (let i = 0; i <= 900; i++) { const k = (i / 900) * Math.PI / 2, x = a * Math.sin(k), y = b * Math.cos(k); s += Math.hypot(x - px, y - py); px = x; py = y; P.push([s, x, y]); } return P; }
function shape(w, d, kind) { // rounded outline, narrower at the back for front teeth
  const x = w / 2 - 0.25, y = d / 2, r = kind === 'molar' ? 0.46 : kind === 'pre' ? 0.66 : 0.55, rx = x * r, ry = y * r, dip = kind === 'molar' ? 0.5 : 0, n = kind === 'front' ? 0.78 : 1, c = (v) => v.toFixed(2);
  return `M${c(rx - x)} ${c(-y)}Q0 ${c(dip - y)} ${c(x - rx)} ${c(-y)}Q${c(x)} ${c(-y)} ${c(x)} ${c(ry - y)}L${c(x * n)} ${c(y - ry)}Q${c(x * n)} ${c(y)} ${c((x - rx) * n)} ${c(y)}Q0 ${c(y - dip)} ${c((rx - x) * n)} ${c(y)}Q${c(-x * n)} ${c(y)} ${c(-x * n)} ${c(y - ry)}L${c(-x)} ${c(ry - y)}Q${c(-x)} ${c(-y)} ${c(rx - x)} ${c(-y)}Z`;
}
const mouth = $('mouth');
for (const [sizes, up, a, b0] of [[UP, 1, 29, 51], [LOW, 0, 27.5, 50]]) {
  const A = arc(a, b0), total = sizes.reduce((s, z) => s + z[0], 0), f = A.at(-1)[0] / total; let s = 0;
  sizes.forEach(([w, d], i) => {
    const mid = (s + w / 2) * f, P = A.find((p) => p[0] >= mid), ang = Math.atan2(P[1] / a ** 2, P[2] / b0 ** 2) * 180 / Math.PI; s += w;
    for (const side of [-1, 1]) { // -1 is the patient's right, drawn on the left as dentists do
      const n = up ? (side < 0 ? 8 - i : 9 + i) : side < 0 ? 25 + i : 24 - i, x = side * P[1], y = up ? -5 - P[2] : 5 + P[2], rot = up ? side * ang : 180 - side * ang, kind = i < 3 ? 'front' : i < 5 ? 'pre' : 'molar';
      const g = sv('g', { class: 'tooth', role: 'button', tabindex: n === 1 ? 0 : -1 }, mouth), b = sv('g', { transform: `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${rot.toFixed(1)})` }, g);
      sv('path', { class: 'b', d: shape(w * f, d, kind) }, b);
      sv('path', { class: 'g', d: kind === 'molar' ? `M${-w * 0.27} 0Q0 1 ${w * 0.27} 0M0 ${-d * 0.24}V${d * 0.26}` : kind === 'pre' ? `M${-w * 0.24} 0Q0 .9 ${w * 0.24} 0` : `M${-w * 0.2} ${d * 0.14}Q0 ${d * 0.3} ${w * 0.2} ${d * 0.14}` }, b);
      const nx = Math.sin(ang * Math.PI / 180) * side, ny = Math.cos(ang * Math.PI / 180) * (up ? -1 : 1), off = d / 2 + 2.6;
      sv('text', { class: 'no', x: (x + nx * off).toFixed(2), y: (y + ny * off).toFixed(2) }, g).textContent = n;
      TOOTH[n] = { g, body: g.querySelector('.b'), c: sv('text', { class: 'c', x: x.toFixed(2), y: y.toFixed(2) }, g) };
      g.onclick = () => tap(n);
      g.onkeydown = (e) => { const go = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (go) { e.preventDefault(); const m = ((n - 1 + go + 32) % 32) + 1; g.setAttribute('tabindex', -1); TOOTH[m].g.setAttribute('tabindex', 0); TOOTH[m].g.focus(); } else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(n); } };
    }
  });
}
const sides = [sv('text', { class: 'side', x: -13, y: 1.2 }, mouth), sv('text', { class: 'side', x: 13, y: 1.2 }, mouth)];

/* ---------- state ---------- */
const FRONT = (n) => (n >= 4 && n <= 13) || (n >= 20 && n <= 29);
function tap(n) {
  const a = archOf(n); let m = '';
  if (st.tool === 'arch') { st.arch[a] = !st.arch[a]; if (st.arch[a]) for (const k in st.teeth) if (archOf(+k) === a) delete st.teeth[k]; }
  else if (st.arch[a]) m = t().onArch;
  else if (st.teeth[n] === st.tool) delete st.teeth[n];
  else if (st.tool === 'veneer' && !FRONT(n)) m = t().noVeneer;
  else st.teeth[n] = st.tool;
  $('msg').textContent = m; draw();
}
const encode = () => [...(st.arch.u ? ['ua'] : []), ...(st.arch.l ? ['la'] : []), ...Object.entries(st.teeth).map(([n, k]) => n + KIND[k][2])].join('-');
function decode(s) {
  const parts = s.split('-'); st.teeth = {}; st.arch = { u: parts.includes('ua'), l: parts.includes('la') };
  for (const p of parts) { const m = p.match(/^(\d{1,2})([cvirx])$/), n = m && +m[1]; if (!m || n < 1 || n > 32 || st.arch[archOf(n)]) continue; const k = Object.keys(KIND).find((x) => KIND[x][2] === m[2]); if (k !== 'veneer' || FRONT(n)) st.teeth[n] = k; }
}
function quote() {
  const L = []; for (const k of Object.keys(KIND)) { if (k === 'arch') continue; const list = Object.keys(st.teeth).map(Number).filter((n) => st.teeth[n] === k).sort((a, b) => a - b); if (list.length) L.push({ k, list, n: list.length }); }
  const arches = [...(st.arch.u ? ['upper'] : []), ...(st.arch.l ? ['lower'] : [])]; if (arches.length) L.push({ k: 'arch', arches, n: arches.length });
  const P = L.map((l) => ({ ...PRICE[l.k], k: l.k, n: l.n })), here = P.reduce((s, p) => s + p.here * p.n, 0), us = P.reduce((s, p) => s + p.us * p.n, 0), two = P.some((p) => p.d2), extra = Object.keys(st.teeth).length > 10 ? 2 : 0;
  // with two trips, implants and extractions happen on the first and everything with a crown is finished on the second
  const first = Math.max(0, ...P.filter((p) => !two || p.d2 || p.k === 'extract').map((p) => p.d1)), second = two ? Math.max(...P.filter((p) => p.k !== 'extract').map((p) => p.d2 || p.d1)) : 0;
  const days = two ? [first, second + extra] : [first + extra, 0], wait = Math.max(0, ...P.map((p) => p.wait)), travel = (two ? 2 : 1) * st.flight + (days[0] + days[1]) * st.hotel;
  return { L, here, us, days, wait, travel, total: here + travel, save: us - here - travel };
}

/* ---------- drawing ---------- */
const label = (l) => (l.k === 'arch' ? l.arches.map((a) => t()[a]).join(', ') : t().teeth(l.list));
function draw() {
  for (let n = 1; n <= 32; n++) { const k = st.arch[archOf(n)] ? 'arch' : st.teeth[n], o = TOOTH[n]; o.g.setAttribute('class', `tooth${k ? ' on' : ''}${k === 'extract' ? ' x' : ''}`); o.body.style.fill = k && k !== 'extract' ? KIND[k][1] : ''; o.c.textContent = k ? KIND[k][0] : ''; o.g.setAttribute('aria-pressed', !!k); o.g.setAttribute('aria-label', t().tooth(n) + (k ? `, ${t().names[k]}` : '')); }
  const Q = quote(), any = Q.L.length > 0; $('sum').hidden = !any; $('bar').hidden = !any;
  $('lines').replaceChildren(...(any ? Q.L.map((l) => { const r = el('div', 'line'), i = el('i', l.k === 'extract' ? 'x' : '', KIND[l.k][0]), d = el('div'); i.style.background = KIND[l.k][1]; d.append(el('b', '', l.n > 1 ? `${l.n} × ${t().names[l.k]}` : t().names[l.k]), el('span', '', label(l))); r.append(i, d, el('b', '', usd(PRICE[l.k].here * l.n))); return r; }) : [el('p', 'empty', t().empty)]));
  history.replaceState(null, '', location.pathname + location.search + (any ? `#${encode()}` : '')); if (!any) return;
  const two = Q.days[1] > 0, trip = (n) => { const d = el('div', 'trip', t().trip(n, two)); d.prepend(el('b', '', t().days(Q.days[n - 1]))); return d; };
  $('trips').replaceChildren(trip(1), ...(two ? [el('div', 'wait', t().wait(Q.wait)), trip(2)] : []));
  const max = Math.max(Q.total, Q.us), row = (name, val, parts, small) => { const r = el('div', 'row'), h = el('div'), k = el('div', 'track'); h.append(el('span', '', name), el('b', '', usd(val))); for (const [v, c] of parts) { const i = el('i'); i.style.cssText = `width:${v / max * 100}%;background:${c}`; k.append(i); } r.append(h, k); if (small) r.append(el('small', '', small)); return r; };
  $('bars').replaceChildren(row(t().here, Q.total, [[Q.here, '#1d3f9c'], [Q.travel, '#8fa6ea']], t().split(usd(Q.here), usd(Q.travel))), row(t().us, Q.us, [[Q.us, '#b9bfd0']]));
  $('save').textContent = Q.save > 0 ? t().save(usd(Q.save)) : t().lose;
  $('bar').replaceChildren(el('span', '', usd(Q.here)), el('span', '', t().view)); message(Q);
}
function message(Q = quote()) {
  const m = t().msg({ name: $('name').value.trim(), lines: Q.L.map((l) => `${t().names[l.k]}: ${label(l).toLowerCase()}`).join('\n'), total: usd(Q.here), trips: t().tripLine(Q.days), month: $('month').value });
  $('bubble').textContent = m; $('wa').href = `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(m)}`;
}
function words() {
  document.documentElement.lang = st.lang; for (const e of document.querySelectorAll('[data-t]')) e.textContent = t()[e.dataset.t];
  $('get').textContent = t().get; $('clinic').textContent = cfg.clinic; $('wanote').textContent = cfg.whatsapp ? t().live : t().demo; sides[0].textContent = t().right; sides[1].textContent = t().left; $('msg').textContent = '';
  mouth.setAttribute('aria-label', t().lead); $('tools').setAttribute('aria-label', t().lead);
  for (const b of document.querySelectorAll('[data-lang]')) b.setAttribute('aria-pressed', b.dataset.lang === st.lang);
  $('tools').replaceChildren(...Object.keys(KIND).map((k) => { const b = el('button'), i = el('i', '', KIND[k][0]); b.type = 'button'; i.style.background = KIND[k][1]; b.append(i, el('span', '', t().names[k]), el('small', '', (k === 'arch' ? t().arch1 : t().each)(usd(PRICE[k].here)))); b.setAttribute('aria-pressed', k === st.tool); b.onclick = () => { st.tool = k; [...$('tools').children].forEach((x) => x.setAttribute('aria-pressed', x === b)); $('msg').textContent = ''; }; return b; }));
  const at = $('month').selectedIndex, now = new Date(); $('month').replaceChildren(new Option(t().soon, ''), ...Array.from({ length: 9 }, (_, i) => { const s = new Intl.DateTimeFormat(st.lang === 'es' ? 'es-MX' : 'en-US', { month: 'long', year: 'numeric' }).format(new Date(now.getFullYear(), now.getMonth() + i + 1, 1)); return new Option(s, s); })); $('month').selectedIndex = Math.max(0, at); draw();
}
for (const b of document.querySelectorAll('[data-lang]')) b.onclick = () => { st.lang = b.dataset.lang; words(); };
for (const b of document.querySelectorAll('[data-ex]')) b.onclick = () => { decode(b.dataset.ex); $('msg').textContent = ''; draw(); };
for (const k of ['flight', 'hotel']) { $(k).value = st[k]; $(k).oninput = (e) => { st[k] = Math.max(0, +e.target.value || 0); draw(); }; }
$('name').oninput = $('month').onchange = () => message(); $('form').onsubmit = (e) => e.preventDefault();
$('clear').onclick = () => { decode(''); draw(); scrollTo(0, 0); };
$('copy').onclick = async () => { try { await navigator.clipboard.writeText(location.href); $('copy').textContent = t().copied; setTimeout(() => ($('copy').textContent = t().copy), 2000); } catch { prompt(t().copy, location.href); } };
new IntersectionObserver(([e]) => $('bar').classList.toggle('off', e.isIntersecting), { rootMargin: '0px 0px -35% 0px' }).observe($('bill'));
decode(location.hash.slice(1)); words();
