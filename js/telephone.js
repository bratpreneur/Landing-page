// Téléphone 3D : chaque étape de la page affiche un exemple à l'écran.
(async () => {
  const W = 720, H = 1576, box = document.getElementById('scene'), steps = [...document.querySelectorAll('.step')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const load = n => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'img/' + n + '.webp'; });
  const [pain, plat, bougie] = await Promise.all([load('boulangerie'), load('plat'), load('bougie'), document.fonts.load('800 40px Archivo'), document.fonts.load('500 30px Archivo')]);

  // ---- dessin des écrans
  const screen = (bg, draw) => {
    const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, W, H);
    const k = {
      g,
      r(x, y, w, h, r, f, s) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = 2; g.stroke(); } },
      t(s, x, y, size, color, weight = 500, align = 'left') { g.font = `${weight} ${size}px Archivo, sans-serif`; g.fillStyle = color; g.textAlign = align; g.fillText(s, x, y); },
      w(s, x, y, size, color, weight, max, lh = 1.1) { g.font = `${weight} ${size}px Archivo, sans-serif`; g.fillStyle = color; g.textAlign = 'left'; let l = ''; for (const m of s.split(' ')) { if (l && g.measureText(l + ' ' + m).width > max) { g.fillText(l, x, y); y += size * lh; l = m; } else l = l ? l + ' ' + m : m; } g.fillText(l, x, y); return y + size * lh; },
      i(im, x, y, w, h, r = 0, fx = .5, fy = .5) { g.save(); k.r(x, y, w, h, r); g.clip(); if (im) { const s = Math.max(w / im.width, h / im.height); g.drawImage(im, x - (im.width * s - w) * fx, y - (im.height * s - h) * fy, im.width * s, im.height * s); } else { g.fillStyle = '#8a5a2b'; g.fillRect(x, y, w, h); } g.restore(); }
    };
    draw(k);
    return c;
  };
  const top = (k, c) => { k.t('9:41', 92, 66, 30, c, 700, 'center'); k.r(596, 44, 50, 24, 7, null, c); k.r(600, 48, 36, 16, 4, c); };

  const site = screen('#fbf3e4', k => {
    k.i(pain, 0, 0, W, 800, 0, .5, .4); const f = k.g.createLinearGradient(0, 0, 0, 800); f.addColorStop(0, '#2a0b0bcc'); f.addColorStop(.35, '#2a0b0b00'); f.addColorStop(.55, '#2a0b0b22'); f.addColorStop(1, '#2a0b0bee'); k.g.fillStyle = f; k.g.fillRect(0, 0, W, 800);
    top(k, '#fff'); k.t('Maison Exemple', 48, 168, 36, '#fff', 800); k.r(606, 142, 66, 6, 3, '#fff'); k.r(606, 160, 66, 6, 3, '#fff');
    k.w('Le pain sort à 7 h.', 48, 600, 98, '#fff', 800, 620, 1);
    k.r(48, 850, 624, 112, 18, '#7b1e22'); k.t('Appeler la boulangerie', 360, 919, 38, '#fff', 700, 'center');
    k.r(48, 986, 624, 112, 18, null, '#7b1e22'); k.t('Venir au magasin', 360, 1055, 38, '#7b1e22', 700, 'center');
    [['Baguette de campagne', '1,20 €'], ['Pain au levain', '3,40 €'], ['Brioche du samedi', '6,50 €']].forEach(([a, b], i) => { const y = 1190 + i * 92; k.t(a, 48, y, 36, '#2a0b0b', 600); k.t(b, 672, y, 36, '#7b1e22', 800, 'right'); k.g.fillStyle = '#e4d3b6'; k.g.fillRect(48, y + 32, 624, 2); });
    k.r(48, 1434, 18, 18, 9, '#23864f'); k.t('Ouvert jusqu’à 19 h 30', 82, 1455, 34, '#2a0b0b', 600);
  });

  const fiche = screen('#fff', k => {
    k.g.fillStyle = '#dfe9df'; k.g.fillRect(0, 0, W, 600); k.g.strokeStyle = '#fff'; k.g.lineCap = 'round';
    [[26, -20, 420, 740, 250], [40, 120, -20, 330, 640], [22, 480, -20, 640, 640], [22, -20, 200, 740, 60], [18, 60, 620, 540, 90]].forEach(([w, a, b, c, d]) => { k.g.lineWidth = w; k.g.beginPath(); k.g.moveTo(a, b); k.g.lineTo(c, d); k.g.stroke(); });
    k.r(230, 420, 120, 70, 10, '#b9d8b4'); k.r(530, 250, 130, 90, 10, '#b9d8b4');
    top(k, '#1b2b22'); k.r(36, 108, 648, 92, 46, '#fff'); k.t('boulangerie près de moi', 84, 166, 34, '#33443b', 500);
    k.g.fillStyle = '#d8372b'; k.g.beginPath(); k.g.arc(372, 318, 50, Math.PI * .85, Math.PI * .15); k.g.lineTo(372, 424); k.g.closePath(); k.g.fill(); k.g.fillStyle = '#fff'; k.g.beginPath(); k.g.arc(372, 318, 19, 0, 7); k.g.fill();
    k.r(0, 540, W, 1100, 44, '#fff'); k.r(310, 562, 100, 8, 4, '#c9d1cb');
    k.t('Maison Exemple', 48, 656, 56, '#16241d', 800); k.t('Boulangerie · 250 m', 48, 712, 34, '#56665d', 500);
    k.t('12 rue de l’Exemple', 48, 774, 34, '#56665d', 500);
    k.t('Ouvert', 48, 842, 36, '#1c7a45', 800); k.t('· ferme à 19 h 30', 172, 842, 34, '#33443b', 500);
    [['Appeler', 1], ['Itinéraire', 0], ['Site', 0]].forEach(([s, on], i) => { const x = 48 + i * 212; k.r(x, 884, 200, 88, 44, on ? '#17573c' : '#e4eee6'); k.t(s, x + 100, 940, 33, on ? '#fff' : '#17573c', 700, 'center'); });
    k.i(pain, 48, 1010, 400, 350, 22, .5, .3); k.i(pain, 464, 1010, 208, 167, 22, .8, .1); k.i(pain, 464, 1193, 208, 167, 22, .2, .95);
    k.t('Horaires, prix et photos à jour', 48, 1440, 36, '#16241d', 700);
  });

  const video = screen('#000', k => {
    k.i(plat, 0, 0, W, H, 0, .52, .5); const f = k.g.createLinearGradient(0, 0, 0, H); f.addColorStop(0, '#0009'); f.addColorStop(.22, '#0000'); f.addColorStop(.6, '#0000'); f.addColorStop(1, '#000d'); k.g.fillStyle = f; k.g.fillRect(0, 0, W, H);
    top(k, '#fff');
    k.r(48, 960, 450, 92, 12, '#7be0b4'); k.t('La sauce minute', 72, 1024, 50, '#0b2b20', 800); k.r(48, 1062, 400, 92, 12, '#fff'); k.t('versée à table', 72, 1126, 50, '#0b2b20', 800);
    k.g.fillStyle = '#ffffff33'; k.g.beginPath(); k.g.arc(360, 700, 78, 0, 7); k.g.fill(); k.g.fillStyle = '#fff'; k.g.beginPath(); k.g.moveTo(336, 658); k.g.lineTo(336, 742); k.g.lineTo(404, 700); k.g.closePath(); k.g.fill();
    k.g.fillStyle = '#fff'; k.g.save(); k.g.translate(634, 1090); k.g.beginPath(); k.g.moveTo(0, 30); k.g.bezierCurveTo(-58, -10, -30, -50, 0, -22); k.g.bezierCurveTo(30, -50, 58, -10, 0, 30); k.g.fill(); k.g.restore();
    k.r(602, 1170, 64, 50, 20, '#fff'); k.g.beginPath(); k.g.moveTo(616, 1212); k.g.lineTo(612, 1240); k.g.lineTo(644, 1216); k.g.fill();
    k.g.beginPath(); k.g.arc(80, 1290, 34, 0, 7); k.g.fillStyle = '#a5402a'; k.g.fill(); k.t('T', 80, 1304, 38, '#fff', 800, 'center'); k.t('Table Exemple', 132, 1302, 36, '#fff', 700);
    k.t('Au menu cette semaine', 48, 1384, 34, '#fff', 500);
    k.r(48, 1450, 624, 8, 4, '#ffffff55'); k.r(48, 1450, 250, 8, 4, '#fff');
  });

  const chat = screen('#eef0ea', k => {
    k.g.fillStyle = '#04261b'; k.g.fillRect(0, 0, W, 220); top(k, '#fff'); k.g.beginPath(); k.g.arc(86, 156, 38, 0, 7); k.g.fillStyle = '#7be0b4'; k.g.fill(); k.t('A', 86, 171, 42, '#04261b', 800, 'center'); k.t('Assistant de l’atelier', 146, 168, 38, '#fff', 700);
    k.r(48, 268, 540, 176, 30, '#fff'); k.w('Bonjour, vous faites 30 bougies pour un mariage ?', 80, 330, 37, '#16241d', 500, 480, 1.3);
    k.r(132, 480, 540, 128, 30, '#17573c'); k.w('Bonjour ! Oui. Pour quelle date et quel parfum ?', 164, 536, 37, '#fff', 500, 480, 1.25);
    k.r(48, 644, 400, 88, 30, '#fff'); k.t('Le 12 juin, figuier', 80, 700, 37, '#16241d', 500);
    k.r(48, 780, 624, 560, 34, '#fff', '#c5cec5'); k.t('Devis préparé', 88, 862, 48, '#16241d', 800); k.i(bougie, 492, 812, 140, 140, 20, .5, .7);
    [['30 bougies, figuier', '360 €'], ['Étiquettes', '45 €'], ['Livraison', '15 €']].forEach(([a, b], i) => { k.t(a, 88, 1016 + i * 64, 34, '#46564d', 500); k.t(b, 632, 1016 + i * 64, 34, '#16241d', 700, 'right'); });
    k.g.fillStyle = '#c5cec5'; k.g.fillRect(88, 1176, 544, 2); k.r(88, 1212, 544, 92, 46, '#7be0b4'); k.t('Relire et valider', 360, 1271, 37, '#0b2b20', 800, 'center');
    k.t('Rien ne part sans votre accord', 360, 1420, 33, '#46564d', 600, 'center');
  });

  const pub = screen('#fff', k => {
    top(k, '#16241d'); k.g.beginPath(); k.g.arc(86, 170, 38, 0, 7); k.g.fillStyle = '#7a4a1c'; k.g.fill(); k.t('B', 86, 185, 42, '#fff', 800, 'center'); k.t('Bougies Exemple', 146, 164, 36, '#16241d', 800); k.t('Sponsorisé', 146, 204, 29, '#5b6a62', 500);
    k.w('À dix minutes de chez vous, un atelier où l’on coule sa propre bougie.', 48, 286, 37, '#16241d', 500, 620, 1.3);
    k.i(bougie, 0, 410, W, 760, 0, .5, .75); k.r(48, 1010, 420, 104, 12, '#7be0b4'); k.t('Atelier samedi', 74, 1080, 54, '#0b2b20', 800);
    k.g.fillStyle = '#eef0ea'; k.g.fillRect(0, 1170, W, 170); k.t('Atelier bougie', 48, 1244, 38, '#16241d', 800); k.t('Dans votre quartier', 48, 1292, 31, '#5b6a62', 500); k.r(436, 1212, 236, 88, 14, '#17573c'); k.t('Réserver', 554, 1268, 35, '#fff', 700, 'center');
    k.t('Diffusée à 5 km autour de l’atelier', 360, 1432, 34, '#17573c', 700, 'center');
  });
  const suivi = screen('#f3f6f5', k => {
    top(k, '#16241d'); k.t('Maison Exemple', 48, 180, 34, '#56665d', 600); k.w('Votre mois, en clair', 48, 262, 78, '#16241d', 700, 600, 1.02);
    k.r(36, 420, 648, 600, 36, '#fff'); k.t('Fait ce mois-ci', 76, 500, 40, '#16241d', 700);
    ['Horaires de fêtes ajoutés', '4 vidéos publiées', 'Réponses aux avis', 'Prix mis à jour'].forEach((s, i) => { const y = 584 + i * 104; k.g.beginPath(); k.g.arc(100, y - 12, 26, 0, 7); k.g.fillStyle = '#0c6b4c'; k.g.fill(); k.g.strokeStyle = '#fff'; k.g.lineWidth = 6; k.g.lineCap = 'round'; k.g.lineJoin = 'round'; k.g.beginPath(); k.g.moveTo(88, y - 12); k.g.lineTo(97, y - 2); k.g.lineTo(113, y - 23); k.g.stroke(); k.t(s, 148, y, 37, '#16241d', 500); });
    k.r(36, 1052, 648, 280, 36, '#0c6b4c'); k.t('Le mois prochain', 76, 1126, 34, '#bfeeda', 600); k.w('Mettre en avant la galette', 76, 1194, 54, '#fff', 700, 560, 1.1);
    k.i(pain, 36, 1364, 648, 150, 30, .5, .35);
  });
  const list = [site, fiche, video, chat, pub, suivi];

  const flat = () => { box.remove(); document.querySelector('.show').classList.add('flat'); steps.forEach((s, i) => { const im = new Image(); im.src = list[i].toDataURL('image/jpeg', .85); im.alt = s.dataset.alt; im.className = 'shot'; s.append(im); }); };
  let ren;
  try { if (!window.THREE) throw 0; ren = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { flat(); return; }

  // ---- scène
  const T = THREE, scene = new T.Scene(), cam = new T.PerspectiveCamera(28, 1, .1, 100), phone = new T.Group();
  ren.outputEncoding = T.sRGBEncoding; ren.toneMapping = T.ACESFilmicToneMapping; ren.toneMappingExposure = 1.15; box.append(ren.domElement);
  const studio = new T.Scene(); studio.background = new T.Color(0x1a2022);
  [[0, 7, 2, 9, 3, 7], [-8, 1, 3, 1.6, 10, 5], [8, 2, 1, 1.2, 9, 8], [0, -7, 0, 9, 9, .8], [2, 2, 9, 2, 6, 2.4]].forEach(([x, y, z, w, h, p]) => { const m = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: new T.Color(p * .96, p, p * .99), side: T.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); studio.add(m); });
  const pm = new T.PMREMGenerator(ren); scene.environment = pm.fromScene(studio, .03).texture;
  const key = new T.DirectionalLight(0xf4fbff, 1.1); key.position.set(-4, 6, 7); scene.add(key);

  const shape = (w, h, r) => { const s = new T.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5); return s; };
  const face = (w, h, r, mat, z, back) => { const g = new T.ShapeGeometry(shape(w, h, r), 24), p = g.attributes.position, u = g.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); const m = new T.Mesh(g, mat); m.position.z = z; if (back) m.rotation.y = Math.PI; phone.add(m); return m; };
  const metal = new T.MeshStandardMaterial({ color: 0x8f979a, metalness: 1, roughness: .27 });
  const body = new T.Mesh(new T.ExtrudeGeometry(shape(3.5, 7.42, .56), { depth: .26, bevelEnabled: true, bevelSize: .06, bevelThickness: .06, bevelSegments: 8, curveSegments: 28 }), metal); body.position.z = -.13; phone.add(body);
  face(3.52, 7.44, .57, new T.MeshBasicMaterial({ color: 0x060606 }), .192);
  const tex = list.map(c => { const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = ren.capabilities.getMaxAnisotropy(); return t; });
  const mat = new T.MeshBasicMaterial({ map: tex[0], toneMapped: false }); face(3.34, 7.26, .48, mat, .196);
  const isle = new T.MeshBasicMaterial({ color: 0x000000 }); face(1, .27, .134, isle, .2).position.y = 3.33;
  face(3.52, 7.44, .57, new T.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: .05, roughness: .04, metalness: 0, clearcoat: 1 }), .204);
  face(3.5, 7.42, .56, new T.MeshPhysicalMaterial({ color: 0x23413a, roughness: .42, metalness: .35, clearcoat: .4 }), -.193, true);
  const btn = (x, y, h) => { const m = new T.Mesh(new T.BoxGeometry(.05, h, .13), metal); m.position.set(x, y, 0); phone.add(m); }; btn(-1.825, 2.1, .3); btn(-1.825, 1.35, .62); btn(-1.825, .55, .62); btn(1.825, 1.1, .95);
  const bump = new T.Mesh(new T.ExtrudeGeometry(shape(1.62, 1.68, .42), { depth: .06, bevelEnabled: true, bevelSize: .03, bevelThickness: .03, bevelSegments: 4 }), new T.MeshPhysicalMaterial({ color: 0x1f3a33, roughness: .22, metalness: .4, clearcoat: 1 })); bump.position.set(.78, 2.72, -.29); phone.add(bump);
  [[1.12, 3.08], [1.12, 2.36], [.43, 2.72]].forEach(([x, y]) => { [[.31, .12, metal], [.25, .135, new T.MeshPhysicalMaterial({ color: 0x07090d, roughness: .05, metalness: .5, clearcoat: 1 })]].forEach(([r, d, m]) => { const c = new T.Mesh(new T.CylinderGeometry(r, r, d, 40), m); c.rotation.x = Math.PI / 2; c.position.set(x, y, -.35); phone.add(c); }); });
  scene.add(phone);

  // ---- mouvement
  let want = 0, now = 0, spin = 1, from = 0, dx = 0, dy = 0, drag = null, seen = true, last = 0;
  const yaw = [-.5, .42, -.36, .46, -.42, .4], fit = () => { const w = box.clientWidth, h = box.clientHeight; ren.setPixelRatio(Math.min(devicePixelRatio, 2)); ren.setSize(w, h); cam.aspect = w / h; cam.position.z = Math.max(17.6, 10.4 / cam.aspect); cam.updateProjectionMatrix(); };
  new ResizeObserver(fit).observe(box); fit();
  const pick = () => { const m = innerHeight * (innerWidth <= 820 ? .8 : .5); let b = 0, d = 1e9; steps.forEach((s, i) => { const r = s.getBoundingClientRect(), q = Math.abs(r.top + r.height / 2 - m); if (q < d) { d = q; b = i; } }); want = b; steps.forEach((s, i) => s.classList.toggle('on', i === b)); box.setAttribute('aria-label', steps[b].dataset.alt); };
  addEventListener('scroll', pick, { passive: true }); addEventListener('resize', pick); pick();
  new IntersectionObserver(e => { seen = e[0].isIntersecting; }).observe(box);
  box.addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY, dx, dy]; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (drag) { dx = drag[2] + (e.clientX - drag[0]) * .009; dy = Math.max(-.5, Math.min(.5, drag[3] + (e.clientY - drag[1]) * .004)); } });
  ['pointerup', 'pointercancel'].forEach(n => box.addEventListener(n, () => { drag = null; }));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const tick = ms => {
    requestAnimationFrame(tick); const dt = Math.min(.2, (ms - last) / 1000); last = ms; if (!seen) return;
    if (spin >= 1 && want !== now) { from = now; now = want; spin = calm ? 1 : 0; if (calm) { mat.map = tex[now]; } }
    if (spin < 1) { spin = Math.min(1, spin + dt / 1.05); if (spin > .5) mat.map = tex[now]; }
    if (!drag) { dx *= Math.pow(.03, dt); dy *= Math.pow(.03, dt); }
    const e = ease(spin), s = calm ? 0 : Math.sin(ms / 1500);
    phone.rotation.set(.07 + s * .025 + dy, yaw[from] + (yaw[now] - yaw[from]) * e + (spin < 1 ? e * Math.PI * 2 : 0) + dx + s * .05, -.03 + s * .012); phone.position.y = s * .09;
    ren.render(scene, cam);
  };
  requestAnimationFrame(tick);
  window.__tel = { ok: true, get now() { return now; } };
})();
