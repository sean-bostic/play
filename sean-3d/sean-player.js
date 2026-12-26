// Sean, ready to play in any three.js game:  const sean = await loadSean('sean-player.glb'); scene.add(sean.root);   (the tux; 'sean-player-buff.glb' the buff one, 'sean-player-baseball.glb' the uniform)
//   every frame:  sean.move(speed 0..1, yaw, dt)            0 stands, .5 walks, 1 runs; he faces +z at yaw 0
//   moves:        sean.play('Drink')                        Jump Wave Cheer Sit ThumbsUp FlipOff Bowl Shoot | Drink Smoke (these two while walking too) | Work | GolfReady Golf;  sean.stop()
//   golf:         sean.onHit = (ball) => ...                the moment the club meets the ball; ball: where it lies, in the world. He hits toward his own left
//   his rig, over whatever he is doing (all let go with null):
//     sean.reach('Right', point | object)                   a hand ('Left', 'Right') or a foot ('LeftFoot', 'RightFoot') goes there and stays; an object is followed, its +y along his grip if { turn: true }
//     sean.look(point | object)                             his head follows it
//     sean.fingers('Left', 0 .. 1)                          flat open .. a fist
//     sean.turn('Spine1', x, y, z)                          any bone, degrees, about his own left / up / front
//     sean.shift(x, y, z)                                   his hips moved (metres); feet given to reach() stay where they are
//     sean.hold(object, 'Right'), sean.drop('Right')        something in his fist: its origin at his grip, its +y up out of the thumb's side
//     const p = sean.pose(); sean.pose(p)                   the way he stands now, as plain data; put back (sean.pose(null) lets go)
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { makeProp } from './sean-props.js';
const WALK = 1.27, RUN = 3.4, P = 'mixamorig'; // metres a second at which his feet don't slide, at his own 1.65 m
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), ONCE = ['Jump', 'Wave', 'Golf', 'ThumbsUp', 'FlipOff', 'Bowl', 'Shoot'], CARRY = ['Drink', 'Smoke'], SIDES = ['Left', 'Right'];
/** from: an address, or the file's bytes (an ArrayBuffer) for a game opened as a file */
export async function loadSean(from, { height = 1.65, hat } = {}) {
  const L = new GLTFLoader(), g = typeof from === 'string' ? await L.loadAsync(from) : await L.parseAsync(from, ''), root = g.scene, face = root.getObjectByName('Head'); let tall = 0; face.traverse((o) => { if (o.isMesh) { o.geometry.computeBoundingBox(); tall = Math.max(tall, o.geometry.boundingBox.max.y); } }); const k = height / 1.65 * 1.629 / tall; // (the buff one's head is smaller: sized so they all stand as tall)
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
  const cap = root.getObjectByName('Cap'); cap.visible = hat ?? !root.getObjectByName('Jacket'); // (bareheaded in the tux, as in the drawing; { hat: true } puts it on)
  const marks = Object.fromEntries((g.parser.json.animations ?? []).map((a) => [a.name, a.extras ?? {}]));
  // --- his bones, and two copies of them that only the clips move: one for the whole body, one for what his right arm and head do over it. The real ones are written from those every frame
  const hips = root.getObjectByName(P + 'Hips'), bones = {}; hips.traverse((b) => { if (b.isBone) bones[b.name.slice(P.length)] = b; }); const names = Object.keys(bones), rest = Object.fromEntries(names.map((n) => [n, bones[n].quaternion.clone()])), home = hips.position.clone();
  root.updateMatrixWorld(true); const bind = Object.fromEntries(names.map((n) => [n, bones[n].getWorldQuaternion(Q())]));
  const puppet = () => { const o = new THREE.Object3D(); o.add(hips.clone(true)); const b = {}; o.traverse((x) => { if (x.name.startsWith(P)) b[x.name.slice(P.length)] = x; }); return { o, b, mix: new THREE.AnimationMixer(o) }; }, A = puppet(), C = puppet();
  const act = Object.fromEntries(g.animations.filter((c) => c.name !== 'Grip').map((c) => [c.name, A.mix.clipAction(c)])), over = Object.fromEntries(g.animations.filter((c) => CARRY.includes(c.name)).map((c) => [c.name, C.mix.clipAction(c)])); for (const n of ONCE) { act[n].setLoop(THREE.LoopOnce); act[n].clampWhenFinished = true; }
  const isArm = (n) => n.startsWith('Right') && !/Leg|Foot|Toe/.test(n), LAID = names.filter((n) => isArm(n) || n === 'Neck' || n === 'Head'); // (what a drink or a smoke takes over)
  const FING = /^(Left|Right)Hand(Thumb|Index|Middle|Ring|Pinky)\d$/, fist = {}; for (const t of g.animations.find((c) => c.name === 'Grip')?.tracks ?? []) { const m = /^mixamorig(.+)\.quaternion$/.exec(t.name); if (m && FING.test(m[1])) fist[m[1]] = Q().fromArray(t.values); }
  // a spot in each fist that is the same for every hand: +y out of the thumb's side, +x out along the fingers
  const spots = {}; for (const s of SIDES) { const f = V().set(s === 'Left' ? 1 : -1, 0, 0), u = V().set(0, 0, 1), o = spots[s] = new THREE.Group(); o.quaternion.copy(bind[s + 'HandProp']).invert().multiply(Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(f, u, V().crossVectors(f, u)))); bones[s + 'HandProp'].add(o); }
  spots.gloveFrom = bones.LeftHand.getWorldPosition(V()).x - .035;
  if (marks.Smoke?.tips) { const o = spots.RightTips = new THREE.Group(), h = bones.RightHand; o.position.copy(h.worldToLocal(V().fromArray(marks.Smoke.tips))); o.quaternion.copy(bind.RightHand).invert().multiply(Q().setFromUnitVectors(V().set(0, 1, 0), V().fromArray(marks.Smoke.lit).normalize())); h.add(o); } // (between his thumb and first finger, +y along what they pinch)
  for (const [n, m] of [['RightBall', marks.Bowl], ['RightShot', marks.Shoot]]) if (m?.hold) { const o = spots[n] = new THREE.Group(), h = bones.RightHand; o.position.copy(h.worldToLocal(V().fromArray(m.hold))); o.quaternion.copy(bind.RightHand).invert(); h.add(o); } // (the middle of a bowling ball, and of a basketball, in his hand)
  root.scale.setScalar(k);
  // --- what he is doing
  let now = act.Idle, busy = null, carry = null, laid = 0, prop = null, struck = false, posed = null, poseW = 0; now.play(); const to = (a, t = .18) => { if (a === now) return; a.reset().setEffectiveWeight(1).play(); now.crossFadeTo(a, t, false); now = a; };
  const putAway = () => { if (prop) { prop.dispose(); prop = null; } }, bring = (n, driver) => { const kind = { Drink: 'pint', Smoke: 'joint', Work: 'desk', Golf: 'club', GolfReady: 'club', Bowl: 'ball', Shoot: 'basketball' }[n]; if (prop?.kind === kind) return; putAway(); if (kind) prop = makeProp(kind, { root, bones, spots, marks: marks[n], hands: root.getObjectByName('Hands'), driver }); };
  A.mix.addEventListener('finished', (e) => { if (e.action === now) busy = null; });
  // --- his rig
  const goal = {}, curl = {}, gaze = { at: null, w: 0, q: Q() }, twist = {}, hop = V(), held = { Left: false, Right: false }, t = { a: V(), b: V(), c: V(), d: V(), e: V(), n: V(), m: V(), q: Q(), r: Q(), s: Q(), p: Q() };
  const at = (o, v) => (o.isObject3D ? o.getWorldPosition(v) : v.copy(o)), spin = (b, q) => { b.parent.getWorldQuaternion(t.p); b.getWorldQuaternion(t.r).premultiply(q); b.quaternion.copy(t.p.invert().multiply(t.r)); b.updateWorldMatrix(false, true); }, face2 = (b, q) => { b.parent.getWorldQuaternion(t.p); b.quaternion.copy(t.p.invert().multiply(q)); b.updateWorldMatrix(false, true); };
  const LIMB = { Left: ['LeftArm', 'LeftForeArm', 'LeftHand'], Right: ['RightArm', 'RightForeArm', 'RightHand'], LeftFoot: ['LeftUpLeg', 'LeftLeg', 'LeftFoot'], RightFoot: ['RightUpLeg', 'RightLeg', 'RightFoot'] };
  function limb(name, G) { // two bones to a point: the joint keeps the side it is bent to, or goes toward G.elbow (a direction, his own axes)
    const [u, l, e] = LIMB[name].map((n) => bones[n]), foot = name.endsWith('Foot'), w = G.w * G.w * (3 - 2 * G.w), hq = e.getWorldQuaternion(Q());
    if (G.turn && !foot && G.to.isObject3D) hq.slerp(G.to.getWorldQuaternion(t.s).multiply(t.q.copy(spots[name].quaternion).invert()).multiply(t.r.copy(bones[name + 'HandProp'].quaternion).invert()), w); else if (G.turn?.isQuaternion) hq.slerp(root.getWorldQuaternion(t.s).multiply(G.turn).multiply(bind[e.name.slice(P.length)]), w); // (G.turn: a turn from the T-pose)
    face2(e, hq); const tip = foot || G.wrist ? e : spots[name], T = at(G.to, V()).sub(tip.getWorldPosition(t.a)).add(e.getWorldPosition(t.b)); T.copy(t.b.clone().lerp(T, w));
    const a = u.getWorldPosition(V()), b = l.getWorldPosition(V()), c = e.getWorldPosition(V()), l1 = a.distanceTo(b), l2 = b.distanceTo(c), D = T.clone().sub(a), d = Math.min((l1 + l2) * .998, Math.max(Math.abs(l1 - l2) * 1.02 + 1e-4, D.length())); D.normalize();
    const pole = G.elbow ? V().copy(G.elbow).applyQuaternion(root.getWorldQuaternion(t.s)) : b.clone().sub(a.clone().add(c).multiplyScalar(.5)); if (!G.elbow) pole.addScaledVector(V().set(0, foot ? 0 : -.8, foot ? 1 : -.6).applyQuaternion(root.getWorldQuaternion(t.s)), (l1 + l2) * (foot ? .3 : .12)); // (a limb nearly straight says little about which way it bends: knees to the front, elbows down and back)
    pole.addScaledVector(D, -pole.dot(D)).normalize();
    const x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), mid = a.clone().addScaledVector(D, x).addScaledVector(pole, Math.sqrt(Math.max(0, l1 * l1 - x * x))), end = a.clone().addScaledVector(D, d);
    const basis = (p, q, r, o) => { const X = q.clone().sub(p).normalize(), Z = V().crossVectors(X, r.clone().sub(q)); if (Z.lengthSq() < 1e-9) Z.crossVectors(X, pole).negate(); Z.normalize(); return o.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, V().crossVectors(Z, X), Z)); };
    spin(u, basis(a, mid, end, Q()).multiply(basis(a, b, c, Q()).invert())); l.getWorldPosition(b); e.getWorldPosition(c); spin(l, t.q.setFromUnitVectors(c.sub(b).normalize(), end.sub(b).normalize())); face2(e, hq);
  }
  const near = (x, y, dt, s = 7) => (Math.abs(y - x) < .002 ? y : x + (y - x) * (1 - Math.exp(-s * dt))), all = (name) => (LIMB[name] ? [name] : (() => { throw new Error(`reach: no limb called ${name}: Left, Right, LeftFoot or RightFoot`); })());
  function settle(dt) { // the clips' bones -> his own, then the rig over them
    const B = A.b, O = C.b; poseW = near(poseW, posed?.on ? 1 : 0, dt); if (posed && !posed.on && !poseW) posed = null;
    for (const n of names) { const q = bones[n].quaternion.copy(B[n].quaternion); if (posed?.q[n]) q.slerp(t.q.fromArray(posed.q[n]), poseW); }
    hips.position.copy(B.Hips.position); if (posed) hips.position.lerp(t.a.fromArray(posed.hips), poseW);
    if (laid > 0) { const w = laid * laid * (3 - 2 * laid); for (const n of LAID) bones[n].quaternion.slerp(O[n].quaternion, w); if (!going) bones.Spine1.quaternion.slerp(O.Spine1.quaternion, w); }
    for (const n in twist) { root.getWorldQuaternion(t.s); spin(bones[n], t.q.copy(t.s).multiply(twist[n]).multiply(t.s.invert())); }
    if (hop.lengthSq()) { root.updateMatrixWorld(true); hips.position.copy(hips.parent.worldToLocal(root.localToWorld(root.worldToLocal(hips.getWorldPosition(V())).add(hop)))); }
    root.updateMatrixWorld(true);
    gaze.w = near(gaze.w, gaze.at ? 1 : 0, dt, 6); if (gaze.w && (gaze.at || gaze.last)) { // (as far as a neck goes: 70 degrees round, 40 up or down; the neck takes a third)
      const h = bones.Head.getWorldPosition(t.a); h.y += .19 * root.scale.y; if (gaze.at) (gaze.last ||= V()).copy(at(gaze.at, t.b)); const v = t.b.copy(gaze.last).sub(h).applyQuaternion(root.getWorldQuaternion(t.s).invert()), y = THREE.MathUtils.clamp(Math.atan2(v.x, v.z), -1.2, 1.2), x = THREE.MathUtils.clamp(-Math.atan2(v.y, Math.hypot(v.x, v.z)), -.7, .7);
      const want = root.getWorldQuaternion(Q()).multiply(t.q.setFromEuler(new THREE.Euler(x, y, 0, 'YXZ'))).multiply(bind.Head), n = bones.Head.getWorldQuaternion(Q()).slerp(want, gaze.w); gaze.q.slerp(n, gaze.on ? 1 - Math.exp(-10 * dt) : 1); gaze.on = true; const half = gaze.q.clone().multiply(bones.Head.getWorldQuaternion(Q()).invert()); spin(bones.Neck, Q().slerp(half, .33)); face2(bones.Head, gaze.q); } else gaze.on = false;
    for (const n in goal) { const G = goal[n]; G.w = near(G.w, G.off ? 0 : G.weight, dt, G.speed); if (G.off && !G.w) delete goal[n]; else limb(n, G); }
    for (const s of SIDES) { const c = curl[s] ??= { v: 0, w: 0 }, want = c.to ?? (held[s] ? 1 : null); c.w = near(c.w, want === null ? 0 : 1, dt, 14); if (want !== null) c.v = near(c.v, want, dt, 14); if (c.w) for (const n in fist) if (n.startsWith(s)) bones[n].quaternion.slerp(t.q.copy(rest[n]).slerp(fist[n], c.v), c.w); }
  }
  let going = false;
  const sean = { root, mixer: A.mix, actions: act, cap, marks, spots, onHit: null, get doing() { return carry ?? busy; }, get prop() { return prop; },
    bone: (n) => bones[n] ?? null,
    hold(o, hand = 'Right') { spots[hand].add(o); held[hand] = true; },
    drop(hand = 'Right') { spots[hand].clear(); held[hand] = false; },
    /** a move by its clip's name; the same one again stops it. { prop: false }: without its pint, joint, desk or club. { club: 'driver' }: not the iron */
    play(n, { prop: own = true, club } = {}) {
      if (!act[n]) throw new Error(`play: no move called ${n}: ${Object.keys(act).join(', ')}`);
      if (CARRY.includes(n)) { if (carry === n) return sean.stop(); busy = null; for (const m of CARRY) if (m !== n) over[m].stop(); over[n].reset().setEffectiveWeight(1).play(); carry = n; laid = Math.min(laid, .3); if (own) bring(n); return; }
      if (busy === n && !ONCE.includes(n)) return sean.stop();
      if (n === 'Jump' && carry) { busy = n; to(act[n], .12); return; }
      carry = null; busy = n; struck = false; if (own) bring(n, club === 'driver'); else putAway(); if (now === act[n]) act[n].reset(); to(act[n], n === 'Golf' && now === act.GolfReady ? .05 : .16);
    },
    /** a move held at one moment (seconds into it), for a game that winds it up itself, every frame if it likes; { go: true } lets it run on from there */
    frame(n, s, { go = false, ...o } = {}) { if (busy !== n) sean.play(n, o); const a = act[n]; a.paused = !go; a.time = Math.min(s, a.getClip().duration - 1e-4); },
    stop() { busy = carry = null; },
    reach(name, to_, o = {}) { for (const n of all(name)) { if (!to_) { if (goal[n]) goal[n].off = true; } else goal[n] = { w: goal[n]?.w ?? 0, weight: 1, speed: 8, ...o, to: to_ }; } },
    look(to_) { gaze.at = to_ ?? null; },
    fingers(hand, c) { (curl[hand] ??= { v: 0, w: 0 }).to = c ?? undefined; },
    turn(n, x = 0, y = 0, z = 0) { if (!bones[n]) throw new Error(`turn: no bone called ${n}`); if (x === null || !(x || y || z)) delete twist[n]; else twist[n] = Q().setFromEuler(new THREE.Euler(...[x, y, z].map(THREE.MathUtils.degToRad), 'YXZ')); },
    shift(x = 0, y = 0, z = 0) { hop.set(x ?? 0, y, z); },
    pose(p) { if (p === undefined) return { hips: hips.position.toArray().map((x) => +x.toFixed(4)), q: Object.fromEntries(names.filter((n) => !/Prop|Pinch|Mouth/.test(n)).map((n) => [n, bones[n].quaternion.toArray().map((x) => +x.toFixed(4))])) }; if (p) posed = { ...p, on: true }; else if (posed) posed.on = false; },
    move(v, yaw, dt) {
      going = v > 0; if (going && busy && busy !== 'Jump') busy = null; const run = v > .7, sp = going ? (run ? RUN * v : WALK * Math.max(.5, v / .5)) : 0;
      if (!busy) { to(going ? (run ? act.Run : act.Walk) : act.Idle, now === act.Golf ? .5 : .18); now.timeScale = going ? sp / (run ? RUN : WALK) : 1; }
      if (going) { const d = Math.atan2(Math.sin(yaw - root.rotation.y), Math.cos(yaw - root.rotation.y)); root.rotation.y += d * (1 - Math.exp(-12 * dt)); root.position.x += Math.sin(root.rotation.y) * sp * k * dt; root.position.z += Math.cos(root.rotation.y) * sp * k * dt; }
      laid = Math.min(1, Math.max(0, laid + (carry ? dt : -dt) * 4)); if (!carry && !laid) for (const m of CARRY) over[m].stop();
      A.mix.update(dt); C.mix.update(dt); settle(dt);
      if (prop && !carry && !(busy && ['Work', 'Golf', 'GolfReady', 'Bowl', 'Shoot'].includes(busy))) putAway();
      if (busy === 'Golf' && !struck && act.Golf.time >= marks.Golf.hit) { struck = true; const ball = root.localToWorld(V().fromArray(marks.Golf.ball)); prop?.strike?.(); sean.onHit?.(ball); }
      prop?.update(dt, carry ? over[carry].time : now.time, carry ?? busy);
    } };
  settle(0); return sean;
}
