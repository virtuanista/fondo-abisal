import { CRIATURAS, REACCION, dibujo } from './criaturas.js';
import { sonido } from './sonido.js';

const $ = s => document.querySelector(s);
const lim = (v, a, b) => Math.min(b, Math.max(a, v));
const suave = (a, b, v) => { const t = lim((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const miles = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '.');
// En la monoespaciada el punto ocupa una cifra entera: se estrecha para que «1.000» no parezca «1. 000».
const cifra = t => t.replace(/[.,]/, '<span class="punto">$&</span>');
const FONDO = 11000, CURVA = 1.9, RECORRIDO = 17000;
// Los primeros metros pasan despacio y los últimos deprisa: arriba cambia todo en muy poco cable.
const aMetros = f => FONDO * f ** CURVA;
const aTramo = d => (d / FONDO) ** (1 / CURVA);

const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const guardado = (() => { try { return JSON.parse(localStorage.getItem('fondo-abisal')) || {}; } catch { return {}; } })();
const vistas = new Set((guardado.vistas || []).filter(id => CRIATURAS.some(c => c.id === id)));
let conSonido = !!guardado.sonido, focoUsado = !!guardado.foco;
const guardar = () => { try { localStorage.setItem('fondo-abisal', JSON.stringify({ vistas: [...vistas], sonido: conSonido, foco: focoUsado })); } catch { /* sin almacenamiento, la inmersión sigue */ } };

/* ---------- Escena ---------- */
let W = 0, H = 0, cableX = 0, bati = 108, maxY = 1, movil = false;
const mundo = $('#mundo'), batiscafo = $('#batiscafo'), cable = $('#cable'), faro = $('#faro');
const agua = $('#agua'), luz = $('#luz'), ca = agua.getContext('2d'), cl = luz.getContext('2d');
const foco = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, r: 200 };

for (const e of document.querySelectorAll('#mundo [data-d]')) e.style.top = `calc(${aTramo(+e.dataset.d) * RECORRIDO}px + 43vh)`;

const bichos = CRIATURAS.map((c, i) => {
  const el = document.createElement('article');
  el.className = 'criatura' + (vistas.has(c.id) ? ' vista' : '');
  el.innerHTML = `<div class="cuerpo">${dibujo(c)}</div><p class="ficha"><b>${c.nombre}</b>${cifra(miles(c.d))} m</p>`;
  $('.lecho').before(el);
  return { c, el, cuerpo: el.firstChild, i, ox: 0, oy: 0, giro: 1, sentido: i % 2 ? -1 : 1, luz: 0, brillo: 0, calma: 9, x: 0, y: 0 };
});

const MARCAS = [200, 1000, 2000, 4000, 6000, 8000, 11000];
$('#escala').innerHTML = MARCAS.map(() => '<i></i><span></span>').join('');
const yBati = f => { const a = H * (movil ? .36 : .40), b = H * (movil ? .66 : .72); return a + (b - a) * f; };

let motas = [], burbujas = [], chispas = [];
function medir() {
  W = innerWidth; H = innerHeight; movil = W <= 720;
  cableX = W - (movil ? 34 : 96); bati = movil ? 60 : 108;
  maxY = Math.max(1, document.documentElement.scrollHeight - H);
  agua.width = W; agua.height = H; luz.width = Math.ceil(W / 2); luz.height = Math.ceil(H / 2);
  foco.r = lim(Math.min(W * .42, H * .30), 130, 270);
  if (!foco.tx) { foco.tx = foco.x = (movil ? .42 : .34) * W; foco.ty = foco.y = H * .43; }
  foco.tx = lim(foco.tx, 0, W); foco.ty = lim(foco.ty, 0, H);
  motas = Array.from({ length: movil ? 60 : 130 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .35 + Math.random() * .9, s: Math.random() * 6.28 }));
  chispas = Array.from({ length: movil ? 9 : 18 }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .3 + Math.random() * .6, s: Math.random() * 6.28 }));
  const e = $('#escala').children;
  MARCAS.forEach((d, i) => { const y = yBati(aTramo(d)) + bati * .5; e[i * 2].style.top = y + 'px'; e[i * 2 + 1].style.top = y + 'px'; e[i * 2 + 1].innerHTML = cifra(miles(d)); });
}
addEventListener('resize', medir);

/* ---------- Viajes: ascenso, cuaderno y primer impulso ---------- */
let viaje = null;
const frenar = e => { if (viaje?.fijo) e.preventDefault(); else viaje = null; };
addEventListener('wheel', frenar, { passive: false });
addEventListener('touchmove', frenar, { passive: false });

function viajar(metros, segundos, { fijo = false, alLlegar } = {}) {
  const hasta = aTramo(metros) * maxY;
  velocidad = 0;
  if (quieto.matches) {
    $('#velo').classList.add('ver');
    setTimeout(() => { scrollTo(0, hasta); $('#velo').classList.remove('ver'); alLlegar?.(); }, 400);
    return;
  }
  viaje = { desde: scrollY, hasta, t: 0, dura: segundos, fijo, alLlegar };
}

/* ---------- Entradas ---------- */
const teclas = new Set();
let velocidad = 0, arrastre = null, inicio = 0;
const abierto = () => $('#cuaderno').open;
const usarFoco = () => { if (!focoUsado && metros > 600) { focoUsado = true; guardar(); } };

addEventListener('pointermove', e => {
  if (e.pointerType === 'touch' || arrastre !== null) return;
  foco.tx = e.clientX; foco.ty = e.clientY; usarFoco();
});
for (const tipo of ['touchstart', 'touchmove']) addEventListener(tipo, e => {
  if (arrastre !== null || e.target.closest?.('button,a,dialog,#consola,#batiscafo')) return;
  foco.tx = e.touches[0].clientX; foco.ty = Math.max(40, e.touches[0].clientY - 50); usarFoco();
}, { passive: true });

addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || abierto()) return;
  const t = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  if (t === 'ArrowDown' || t === 'ArrowUp') { e.preventDefault(); if (!viaje?.fijo) { viaje = null; teclas.add(t); } }
  else if ('wasd'.includes(t)) { teclas.add(t); usarFoco(); }
  else if (viaje?.fijo && [' ', 'PageDown', 'PageUp', 'Home', 'End'].includes(t) && !e.target.closest('button')) e.preventDefault();
});
addEventListener('keyup', e => teclas.delete(e.key.length === 1 ? e.key.toLowerCase() : e.key));
addEventListener('blur', () => teclas.clear());

batiscafo.addEventListener('pointerdown', e => {
  if (viaje?.fijo) return;
  viaje = null; arrastre = e.clientY - yBati(scrollY / maxY); batiscafo.setPointerCapture(e.pointerId);
});
batiscafo.addEventListener('pointermove', e => {
  if (arrastre === null) return;
  const a = yBati(0), b = yBati(1);
  scrollTo(0, lim((e.clientY - arrastre - a) / (b - a), 0, 1) * maxY);
});
for (const t of ['pointerup', 'pointercancel']) batiscafo.addEventListener(t, () => { arrastre = null; });

/* ---------- Cuaderno ---------- */
const lista = $('#lista');
function pintarCuaderno() {
  $('#cuenta').textContent = `${vistas.size}/8`;
  $('#resumen').textContent = vistas.size === 8 ? 'Cuaderno completo: las ocho criaturas están anotadas. Nadie había vuelto con tantas.'
    : vistas.size ? `Llevas ${vistas.size} de 8. Alumbra una criatura un instante para anotarla.`
      : 'Todavía está en blanco. Baja hasta que se acabe el sol y alumbra lo que parpadee.';
  lista.innerHTML = CRIATURAS.map(c => vistas.has(c.id)
    ? `<li><span class="dibujo">${dibujo(c)}</span><div><h3>${c.nombre}</h3><em lang="la">${c.latin}</em><p><strong>${REACCION[c.reaccion]}.</strong> ${c.nota}</p></div><button type="button" data-ir="${c.d}">Ir a ${miles(c.d)} m</button></li>`
    : `<li class="falta"><span class="dibujo">${dibujo(c)}</span><div><h3>Sin anotar</h3><p>Algo parpadea hacia los ${miles(c.d)} metros.</p></div><button type="button" data-ir="${c.d}">Ir a ${miles(c.d)} m</button></li>`).join('');
  $('#borrar').hidden = !vistas.size;
  $('#borrar').textContent = 'Borrar anotaciones';
}
const abrirCuaderno = () => { pintarCuaderno(); teclas.clear(); $('#cuaderno').showModal(); $('#cuaderno').scrollTop = 0; };
$('#abrir-cuaderno').onclick = () => { if (!viaje?.fijo) abrirCuaderno(); };
$('#p-cuaderno').onclick = abrirCuaderno;
$('#cerrar').onclick = () => $('#cuaderno').close();
$('#cuaderno').onclick = e => {
  if (e.target === $('#cuaderno') && e.clientX > $('#cuaderno').getBoundingClientRect().right) $('#cuaderno').close();
  const b = e.target.closest('[data-ir]');
  if (b) { $('#cuaderno').close(); $('#parte').hidden = true; viajar(+b.dataset.ir, 3.2); }
};
$('#borrar').onclick = e => {
  if (e.target.textContent !== '¿Seguro? Borrar todo') { e.target.textContent = '¿Seguro? Borrar todo'; return; }
  vistas.clear(); guardar(); bichos.forEach(b => b.el.classList.remove('vista')); pintarCuaderno(); $('#cerrar').focus();
};

let relojAviso;
function avisar(titulo, texto) {
  const a = $('#aviso');
  a.innerHTML = `<b>${titulo}</b>${texto}`; a.classList.add('ver');
  clearTimeout(relojAviso); relojAviso = setTimeout(() => a.classList.remove('ver'), 4200);
}
function anotar(b) {
  vistas.add(b.c.id); guardar(); b.el.classList.add('vista'); pintarCuaderno();
  const boton = $('#abrir-cuaderno');
  boton.classList.remove('salto'); void boton.offsetWidth; boton.classList.add('salto');
  sonido.ping(vistas.size === 8);
  if (vistas.size === 8) { avisar('Cuaderno completo', `${b.c.nombre}: era la criatura que faltaba. Ya tienes las ocho.`); fiesta = 1; }
  else avisar(b.c.nombre, `${REACCION[b.c.reaccion]}. Ya está en el cuaderno: ${vistas.size} de 8.`);
}
let fiesta = 0;

/* ---------- Botones ---------- */
$('#empezar').onclick = () => viajar(40, 3);
$('#otra').onclick = () => { $('#parte').hidden = true; viajar(40, 3); };
const pintarSonido = () => { $('#sonido').setAttribute('aria-pressed', conSonido); $('#son-estado').textContent = conSonido ? 'sí' : 'no'; };
$('#sonido').onclick = () => { conSonido = !conSonido; guardar(); pintarSonido(); sonido.activar(conSonido); };
addEventListener('pointerdown', e => { if (conSonido && !e.target.closest('#sonido')) sonido.activar(true); });
addEventListener('keydown', () => { if (conSonido) sonido.activar(true); });

$('#soltar').onclick = () => {
  if (viaje) return;
  $('#tocar-fondo').hidden = true; batiscafo.classList.add('sin-lastre'); batiscafo.focus({ preventScroll: true });
  sonido.lastre();
  if (!quieto.matches) for (let i = 0; i < 46; i++) burbujas.push(burbuja(cableX + (Math.random() - .5) * 90, yBati(1) + bati));
  setTimeout(() => viajar(0, 7, { fijo: true, alLlegar: llegarArriba }), quieto.matches ? 0 : 900);
};
function llegarArriba() {
  const s = Math.max(1, Math.round((performance.now() - (inicio || performance.now())) / 1000));
  inicio = 0;
  batiscafo.classList.remove('sin-lastre');
  $('#p-tiempo').textContent = s < 60 ? `${s} s` : `${Math.floor(s / 60)} min ${s % 60} s`;
  $('#p-criaturas').textContent = `${vistas.size} de 8`;
  const falta = CRIATURAS.find(c => !vistas.has(c.id));
  $('#p-texto').textContent = falta ? `Queda algo por anotar: parpadea hacia los ${miles(falta.d)} metros.` : 'Has anotado las ocho criaturas. El cuaderno está completo.';
  $('#parte').hidden = false; $('#parte').focus({ preventScroll: true });
  sonido.ping(true);
  if (!quieto.matches) for (let i = 0; i < 70; i++) burbujas.push(burbuja(Math.random() * W, H * (.35 + Math.random() * .7)));
}

/* ---------- Instrumentos ---------- */
const TEMP = [[0, 19], [60, 17], [200, 13], [500, 8.5], [1000, 4.6], [2000, 2.8], [4000, 1.6], [6000, 1.7], [11000, 2.5]];
const temperatura = d => { for (let i = 1; i < TEMP.length; i++) if (d <= TEMP[i][0]) { const [a, x] = TEMP[i - 1], [b, y] = TEMP[i]; return x + (y - x) * (d - a) / (b - a); } return 2.5; };
const ZONAS = [[2, 'Superficie'], [200, 'Zona de sol'], [1000, 'Penumbra'], [4000, 'Medianoche'], [6000, 'Zona abisal'], [10990, 'Zona hadal'], [1e9, 'Fondo']];
const pon = (e, t) => { if (e.textContent !== t) e.innerHTML = cifra(t); };
const elM = $('#metros'), elP = $('#presion'), elT = $('#temperatura'), elZ = $('#zona');

/* ---------- Dibujo ---------- */
const burbuja = (x, y) => ({ x, y, r: 1.5 + Math.random() * 5, v: 60 + Math.random() * 130, s: Math.random() * 6.28, vida: 1 });
function brillo(x, y, r, a, color = '111,242,238') {
  if (a < .01) return;
  const g = cl.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(230,255,252,${a})`); g.addColorStop(.22, `rgba(${color},${a * .75})`); g.addColorStop(1, `rgba(${color},0)`);
  cl.fillStyle = g; cl.fillRect(x - r, y - r, r * 2, r * 2);
}

function pintarAgua(dt, t, dy) {
  ca.clearRect(0, 0, W, H);
  const sol = 1 - suave(0, 260, metros);
  if (sol > 0) {
    const y0 = Math.max(0, H * .25 - scrollY);
    for (let i = 0; i < 6; i++) {
      const x = W * (i * .19 - .04) + Math.sin(t * .18 + i * 2) * 26, an = W * (.035 + (i % 3) * .022);
      const g = ca.createLinearGradient(0, y0, 0, H);
      g.addColorStop(0, `rgba(255,255,244,${.17 * sol})`); g.addColorStop(1, 'rgba(255,255,244,0)');
      ca.fillStyle = g; ca.beginPath(); ca.moveTo(x, y0); ca.lineTo(x + an, y0); ca.lineTo(x + an * 2.6 - 130, H); ca.lineTo(x - 180, H); ca.fill();
    }
  }
  const limite = H * .27 - scrollY, prisa = Math.min(90, Math.abs(dy) * .55);
  ca.fillStyle = ca.strokeStyle = metros < 60 ? 'rgba(255,255,255,.55)' : 'rgba(214,240,228,.6)';
  for (const p of motas) {
    p.y += (quieto.matches ? 0 : 7 * p.z * dt) - dy * p.z * .7; p.x += quieto.matches ? 0 : Math.sin(t * .3 + p.s) * 5 * dt;
    p.y = ((p.y % H) + H) % H; p.x = ((p.x % W) + W) % W;
    if (p.y < limite) continue;
    if (prisa > 9) { ca.lineWidth = p.z * 1.3; ca.beginPath(); ca.moveTo(p.x, p.y); ca.lineTo(p.x, p.y + prisa * p.z); ca.stroke(); }
    else { ca.beginPath(); ca.arc(p.x, p.y, p.z * 1.5, 0, 7); ca.fill(); }
  }
  if (!quieto.matches && Math.random() < dt * (viaje?.fijo ? 40 : 1.6)) burbujas.push(burbuja(cableX + (Math.random() - .5) * bati * .7, yBati(tramo) + (viaje?.fijo ? bati : 12)));
  ca.lineWidth = 1.4; ca.strokeStyle = 'rgba(255,255,255,.75)';
  burbujas = burbujas.filter(b => {
    b.y -= b.v * dt + dy * .4; b.x += Math.sin(t * 3 + b.s) * 16 * dt; b.vida -= dt * .28;
    if (b.vida <= 0 || b.y < Math.max(-10, limite) || b.y > H + 200) return false;
    ca.globalAlpha = Math.min(1, b.vida * 2); ca.beginPath(); ca.arc(b.x, b.y, b.r, 0, 7); ca.stroke(); ca.globalAlpha = 1;
    return true;
  });
}

function pintarLuz(t, negro, dy) {
  cl.setTransform(.5, 0, 0, .5, 0, 0);
  cl.globalCompositeOperation = 'source-over'; cl.clearRect(0, 0, W + 2, H + 2);
  if (negro < .005) return;
  const h = suave(1000, 9000, metros), fondo = suave(10300, 11000, metros);
  cl.fillStyle = `rgba(${2 - h},${14 - 5 * h},${22 - 13 * h},${negro * (.985 - fondo * .13)})`; cl.fillRect(0, 0, W + 2, H + 2);
  const vaiven = quieto.matches ? 0 : 1;
  const fx = foco.x + Math.sin(t * .7) * 5 * vaiven, fy = foco.y + Math.cos(t * .53) * 5 * vaiven, r = foco.r;
  const by = yBati(tramo) + bati * .72, dx = fx - cableX, dyy = fy - by, lar = Math.hypot(dx, dyy) || 1;
  const ox = cableX + dx / lar * bati * .42, oy = by + dyy / lar * bati * .1;
  // Haz: varios triángulos superpuestos dan un borde blando sin pagar un desenfoque.
  cl.globalCompositeOperation = 'destination-out';
  if (lar > bati) for (let i = 1; i <= 6; i++) {
    const a = r * .15 * i, nx = -dyy / lar, ny = dx / lar;
    cl.fillStyle = 'rgba(0,0,0,.055)'; cl.beginPath(); cl.moveTo(ox + nx * 4, oy + ny * 4); cl.lineTo(fx + nx * a, fy + ny * a); cl.lineTo(fx - nx * a, fy - ny * a); cl.lineTo(ox - nx * 4, oy - ny * 4); cl.fill();
  }
  let g = cl.createRadialGradient(fx, fy, 0, fx, fy, r);
  g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(.62, 'rgba(0,0,0,.96)'); g.addColorStop(.84, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  cl.fillStyle = g; cl.fillRect(fx - r, fy - r, r * 2, r * 2);
  cl.globalCompositeOperation = 'lighter';
  g = cl.createRadialGradient(fx, fy, 0, fx, fy, r);
  g.addColorStop(0, `rgba(170,226,200,${.17 * negro})`); g.addColorStop(1, 'rgba(150,220,205,0)');
  cl.fillStyle = g; cl.fillRect(fx - r, fy - r, r * 2, r * 2);
  brillo(ox, oy, bati * .5, .85 * negro, '255,226,150');
  for (const p of chispas) {
    p.y -= dy * p.z * .7; p.y = ((p.y % H) + H) % H;
    brillo(p.x, p.y, 9 + p.z * 8 + fiesta * 12, Math.max(fiesta, Math.max(0, Math.sin(t * .5 + p.s * 5)) ** 14) * .8 * negro);
  }
  const esc = (movil ? 190 : 240) / 240;
  for (const b of bichos) {
    if (!b.cerca) continue;
    const llamada = vistas.has(b.c.id) ? 0 : quieto.matches ? .5 : Math.max(0, Math.sin(t * 1.9 + b.i)) ** 6 * .95;
    const n = Math.max(b.brillo, llamada) * negro;
    b.c.luces.forEach(([x, y, rr], k) => {
      const giro = b.c.reaccion === 'enciende' && b.brillo > .3 && !quieto.matches ? .55 + .45 * Math.sin(t * 6 - k * 1.05) : 1;
      brillo(b.x + (x - 120) * esc * Math.sign(b.giro || 1), b.y + (y - 90) * esc, rr * esc * (1.4 + b.brillo * .9), n * giro);
    });
  }
}

function moverBichos(dt, t, negro) {
  for (const b of bichos) {
    const { c } = b, casa = aTramo(c.d) * maxY + H * .43 - scrollY;
    b.cerca = casa > -400 && casa < H + 400;
    if (!b.cerca) { b.luz = 0; b.brillo = 0; b.ox *= .9; b.oy *= .9; b.el.style.visibility = 'hidden'; continue; }
    b.el.style.visibility = '';
    const margen = movil ? 96 : 130, util = cableX - bati / 2;
    const bx = lim(c.x * W, margen, util - margen * .8);
    b.x = bx + b.ox; b.y = casa + b.oy;
    const dx = b.x - foco.x, dy = b.y - foco.y, dist = Math.hypot(dx, dy) || 1;
    const alumbrada = negro > .45 && dist < foco.r * .8 && !abierto() && !viaje;
    if (alumbrada) { b.luz += dt; b.calma = 0; if (b.luz > .35 && !vistas.has(c.id)) anotar(b); }
    else { b.luz = Math.max(0, b.luz - dt * 2); b.calma += dt; }
    let mx = 0, my = 0, k = .7;
    if (c.reaccion === 'huye') {
      if (b.luz > .6 && !b.fuga) { b.fuga = true; b.ladoX = b.x < util / 2 ? 1 : -1; if (Math.abs(dx) > 60 && lim(bx + Math.sign(dx) * W * .3, margen, util - margen * .8) !== lim(bx, margen, util - margen * .8)) b.ladoX = Math.sign(dx); }
      if (b.fuga) { mx = b.ladoX * Math.max(foco.r * 1.5, W * .3); my = -foco.r * .9; k = 1.9; b.sentido = b.ladoX; }
      if (b.calma > 4) b.fuga = false;
      b.brillo += ((alumbrada ? .5 : 0) - b.brillo) * dt * 2;
    } else if (c.reaccion === 'acerca') {
      if (b.calma < 3) { mx = foco.x - bx; my = foco.y - casa; const m = Math.hypot(mx, my) || 1, q = Math.min(1, 280 / m); mx *= q; my *= q; k = 1.3; if (Math.abs(dx) > 24) b.sentido = dx > 0 ? -1 : 1; }
      b.brillo += ((b.calma < 3 ? .8 : 0) - b.brillo) * dt * 2;
    } else b.brillo += ((b.calma < 6 && b.luz + b.brillo > .1 ? 1 : 0) - b.brillo) * dt * (alumbrada ? 3 : .8);
    mx = lim(bx + mx, margen, util - margen * .8) - bx;
    b.ox += (mx - b.ox) * Math.min(1, dt * k); b.oy += (my - b.oy) * Math.min(1, dt * k);
    b.giro += (b.sentido - b.giro) * Math.min(1, dt * 5);
    const flota = quieto.matches ? 0 : Math.sin(t * .8 + b.i) * 7;
    b.y += flota;
    b.el.style.transform = `translate(${b.x.toFixed(1)}px,${(b.y + scrollY).toFixed(1)}px)`;
    b.cuerpo.style.transform = `scaleX(${b.giro.toFixed(3)})`;
  }
}

/* ---------- Bucle ---------- */
let antes = performance.now(), yAntes = scrollY, metros = 0, tramo = 0, enFondo = false;
function cuadro(ahora) {
  const dt = Math.min(.05, (ahora - antes) / 1000), t = ahora / 1000; antes = ahora;
  if (viaje) {
    viaje.t += dt / viaje.dura;
    const p = lim(viaje.t, 0, 1), e = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
    scrollTo(0, viaje.desde + (viaje.hasta - viaje.desde) * e);
    if (p === 1) { const fin = viaje.alLlegar; viaje = null; fin?.(); }
  } else {
    const quiere = (teclas.has('ArrowDown') - teclas.has('ArrowUp')) * 1300;
    velocidad += (quiere - velocidad) * Math.min(1, dt * (quieto.matches ? 30 : 3.2));
    if (Math.abs(velocidad) > 12) scrollTo(0, scrollY + velocidad * dt); else if (!quiere) velocidad = 0;
  }
  const y = scrollY, dy = y - yAntes; yAntes = y;
  tramo = lim(y / maxY, 0, 1); if (maxY - y < 3) tramo = 1;
  metros = aMetros(tramo);
  if (metros > 5 && !inicio) inicio = ahora;
  if (metros > 20 && !$('#parte').hidden) $('#parte').hidden = true;

  pon(elM, miles(metros)); pon(elP, miles(1 + metros / 10)); pon(elT, temperatura(metros).toFixed(1).replace('.', ','));
  const zona = ZONAS.find(z => Math.round(metros) < z[0])[1];
  if (elZ.textContent !== zona) elZ.textContent = zona;
  const redondo = String(Math.round(metros));
  if (batiscafo.getAttribute('aria-valuenow') !== redondo) { batiscafo.setAttribute('aria-valuenow', redondo); batiscafo.setAttribute('aria-valuetext', `${redondo} metros, ${zona}`); }

  const vx = (teclas.has('d') - teclas.has('a')) * 720 * dt, vy = (teclas.has('s') - teclas.has('w')) * 720 * dt;
  foco.tx = lim(foco.tx + vx, 0, W); foco.ty = lim(foco.ty + vy, 0, H);
  const k = Math.min(1, dt * (quieto.matches ? 30 : 6.5));
  foco.x += (foco.tx - foco.x) * k; foco.y += (foco.ty - foco.y) * k;

  const by = yBati(tramo), vaiven = quieto.matches ? 0 : Math.sin(t * .9) * 2.2 + lim(dy * .12, -7, 7);
  batiscafo.style.transform = `translateY(${by.toFixed(1)}px) rotate(${vaiven.toFixed(2)}deg)`;
  const arriba = Math.max(0, H * .25 - (movil ? 89 : 122) - y);
  cable.style.transform = `translateY(${arriba.toFixed(1)}px) scaleY(${((by + bati * .08 - arriba) / H).toFixed(4)})`;
  const negro = suave(170, 850, metros);
  const ang = Math.atan2(foco.y - (by + bati * .65), foco.x - (cableX - bati * .27)) * 180 / Math.PI + 180;
  faro.style.transform = `rotate(${(negro > .02 ? ang : 0).toFixed(1)}deg)`;
  if (!quieto.matches) $('#consola').style.transform = `rotate(${(Math.sin(t * .6) * .22).toFixed(3)}deg) translateY(${(Math.sin(t * .8) * 2).toFixed(2)}px)`;
  $('#escala').style.opacity = suave(5, 60, metros);
  const marcas = $('#escala').children;
  if (!movil) MARCAS.forEach((d, i) => { const dist = yBati(aTramo(d)) - by; marcas[i * 2 + 1].style.opacity = dist > -62 && dist < 62 ? 0 : 1; });

  const fondo = tramo > .9985 && !viaje && !batiscafo.classList.contains('sin-lastre');
  if (fondo !== enFondo) { enFondo = fondo; $('#tocar-fondo').hidden = !fondo; if (fondo) { sonido.golpe(); $('#aviso').classList.remove('ver'); } }
  const pista = !focoUsado && metros > 600 && !fondo && !viaje;
  if (pista === $('#pista').hidden) { $('#pista').textContent = matchMedia('(pointer: coarse)').matches ? 'Toca o arrastra para mover el foco' : 'Mueve el foco con el ratón o con W A S D'; $('#pista').hidden = !pista; }

  fiesta = Math.max(0, fiesta - dt * .3);
  moverBichos(dt, t, negro); pintarAgua(dt, t, dy); pintarLuz(t, negro, dy); sonido.hondura(metros);
  requestAnimationFrame(cuadro);
}
medir(); pintarCuaderno(); pintarSonido(); requestAnimationFrame(cuadro);
