// Todo el sonido se genera al vuelo: rumor de agua, sonar y golpes de casco.
let ctx, salida, filtro, activo = false;

function montar() {
  ctx = new (window.AudioContext || window.webkitAudioContext)();
  salida = ctx.createGain(); salida.gain.value = 0; salida.connect(ctx.destination);
  const n = ctx.sampleRate * 4, datos = ctx.createBuffer(1, n, ctx.sampleRate), d = datos.getChannelData(0);
  let v = 0;
  for (let i = 0; i < n; i++) { v = (v + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = v * 3 * Math.min(1, i / 4000, (n - i) / 4000); }
  const ruido = ctx.createBufferSource(); ruido.buffer = datos; ruido.loop = true;
  filtro = ctx.createBiquadFilter(); filtro.type = 'lowpass'; filtro.frequency.value = 900;
  ruido.connect(filtro).connect(salida); ruido.start();
}
function nota(frec, cuando, dura, vol, hasta = frec) {
  if (!activo || !ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + cuando;
  o.frequency.setValueAtTime(frec, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dura);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + dura);
  o.connect(g).connect(salida); o.start(t); o.stop(t + dura + .05);
}
export const sonido = {
  activar(si) {
    if (si && !ctx) montar();
    if (!ctx) return;
    if (si) ctx.resume();
    if (activo !== si) salida.gain.setTargetAtTime(si ? .5 : 0, ctx.currentTime, .15);
    activo = si;
  },
  hondura(m) { if (activo) filtro.frequency.setTargetAtTime(130 + 900 * Math.exp(-m / 500), ctx.currentTime, .3); },
  ping(grande) { nota(1180, 0, 1.5, .32, 1120); nota(1180, .32, 1.2, .1, 1120); if (grande) { nota(885, .5, 1.6, .25); nota(1475, .8, 2, .22); } },
  golpe() { nota(90, 0, .9, .8, 38); },
  lastre() { nota(240, 0, .3, .5, 120); nota(80, .1, 1.2, .7, 160); },
};
