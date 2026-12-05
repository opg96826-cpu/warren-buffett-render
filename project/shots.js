/* "Why Warren Buffett Was So Important" — 344 shots synced to warren.wav (1664.97 s). */
const K = KAZ, T = K.THREE, PI = Math.PI;
K.config({ leftLabel: 'YEAR', rightLabel: 'STATUS', prefix: '', capIn: .08, capOut: .18 });
const B = [0.0, 5.47, 11.06, 15.73, 20.79, 26.5, 31.71, 34.77, 36.96, 38.64, 42.52, 49.6, 53.4, 58.58, 64.33, 69.93, 74.48, 79.06, 83.44, 87.4, 91.69, 96.8, 102.2, 106.6, 111.79, 114.8, 121.19, 127.2, 133.78, 141.22, 147.33, 154.41, 160.28, 164.09, 170.96, 175.49, 180.59, 185.78, 190.3, 192.71, 198.07, 204.03, 211.22, 213.6, 219.2, 224.59, 230.96, 237.93, 242.86, 250.96, 257.25, 259.41, 263.52, 265.65, 269.35, 274.76, 278.86, 284.12, 289.22, 294.52, 300.51, 306.44, 310.12, 314.79, 318.44, 322.66, 326.75, 332.27, 335.6, 339.67, 342.18, 344.81, 349.82, 355.4, 357.53, 365.6, 373.45, 377.36, 382.23, 388.61, 391.1, 396.07, 401.99, 409.49, 414.92, 421.43, 427.4, 430.35, 434.93, 439.26, 445.23, 450.27, 453.96, 458.17, 461.05, 467.0, 469.63, 475.08, 479.68, 486.42, 492.38, 495.3, 500.19, 504.72, 511.47, 518.36, 522.95, 527.24, 528.86, 535.61, 539.61, 545.25, 550.18, 552.93, 554.64, 559.61, 563.48, 569.25, 574.75, 580.47, 585.96, 588.3, 597.02, 601.73, 607.78, 611.37, 614.92, 619.68, 626.12, 629.88, 632.66, 636.53, 640.7, 647.5, 652.47, 656.9, 659.83, 665.24, 668.15, 672.9, 678.11, 682.35, 686.41, 691.2, 699.32, 705.01, 712.5, 719.02, 725.16, 730.04, 733.29, 739.38, 742.8, 745.92, 751.09, 755.55, 758.5, 766.92, 769.92, 776.04, 780.93, 784.13, 787.96, 791.86, 799.67, 806.56, 810.1, 814.54, 820.84, 824.51, 831.02, 835.93, 841.1, 847.49, 853.33, 859.17, 862.42, 866.93, 870.78, 872.73, 877.87, 882.34, 886.0, 889.36, 892.61, 896.7, 900.97, 905.32, 908.46, 914.22, 918.83, 920.62, 926.35, 930.68, 940.02, 947.94, 952.69, 958.27, 962.41, 967.52, 972.8, 976.84, 978.62, 983.82, 991.2, 997.1, 1003.32, 1007.04, 1012.12, 1020.44, 1023.62, 1027.28, 1035.56, 1038.03, 1044.12, 1049.96, 1056.5, 1061.3, 1067.51, 1073.51, 1077.19, 1082.35, 1086.06, 1091.43, 1096.38, 1100.42, 1106.4, 1111.43, 1115.22, 1119.3, 1124.46, 1128.66, 1133.76, 1136.82, 1142.53, 1147.32, 1151.26, 1157.7, 1161.93, 1167.9, 1171.22, 1177.86, 1184.68, 1191.72, 1197.06, 1202.2, 1206.23, 1210.49, 1214.44, 1218.08, 1224.87, 1226.96, 1232.71, 1235.72, 1240.09, 1243.0, 1248.79, 1252.34, 1257.12, 1259.76, 1267.52, 1273.3, 1278.02, 1280.26, 1284.56, 1290.07, 1295.9, 1302.54, 1305.84, 1312.22, 1320.73, 1326.22, 1330.28, 1332.89, 1338.9, 1341.52, 1347.07, 1349.36, 1353.14, 1356.83, 1363.03, 1367.04, 1371.72, 1375.29, 1378.2, 1381.5, 1386.37, 1389.9, 1396.06, 1402.14, 1406.57, 1411.28, 1417.03, 1420.58, 1423.94, 1428.04, 1436.93, 1443.08, 1446.75, 1449.78, 1457.9, 1461.7, 1465.22, 1471.0, 1476.08, 1480.44, 1487.68, 1491.63, 1496.61, 1500.92, 1506.19, 1513.73, 1518.41, 1524.68, 1528.47, 1532.78, 1536.97, 1540.66, 1542.94, 1547.68, 1555.12, 1557.93, 1563.11, 1566.14, 1569.42, 1574.88, 1579.96, 1585.03, 1589.11, 1595.97, 1601.26, 1604.79, 1608.14, 1612.71, 1617.77, 1620.86, 1626.17, 1634.74, 1637.44, 1641.86, 1645.69, 1648.94, 1654.44, 1658.11, 1664.97];
let n = 0;
const S = o => { const i = n++; K.shot(Object.assign({ dur: (Math.round(B[i + 1] * 30) - Math.round(B[i] * 30)) / 30 }, o)); };
const CORAL = '#ff7a66', GOLD = '#e8c56a', BLUE = '#6fb8ff';

function pill(text, size = .95, color = '#f3ead8', bg = 'rgba(14,18,32,.82)') {
  const mc = document.createElement('canvas').getContext('2d');
  mc.font = '800 48px Inter, Arial, sans-serif';
  const w = Math.ceil(mc.measureText(text).width) + 64;
  const c = document.createElement('canvas'); c.width = w; c.height = 104;
  const g = c.getContext('2d');
  g.fillStyle = bg; g.beginPath(); g.roundRect(4, 8, w - 8, 88, 22); g.fill();
  g.strokeStyle = 'rgba(255,255,255,.2)'; g.lineWidth = 3; g.stroke();
  g.font = '800 48px Inter, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = color; g.fillText(text, w / 2, 54);
  const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace;
  const s = new T.Sprite(new T.SpriteMaterial({ map: tx, transparent: true, depthTest: false, depthWrite: false, fog: false }));
  s.sy = size * .34; s.sx = s.sy * w / 104; s.scale.set(s.sx, s.sy, 1); s.renderOrder = 10;
  s.pop = k => s.scale.set(s.sx * k, s.sy * k, 1);
  return s;
}

function suit(opts = {}) { return K.person(Object.assign({ shirt: 0x33415c, pants: 0x2a3142, hair: 0x8d8880 }, opts)); }

function buildScene(type, param, camPreset) {
  const cam = K.camera(38);
  let scene, onUpdate = () => {};

  if (type === 'omahaStreet') {
    const mood = param.mood || undefined;
    scene = K.outdoor({ mood, sunPos: [9, 13, 8], range: 26, fogNear: 20, fogFar: 85 });
    scene.add(K.road({ along: 'x', z: 5.8, x: 0, width: 6 }));
    scene.add(K.house(0, -3.8, { wall: 0xeadec6, roof: 0x5c4b3f }));
    scene.add(K.house(-11.5, -4.2, { wall: 0xdccbb0, roof: 0x8a4b3c }));
    scene.add(K.house(11.5, -3.9, { wall: 0xcfd6d2, roof: 0x4f5d53 }));
    scene.add(K.box(1.4, .05, 3.6, 0xb9ad98, 0, .03, .5));
    [[-4.8, -.2, 1.1, 3], [5.4, -.4, 1.25, 7], [-7.2, -9, 1.5, 11], [7.8, -9.5, 1.6, 13]].forEach(a => scene.add(K.tree(...a)));
    scene.add(K.fence(-4.4, 1.4, 3.8));
    const car = K.car(0x4a5d73); car.position.set(4.5, 0, 5.2); car.rotation.y = PI / 2; scene.add(car);
    let p1, p2;
    if (param.boy) { p1 = K.person({ shirt: 0xc25b4a, pants: 0x5a4d3c, hair: 0x4a3324 }); p1.scale.setScalar(.82); }
    else { p1 = suit(); }
    p1.baseY = .12; p1.position.set(-1.3, .12, 2.3); p1.rotation.y = .35; scene.add(p1);
    if (param.twoMen) {
      p2 = suit({ shirt: 0x4a5568, hair: 0x6a6a6a }); p2.baseY = .12; p2.position.set(.2, .12, 2.3); p2.rotation.y = -.35; scene.add(p2);
    }
    if (param.soda) { scene.add(K.box(.6, .4, .4, 0xc8382c, -2.1, .32, 2.2)); }
    const lb = param.label ? pill(param.label, .9, GOLD) : null;
    if (lb) { lb.position.set(-1.3, 2.5, 2.3); scene.add(lb); }
    const camShots = [
      [[4.5, 2.1, 10.2], [2.8, 1.7, 8.2], [-.2, 1.2, .5]],
      [[-4.2, 1.9, 9.6], [-2.5, 1.6, 7.6], [.4, 1.2, .2]],
      [[1.2, 1.5, 7.4], [2.4, 1.8, 9.4], [-.5, 1.3, 1.2]],
      [[0, 3.2, 12.2], [1.4, 2.6, 10.2], [0, 1.0, -1.0]]
    ][camPreset % 4];
    onUpdate = (t, k) => {
      K.idle(p1, t);
      if (p2) K.idle(p2, t + 1.2);
      if (param.closing) p1.parts.head.rotation.x = -.25;
      if (lb) lb.pop(K.pop(t, .3));
      K.dolly(cam, k, ...camShots);
    };
  }
  else if (type === 'wallStreet') {
    const crash = !!param.crash;
    scene = K.outdoor(crash ? { mood: 'dusk', skyTop: '#181a28', skyBottom: '#4a2a2a', fog: 0x2b1e24, grass: 0x2c303a, fogNear: 20, fogFar: 90, range: 40 } : { sunPos: [10, 18, 10], fogNear: 25, fogFar: 110, grass: 0x5c6470, range: 40 });
    scene.add(K.road({ width: 8, length: 160, z: -40 }));
    const r = K.rng(17), cols = [0x3d485e, 0x4c5870, 0x2f384a, 0x5a6475];
    for (let i = 0; i < 12; i++) {
      [-1, 1].forEach(sd => {
        const h = 8 + r() * 14, x = sd * 10.5, z = 10 - i * 8;
        scene.add(K.box(6.5, h, 5.5, cols[i % 4], x, h / 2, z));
        scene.add(K.box(6.58, .35, 5.58, crash ? 0xff5a4a : 0xffe49a, x, h * .65, z, { emissive: crash ? 0xff4a36 : 0xffd27a, emissiveIntensity: crash ? 1.1 : .6 }));
      });
    }
    const cr = K.crowd(10, { seed: 9, spread: 1.2 }); cr.position.set(-2, .12, 2); scene.add(cr);
    const camShots = [
      [[0, 2.4, 15], [0, 3.2, 9], [0, 3.0, -20]],
      [[3.5, 1.8, 12], [-1.5, 2.4, 8], [0, 2.5, -15]],
      [[-3.2, 2.8, 14], [1.2, 2.2, 10], [0, 3.5, -18]],
      [[0, 5.5, 18], [0, 3.5, 11], [0, 2.5, -16]]
    ][camPreset % 4];
    onUpdate = (t, k) => {
      cr.children.forEach((p, idx) => K.idle(p, t + idx * .5));
      K.dolly(cam, k, ...camShots);
    };
  }
  else if (type === 'compoundingBars') {
    scene = new T.Scene(); scene.background = K.skyGradient('#0e1424', '#1d2a48');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.4, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: 1.0, pos: [6, 12, 8], range: 16 });
    scene.add(K.box(16, .3, 8, 0x1b243a, 0, -.15, 0));
    const bars = [], isPart = !!param.partnership;
    const heights = isPart ? [.6, .9, 1.3, 1.8, 2.5, 3.5, 4.8] : [.35, .5, .75, 1.2, 2.1, 3.6, 5.6];
    const spH = [.3, .4, .55, .7, .9, 1.15, 1.45];
    for (let i = 0; i < 7; i++) {
      const x = -4.2 + i * 1.4;
      const g = new T.BoxGeometry(.7, 1, .7); g.translate(0, .5, 0);
      const b = K.mesh(g, K.mat(0xe8c56a, { emissive: 0x5a4210, emissiveIntensity: .25 }), x, 0, .5);
      b.targetH = heights[i]; scene.add(b); bars.push(b);
      if (!isPart) {
        const gs = new T.BoxGeometry(.55, 1, .55); gs.translate(0, .5, 0);
        const bs = K.mesh(gs, K.mat(0x6fb8ff), x, 0, -.7); bs.targetH = spH[i]; scene.add(bs); bars.push(bs);
      }
    }
    const l1 = pill(isPart ? 'BUFFETT PARTNERSHIP (~30%/YR)' : 'BERKSHIRE (+5,502,284%)', .95, GOLD); l1.position.set(1.0, 5.9, .5); scene.add(l1);
    onUpdate = (t, k) => {
      bars.forEach((b, idx) => { b.scale.y = Math.max(.02, b.targetH * K.ramp(t, idx * .05, .8)); });
      l1.pop(K.pop(t, .3));
      K.dolly(cam, k, [0, 3.8, 14.5], [.8, 4.1, 13.0], [0, 2.3, 0]);
    };
  }
  else if (type === 'studyRoom') {
    scene = K.indoor({ wall: 0xe3d6be, floor: 0x996942 });
    const tb = K.table({ w: 2.6, d: 1.3, h: .82 }); scene.add(tb);
    const ch = K.chair(0x6b3e1e); ch.position.set(0, 0, -.9); scene.add(ch);
    const p = suit(); K.sit(p); p.position.set(0, -.32, -.8); p.parts.head.rotation.x = .22; scene.add(p);
    scene.add(K.mug(-.9, tb.top, .2));
    for (let s = 0; s < 4; s++) {
      const h = .25 + (s % 2) * .2;
      scene.add(K.box(.38, h, .28, s % 2 ? 0xf5f0e2 : 0xdccbb0, -.35 + s * .42, tb.top + h / 2, -.1));
    }
    if (param.book) { scene.add(K.box(.5, .08, .38, 0xc84638, .6, tb.top + .04, .2)); }
    const lb = param.label ? pill(param.label, .9, GOLD) : null;
    if (lb) { lb.position.set(0, 2.15, -.4); scene.add(lb); }
    const camShots = [
      [[2.2, 1.9, 3.4], [1.4, 1.55, 2.4], [0, 1.0, -.2]],
      [[-2.0, 1.8, 3.2], [-1.1, 1.5, 2.2], [0, 1.0, -.2]],
      [[0, 2.2, 3.6], [.7, 1.7, 2.6], [0, 1.0, -.2]],
      [[1.8, 1.5, 2.8], [1.0, 1.35, 2.0], [0, .95, -.2]]
    ][camPreset % 4];
    onUpdate = (t, k) => { p.parts.head.rotation.y = Math.sin(t * .9) * .25; if (lb) lb.pop(K.pop(t, .3)); K.dolly(cam, k, ...camShots); };
  }
  else if (type === 'factoryFloor') {
    scene = K.outdoor({ sunPos: [8, 14, 10], fogNear: 20, fogFar: 85 });
    scene.add(K.box(7.5, 3.2, 4.8, 0x5c728a, 0, 1.6, -2.5));
    scene.add(K.box(2.2, 1.8, 2.2, 0x7a8a9c, -4.4, .9, -2.0));
    scene.add(K.box(1.4, 2.2, .12, 0xffe08a, 1.6, 1.4, -.05, { emissive: 0xffd27a, emissiveIntensity: .6 }));
    const cr = K.crowd(6, { seed: 4, spread: 1.1 }); cr.position.set(-1.5, 0, 2.2); scene.add(cr);
    const lb = param.label ? pill(param.label, .95, GOLD) : null;
    if (lb) { lb.position.set(0, 3.9, -2.0); scene.add(lb); }
    onUpdate = (t, k) => {
      cr.children.forEach((p, idx) => K.idle(p, t + idx * .4));
      if (lb) lb.pop(K.pop(t, .3));
      K.dolly(cam, k, [2.4, 2.2, 10.2], [1.2, 2.0, 8.6], [0, 1.5, -1.5]);
    };
  }
  else if (type === 'newspaperRoute') {
    scene = K.outdoor({ mood: 'dusk', fogNear: 15, fogFar: 70 });
    scene.add(K.road({ along: 'x', z: 5, width: 5 }));
    for (let i = -2; i <= 2; i++) scene.add(K.house(i * 9, -4, { wall: i % 2 ? 0xe9dcc0 : 0xdccbb0 }));
    const boy = K.person({ shirt: 0xc25b4a, pants: 0x4b566a }); boy.scale.setScalar(.82); boy.baseY = .12; scene.add(boy);
    scene.add(K.box(.4, .18, .3, 0xf5f1e6, -3, .09, 1.2), K.box(.4, .18, .3, 0xf5f1e6, 3, .09, 1.2));
    onUpdate = (t, k) => { boy.position.set(K.lerp(-5, 5, k), .12, 2.4); boy.rotation.y = PI / 2; K.walk(boy, t * 9); K.dolly(cam, k, [0, 2.0, 10.5], [1.5, 1.8, 9.5], [0, 1.0, 0]); };
  }
  else if (type === 'pinballShop') {
    scene = K.indoor({ wall: 0xdfd3bc, floor: 0x8f6440 });
    scene.add(K.chair(0xc84638));
    [-1.4, 1.4].forEach(x => {
      scene.add(K.box(.9, 1.1, 1.4, 0x2f5f9e, x, .8, -1.8));
      scene.add(K.box(.85, .8, .25, 0xffe08a, x, 1.7, -2.3, { emissive: 0xffb830, emissiveIntensity: 1.2 }));
    });
    const c1 = K.coin(.16), c2 = K.coin(.16); c1.position.set(-.6, 2.1, -1.6); c2.position.set(.6, 2.3, -1.6); scene.add(c1, c2);
    onUpdate = (t, k) => { c1.rotation.y = t * 3; c2.rotation.y = -t * 3; K.dolly(cam, k, [0, 1.8, 4.2], [.8, 1.6, 3.2], [0, 1.2, -1.6]); };
  }
  else if (type === 'tickerChart') {
    scene = new T.Scene(); scene.background = K.skyGradient('#0c1322', '#1b2844');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.2, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: .9, pos: [4, 10, 8], range: 14 });
    const mode = param.mode || 'cities';
    const rawPts = mode === 'wapo'
      ? [[-4.5, 1.8], [-3, 1.4], [-1.5, .7], [0, .9], [1.5, 1.6], [3, 2.7], [4.5, 3.9]]
      : [[-4.5, .9], [-3, .3], [-1.5, 1.0], [0, 1.1], [1.5, 2.5], [3, 3.6], [4.5, 4.4]];
    const pts = rawPts.map(([x, y]) => new T.Vector3(x, y - 1.2, 0));
    const cv = new T.CatmullRomCurve3(pts);
    scene.add(new T.Mesh(new T.TubeGeometry(cv, 48, .06, 6, false), new T.MeshBasicMaterial({ color: mode === 'wapo' ? 0x6fb8ff : 0xe8c56a })));
    const dot = K.ball(.2, 0xff7a66, 0, 0, 0, 1, { emissive: 0xff5a4a, emissiveIntensity: 1.2 }); scene.add(dot);
    scene.add(K.box(10, .06, .06, 0x4a5a7a, 0, -1.4, 0));
    const lb = param.label ? pill(param.label, .95, GOLD) : null;
    if (lb) { lb.position.set(0, 3.3, 0); scene.add(lb); }
    onUpdate = (t, k) => {
      dot.position.copy(cv.getPoint(K.clamp(k * .9 + .05)));
      if (lb) lb.pop(K.pop(t, .3));
      K.dolly(cam, k, [0, 1.4, 10.6], [.4, 1.1, 9.6], [0, .7, 0]);
    };
  }
  else if (type === 'campusGate') {
    scene = K.outdoor({ fogNear: 18, fogFar: 75 });
    scene.add(K.box(1.1, 4.2, 1.1, 0x8a4b3c, -2.5, 2.1, -3), K.box(1.1, 4.2, 1.1, 0x8a4b3c, 2.5, 2.1, -3));
    scene.add(K.box(6.2, .7, 1.2, 0xdccbb0, 0, 4.4, -3));
    const sg = K.sign(param.rejected ? 'HARVARD' : 'COLUMBIA', 2.8, .65, { bg: '#222738', color: '#f3ead8' }); sg.position.set(0, 4.4, -2.35); scene.add(sg);
    const p = suit(); p.position.set(0, 0, 1.5); p.rotation.y = PI; scene.add(p);
    onUpdate = (t, k) => { K.idle(p, t); K.dolly(cam, k, [1.5, 1.8, 7.6], [.8, 1.6, 6.2], [0, 2.0, -2]); };
  }
  else if (type === 'mrMarketDoor') {
    scene = K.indoor({ wall: 0xdfd3bc, floor: 0x9b6b43 });
    scene.add(K.box(1.6, 2.8, .12, 0x5c3820, -2.2, 1.4, -3.9));
    const mr = suit({ shirt: 0xc84638, hair: 0x222222 }); mr.position.set(-.6, 0, -2.4); scene.add(mr);
    const calm = suit(); calm.position.set(1.6, 0, -1.2); calm.rotation.y = -.7; scene.add(calm);
    const sHi = pill('$200! BUY NOW!', .9, GOLD), sLo = pill('$20! SELL ALL!', .9, CORAL);
    sHi.position.set(-.6, 2.5, -2.4); sLo.position.set(-.6, 2.5, -2.4); scene.add(sHi, sLo);
    onUpdate = (t, k) => {
      const mood = Math.sin(t * 2.5) > 0;
      sHi.visible = mood; sLo.visible = !mood;
      mr.parts.armR.rotation.x = -1.4 + Math.sin(t * 5) * .4;
      K.idle(calm, t);
      K.dolly(cam, k, [2.8, 1.7, 3.6], [1.9, 1.6, 2.8], [0, 1.3, -1.8]);
    };
  }
  else if (type === 'balanceScale') {
    scene = new T.Scene(); scene.background = K.skyGradient('#10172b', '#223154');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: .9, pos: [4, 10, 6], range: 12 });
    scene.add(K.cyl(.14, .22, 2.6, 0x8a95ab, 0, 1.3, 0, 12));
    const beam = K.box(5.6, .12, .18, 0xe8c56a, 0, 2.6, 0); beam.rotation.z = .18; scene.add(beam);
    scene.add(K.box(1.4, 1.1, 1.4, 0x6fb8ff, -2.2, 1.6, 0), K.box(.9, .7, .9, 0xffe08a, 2.2, 2.2, 0));
    const l1 = pill('VALUE: $1.00', .85, BLUE); l1.position.set(-2.2, 2.9, 0);
    const l2 = pill('PRICE: $0.50', .85, GOLD); l2.position.set(2.2, 3.4, 0);
    scene.add(l1, l2);
    onUpdate = (t, k) => { l1.pop(K.pop(t, .2)); l2.pop(K.pop(t, .5)); K.dolly(cam, k, [0, 2.3, 9.8], [.4, 2.1, 8.8], [0, 1.8, 0]); };
  }
  else if (type === 'geicoTrain') {
    scene = K.outdoor({ skyTop: '#7ea2c9', skyBottom: '#e9eff6', fog: 0xdbe5f0, grass: 0xdce4ed, fogNear: 20, fogFar: 90 });
    scene.add(K.box(6.5, 4.5, 4.5, 0x7c8696, 0, 2.25, -4));
    scene.add(K.box(1.4, 1.0, .1, 0xffe08a, 1.5, 3.2, -1.7, { emissive: 0xffd27a, emissiveIntensity: 1.8 }));
    const sg = K.sign('GEICO', 2.4, .6, { bg: '#1e3a6e', color: '#ffffff' }); sg.position.set(0, 4.0, -1.7); scene.add(sg);
    const p = suit(); p.position.set(-.6, 0, 2.5); p.rotation.y = PI; scene.add(p);
    const lb = param.label ? pill(param.label, .9, GOLD) : null;
    if (lb) { lb.position.set(-.6, 2.6, 2.5); scene.add(lb); }
    onUpdate = (t, k) => { K.idle(p, t); if (lb) lb.pop(K.pop(t, .3)); K.dolly(cam, k, [2.2, 1.8, 9.6], [1.0, 2.1, 7.6], [0, 2.0, -2]); };
  }
  else if (type === 'textileMill') {
    scene = K.outdoor({ mood: 'dust', fogNear: 18, fogFar: 80 });
    scene.add(K.box(8, 3.6, 5, 0x8a4b3c, 0, 1.8, -3));
    scene.add(K.cyl(.35, .45, 3.2, 0x4a352c, -2.5, 5.0, -3.5, 10), K.cyl(.35, .45, 3.2, 0x4a352c, 2.5, 5.0, -3.5, 10));
    const sg = K.sign('BERKSHIRE TEXTILES', 4.8, .75, { bg: '#f3ead8', color: '#2b2420', font: '800 42px Inter, Arial, sans-serif' }); sg.position.set(0, 2.9, -.46); scene.add(sg);
    const puff = K.ball(.5, 0x6a645e, -2.5, 7.0, -3.5, 0); scene.add(puff);
    const lb = param.label ? pill(param.label, .95, CORAL) : null;
    if (lb) { lb.position.set(0, 4.6, -1.5); scene.add(lb); }
    onUpdate = (t, k) => { puff.position.y = 7 + (t % 2) * 1.4; puff.scale.setScalar(.8 + (t % 2) * .7); if (lb) lb.pop(K.pop(t, .3)); K.dolly(cam, k, [3.2, 2.6, 13.6], [1.8, 2.4, 11.8], [0, 2.2, -2.5]); };
  }
  else if (type === 'cigarVsCastle') {
    scene = new T.Scene(); scene.background = K.skyGradient('#121a2f', '#26395e');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x99b3ff, ground: 0x1b2438, hemiI: .9, pos: [5, 11, 7], range: 14 });
    scene.add(K.box(12, .25, 12, 0x4d7a5a, 0, -.12, 0));
    scene.add(K.box(6.6, .18, 6.6, 0x2f86c4, 0, .06, 0, { emissive: 0x1e5c96, emissiveIntensity: .35 }));
    scene.add(K.box(3.4, 2.4, 3.4, 0xd8cdb8, 0, 1.2, 0));
    [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]].forEach(([x, z]) => scene.add(K.cyl(.45, .5, 3.2, 0xc7baa2, x, 1.6, z, 8)));
    const lb = pill('ECONOMIC MOAT', 1.0, BLUE); lb.position.set(0, 3.9, 0); scene.add(lb);
    onUpdate = (t, k) => { lb.pop(K.pop(t, .3)); K.dolly(cam, k, [4.2, 4.4, 10.6], [2.8, 3.9, 9.2], [0, 1.4, 0]); };
  }
  else if (type === 'seesCashBox') {
    scene = K.indoor({ wall: 0xf0e4d0, floor: 0x9a6b43 });
    const tb = K.table({ w: 2.8, d: 1.4, h: .85 }); scene.add(tb);
    scene.add(K.box(1.1, .35, .75, 0xf5efe6, -.6, tb.top + .18, 0), K.box(1.12, .08, .77, 0x222222, -.6, tb.top + .36, 0));
    const coins = [];
    for (let c = 0; c < 6; c++) { const cn = K.coin(.16); cn.position.set(.75, tb.top + .04 + c * .05, 0); scene.add(cn); coins.push(cn); }
    const lb = pill('$25M → $1B+ PROFIT', .9, GOLD); lb.position.set(0, 1.85, 0); scene.add(lb);
    onUpdate = (t, k) => { coins.forEach((cn, idx) => cn.visible = t > idx * .28); lb.pop(K.pop(t, .4)); K.dolly(cam, k, [2.1, 1.95, 4.5], [1.3, 1.75, 3.6], [0, 1.15, 0]); };
  }
  else if (type === 'cocaColaGlobe') {
    scene = K.space({ seed: 55 });
    const earth = K.planet({ radius: 1.9, cracks: 0, seed: 21 }); scene.add(earth);
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * PI * 2;
      scene.add(K.cyl(.12, .14, .42, 0xd9382e, Math.cos(a) * 2.6, Math.sin(a) * .5, Math.sin(a) * 2.6, 10));
    }
    onUpdate = (t, k) => { earth.rotation.y = t * .25; K.dolly(cam, k, [0, 1.8, 9.2], [.5, 1.4, 8.0], [0, 0, 0]); };
  }
  else if (type === 'floatReservoir') {
    scene = new T.Scene(); scene.background = K.skyGradient('#0c1428', '#1c2b4f');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: .9, pos: [5, 11, 7], range: 14 });
    scene.add(K.box(3.4, 2.6, 2.6, 0x264470, 0, 1.3, 0, { transparent: true, opacity: .45 }));
    const liquid = K.box(3.2, 2.0, 2.4, 0xe8c56a, 0, 1.0, 0, { emissive: 0x997015, emissiveIntensity: .35 }); scene.add(liquid);
    const pIn = K.cyl(.25, .25, 2.4, 0x6fb8ff, -3.2, 2.4, 0, 10); pIn.rotation.z = PI / 2; scene.add(pIn);
    const pOut = K.cyl(.18, .18, 2.2, 0xff7a66, 3.1, .6, 0, 10); pOut.rotation.z = PI / 2; scene.add(pOut);
    const lIn = pill('PREMIUMS IN', .82, BLUE); lIn.position.set(-3.2, 3.15, 0);
    const lPool = pill('FLOAT ($19M → $170B+)', .9, GOLD); lPool.position.set(0, 3.15, 0);
    const lOut = pill('CLAIMS LATER', .82, CORAL); lOut.position.set(3.2, 1.45, 0);
    scene.add(lIn, lPool, lOut);
    onUpdate = (t, k) => {
      liquid.scale.y = .75 + .25 * Math.sin(t * 1.4);
      lIn.pop(K.pop(t, .2)); lPool.pop(K.pop(t, .4)); lOut.pop(K.pop(t, .6));
      K.dolly(cam, k, [0, 2.4, 11.4], [.5, 2.1, 10.2], [0, 1.5, 0]);
    };
  }
  else if (type === 'omahaArena') {
    scene = new T.Scene(); scene.background = K.skyGradient('#141c32', '#263458');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x99b3ff, ground: 0x1a2238, hemiI: 1.0, pos: [0, 12, 8], range: 16 });
    scene.add(K.box(6, .4, 3.5, 0x2c3b5c, 0, .2, -3.5));
    const p1 = suit(); p1.position.set(-.8, .4, -3.5);
    const p2 = suit({ shirt: 0x45526e }); p2.position.set(.8, .4, -3.5);
    scene.add(p1, p2);
    if (!param.tribute) {
      const cr = K.crowd(12, { seed: 21, spread: 1.05 }); cr.position.set(-2.2, 0, 1.2); cr.rotation.y = PI; scene.add(cr);
    }
    onUpdate = (t, k) => { K.idle(p1, t); K.idle(p2, t + 1); K.dolly(cam, k, [0, 2.6, 8.8], [.8, 2.2, 7.2], [0, 1.2, -2.5]); };
  }
  else if (type === 'furnitureHandshake') {
    scene = K.indoor({ wall: 0xefe3ce, floor: 0x9e7147 });
    const sf = K.sofa(0x4d5f7a); sf.position.set(-2.8, 0, -2.5); scene.add(sf);
    const tb = K.table({ w: 2.0, d: 1.1, h: .8 }); tb.position.set(0, 0, -.5); scene.add(tb);
    scene.add(K.box(.5, .02, .65, 0xffffff, 0, tb.top + .02, -.5));
    const wb = suit(); wb.position.set(-.9, 0, -.5); wb.rotation.y = PI / 2;
    const mb = K.person({ shirt: 0x7a5fb0, longHair: true, hair: 0xc2bcb2 }); mb.position.set(.9, 0, -.5); mb.rotation.y = -PI / 2;
    wb.parts.armR.rotation.x = -1.1; mb.parts.armR.rotation.x = -1.1;
    scene.add(wb, mb);
    const lb = pill('$60M · 1-PAGE CONTRACT', .8, GOLD); lb.position.set(0, 2.05, -.5); scene.add(lb);
    onUpdate = (t, k) => { lb.pop(K.pop(t, .4)); K.dolly(cam, k, [0, 1.85, 5.2], [.7, 1.7, 4.4], [0, 1.15, -.5]); };
  }
  else if (type === 'salomonHearing') {
    scene = K.outdoor({ skyTop: '#3e4e6e', skyBottom: '#cfc6b8', fog: 0xc4bcb0, grass: 0x5c665a, fogNear: 20, fogFar: 90, range: 30 });
    scene.add(K.box(16, 5, 5, 0xd2cbbb, 0, 2.5, -6));
    for (let c = -5; c <= 5; c += 2) scene.add(K.cyl(.32, .36, 4.6, 0xe5dfd0, c, 2.3, -3.2, 10));
    const p = suit(); p.position.set(0, 0, .5); p.rotation.y = PI; scene.add(p);
    const lb = pill('REPUTATION ABOVE ALL', .95, CORAL); lb.position.set(0, 2.9, .5); scene.add(lb);
    onUpdate = (t, k) => { K.idle(p, t); lb.pop(K.pop(t, .3)); K.dolly(cam, k, [2.2, 1.9, 8.4], [.8, 1.8, 6.8], [0, 1.8, -2]); };
  }
  else if (type === 'indexBetChart') {
    scene = new T.Scene(); scene.background = K.skyGradient('#0e1426', '#1c2947');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: .9, pos: [5, 11, 7], range: 14 });
    const g1 = new T.BoxGeometry(1.4, 1, 1.4); g1.translate(0, .5, 0);
    const g2 = new T.BoxGeometry(1.4, 1, 1.4); g2.translate(0, .5, 0);
    const bSp = K.mesh(g1, K.mat(0xe8c56a, { emissive: 0x5a4210, emissiveIntensity: .3 }), -3.0, 0, 0);
    const bHf = K.mesh(g2, K.mat(0xff7a66), 3.0, 0, 0);
    scene.add(bSp, bHf);
    const l1 = pill('S&P 500 (~8.5%/YR)', .82, GOLD); l1.position.set(-3.0, 4.5, 0);
    const l2 = pill('HEDGE FUNDS (~2.2%/YR)', .82, CORAL); l2.position.set(3.2, 1.45, 0);
    scene.add(l1, l2);
    onUpdate = (t, k) => {
      const p = K.ramp(t, .2, 1.8);
      bSp.scale.y = Math.max(.05, 3.8 * p); bHf.scale.y = Math.max(.05, 1.15 * p);
      l1.pop(K.pop(t, .4)); l2.pop(K.pop(t, .6));
      K.dolly(cam, k, [0, 2.5, 12.6], [.4, 2.3, 11.4], [0, 1.9, 0]);
    };
  }
  else if (type === 'dotComBubble') {
    scene = new T.Scene(); scene.background = K.skyGradient('#141c34', '#2b3962');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x99b3ff, ground: 0x1a2238, hemiI: .9, pos: [4, 10, 8], range: 14 });
    scene.add(K.box(2.2, 3.8, 2.2, 0x3b4d6e, -2.5, 1.9, 0));
    const lBrk = pill('BERKSHIRE: SOLID', .85, GOLD); lBrk.position.set(-2.5, 4.5, 0); scene.add(lBrk);
    const bub = new T.Mesh(new T.SphereGeometry(2.1, 24, 18), new T.MeshStandardMaterial({ color: 0xff7a66, transparent: true, opacity: .55, emissive: 0xff4a36, emissiveIntensity: .4 }));
    bub.position.set(2.2, 2.2, 0); scene.add(bub);
    const lPop = pill(param.pop ? 'DOT-COM CRASH (2000)' : 'SPECULATIVE BUBBLE', .88, CORAL); lPop.position.set(2.2, 4.5, 0); scene.add(lPop);
    onUpdate = (t, k) => {
      const sc = param.pop ? Math.max(.01, 1 - K.ramp(t, .5, .8)) : (1 + .18 * Math.sin(t * 2));
      bub.scale.setScalar(sc);
      lBrk.pop(K.pop(t, .2)); lPop.pop(K.pop(t, .4));
      K.dolly(cam, k, [0, 2.4, 12.2], [.3, 2.2, 11.0], [0, 2.1, 0]);
    };
  }
  else if (type === 'crisisBridge2008') {
    scene = K.outdoor({ mood: 'dusk', skyTop: '#121522', skyBottom: '#4a2424', fog: 0x26181e, grass: 0x262933, fogNear: 18, fogFar: 80, range: 30 });
    [-3.5, 0, 3.5].forEach((x, idx) => {
      scene.add(K.box(2.0, 5.5 + idx * .8, 2.0, 0x353c4c, x, 2.8, -3));
      scene.add(K.box(2.1, .28, 2.1, 0xff7a66, x, 4.2, -3, { emissive: 0xff5a4a, emissiveIntensity: 1.5 }));
    });
    const bridge = K.box(9.5, .25, 1.2, 0xe8c56a, 0, 1.2, -.5, { emissive: 0xe8c56a, emissiveIntensity: .8 }); scene.add(bridge);
    const lb = pill('OMAHA CASH BRIDGE ($13B+)', .95, GOLD); lb.position.set(0, 5.5, -3); scene.add(lb);
    onUpdate = (t, k) => { bridge.scale.x = Math.max(.02, K.ramp(t, .3, 1.4)); lb.pop(K.pop(t, .5)); K.dolly(cam, k, [0, 3.2, 14.5], [.6, 2.9, 12.8], [0, 2.5, -2]); };
  }
  else if (type === 'bnsfTrain') {
    scene = K.outdoor({ sunPos: [10, 14, 8], fogNear: 24, fogFar: 100, range: 35 });
    scene.add(K.box(200, .1, 2.2, 0x4a433d, 0, .05, 0));
    const train = new T.Group();
    train.add(K.box(4.2, 1.7, 1.8, 0xd96b27, 0, 1.2, 0), K.box(1.1, .8, 1.82, 0xf3ead8, 1.4, 1.6, 0));
    for (let c = 1; c <= 4; c++) train.add(K.box(4.0, 1.5, 1.7, c % 2 ? 0x3f5f7a : 0x7a4a26, -c * 4.6, 1.1, 0));
    for (let w = -18; w <= 1.5; w += 2.2) { const wh = K.cyl(.32, .32, 1.9, 0x1b1e24, w, .32, 0, 10); wh.rotation.x = PI / 2; train.add(wh); }
    scene.add(train);
    const lb = pill('BNSF RAILWAY', .95, GOLD); lb.position.set(0, 3.2, 0); scene.add(lb);
    onUpdate = (t, k) => { train.position.x = K.lerp(-5, 7, k); lb.position.x = train.position.x - 1.5; lb.pop(K.pop(t, .3)); K.dolly(cam, k, [2, 2.6, 12.6], [4, 2.3, 11.2], [train.position.x - 3, 1.4, 0]); };
  }
  else if (type === 'appleEcosystem') {
    scene = K.space({ seed: 88 });
    const phone = K.box(2.0, 3.8, .22, 0x252b3b, 0, -.15, 0);
    const screen = K.box(1.8, 3.4, .05, 0x6fb8ff, 0, -.15, .12, { emissive: 0x4ca6ff, emissiveIntensity: 1.2 });
    scene.add(phone, screen);
    const nodes = [];
    for (let j = 0; j < 6; j++) { const nd = K.ball(.2, 0xe8c56a, 0, 0, 0, 1, { emissive: 0xb88a28, emissiveIntensity: .6 }); scene.add(nd); nodes.push(nd); }
    const lb = pill('$31B → $170B+ ECOSYSTEM', .88, GOLD); lb.position.set(0, 2.25, 0); scene.add(lb);
    onUpdate = (t, k) => {
      phone.rotation.y = Math.sin(t * .7) * .25; screen.rotation.y = phone.rotation.y;
      nodes.forEach((nd, j) => { const a = t * .9 + j * PI / 3; nd.position.set(Math.cos(a) * 2.5, Math.sin(a * 1.3) * 1.4, Math.sin(a) * .9); });
      lb.pop(K.pop(t, .4)); K.dolly(cam, k, [0, .4, 9.6], [.3, .2, 8.6], [0, .2, 0]);
    };
  }
  else if (type === 'trillionSummit') {
    scene = new T.Scene(); scene.background = K.skyGradient('#10172b', '#2b3d68');
    K.lights(scene, { sun: 0xffe4a8, sunI: 2.5, sky: 0x99b3ff, ground: 0x1a2238, hemiI: 1.0, pos: [6, 12, 8], range: 16 });
    scene.add(K.box(2.8, 5.8, 2.8, 0xe8c56a, 0, 2.9, 0, { emissive: 0x705515, emissiveIntensity: .35 }));
    const lb = pill('$1 TRILLION MILESTONE', .98, GOLD); lb.position.set(0, 6.4, 0); scene.add(lb);
    onUpdate = (t, k) => { lb.pop(K.pop(t, .3)); K.dolly(cam, k, [3.2, 4.2, 14.5], [1.8, 4.4, 12.6], [0, 3.0, 0]); };
  }
  else if (type === 'givingGlobe') {
    scene = K.space({ seed: 99 });
    const earth = K.planet({ radius: 1.9, cracks: 0, seed: 21 }); scene.add(earth);
    const ring = new T.Mesh(new T.RingGeometry(2.4, 2.5, 72), new T.MeshBasicMaterial({ color: 0xe8c56a, transparent: true, opacity: .7, side: T.DoubleSide }));
    ring.rotation.x = PI / 2 - .35; scene.add(ring);
    const lb = pill('99% TO CHARITY · $72B+', .9, GOLD); lb.position.set(0, 2.45, 0); scene.add(lb);
    onUpdate = (t, k) => { earth.rotation.y = t * .25; lb.pop(K.pop(t, .3)); K.dolly(cam, k, [0, 1.4, 10.2], [.4, 1.1, 9.2], [0, .15, 0]); };
  }
  else if (type === 'batonPass') {
    scene = K.outdoor({ mood: 'dusk', sunPos: [-8, 10, 6], fogNear: 20, fogFar: 85 });
    scene.add(K.road({ along: 'x', z: 5, width: 5 }), K.house(0, -4));
    const wb = suit(); wb.position.set(-1.1, 0, 1.8); wb.rotation.y = .4;
    const ga = suit({ shirt: 0x2f6fb8, hair: 0x5c554c }); ga.position.set(1.1, 0, 1.8); ga.rotation.y = -.4;
    scene.add(wb, ga);
    const baton = K.cyl(.06, .06, .7, 0xe8c56a, 0, 1.1, 1.8, 8, { emissive: 0xe8c56a, emissiveIntensity: .8 }); baton.rotation.z = PI / 2; scene.add(baton);
    const lb = pill('GREG ABEL · 2026 SUCCESSION', .85, GOLD); lb.position.set(0, 2.4, 1.8); scene.add(lb);
    onUpdate = (t, k) => { K.idle(wb, t); K.idle(ga, t + 1); lb.pop(K.pop(t, .3)); K.dolly(cam, k, [0, 1.8, 8.2], [.7, 1.6, 7.0], [0, 1.2, 1]); };
  }
  else { // pillarHall
    scene = new T.Scene(); scene.background = K.skyGradient('#10172b', '#223154');
    K.lights(scene, { sun: 0xfff0d8, sunI: 2.3, sky: 0x8ea8e6, ground: 0x1a2238, hemiI: 1.0, pos: [5, 11, 7], range: 14 });
    scene.add(K.box(14, .3, 6, 0x1c2640, 0, -.15, 0));
    for (let p = -2; p <= 2; p++) {
      scene.add(K.cyl(.42, .48, 3.8, 0xd8cdb8, p * 2.2, 1.9, 0, 10));
      scene.add(K.box(1.1, .35, 1.1, 0xe8c56a, p * 2.2, 3.95, 0));
    }
    const lb = pill(param.closing ? 'TIME · CHARACTER · COMPOUNDING' : 'FIVE CORE PILLARS', .95, GOLD); lb.position.set(0, 4.9, 0); scene.add(lb);
    onUpdate = (t, k) => { lb.pop(K.pop(t, .2)); K.dolly(cam, k, [0, 2.6, 12.2], [.8, 2.4, 10.6], [0, 2.0, 0]); };
  }

  return { scene, camera: cam, update: onUpdate };
}

S({ leftLabel: "YEAR", value: "2026", rightLabel: "BERKSHIRE", status: "OMAHA, NE", caption: 'On December first, twenty twenty-six, Warren Buffett<br>passed away peacefully at ninety-six years old.', setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true}, 0); } });
S({ leftLabel: "YEAR", value: "2026", rightLabel: "BERKSHIRE", status: "OMAHA, NE", caption: 'For more than six decades, he ran a company<br>out of a quiet office in Omaha, Nebraska.', setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true}, 1); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "BERKSHIRE", status: "WALL STREET vs OMAHA", caption: 'He never built a smartphone, launched a<br>rocket, or wrote a single line of software.', setup() { return buildScene('wallStreet', {}, 2); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "BERKSHIRE", status: "WALL STREET vs OMAHA", caption: 'He did not live in Manhattan, dress in<br>designer suits, or chase Wall Street hype.', setup() { return buildScene('wallStreet', {}, 3); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "BERKSHIRE", status: "WALL STREET vs OMAHA", caption: 'Yet almost every investor, CEO, and economics<br>student on Earth studied his every word.', setup() { return buildScene('wallStreet', {}, 0); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "BERKSHIRE", status: "WALL STREET vs OMAHA", caption: 'And when you step back and look at what he<br>actually built, a simple question emerges.', setup() { return buildScene('wallStreet', {}, 1); } });
S({ leftLabel: "YEAR", value: "2026", rightLabel: "BERKSHIRE", status: "WHY SO IMPORTANT?", caption: 'Why was Warren<br>Buffett so important?', title: "WARREN BUFFETT", setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true}, 2); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'The obvious answer<br>is the money.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 3); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'Between nineteen sixty-five<br>and twenty twenty-four,', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 0); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'Berkshire Hathaway delivered a compounded<br>annual gain of nineteen point nine percent.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 1); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'Over those same sixty years, the S&P 500<br>returned ten point four percent a year.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 2); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'That gap sounds small on a spreadsheet,<br>just nine and a half percentage points.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 3); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'But stretched across six decades of compounding,<br>the math becomes almost unbelievable.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, setup() { return buildScene('compoundingBars', {}, 0); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'One hundred dollars placed in the S&P 500 in nineteen<br>sixty-five grew to about thirty-nine thousand dollars.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, card: "<h4>$100 INVESTED (1965\u20132024)</h4><b>$39k vs $5.5M</b>", setup() { return buildScene('compoundingBars', {}, 1); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'The exact same hundred dollars in Berkshire Hathaway<br>grew to more than five point five million dollars.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, card: "<h4>$100 INVESTED (1965\u20132024)</h4><b>$39k vs $5.5M</b>", setup() { return buildScene('compoundingBars', {}, 2); } });
S({ leftLabel: "1965\u20132024 GAIN", value: "+5,502,284%", rightLabel: "ANNUAL RATE", status: "19.9% / YR", caption: 'That is an overall gain of more than<br>five point five million percent.', sub: "S&P 500: 10.4% / YR", statusColor: GOLD, card: "<h4>$100 INVESTED (1965\u20132024)</h4><b>$39k vs $5.5M</b>", setup() { return buildScene('compoundingBars', {}, 3); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'Yet reducing Warren Buffett to a stock<br>chart misses the real reason he mattered.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 0}, 0); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'Buffett changed the architecture of<br>modern capitalism from the inside out.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 1}, 1); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'He proved that patience beats speed in<br>a world obsessed with quarterly noise.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 2}, 2); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'He showed that honesty and integrity could<br>outperform sharp-elbowed financial engineering.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 3}, 3); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'He built a new kind of corporate structure that<br>turned insurance cash into permanent ownership.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 4}, 0); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'He educated millions of ordinary savers through<br>plain-English letters instead of Wall Street jargon.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 5}, 1); } });
S({ leftLabel: "YEAR", value: "1965\u20132026", rightLabel: "CORE PILLARS", status: "ARCHITECT", caption: 'And in the end, he committed more than ninety-nine<br>percent of his fortune back to humanity.', statusColor: GOLD, setup() { return buildScene('pillarHall', {"step": 6}, 2); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "BERKSHIRE", status: "GREAT DEPRESSION", caption: 'To understand how one quiet<br>Midwesterner reshaped global finance,', statusColor: CORAL, setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 3); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "BERKSHIRE", status: "GREAT DEPRESSION", caption: 'we have to start in the middle<br>of the Great Depression.', statusColor: CORAL, setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 0); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "AGE", status: "AGE 0\u20136", caption: 'Warren Edward Buffett was born on August<br>thirtieth, nineteen thirty, in Omaha, Nebraska.', setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 1); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "AGE", status: "AGE 0\u20136", caption: 'His father, Howard Buffett, was a stockbroker<br>and later a four-term United States Congressman.', setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 2); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "AGE", status: "AGE 0\u20136", caption: 'Warren grew up watching ticker tape numbers and listening<br>to dinner table debates about markets and thrift.', setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 3); } });
S({ leftLabel: "YEAR", value: "1930", rightLabel: "AGE", status: "AGE 0\u20136", caption: 'While other kids collected baseball cards, young Warren<br>collected numbers, probabilities, and business ideas.', setup() { return buildScene('omahaStreet', {"mood": "dust", "boy": true}, 0); } });
S({ leftLabel: "YEAR", value: "1937", rightLabel: "AGE", status: "AGE 7", caption: 'At seven years old, he checked out a library book<br>called One Thousand Ways to Make a Thousand Dollars.', sub: "1,000 WAYS BOOK", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true, "label": ""}, 1); } });
S({ leftLabel: "YEAR", value: "1937", rightLabel: "AGE", status: "AGE 7", caption: 'That single book planted a lifelong fascination<br>with one mathematical superpower: compounding.', sub: "1,000 WAYS BOOK", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true, "label": "COMPOUNDING"}, 2); } });
S({ leftLabel: "YEAR", value: "1937", rightLabel: "AGE", status: "AGE 7", caption: 'He quickly realized that small sums earned early<br>could snowball into mountains over decades.', sub: "1,000 WAYS BOOK", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true, "label": ""}, 3); } });
S({ leftLabel: "YEAR", value: "1937", rightLabel: "AGE", status: "AGE 7", caption: 'So he started testing business<br>models on the streets of Omaha.', sub: "1,000 WAYS BOOK", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true, "label": ""}, 0); } });
S({ leftLabel: "YEAR", value: "1938", rightLabel: "AGE", status: "AGE 8", caption: 'He bought six-packs of Coca-Cola from his grandfather\'s grocery<br>store for twenty-five cents and sold each bottle for a nickel.', sub: "EARLY HUSTLE", setup() { return buildScene('omahaStreet', {"boy": true, "soda": true, "label": "25\u00a2 \u2192 30\u00a2 (20% MARGIN)"}, 1); } });
S({ leftLabel: "YEAR", value: "1938", rightLabel: "AGE", status: "AGE 8", caption: 'That gave him a twenty percent profit margin<br>before he even finished elementary school.', sub: "EARLY HUSTLE", setup() { return buildScene('omahaStreet', {"boy": true, "soda": true, "label": ""}, 2); } });
S({ leftLabel: "YEAR", value: "1938", rightLabel: "AGE", status: "AGE 8", caption: 'He collected lost golf balls on public courses,<br>washed them, and resold them to players.', sub: "EARLY HUSTLE", setup() { return buildScene('omahaStreet', {"boy": true, "soda": true, "label": ""}, 3); } });
S({ leftLabel: "YEAR", value: "1943", rightLabel: "AGE", status: "PAPER ROUTE", caption: 'He woke up before dawn to deliver hundreds of Washington<br>Post newspapers while his family lived in D.C.', sub: "WASHINGTON POST", setup() { return buildScene('newspaperRoute', {}, 0); } });
S({ leftLabel: "YEAR", value: "1946", rightLabel: "AGE", status: "AGE 15", caption: 'He partnered with a friend to buy broken<br>pinball machines for twenty-five dollars,', sub: "$50 / WEEK CASH FLOW", statusColor: GOLD, setup() { return buildScene('pinballShop', {}, 1); } });
S({ leftLabel: "YEAR", value: "1946", rightLabel: "AGE", status: "AGE 15", caption: 'fix them, and place<br>them in barbershops.', sub: "$50 / WEEK CASH FLOW", statusColor: GOLD, setup() { return buildScene('pinballShop', {}, 2); } });
S({ leftLabel: "YEAR", value: "1946", rightLabel: "AGE", status: "AGE 15", caption: 'Within months, those barbershop machines were<br>paying fifty dollars a week in pure cash flow.', sub: "$50 / WEEK CASH FLOW", statusColor: GOLD, setup() { return buildScene('pinballShop', {}, 3); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "AGE 11 \u00b7 $38.25", caption: 'At eleven years old, in nineteen forty-two,<br>Warren made his first leap into the stock market.', sub: "FIRST STOCK", setup() { return buildScene('tickerChart', {"mode": "cities"}, 0); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "AGE 11 \u00b7 $38.25", caption: 'He pooled his savings with his sister Doris and bought three preferred<br>shares of Cities Service at thirty-eight dollars and twenty-five cents each.', sub: "FIRST STOCK", setup() { return buildScene('tickerChart', {"mode": "cities"}, 1); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "DROPPED TO $27", caption: 'Almost immediately, the stock<br>dropped to twenty-seven dollars.', sub: "FIRST STOCK", statusColor: CORAL, setup() { return buildScene('tickerChart', {"mode": "cities"}, 2); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "AGE 11 \u00b7 $38.25", caption: 'Every morning on the walk to school, Doris<br>reminded him that her savings were shrinking.', sub: "FIRST STOCK", setup() { return buildScene('tickerChart', {"mode": "cities"}, 3); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "SOLD AT $40", caption: 'When the share price finally crawled back to forty<br>dollars, Warren panicked with relief and sold.', sub: "FIRST STOCK", setup() { return buildScene('tickerChart', {"mode": "cities"}, 0); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "HIT $502!", caption: 'Warren watched the stock eventually bounce back and climb far<br>beyond that price, hitting five hundred and two dollars a share.', sub: "FIRST STOCK", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "cities", "label": "PATIENCE!"}, 1); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "HOLD GREAT ASSETS", caption: 'It was a painful lesson in two of the most important concepts<br>he\'d ever need: patience, and ignoring short-term volatility.', sub: "FIRST STOCK", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "cities"}, 2); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "HIT $502!", caption: 'Weeks later, Cities Service preferred stock<br>soared past two hundred dollars a share.', sub: "FIRST STOCK", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "cities", "label": "PATIENCE!"}, 3); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "HOLD GREAT ASSETS", caption: 'That painful five-dollar profit taught the eleven-year-old<br>a lesson he never forgot for the next eighty-four years.', sub: "FIRST STOCK", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "cities"}, 0); } });
S({ leftLabel: "YEAR", value: "1942", rightLabel: "CITIES SERVICE", status: "HOLD GREAT ASSETS", caption: 'Never fixate on the price you paid yesterday,<br>and never sell a great asset out of impatience.', sub: "FIRST STOCK", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "cities"}, 1); } });
S({ leftLabel: "YEAR", value: "1947\u20131950", rightLabel: "EDUCATION", status: "NEBRASKA \u00b7 AGE 19", caption: 'By the time he<br>graduated high school,', setup() { return buildScene('omahaStreet', {"boy": true}, 2); } });
S({ leftLabel: "YEAR", value: "1947\u20131950", rightLabel: "EDUCATION", status: "NEBRASKA \u00b7 AGE 19", caption: 'Buffett had saved thousands of dollars<br>from paper routes and pinball machines.', setup() { return buildScene('omahaStreet', {"boy": true}, 3); } });
S({ leftLabel: "YEAR", value: "1947\u20131950", rightLabel: "EDUCATION", status: "NEBRASKA \u00b7 AGE 19", caption: 'He attended Wharton<br>for two years,', setup() { return buildScene('omahaStreet', {"boy": true}, 0); } });
S({ leftLabel: "YEAR", value: "1947\u20131950", rightLabel: "EDUCATION", status: "NEBRASKA \u00b7 AGE 19", caption: 'then transferred home to graduate from<br>the University of Nebraska at nineteen.', setup() { return buildScene('omahaStreet', {"boy": true}, 1); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "HARVARD: REJECTED", caption: 'Next, he applied to Harvard Business School,<br>confident his track record would carry him in.', statusColor: CORAL, setup() { return buildScene('campusGate', {"rejected": true}, 2); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "HARVARD: REJECTED", caption: 'Harvard interviewed him for ten<br>minutes and rejected him on the spot.', statusColor: CORAL, setup() { return buildScene('campusGate', {"rejected": true}, 3); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "HARVARD: REJECTED", caption: 'Looking back decades later, Buffett called<br>that rejection the luckiest break of his life.', statusColor: CORAL, setup() { return buildScene('campusGate', {"rejected": true}, 0); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'Because without Harvard, he noticed that two professors<br>he admired taught at Columbia Business School.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 1); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'One of them was Benjamin Graham, the author of<br>Security Analysis and The Intelligent Investor.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 2); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'Buffett wrote to Columbia immediately, enrolled in<br>nineteen fifty, and walked into Graham\'s classroom.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 3); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'Before Benjamin Graham, stock investing looked mostly<br>like gambling, rumor-chasing, and chart reading.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 0); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'Graham gave investing a rigorous<br>intellectual foundation.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 1); } });
S({ leftLabel: "YEAR", value: "1950", rightLabel: "EDUCATION", status: "BENJAMIN GRAHAM", caption: 'He taught Buffett three ideas that became<br>the bedrock of modern value investing.', sub: "THE INTELLIGENT INVESTOR", statusColor: GOLD, setup() { return buildScene('studyRoom', {"book": true}, 2); } });
S({ leftLabel: "YEAR", value: "VALUE", rightLabel: "EDUCATION", status: "REAL BUSINESS", caption: 'First, a stock is not a<br>squiggly line on a screen—', sub: "NOT A SQUIGGLY LINE", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "REAL BUSINESS"}, 3); } });
S({ leftLabel: "YEAR", value: "VALUE", rightLabel: "EDUCATION", status: "REAL BUSINESS", caption: 'it is a fractional ownership<br>piece of a real business.', sub: "NOT A SQUIGGLY LINE", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "REAL BUSINESS"}, 0); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'Second, the market behaves like an emotional<br>business partner Graham named Mister Market.', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 1); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'Every single day, Mister Market knocks on your<br>door and offers to buy your share or sell you his.', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 2); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'On euphoric days, he names<br>an absurdly high price.', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 3); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'On terrified days, he offers to dump<br>his shares for pennies on the dollar.', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 0); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'You are never forced to<br>trade with Mister Market;', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 1); } });
S({ leftLabel: "YEAR", value: "MISTER MARKET", rightLabel: "DAILY MOODS", status: "MANIC vs FEARFUL", caption: 'you are only there to take<br>advantage of his mood swings.', statusColor: GOLD, setup() { return buildScene('mrMarketDoor', {}, 2); } });
S({ leftLabel: "YEAR", value: "MARGIN OF SAFETY", rightLabel: "RULE", status: "50\u00a2 ON $1", caption: 'Third, always demand a margin of safety—never<br>pay one dollar for something worth one dollar.', statusColor: GOLD, setup() { return buildScene('balanceScale', {}, 3); } });
S({ leftLabel: "YEAR", value: "MARGIN OF SAFETY", rightLabel: "RULE", status: "50\u00a2 ON $1", caption: 'Pay fifty cents, or sixty cents, so<br>even if your math is slightly wrong,', statusColor: GOLD, setup() { return buildScene('balanceScale', {}, 0); } });
S({ leftLabel: "YEAR", value: "MARGIN OF SAFETY", rightLabel: "RULE", status: "50\u00a2 ON $1", caption: 'you still protect your capital.', statusColor: GOLD, setup() { return buildScene('balanceScale', {}, 1); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'While studying under Graham, Buffett discovered that his professor<br>sat on the board of a little-known insurer called GEICO.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 2); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'On a freezing Saturday in January nineteen fifty-one,<br>twenty-year-old Warren boarded a train to Washington, D.C.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 3); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'When he reached GEICO\'s headquarters,<br>the building was locked for the weekend.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 0); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'Buffett pounded on the door until<br>a janitor finally let him inside.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 1); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'The janitor told him only one man was working on the<br>sixth floor: an executive named Lorimer Davidson.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 2); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'Davidson agreed to talk<br>for a few minutes—', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 3); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'and ended up spending four hours<br>teaching Buffett how insurance worked.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 0); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'Most car insurers sold policies through<br>expensive local agents who took fat commissions.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 1); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'GEICO sold directly by mail to careful government<br>employees, slashing costs and generating steady cash.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 2); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'Buffett walked out onto the snowy street<br>convinced he had found a gold mine.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ""}, 3); } });
S({ leftLabel: "YEAR", value: "JAN 1951", rightLabel: "GEICO", status: "AGE 20", caption: 'He put more than half of his entire net worth<br>into GEICO stock right after that train ride.', sub: "LORIMER DAVIDSON", statusColor: GOLD, setup() { return buildScene('geicoTrain', {"label": ">50% NET WORTH"}, 0); } });
S({ leftLabel: "YEAR", value: "1954\u20131956", rightLabel: "EDUCATION", status: "NYC \u2192 OMAHA", caption: 'Years later, after working as an analyst at<br>Graham\'s firm in New York, Buffett faced a choice.', setup() { return buildScene('wallStreet', {}, 1); } });
S({ leftLabel: "YEAR", value: "1954\u20131956", rightLabel: "EDUCATION", status: "NYC \u2192 OMAHA", caption: 'Stay in Manhattan<br>chasing ticker prices,', setup() { return buildScene('wallStreet', {}, 2); } });
S({ leftLabel: "YEAR", value: "1954\u20131956", rightLabel: "EDUCATION", status: "NYC \u2192 OMAHA", caption: 'or return home to Omaha where he could<br>think clearly without crowd noise.', setup() { return buildScene('wallStreet', {}, 3); } });
S({ leftLabel: "YEAR", value: "1954\u20131956", rightLabel: "EDUCATION", status: "NYC \u2192 OMAHA", caption: 'In nineteen fifty-six, at twenty-five<br>years old, he moved back to Nebraska.', setup() { return buildScene('wallStreet', {}, 0); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'Back in Omaha, Warren launched Buffett Partnership<br>Limited out of a sunroom in his house.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 1); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'Seven family members and close friends pooled together<br>one hundred five thousand one hundred dollars.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 2); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'Buffett himself put in just one hundred<br>dollars as the general partner.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 3); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'His promise to investors was<br>radical for nineteen fifty-six.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 0); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'He charged zero fixed<br>management fee.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 1); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'Instead, he took a share of profits only after<br>beating a six percent annual hurdle for his partners.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 2); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'If they lost money,<br>he took nothing.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 3); } });
S({ leftLabel: "YEAR", value: "1956", rightLabel: "PARTNERSHIP", status: "0% BASE FEE", caption: 'For the next thirteen years, the partnership put<br>up numbers Wall Street could scarcely believe.', sub: "6% ANNUAL HURDLE", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 0); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'Warren did not have a team of fifty<br>analysts or Bloomberg terminals.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 1); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'He sat alone in his study reading stacks of annual<br>reports, railroad manuals, and Moody\'s binders.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 2); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'Whenever he found a company selling for less than the<br>cash sitting in its own bank account, he bought it.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 3); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'Between nineteen fifty-six<br>and nineteen sixty-nine,', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 0); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'the Buffett Partnership compounded at<br>nearly thirty percent a year before fees.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 1); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'Not once in those thirteen years<br>did it suffer a single losing year.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 2); } });
S({ leftLabel: "1956\u20131969", value: "~30% / YR", rightLabel: "LOSS YEARS", status: "ZERO", caption: 'Yet right in the middle of that streak, Buffett made what<br>he later called a two-hundred-billion-dollar mistake.', sub: "BEFORE FEES", statusColor: GOLD, setup() { return buildScene('compoundingBars', {"partnership": true}, 3); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'In nineteen sixty-two, his partnership began buying shares of a<br>struggling New England textile maker called Berkshire Hathaway.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {"label": "$200B MISTAKE"}, 0); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'At around seven dollars and fifty cents a share,<br>the stock traded below its working capital.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 1); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'Berkshire closed old mills, used<br>the freed cash to buy back shares,', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 2); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'and slowly lifted<br>the stock price.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 3); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'In nineteen sixty-four, Berkshire\'s president, Seabury<br>Stanton, asked Buffett what price he would take to sell out.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 0); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'Buffett agreed to eleven dollars and<br>fifty cents per share on a handshake.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 1); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'Weeks later, the formal written tender offer arrived in the<br>mail at eleven dollars and thirty-seven and a half cents.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 2); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "12.5\u00a2 SHAVE", caption: 'Stanton had shaved off an eighth of a<br>dollar—just twelve and a half cents per share.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 3); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'Warren was furious<br>at the broken word.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 0); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'Instead of tendering his shares,', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 1); } });
S({ leftLabel: "YEAR", value: "MAY 1965", rightLabel: "BERKSHIRE", status: "TOOK CONTROL", caption: 'he aggressively bought up enough stock to seize control<br>of Berkshire Hathaway in May nineteen sixty-five.', sub: "TEXTILE MILL", statusColor: GOLD, setup() { return buildScene('textileMill', {}, 2); } });
S({ leftLabel: "YEAR", value: "MAY 1965", rightLabel: "BERKSHIRE", status: "TOOK CONTROL", caption: 'He fired Seabury Stanton and<br>took over a dying textile mill.', sub: "TEXTILE MILL", statusColor: GOLD, setup() { return buildScene('textileMill', {}, 3); } });
S({ leftLabel: "YEAR", value: "1962\u20131965", rightLabel: "BERKSHIRE", status: "$7.50 \u2192 $11.375", caption: 'For twenty years, he poured capital into looms and factories<br>trying to compete against cheaper overseas textiles.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 0); } });
S({ leftLabel: "YEAR", value: "1985", rightLabel: "BERKSHIRE", status: "LOOMS SHUT", caption: 'None of it worked; in nineteen eighty-five,<br>Berkshire finally shut down its last textile looms.', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 1); } });
S({ leftLabel: "YEAR", value: "1985", rightLabel: "BERKSHIRE", status: "LOOMS SHUT", caption: 'Wait—why did a terrible textile mill become one of<br>the most important companies in economic history?', sub: "TEXTILE MILL", statusColor: CORAL, setup() { return buildScene('textileMill', {}, 2); } });
S({ leftLabel: "YEAR", value: "1969", rightLabel: "THE PIVOT", status: "HOLDING SHELL", caption: 'Because in nineteen sixty-nine, when speculative<br>tech stocks pushed valuations to crazy heights,', statusColor: GOLD, setup() { return buildScene('textileMill', {"label": "PERMANENT VEHICLE"}, 3); } });
S({ leftLabel: "YEAR", value: "1969", rightLabel: "THE PIVOT", status: "HOLDING SHELL", caption: 'Buffett shut down his partnership.', statusColor: GOLD, setup() { return buildScene('textileMill', {"label": "PERMANENT VEHICLE"}, 0); } });
S({ leftLabel: "YEAR", value: "1969", rightLabel: "THE PIVOT", status: "HOLDING SHELL", caption: 'Rather than retire, he kept control of Berkshire Hathaway and turned<br>that dying textile shell into a permanent investment vehicle.', statusColor: GOLD, setup() { return buildScene('textileMill', {"label": "PERMANENT VEHICLE"}, 1); } });
S({ leftLabel: "YEAR", value: "1969", rightLabel: "THE PIVOT", status: "HOLDING SHELL", caption: 'That pivot laid the foundation for a<br>completely different kind of company.', statusColor: GOLD, setup() { return buildScene('textileMill', {"label": "PERMANENT VEHICLE"}, 2); } });
S({ leftLabel: "YEAR", value: "1959", rightLabel: "PARTNER", status: "BUFFETT & MUNGER", caption: 'Around that same time, Warren met the second<br>most important mind in his life: Charlie Munger.', statusColor: GOLD, setup() { return buildScene('omahaStreet', {"twoMen": true}, 3); } });
S({ leftLabel: "YEAR", value: "1959", rightLabel: "PARTNER", status: "BUFFETT & MUNGER", caption: 'Munger was also born in<br>Omaha, six years older,', statusColor: GOLD, setup() { return buildScene('omahaStreet', {"twoMen": true}, 0); } });
S({ leftLabel: "YEAR", value: "1959", rightLabel: "PARTNER", status: "BUFFETT & MUNGER", caption: 'and had even worked in Warren\'s<br>grandfather\'s grocery store as a teenager.', statusColor: GOLD, setup() { return buildScene('omahaStreet', {"twoMen": true}, 1); } });
S({ leftLabel: "YEAR", value: "1959", rightLabel: "PARTNER", status: "BUFFETT & MUNGER", caption: 'Yet they did not meet until nineteen<br>fifty-nine at a dinner in Omaha.', statusColor: GOLD, setup() { return buildScene('omahaStreet', {"twoMen": true}, 2); } });
S({ leftLabel: "YEAR", value: "1959", rightLabel: "PARTNER", status: "BUFFETT & MUNGER", caption: 'Within minutes, they realized they finished each other\'s<br>jokes and saw business through the same ruthless clarity.', statusColor: GOLD, setup() { return buildScene('omahaStreet', {"twoMen": true}, 3); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'At first, Buffett followed Graham\'s<br>cigar-butt method strictly.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 0); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'A cigar butt was a<br>mediocre, troubled business', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 1); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'tossed onto the sidewalk with<br>one last free puff left in it.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 2); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'You picked it up for pennies, took that<br>final puff of profit, and threw it away.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 3); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'Munger gently challenged his friend: cigar butts<br>work when you are investing thousands, not billions.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 0); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'If you buy a terrible business cheaply, time<br>works against you while the business erodes.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 1); } });
S({ leftLabel: "YEAR", value: "PHILOSOPHY", rightLabel: "SHIFT", status: "QUALITY > CHEAP", caption: 'If you buy a wonderful business at a fair<br>price, time becomes your best friend.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 2); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'The turning point arrived<br>in nineteen seventy-two.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 3); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'Berkshire Hathaway had a chance to buy a beloved<br>California chocolate maker called See\'s Candies.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 0); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'The asking price was<br>twenty-five million dollars,', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 1); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'even though See\'s owned only about five to<br>eight million dollars in net tangible assets.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 2); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'To Graham-trained Warren, paying three to<br>five times book value felt almost sinful.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 3); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'Munger pushed him to look beyond the<br>balance sheet and see the hidden moat.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 0); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'People did not shop for chocolates by<br>asking for the cheapest box on the shelf.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 1); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'On Valentine\'s Day, nobody handed their partner a box<br>of candy and boasted that they saved two dollars.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 2); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'See\'s had pricing power—every December twenty-sixth, management<br>could nudge prices up slightly, and customers kept coming back.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 3); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'Better yet, making boxed chocolates required almost<br>no heavy factories or constant reinvestment.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 0); } });
S({ leftLabel: "YEAR", value: "1972", rightLabel: "SEE'S CANDIES", status: "$25M \u2192 $1B+", caption: 'Over the following decades, that twenty-five-million-dollar<br>purchase produced well over one billion dollars in pre-tax profits.', sub: "PRICING POWER", statusColor: GOLD, setup() { return buildScene('seesCashBox', {}, 1); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "MARKET CRASH", caption: 'One year later, in nineteen seventy-three, Buffett proved<br>what that philosophy looked like during a market crash.', sub: "BOUGHT AT $80M VAL", statusColor: CORAL, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 2); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "MARKET CRASH", caption: 'The stock market was plunging amid inflation,<br>an oil shock, and the Watergate scandal.', sub: "BOUGHT AT $80M VAL", statusColor: CORAL, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 3); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'The Washington Post Company—owner of the<br>prestigious newspaper and television stations—', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 0); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'was valued by Wall Street at<br>roughly eighty million dollars.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 1); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'Yet Buffett calculated that if you sold the company\'s<br>newspapers and television stations privately,', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 2); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'they were worth four hundred<br>million dollars or more.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 3); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'So while panicked investors<br>dumped their shares,', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 0); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'Buffett quietly invested ten point six<br>million dollars into The Washington Post.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 1); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'He became a close mentor and lifelong<br>friend to publisher Katharine Graham,', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 2); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'helping guide the company\'s<br>strategy for decades.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 3); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'That single ten-million-dollar investment eventually multiplied into more<br>than a billion dollars in value and taught the world a timeless principle.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 0); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'Market crashes do<br>not destroy value;', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 1); } });
S({ leftLabel: "YEAR", value: "1973", rightLabel: "WASHINGTON POST", status: "$10.6M \u2192 $1B+", caption: 'they put extraordinary businesses on sale for anyone<br>brave enough to calculate what they are truly worth.', sub: "BOUGHT AT $80M VAL", statusColor: GOLD, setup() { return buildScene('tickerChart', {"mode": "wapo"}, 2); } });
S({ leftLabel: "YEAR", value: "1988", rightLabel: "COCA-COLA", status: "$1B+ STAKE", caption: 'Buffett later said that without See\'s Candies,<br>Berkshire never would have bought Coca-Cola.', sub: "GLOBAL HABIT", statusColor: GOLD, setup() { return buildScene('cocaColaGlobe', {}, 3); } });
S({ leftLabel: "YEAR", value: "1988", rightLabel: "COCA-COLA", status: "$1B+ STAKE", caption: 'In nineteen eighty-eight,<br>following a global market crash,', sub: "GLOBAL HABIT", statusColor: GOLD, setup() { return buildScene('cocaColaGlobe', {}, 0); } });
S({ leftLabel: "YEAR", value: "1988", rightLabel: "COCA-COLA", status: "$1B+ STAKE", caption: 'Buffett poured more than one billion<br>dollars into Coca-Cola stock.', sub: "GLOBAL HABIT", statusColor: GOLD, setup() { return buildScene('cocaColaGlobe', {}, 1); } });
S({ leftLabel: "YEAR", value: "1988", rightLabel: "COCA-COLA", status: "$1B+ STAKE", caption: 'Wall Street sneered that a boring<br>soda company had no excitement left.', sub: "GLOBAL HABIT", statusColor: GOLD, setup() { return buildScene('cocaColaGlobe', {}, 2); } });
S({ leftLabel: "YEAR", value: "1988", rightLabel: "COCA-COLA", status: "$1B+ STAKE", caption: 'Buffett saw global distribution, tiny production costs,<br>and billions of daily habits locked into human memory.', sub: "GLOBAL HABIT", statusColor: GOLD, setup() { return buildScene('cocaColaGlobe', {}, 3); } });
S({ leftLabel: "YEAR", value: "MOAT", rightLabel: "BUSINESS RULE", status: "ECONOMIC MOAT", caption: 'With Charlie Munger beside him, Buffett introduced a phrase<br>every business school now teaches: the economic moat.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 0); } });
S({ leftLabel: "YEAR", value: "MOAT", rightLabel: "BUSINESS RULE", status: "ECONOMIC MOAT", caption: 'Just as a deep moat protects a<br>medieval castle from invaders,', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 1); } });
S({ leftLabel: "YEAR", value: "MOAT", rightLabel: "BUSINESS RULE", status: "ECONOMIC MOAT", caption: 'a brand, cost advantage, or network<br>protects a business from competitors.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 2); } });
S({ leftLabel: "YEAR", value: "MOAT", rightLabel: "BUSINESS RULE", status: "ECONOMIC MOAT", caption: 'By shifting Wall Street\'s focus from short-term<br>earnings beats to durable moats and capital efficiency,', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 3); } });
S({ leftLabel: "YEAR", value: "MOAT", rightLabel: "BUSINESS RULE", status: "ECONOMIC MOAT", caption: 'Buffett and Munger rewrote how<br>the world evaluates companies.', statusColor: GOLD, setup() { return buildScene('cigarVsCastle', {}, 0); } });
S({ leftLabel: "OTHER FUNDS", value: "PANIC SELLING", rightLabel: "FLAW", status: "REDEMPTIONS", caption: 'Still, great stock picks alone do not explain<br>how Berkshire grew into a trillion-dollar titan.', statusColor: CORAL, setup() { return buildScene('wallStreet', {"crash": true}, 1); } });
S({ leftLabel: "OTHER FUNDS", value: "PANIC SELLING", rightLabel: "FLAW", status: "REDEMPTIONS", caption: 'Every normal hedge fund or mutual<br>fund faces a fatal structural flaw.', statusColor: CORAL, setup() { return buildScene('wallStreet', {"crash": true}, 2); } });
S({ leftLabel: "OTHER FUNDS", value: "PANIC SELLING", rightLabel: "FLAW", status: "REDEMPTIONS", caption: 'When markets crash and bargains appear everywhere,<br>panicked clients demand their cash back.', statusColor: CORAL, setup() { return buildScene('wallStreet', {"crash": true}, 3); } });
S({ leftLabel: "OTHER FUNDS", value: "PANIC SELLING", rightLabel: "FLAW", status: "REDEMPTIONS", caption: 'Forced to sell at the bottom, fund managers miss<br>the best buying opportunities of a lifetime.', statusColor: CORAL, setup() { return buildScene('wallStreet', {"crash": true}, 0); } });
S({ leftLabel: "OTHER FUNDS", value: "PANIC SELLING", rightLabel: "FLAW", status: "REDEMPTIONS", caption: 'Buffett solved that structural trap in nineteen<br>sixty-seven with one brilliant acquisition.', statusColor: CORAL, setup() { return buildScene('wallStreet', {"crash": true}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M", rightLabel: "CAPITAL COST", status: "NATIONAL INDEMNITY", caption: 'He bought National Indemnity, a quirky Omaha<br>insurance company founded by Jack Ringwalt.', sub: "1967", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M", rightLabel: "CAPITAL COST", status: "NATIONAL INDEMNITY", caption: 'To most observers, insurance<br>looked boring and risky—', sub: "1967", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M", rightLabel: "CAPITAL COST", status: "NATIONAL INDEMNITY", caption: 'you collect small checks and pay huge<br>bills after hurricanes or car crashes.', sub: "1967", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M", rightLabel: "CAPITAL COST", status: "NATIONAL INDEMNITY", caption: 'Buffett saw something hidden inside<br>the accounting called float.', sub: "1967", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'Here is how float works.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'When you pay your car insurance premium in<br>January, the insurer holds your cash today.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'If an accident happens in October, or<br>a lawsuit settles three years later,', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'the insurer keeps investing your<br>money until the claim is paid.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'As long as new customers keep<br>paying premiums each year,', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'that pool of money stays<br>permanently inside the business.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'It acts like a revolving multi-billion-dollar<br>loan that never matures.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'Now add one crucial twist:<br>underwriting discipline.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'Most insurance companies lose money on<br>policies just to chase market share,', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'paying out a dollar and five<br>cents for every dollar collected.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'Buffett demanded the opposite: only write policies<br>when the odds are squarely in your favor.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'If your insurance team collects more in<br>premiums than it pays in claims and expenses,', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'your cost of float<br>is less than zero.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$19M \u2192 $170B+", rightLabel: "CAPITAL COST", status: "FREE CAPITAL", caption: 'You are literally getting paid to hold other<br>people\'s cash and invest it for decades.', sub: "UNDERWRITING PROFIT", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "GEICO + GEN RE", caption: 'Berkshire\'s float started at nineteen<br>million dollars in nineteen sixty-seven.', sub: "1976 \u00b7 1996 ($2.3B)", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "GEICO + GEN RE", caption: 'After rescuing GEICO from near-bankruptcy in nineteen seventy-six and buying the entire<br>company for two point three billion dollars in nineteen ninety-six, float exploded.', sub: "1976 \u00b7 1996 ($2.3B)", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "GEICO + GEN RE", caption: 'By adding reinsurance giant General Re and specialty catastrophe<br>insurers, Berkshire\'s float grew past fifty billion,', sub: "1976 \u00b7 1996 ($2.3B)", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "GEICO + GEN RE", caption: 'then one hundred billion, and eventually<br>topped one hundred seventy billion dollars.', sub: "1976 \u00b7 1996 ($2.3B)", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "GEICO + GEN RE", caption: 'Think about what one hundred seventy billion<br>dollars of permanent, cost-free capital means.', sub: "1976 \u00b7 1996 ($2.3B)", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "PERMANENT FLYWHEEL", caption: 'It meant Berkshire never owed banks<br>panicked margin calls during crashes.', sub: "NO MARGIN CALLS", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 1); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "PERMANENT FLYWHEEL", caption: 'It meant Buffett could write multi-billion-dollar<br>checks overnight while competitors froze.', sub: "NO MARGIN CALLS", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 2); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "PERMANENT FLYWHEEL", caption: 'He fused an insurance float machine with<br>a diversified industrial holding company—', sub: "NO MARGIN CALLS", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 3); } });
S({ leftLabel: "INSURANCE FLOAT", value: "$170B+", rightLabel: "CAPITAL COST", status: "PERMANENT FLYWHEEL", caption: 'creating a financial flywheel<br>never seen before or since.', sub: "NO MARGIN CALLS", statusColor: GOLD, setup() { return buildScene('floatReservoir', {}, 0); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'Even with all that wealth,', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 1); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'Buffett might have remained just a wealthy reclusive<br>investor like dozens of forgotten billionaires.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 2); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'What made Warren Buffett culturally and historically important<br>was that he taught the world everything he knew in plain sight.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 3); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'Every spring starting in the late nineteen seventies, Buffett<br>wrote Berkshire Hathaway\'s annual shareholder letter himself.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 0); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'At a time when corporate CEOs hid behind robotic<br>legal disclaimers and public-relations spin,', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 1); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'Buffett wrote like a candid friend<br>sitting across your kitchen table.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 2); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'He began his letters by listing his biggest<br>mistakes of the year before celebrating any wins.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 3); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'He explained complex accounting traps, executive stock-option dilution,<br>and derivative risks using elementary-school math and farm metaphors.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 0); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'Thousands of future<br>founders, fund managers,', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 1); } });
S({ leftLabel: "YEAR", value: "1977+", rightLabel: "LETTERS", status: "PLAIN ENGLISH", caption: 'and college kids printed out his<br>letters and bound them into textbooks.', sub: "CANDID & HONEST", statusColor: GOLD, setup() { return buildScene('studyRoom', {}, 2); } });
S({ leftLabel: "OMAHA MEETING", value: "40,000", rightLabel: "NICKNAME", status: "WOODSTOCK", caption: 'Meanwhile, Berkshire\'s annual meeting in Omaha grew from a handful of<br>people in a cafeteria into forty thousand shareholders filling an arena—', sub: "FOR CAPITALISTS", statusColor: GOLD, setup() { return buildScene('omahaArena', {}, 3); } });
S({ leftLabel: "OMAHA MEETING", value: "40,000", rightLabel: "NICKNAME", status: "WOODSTOCK", caption: 'what came to be known as<br>Woodstock for Capitalists.', sub: "FOR CAPITALISTS", statusColor: GOLD, setup() { return buildScene('omahaArena', {}, 0); } });
S({ leftLabel: "EMPLOYEES", value: "~400,000", rightLabel: "HQ STAFF", status: "~24 PEOPLE", caption: 'Inside Berkshire itself, Buffett proved a radical<br>leadership model could work at massive scale.', sub: "DECENTRALIZED", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "TOTAL AUTONOMY"}, 1); } });
S({ leftLabel: "EMPLOYEES", value: "~400,000", rightLabel: "HQ STAFF", status: "~24 PEOPLE", caption: 'Most conglomerates build massive headquarters with<br>thousands of vice presidents micromanaging every factory.', sub: "DECENTRALIZED", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "TOTAL AUTONOMY"}, 2); } });
S({ leftLabel: "EMPLOYEES", value: "~400,000", rightLabel: "HQ STAFF", status: "~24 PEOPLE", caption: 'Berkshire Hathaway ran a company with nearly four hundred<br>thousand employees across dozens of subsidiaries,', sub: "DECENTRALIZED", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "TOTAL AUTONOMY"}, 3); } });
S({ leftLabel: "EMPLOYEES", value: "~400,000", rightLabel: "HQ STAFF", status: "~24 PEOPLE", caption: 'all from a single floor in Omaha<br>staffed by roughly two dozen people.', sub: "DECENTRALIZED", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "TOTAL AUTONOMY"}, 0); } });
S({ leftLabel: "EMPLOYEES", value: "~400,000", rightLabel: "HQ STAFF", status: "~24 PEOPLE", caption: 'Buffett\'s management rule was simple: buy businesses<br>led by passionate founders who love their craft,', sub: "DECENTRALIZED", statusColor: GOLD, setup() { return buildScene('factoryFloor', {"label": "TOTAL AUTONOMY"}, 1); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'give them total autonomy, and never interfere unless<br>they ask for capital or touch the company\'s reputation.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 2); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Nowhere was that trust clearer<br>than in nineteen eighty-three,', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 3); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'when Buffett walked into a giant home store<br>in Omaha called Nebraska Furniture Mart.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 0); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Its founder was Rose Blumkin—known<br>to everyone as Missus B—', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 1); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'who had arrived in America from Russia speaking no<br>English and started her shop with five hundred dollars.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 2); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'By eighty-nine years old, she had built the<br>largest home-furnishings store in the country.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 3); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Buffett walked onto the sales floor and<br>asked Missus B if she wanted to sell.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 0); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Within minutes, he offered roughly fifty-five to sixty<br>million dollars for eighty percent of the company.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 1); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'He did not conduct an audit, check inventory<br>counts, or verify real estate titles;', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 2); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'he trusted her word on a<br>one-page handshake contract.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 3); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Years later, when asked why she stayed<br>on the sales floor past age one hundred,', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 0); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'she said she loved her customers and respected a<br>partner who let her run her life\'s work her way.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 1); } });
S({ leftLabel: "YEAR", value: "1983", rightLabel: "MRS. B", status: "$60M HANDSHAKE", caption: 'Yet Buffett\'s commitment to character faced its<br>toughest test on Wall Street in nineteen ninety-one.', sub: "NEBRASKA FURNITURE MART", statusColor: GOLD, setup() { return buildScene('furnitureHandshake', {}, 2); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'Salomon Brothers, a major investment bank<br>in which Berkshire held a large stake,', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 3); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'was caught in an illegal<br>Treasury bond bidding scandal.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 0); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'Regulators threatened to shut the bank down overnight—an<br>event that could have triggered a global market panic.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 1); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'At sixty-one, Buffett stepped onto a plane<br>to New York, took over as interim chairman,', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 2); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'fired the executives who hid the<br>wrongdoing, and testified before Congress.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 3); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'He instructed every Salomon employee to report bad news<br>immediately and follow a strict standard beyond mere legality.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 0); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'If you lose money for the firm, he<br>told them, I will be understanding;', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 1); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'if you lose a shred of reputation<br>for the firm, I will be ruthless.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 2); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'Salomon survived, regulators stood down,', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 3); } });
S({ leftLabel: "YEAR", value: "1991", rightLabel: "SALOMON BROS", status: "REPUTATION FIRST", caption: 'and Buffett proved that corporate integrity<br>was not soft talk—it was a survival asset.', sub: "CONGRESS TESTIMONY", statusColor: CORAL, setup() { return buildScene('salomonHearing', {}, 0); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'And perhaps his greatest gift to ordinary working<br>people was his fierce battle against Wall Street fees.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 1); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'In two thousand seven, Buffett issued a public<br>million-dollar challenge to the entire hedge fund industry.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 2); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'He bet that a simple, low-cost<br>Vanguard S&P 500 index fund', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 3); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'would beat any basket of elite hedge<br>funds over ten years, after all fees.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 0); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'Only one firm stepped up to take<br>the other side: Protege Partners,', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 1); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'picking five funds-of-hedge-funds run<br>by smart Wall Street professionals.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 2); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'Ten years later, from two thousand eight<br>through the end of two thousand seventeen,', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 3); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'the verdict was devastating for<br>high-fee active management.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, card: "<h4>10-YEAR RESULT (NET OF FEES)</h4><b>8.5% vs 2.2%</b>", setup() { return buildScene('indexBetChart', {}, 0); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'Buffett\'s boring S&P 500 index fund returned between<br>seven point one and eight point five percent annually,', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, card: "<h4>10-YEAR RESULT (NET OF FEES)</h4><b>8.5% vs 2.2%</b>", setup() { return buildScene('indexBetChart', {}, 1); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'depending on how<br>dividends were tracked.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, card: "<h4>10-YEAR RESULT (NET OF FEES)</h4><b>8.5% vs 2.2%</b>", setup() { return buildScene('indexBetChart', {}, 2); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'Protege\'s hand-picked elite hedge funds crawled<br>along at roughly two point two percent a year—', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, card: "<h4>10-YEAR RESULT (NET OF FEES)</h4><b>8.5% vs 2.2%</b>", setup() { return buildScene('indexBetChart', {}, 3); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'crushed by layered<br>two-and-twenty performance fees.', sub: "7.1\u20138.5% vs ~2.2%", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 0); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'Buffett collected the winnings, which had<br>grown past two point two million dollars,', sub: "$2.2M+ \u2192 GIRLS INC.", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 1); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'and donated every cent<br>to Girls Inc. of Omaha.', sub: "$2.2M+ \u2192 GIRLS INC.", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 2); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'In doing so, he gave everyday families permission<br>to ignore expensive financial advisors,', sub: "$2.2M+ \u2192 GIRLS INC.", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 3); } });
S({ leftLabel: "2008\u20132017 BET", value: "$1M WAGER", rightLabel: "WINNER", status: "S&P 500 INDEX", caption: 'buy low-cost index funds, and<br>keep their own compounding.', sub: "$2.2M+ \u2192 GIRLS INC.", statusColor: GOLD, setup() { return buildScene('indexBetChart', {}, 0); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'If the nineteen nineties tested whether Buffett<br>was out of touch during the dot-com bubble,', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": false}, 1); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'the two thousands proved<br>why the world needed him.', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": false}, 2); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'In nineteen ninety-nine, tech magazines mocked the sixty-nine-year-old<br>from Omaha as a dinosaur who didn\'t understand the internet.', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": false}, 3); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'Berkshire stock slid while dot-com startups<br>with zero profits soared to insane valuations.', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": false}, 0); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'Buffett refused to budge; he stayed inside<br>his circle of competence and waited.', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": false}, 1); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'When the dot-com bubble<br>burst in two thousand,', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": true}, 2); } });
S({ leftLabel: "YEAR", value: "1999\u20132000", rightLabel: "DOT-COM BUBBLE", status: "STAYED DISCIPLINED", caption: 'wiping out trillions in speculative wealth,<br>Berkshire stood untouched and ready.', statusColor: GOLD, setup() { return buildScene('dotComBubble', {"pop": true}, 3); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Then came an even bigger storm: the global<br>financial crisis of two thousand eight.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 0); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Banks collapsed, credit froze solid, and<br>panic swept from Wall Street to Main Street.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 1); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'In September two thousand eight, Goldman Sachs was<br>staring down a cliff as terrified investors pulled cash.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 2); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'When the phone rang in Omaha,<br>Buffett did not hesitate—', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 3); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'because he had spent forty years keeping tens of billions<br>in cash and Treasury bills for this exact afternoon.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 0); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'He agreed overnight to invest five billion dollars into Goldman Sachs<br>preferred stock paying ten percent annual dividends plus warrants.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 1); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Days later, he injected three billion dollars into<br>General Electric under similar fortress terms,', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 2); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'and later rescued Bank of America with<br>five billion dollars in twenty eleven.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 3); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Those deals did two<br>things at once.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 0); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'First, they injected vital confidence and stability into<br>the global banking system at the edge of systemic collapse—', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 1); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'earning Berkshire<br>billions in the process.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 2); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Second, they stamped Buffett\'s most famous rule<br>into history: be fearful when others are greedy,', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 3); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'and greedy only when<br>others are fearful.', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 0); } });
S({ leftLabel: "YEAR", value: "2008\u20132011", rightLabel: "CASH DEPLOYED", status: "$13B+ RESCUES", caption: 'Right after the crisis, in late two<br>thousand nine and early two thousand ten,', sub: "GS $5B \u00b7 GE $3B \u00b7 BAC $5B", statusColor: CORAL, setup() { return buildScene('crisisBridge2008', {}, 1); } });
S({ leftLabel: "YEAR", value: "2010", rightLabel: "BNSF RAILWAY", status: "ALL-IN ON USA", caption: 'Buffett made his biggest<br>wholly owned acquisition ever.', statusColor: GOLD, setup() { return buildScene('bnsfTrain', {}, 2); } });
S({ leftLabel: "YEAR", value: "2010", rightLabel: "BNSF RAILWAY", status: "ALL-IN ON USA", caption: 'Berkshire spent tens of billions to buy BNSF Railway—one<br>of North America\'s largest freight rail networks.', statusColor: GOLD, setup() { return buildScene('bnsfTrain', {}, 3); } });
S({ leftLabel: "YEAR", value: "2010", rightLabel: "BNSF RAILWAY", status: "ALL-IN ON USA", caption: 'He called it an all-in wager on the<br>economic future of the United States:', statusColor: GOLD, setup() { return buildScene('bnsfTrain', {}, 0); } });
S({ leftLabel: "YEAR", value: "2010", rightLabel: "BNSF RAILWAY", status: "ALL-IN ON USA", caption: 'as long as goods move from farms and<br>ports to cities, trains would carry them.', statusColor: GOLD, setup() { return buildScene('bnsfTrain', {}, 1); } });
S({ leftLabel: "YEAR", value: "2010", rightLabel: "BNSF RAILWAY", status: "ALL-IN ON USA", caption: 'Yet Buffett\'s adaptability was<br>not done surprising people.', statusColor: GOLD, setup() { return buildScene('bnsfTrain', {}, 2); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'For fifty years, he stayed away<br>from technology companies,', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 3); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'arguing he couldn\'t tell which software<br>winner would survive a decade.', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 0); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'Then in twenty sixteen, at eighty-five<br>years old, he began studying Apple.', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 1); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'He realized Apple was no longer<br>just a fragile tech gadget maker;', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 2); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'it had become the world\'s stickiest consumer ecosystem—like<br>a digital See\'s Candies sitting in two billion pockets.', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 3); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'Over two years, Berkshire poured roughly thirty-one<br>to thirty-five billion dollars into Apple stock.', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 0); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'That stake eventually grew past one<br>hundred seventy billion dollars,', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 1); } });
S({ leftLabel: "2016\u20132024", value: "$31\u201335B \u2192 $170B+", rightLabel: "APPLE STAKE", status: "CONSUMER MOAT", caption: 'becoming the most profitable single<br>stock investment in Berkshire\'s history.', statusColor: GOLD, setup() { return buildScene('appleEcosystem', {}, 2); } });
S({ leftLabel: "YEAR", value: "2024", rightLabel: "MARKET VALUE", status: "$1 TRILLION", caption: 'By twenty twenty-four, Berkshire Hathaway<br>crossed one trillion dollars in market value—', sub: "FIRST NON-TECH US GIANT", statusColor: GOLD, setup() { return buildScene('trillionSummit', {}, 3); } });
S({ leftLabel: "YEAR", value: "2024", rightLabel: "MARKET VALUE", status: "$1 TRILLION", caption: 'the first non-tech American<br>company ever to reach that summit.', sub: "FIRST NON-TECH US GIANT", statusColor: GOLD, setup() { return buildScene('trillionSummit', {}, 0); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'Yet as Berkshire passed<br>a trillion dollars,', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 1); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'one fact about Warren Buffett stunned<br>people even more than his portfolio.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 2); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'He still lived in the exact same five-bedroom stucco house in Omaha he<br>bought in nineteen fifty-eight for thirty-one thousand five hundred dollars.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 3); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'There were no private islands, no megayachts,<br>no sprawling compounds behind marble gates.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 0); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'He drove himself to the office,<br>ate simple diner breakfasts,', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 1); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'drank Cherry Coke, and played<br>bridge online with friends.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 2); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'Almost his entire personal fortune—more than ninety-nine percent<br>of his net worth—remained locked inside Berkshire Hathaway shares.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 3); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'He did not diversify his personal<br>wealth out of the company;', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 0); } });
S({ leftLabel: "HOME SINCE 1958", value: "$31,500", rightLabel: "NET WORTH IN BRK", status: ">99%", caption: 'his shareholders\' fate and<br>his own fate were identical.', sub: "SAME OMAHA HOUSE", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"hero": true}, 1); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'And in two thousand six, Buffett made a quiet<br>promise that redefined global philanthropy.', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 2); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'Rather than build a giant monument with his<br>own name carved on museums and skyscrapers,', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 3); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'he announced he would give away over<br>ninety-nine percent of his wealth.', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 0); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'He routed the vast majority of his annual stock gifts<br>into the Gates Foundation to fight infectious disease,', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 1); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'poverty, and hunger, alongside<br>foundations run by his three children.', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 2); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'In twenty ten, alongside Bill and Melinda<br>Gates, he co-founded The Giving Pledge,', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 3); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'urging the world\'s billionaires to commit at least<br>half of their fortunes to charitable causes.', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 0); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'Over his lifetime, Buffett personally donated<br>more than seventy-two billion dollars—', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 1); } });
S({ leftLabel: "THE GIVING PLEDGE", value: "$72B+ GIVEN", rightLabel: "COMMITMENT", status: ">99% TO CHARITY", caption: 'measured not in flashy galas, but in vaccines delivered,<br>schools funded, and lives saved across continents.', sub: "2006 \u00b7 2010 PLEDGE", statusColor: GOLD, setup() { return buildScene('givingGlobe', {}, 2); } });
S({ leftLabel: "NOVEMBER 2023", value: "AGE 99", rightLabel: "CHARLIE MUNGER", status: "1924\u20132023", caption: 'Even in his nineties, Buffett kept planning<br>for the decades he would never see.', statusColor: GOLD, setup() { return buildScene('omahaArena', {"tribute": true}, 3); } });
S({ leftLabel: "NOVEMBER 2023", value: "AGE 99", rightLabel: "CHARLIE MUNGER", status: "1924\u20132023", caption: 'In November twenty twenty-three, his lifelong partner Charlie<br>Munger passed away just weeks shy of turning one hundred.', statusColor: GOLD, setup() { return buildScene('omahaArena', {"tribute": true}, 0); } });
S({ leftLabel: "NOVEMBER 2023", value: "AGE 99", rightLabel: "CHARLIE MUNGER", status: "1924\u20132023", caption: 'Losing Charlie left a visible<br>void on the Omaha stage,', statusColor: GOLD, setup() { return buildScene('omahaArena', {"tribute": true}, 1); } });
S({ leftLabel: "NOVEMBER 2023", value: "AGE 99", rightLabel: "CHARLIE MUNGER", status: "1924\u20132023", caption: 'yet the system they built together was<br>already designed to outlast them both.', statusColor: GOLD, setup() { return buildScene('omahaArena', {"tribute": true}, 2); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'At the May twenty twenty-five annual<br>meeting, at ninety-four years old,', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 3); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'Buffett surprised the arena by<br>announcing his retirement as CEO.', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 0); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'On January first, twenty twenty-six,', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 1); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'Greg Abel officially took over as President and<br>Chief Executive Officer of Berkshire Hathaway.', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 2); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'In September twenty twenty-six, Buffett stepped down as Chairman while his<br>son Howard became non-executive Chairman to protect Berkshire\'s culture.', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 3); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'And when Warren Buffett passed away<br>on December first, twenty twenty-six,', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 0); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'at age ninety-six, Berkshire<br>Hathaway did not panic or fracture.', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 1); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'Its stock held steady, its<br>subsidiaries kept running,', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 2); } });
S({ leftLabel: "2025\u20132026", value: "GREG ABEL", rightLabel: "SUCCESSION", status: "DEC 1, 2026", caption: 'and the baton had already passed<br>smoothly to the next generation.', sub: "AGE 96 \u00b7 STEADY HANDOFF", statusColor: GOLD, setup() { return buildScene('batonPass', {}, 3); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'So step back and ask the question one more<br>time: why was Warren Buffett so important?', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 0); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'It wasn\'t just that he turned a failing<br>textile mill into a trillion-dollar empire.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 1); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'It wasn\'t just that he compounded money at nearly<br>twenty percent a year for sixty straight years.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 2); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'First, Warren Buffett demystified<br>investing for ordinary people.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 3); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Before Buffett, finance hid behind complexity to justify<br>huge fees; he proved that owning solid businesses patiently—', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 0); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'or buying a simple S&P 500 index fund—gives<br>everyday workers a fair shot at wealth.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 1); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Second, he proved that temperament<br>beats raw intelligence.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 2); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'You do not need a genius<br>IQ to succeed in markets;', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 3); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'you need emotional control when crowds panic<br>and discipline when crowds get euphoric.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 0); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Third, he showed that capitalism works<br>best when leaders align with owners.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 1); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'He took a modest hundred-thousand-dollar<br>salary for decades,', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 2); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'kept his own net worth alongside small shareholders,<br>and spoke the truth even when mistakes hurt.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 3); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Fourth, he mastered the rarest form of courage in economics: the<br>willingness to look foolish for years waiting for the right pitch,', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 0); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'then swing with everything<br>when crisis struck.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 1); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'And finally, he modeled a different<br>answer to what extreme wealth is for.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 2); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'He treated his billions not as a<br>personal trophy to spend on luxury,', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 3); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'but as claim checks on society<br>that belonged back with humanity.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('pillarHall', {"closing": true}, 0); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'In an era obsessed with overnight<br>hype, short-term hacks, and loud ego,', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true, "closing": true}, 1); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Warren Buffett stood as living<br>proof of a quieter truth.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true, "closing": true}, 2); } });
S({ leftLabel: "WARREN BUFFETT", value: "1930\u20132026", rightLabel: "LEGACY", status: "TIME & CHARACTER", caption: 'Time, character, and compounding—applied<br>honestly over a lifetime—can move the world.', sub: "COMPOUNDING", statusColor: GOLD, setup() { return buildScene('omahaStreet', {"mood": "dusk", "hero": true, "closing": true}, 3); } });
