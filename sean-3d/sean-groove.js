// Sean feels the music:  findBeats(samples, rate) hears where a song's beats are; makeGroove(sean) bobs him to them.
//   const song = findBeats(mono, 44100);                    { beats: [seconds], power: [0..1, how loud the song is there], bpm }
//   const groove = makeGroove(sean);
//   every frame, before sean.move():  groove(song, seconds into the song or null, { still: is he standing with nothing to do, dt })
// Nothing here needs three.js or a browser, so tools/groove-test.mjs can try it in node.
const HOP = 128, WIN = 512, clamp = (x, a, b) => Math.min(b, Math.max(a, x)), ease = (x) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };

function fft(re, im) { // in place, a power of two long
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) {
    const h = len >> 1, a = -2 * Math.PI / len;
    for (let k = 0; k < h; k++) { const c = Math.cos(a * k), s = Math.sin(a * k); for (let i = k; i < n; i += len) { const j = i + h, x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; } }
  }
}

/** how hard something is struck at each moment (drums above all), and how loud it is */
function listen(x, rate) {
  const D = Math.max(1, Math.round(rate / 11025)), fs = rate / D, n = Math.floor(x.length / D), y = new Float32Array(n);
  for (let i = 0; i < n; i++) { let s = 0; for (let k = 0; k < D; k++) s += x[i * D + k]; y[i] = s / D; }
  const F = Math.max(0, Math.floor((n - WIN) / HOP)), fps = fs / HOP, hit = new Float32Array(F), loud = new Float32Array(F), re = new Float64Array(WIN), im = new Float64Array(WIN), hann = Float64Array.from({ length: WIN }, (_, i) => .5 - .5 * Math.cos(2 * Math.PI * i / WIN));
  const edges = []; for (let f = 1; f < WIN / 2; f = Math.max(f + 2, Math.round(f * 1.28))) edges.push(f); const B = edges.length - 1, past = [new Float64Array(B), new Float64Array(B), new Float64Array(B)];
  for (let i = 0; i < F; i++) {
    let e = 0; for (let k = 0; k < WIN; k++) { const v = y[i * HOP + k]; e += v * v; re[k] = v * hann[k]; im[k] = 0; } loud[i] = Math.sqrt(e / WIN); fft(re, im);
    const now = past[i % 3], old = past[(i + 1) % 3]; let sum = 0;
    for (let b = 0; b < B; b++) { let p = 0; for (let k = edges[b]; k < edges[b + 1]; k++) p += re[k] * re[k] + im[k] * im[k]; const v = Math.log(1 + 30 * Math.sqrt(p / (edges[b + 1] - edges[b]))); if (i > 1) sum += Math.max(0, v - old[b]) * (edges[b] * fs / WIN < 170 ? 2.5 : 1); now[b] = v; } // (the kick drum counts most)
    hit[i] = sum;
  }
  const w = Math.round(fps * .75), sums = new Float64Array(F + 1); for (let i = 0; i < F; i++) sums[i + 1] = sums[i] + hit[i];
  const out = new Float32Array(F); let sq = 0; for (let i = 0; i < F; i++) { const a = Math.max(0, i - w), b = Math.min(F, i + w); out[i] = Math.max(0, hit[i] - (sums[b] - sums[a]) / (b - a)); sq += out[i] ** 2; }
  const sd = Math.sqrt(sq / Math.max(1, F)) || 1; for (let i = 0; i < F; i++) out[i] /= sd;
  return { hit: out, loud, fps, late: WIN * .62 / fs }; // (late: a hit shows about when it is this far into the window)
}

/** the beat's length in frames, all along the song: the repeat that fits best in each 12 s, near a speed a head likes to go, changing only for a good reason.
 *  (Bars of four are what tell a beat from two thirds of one: Thunderstruck was heard at 89 instead of 133 without them) */
function tempo(hit, fps) {
  const F = hit.length, lo = Math.floor(fps * 60 / 190), hi = Math.ceil(fps * 60 / 55), step = Math.round(fps * 3), half = Math.round(fps * 6), L = hi - lo + 1, rows = [];
  for (let mid = 0; mid === 0 || mid < F; mid += step) {
    const a = Math.max(0, mid - half), b = Math.min(F, mid + half), ac = new Float64Array(hi * 4 + 2); let zero = 1e-6; for (let i = a; i < b; i++) zero += hit[i] ** 2;
    for (let g = lo - 1; g < ac.length; g++) { let s = 0; for (let i = a; i + g < b; i++) s += hit[i] * hit[i + g]; ac[g] = s / zero * (b - a) / Math.max(fps * 3, b - a - g); }
    const near = (g) => Math.max(ac[Math.floor(g)] || 0, ac[Math.ceil(g)] || 0, ac[Math.ceil(g) + 1] || 0, ac[Math.floor(g) - 1] || 0);
    rows.push(Float64Array.from({ length: L }, (_, k) => { const g = lo + k, bpm = 60 * fps / g; return (ac[g] + .3 * near(2 * g) + 1.2 * near(4 * g)) * Math.exp(-.5 * (Math.log2(bpm / 98) / 1) ** 2); }));
  }
  let best = rows[0]; const back = [];
  for (let r = 1; r < rows.length; r++) { const nx = new Float64Array(L), bk = new Int16Array(L); for (let k = 0; k < L; k++) { let m = -1e9, at = k; for (let j = 0; j < L; j++) { const v = best[j] - Math.min(3, 6 * Math.abs(Math.log2((lo + k) / (lo + j)))); if (v > m) { m = v; at = j; } } nx[k] = m + rows[r][k]; bk[k] = at; } back.push(bk); best = nx; }
  let k = best.indexOf(Math.max(...best)); const path = [k]; for (let r = back.length - 1; r >= 0; r--) path.unshift(k = back[r][k]);
  const fine = path.map((p, r) => { const y = rows[r], d = p > 0 && p < L - 1 ? y[p - 1] - 2 * y[p] + y[p + 1] : 0; return lo + p + (d < 0 ? clamp(.5 * (y[p - 1] - y[p + 1]) / d, -.5, .5) : 0); });
  return (i) => { const r = Math.min(fine.length - 1, i / step), a = Math.floor(r), b = Math.min(fine.length - 1, a + 1); return Math.abs(fine[a] - fine[b]) < 3 ? fine[a] + (fine[b] - fine[a]) * (r - a) : fine[Math.round(r)]; };
}

export function findBeats(samples, rate) {
  const { hit, loud, fps, late } = listen(samples, rate), F = hit.length; if (F < fps * 3) return { beats: [], power: [], bpm: 0 };
  const T = tempo(hit, fps), soft = new Float32Array(F); for (let i = 0; i < F; i++) soft[i] = .25 * (hit[i - 1] || 0) + .5 * hit[i] + .25 * (hit[i + 1] || 0);
  const score = new Float64Array(F), from = new Int32Array(F).fill(-1); // the chain of evenly spaced moments with the most hits on it
  for (let i = 0; i < F; i++) { const p = T(i); let m = 0; for (let j = Math.max(0, Math.round(i - 2 * p)), end = Math.round(i - p / 2); j <= end; j++) { const v = score[j] - 90 * Math.log((i - j) / p) ** 2; if (v > m) { m = v; from[i] = j; } } score[i] = soft[i] + m; }
  let i = F - 1; for (let j = Math.max(0, Math.round(F - 1.2 * T(F - 1))); j < F; j++) if (score[j] > score[i]) i = j;
  const at = []; for (; i >= 0; i = from[i]) at.unshift(i);
  const beats = at.map((f) => { const a = soft[f - 1] || 0, b = soft[f], c = soft[f + 1] || 0, d = a - 2 * b + c; return (f + (d < 0 ? clamp(.5 * (a - c) / d, -.5, .5) : 0)) / fps + late; });
  const sorted = Float32Array.from(loud).sort(), top = sorted[Math.floor(F * .9)] || 1, power = at.map((f) => { let s = 0, n = 0; for (let j = Math.max(0, f - Math.round(fps * .3)); j < Math.min(F, f + fps * .6); j++, n++) s += loud[j]; return clamp(s / n / top, 0, 1); });
  const gaps = beats.slice(1).map((b, k) => b - beats[k]).sort((a, b) => a - b); return { beats, power, bpm: gaps.length ? 60 / gaps[gaps.length >> 1] : 0, strength: at.map((f) => soft[f]) };
}

/** the same song felt at half the speed (the stronger every-other beat) or double */
export function feel(song, times) {
  const { beats, power, strength } = song; if (times === 1 || beats.length < 4) return song;
  if (times === 2) { const b = [], p = []; beats.forEach((t, i) => { b.push(t); p.push(power[i]); if (i + 1 < beats.length) { b.push((t + beats[i + 1]) / 2); p.push(power[i]); } }); return { beats: b, power: p, bpm: song.bpm * 2 }; }
  const sum = [0, 0]; strength.forEach((s, i) => { sum[i % 2] += s; }); const odd = sum[1] > sum[0] ? 1 : 0, pick = (a) => a.filter((_, i) => i % 2 === odd); return { beats: pick(beats), power: pick(power), bpm: song.bpm / 2 };
}

/** where the song is: beat number, how far to the next one (0..1), how loud */
export function beatAt({ beats, power }, t) {
  const n = beats.length; if (n < 2 || t < beats[0] - .6 || t > beats[n - 1] + 1) return null;
  let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (beats[m] <= t) a = m; else b = m; }
  const gap = beats[a + 1] - beats[a], x = (t - beats[a]) / gap, i = a + Math.floor(x), p = x - Math.floor(x); return { i, p, power: power[a] + (power[a + 1] - power[a]) * clamp(x, 0, 1) };
}

// Ways to feel it, sixteen beats each: nod (chin down on the beat), twist (the face swings left, right), tilt (ear to shoulder), sway (hips), dip (knees)
const WAYS = [{ nod: 1, twist: .3, tilt: .2, sway: .3, dip: .7 }, { nod: .9, twist: 1, tilt: .5, sway: .6, dip: .9 }, { nod: .65, twist: .45, tilt: 1.1, sway: 1, dip: .8 }, { nod: 1.15, twist: .8, tilt: .7, sway: .8, dip: 1.1 }];

/** the shape of it, by itself: 1 exactly on the beat, up slowly, down faster */
export const drop = (p) => .5 + .5 * Math.cos(2 * Math.PI * (p < .6 ? p / 1.2 : .5 + (p - .6) / .8));

export function makeGroove(sean) {
  let w = 0, body = 0, stood = 0, feet = null; const m = { nod: 0, twist: 0, tilt: 0, sway: 0, dip: 0 };
  const letGo = () => { if (feet) { for (const f of ['LeftFoot', 'RightFoot']) sean.reach(f, null); feet = null; } };
  return (song, t, { still = true, dt }) => {
    const at = song && t !== null ? beatAt(song, t) : null, go = (x, y, s) => x + (y - x) * (1 - Math.exp(-s * dt));
    const calm = sean.doing === null || sean.doing === 'Sit' || sean.doing === 'Work' ? 1 : .45; // (a sip or a swing leaves less room for it)
    w = go(w, at ? calm * ease(at.power * 1.6) * (.55 + .45 * at.power) : 0, at ? 5 : 7); if (w < .002 && !at) w = 0;
    if (at) { const n = Math.floor(at.i / 16), a = WAYS[((n % 4) + 4) % 4], b = WAYS[(((n + 1) % 4) + 4) % 4], k = ease(((at.i % 16 + 16) % 16) + at.p - 15), d = drop(at.p), side = Math.cos(Math.PI * (at.i + at.p)), lag = Math.cos(Math.PI * (at.i + at.p - .18)), mix = (x) => a[x] + (b[x] - a[x]) * k; m.nod = mix('nod') * (d - .3); m.dip = mix('dip') * d; m.twist = mix('twist') * side; m.tilt = mix('tilt') * lag; m.sway = mix('sway') * side; }
    // his feet stay where they are while his knees give: only once he has stood still a moment
    stood = still ? stood + dt : 0; if (!still) letGo(); else if (!feet && w && stood > .45) { feet = ['LeftFoot', 'RightFoot'].map((f) => { const p = sean.bone(f).getWorldPosition(sean.root.position.clone()); sean.reach(f, p, { speed: 25 }); return p; }); } else if (feet && !w && !body) letGo();
    body = feet && w ? go(body, 1, 4) : still && w ? body : go(body, 0, 14); if (body < .002 && !(feet && w)) body = 0;
    sean.turn('Spine1', 4 * w * m.nod, 2.5 * w * m.twist, -2 * w * m.tilt); sean.turn('Neck', 9 * w * m.nod, 4 * w * m.twist, 3 * w * m.tilt); sean.turn('Head', 13 * w * m.nod, 8 * w * m.twist, 5 * w * m.tilt);
    const s = w * body * sean.root.scale.y; sean.shift(.022 * s * m.sway, -.03 * s * m.dip, 0);
    return at;
  };
}
