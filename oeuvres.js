/* Page Œuvres. Les projets gravitent autour du Manifeste : une orbite par année, la plus récente au plus près.
   Les projets viennent de projets.js, leur pictogramme du dossier images/pictos. */
(() => {
  const scene = document.getElementById('espace'); if (!scene) return;
  const liste = scene.querySelector('#orbites'), fond = scene.querySelector('.anneaux'), centre = scene.querySelector('.centre');
  /* la peinture et les dessins ont leur propre page ; ils courent sur plusieurs années (y ne sert qu’à les placer) */
  const TOUT = [...O, {id:'peinture', y:'2024', depuis:2018, fin:2024, haut:.725, t:'Peinture', s:'2018 — 2024', lien:'peinture.html'}, {id:'dessins', y:'2019', depuis:2018, fin:2024, haut:-.93, droite:.8, t:'Dessins', s:'2018 — 2024', lien:'dessins.html'}];
  const RAD = Math.PI / 180;

  /* place de chaque œuvre sur son orbite, en degrés (0 = à droite, 90 = en haut) */
  const COMPLET = ['hamlet', 'emission', 'moliere', 'peinture', 'dessins'];   // ceux dont le sous-titre s’affiche
  const PLACE = {culture:0, atelier:180, zone:350, polysemie:31, csan:90, miss:300, tsahal:58, emission:143, fete:243, moliere:197, cleo:320, hamlet:3, peinture:90};
  /* bord de chaque anneau, du centre à l’extérieur (1 = le bord du rose) : le dernier est plus large, pour laisser une marge */
  const BORDS_TEL = [.2, .218, .236, .254, .272, .37, .455, .535, .605, .68, .755, .815, .895, 1];
  const BORDS = [.13, .17, .21, .25, .29, .37, .445, .51, .585, .67, .75, .81, .885, 1];
  const COULEURS = ['#E55F9E','#E767A2','#E96EA6','#EB75AB','#ED7DB0','#EF87B7','#F193BF','#F3A0C6','#F5ACCE','#F7B9D5','#F9C5DD','#FAD1E4','#FCE3EE'];

  /* les années à venir ont déjà leur orbite, vide, au plus près du Manifeste ; leur date apparaît au survol */
  const PRESENT = Math.max(...O.map(o => +o.y)), AVENIR = [2030, 2029, 2028, 2027].filter(an => an > PRESENT);
  const DEBUT = Math.min(...O.map(o => +o.y)), ANS = [...AVENIR, ...Array.from({length:PRESENT - DEBUT + 1}, (_, i) => PRESENT - i)], rang = o => ANS.indexOf(+o.y);
  const anneaux = ANS.map((an, k) => { const g = document.createElement('div'); if (an >= PRESENT) g.classList.add(an > PRESENT ? 'avenir' : 'present'); g.style.setProperty('--c', COULEURS[Math.min(k, COULEURS.length - 1)]); g.style.setProperty('--k', k);
    g.innerHTML = `<i></i><span>${an}</span>`; fond.prepend(g); return g; });

  const P = TOUT.map((o, i) => { const li = document.createElement('li'), k = rang(o);
    li.innerHTML = `<a href="${o.lien || 'projet.html#' + o.id}"><img alt="" src="images/pictos/${o.id}.webp" style="--i:${i}"><span class="nom"><b>${o.t}</b>${COMPLET.includes(o.id) ? `<i>${o.s.replace('-', '\u2011')}</i>` : ''}${o.ar ? `<i lang="ar" dir="rtl">${o.ar}</i>` : ''}${o.lien ? '' : `<small>${o.depuis ? o.depuis + ' — ' + o.fin : o.y}</small>`}</span></a>`;
    li.className = o.id; liste.append(li); const a = li.firstChild, p = {o, i, k, a, angle:PLACE[o.id] ?? i * 137}; a.style.setProperty('--k', o.haut ? ANS.length - 1 : k);
    const allumer = oui => anneaux.forEach((g, n) => ANS[n] >= (o.depuis || +o.y) && ANS[n] <= (o.fin || +o.y) && g.classList.toggle(o.depuis ? 'trace' : 'actif', oui));
    a.onpointerenter = e => e.pointerType === 'mouse' && allumer(true); a.onfocus = () => a.matches(':focus-visible') && allumer(true); a.onpointerleave = a.onblur = () => p !== choisi && allumer(false); p.allumer = allumer; return p; });
  /* sur téléphone, quelques œuvres s’écartent un peu pour ne pas se toucher */
  const PLACE_TEL = {csan:118, tsahal:46};
  let choisi = null;

  let R, W, H, cx, cy, milieux, petit, RY;
  function mesurer(){
    W = scene.clientWidth; petit = W < 820; scene.style.height = ''; H = scene.clientHeight; cx = W / 2; let rx = W * .487, ry = H * .445;
    if (petit) { rx = W * .485; ry = Math.min(rx * 1.12, 420); cy = 178 + ry; H = cy + ry + 150; scene.style.height = H + 'px'; R = W * .125; }
    else { cy = H * .54; R = Math.max(58, Math.min(106, W / 14.5, H / 8.2)); }
    [['--r', R], ['--cx', cx], ['--cy', cy]].forEach(([n, v]) => scene.style.setProperty(n, v + 'px')); const bords = (petit ? BORDS_TEL : BORDS).map(f => [rx * f, ry * f]); RY = ry;
    milieux = ANS.map((_, k) => [0, 1].map(i => (bords[k][i] + bords[k + 1][i]) / 2));
    milieux[ANS.length - 1] = bords[ANS.length].map(v => v * .86);
    anneaux.forEach((g, k) => { const [t, d] = g.children, [rx, ry] = milieux[k], [bx, by] = bords[k + 1], pose = (e, x, y, rx, ry) => Object.assign(e.style, {left:x - rx + 'px', top:y - ry + 'px', width:rx * 2 + 'px', height:ry * 2 + 'px'}); pose(g, cx, cy, bx, by); pose(t, bx, by, rx, ry);
      const x = cx, y = cy + ry;   // les dates, alignées sous le Manifeste
      Object.assign(d.style, {left:x - cx + bx + 'px', top:y - cy + by + 'px'}); });
    Object.assign(centre.style, {left:cx + 'px', top:cy + 'px', width:bords[0][0] * 2 + 'px', height:bords[0][1] * 2 + 'px'});
  }
  /* Peinture et Dessins se font face : leur titre se loge entre deux lignes grises, jamais dessus, et l’icône se pose au-dessus. Dessins est un peu à droite, pour laisser les dates au centre */
  const entre = p => { const ry = RY, r = petit ? R : Math.min(R * .9, (ry * .275 - 14) * .95); p.a.style.setProperty('--r', r + 'px'); return [cx + R * (petit ? 0 : p.o.droite || 0), cy - ry * (petit ? p.o.haut < 0 ? -.82 : .8 : p.o.haut) - (petit ? 0 : 14 + r * .52)]; };
  /* les titres restent en place ; seules les icônes flottent, à peine (oeuvres.css). Le milieu du titre est posé sur la ligne de son année, l’icône juste au-dessus */
  const poser = () => { P.forEach(p => { p.a.style.removeProperty('--r'); const a = ((petit && PLACE_TEL[p.o.id]) || p.angle) * RAD, [rx, ry] = milieux[p.k], [x, y] = p.o.haut ? entre(p) : [Math.min(W - R * (petit ? .62 : 0), cx + Math.cos(a) * rx), cy - Math.sin(a) * ry - (petit ? 0 : R * .52 + p.a.lastChild.offsetHeight / 2)]; p.a.style.transform = `translate(${x}px,${y}px)`; p.x = x; p.y = y; }); degager(); };
  /* les lignes grises s’interrompent derrière les titres, comme les courbes d’une carte */
  const degager = () => { const z = petit ? 0 : fond.getBoundingClientRect().width / W || 1, noms = petit ? [] : P.map(p => { const n = p.a.lastChild, l = Math.max(...[...n.children].filter(e => e.tagName !== 'SMALL').map(e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect().width / z; })); return [p.x - cx, p.y - cy + n.offsetTop + n.offsetHeight / 2, l / 2, n.offsetHeight / 2]; });
    anneaux.forEach((g, k) => { const [rx, ry] = milieux[k], trous = noms.filter(([x, y, l, h]) => { let dans = 0, hors = 0; for (let i = -6; i <= 6; i++) for (const j of [-1, 0, 1]) Math.hypot((x + i / 6 * l) / rx, (y + j * h) / ry) < 1 ? dans = 1 : hors = 1; return dans && hors; });
      g.firstChild.style.setProperty('--trous', trous.map(([x, y, l, h]) => `radial-gradient(${l * 1.2 + 10}px ${h * 1.3 + 6}px at ${x + rx}px ${y + ry}px,transparent 78%,#000)`).join(',') || 'linear-gradient(#000,#000)'); }); };
  mesurer(); poser(); addEventListener('resize', () => { mesurer(); poser(); }); document.fonts.ready.then(poser);
  /* zoom : la molette (ou deux doigts) agrandit là où pointe la souris, puis on fait glisser pour se déplacer. Dézoomé, la page défile normalement */
  const zoom = scene.querySelector('.zoom'), DOUX = !matchMedia('(prefers-reduced-motion:reduce)').matches, MAX = 3.5, entier = () => petit && but.z < 1.3;
  let but = {x:0, y:0, z:1}, vue = {...but}, image = 0, defile = 0, prise = null, glisse = false, dernier = 0;
  const borner = () => { but.x = Math.min(0, Math.max(W * (1 - but.z), but.x)); but.y = Math.min(0, Math.max(H * (1 - but.z), but.y)); };
  const avancer = () => { let reste = 0; for (const c in vue) { const d = but[c] - vue[c]; if (DOUX && Math.abs(d) > (c === 'z' ? .002 : .3)) { vue[c] += d * .22; reste = 1; } else vue[c] = but[c]; }
    scene.style.setProperty('--z', vue.z); zoom.style.transform = vue.z === 1 && !reste ? '' : `translate(${vue.x}px,${vue.y}px) scale(${vue.z})`; image = reste ? requestAnimationFrame(avancer) : 0; };
  const aller = () => { borner(); scene.classList.toggle('pres', but.z > 1); image ||= requestAnimationFrame(avancer); };
  const reculer = () => { but = {x:0, y:0, z:1}; aller(); };
  addEventListener('scroll', () => { defile = performance.now(); }, {passive:true});
  scene.addEventListener('wheel', e => { const t = performance.now(), elan = t - dernier < 250;   // l’élan du dézoom ne fait pas défiler la page
    if (but.z === 1 && elan && e.deltaY >= 0) { dernier = t; return e.preventDefault(); }
    if ((!e.ctrlKey && but.z === 1 && (e.deltaY >= 0 || scrollY > 2 || performance.now() - defile < 400))) return;
    e.preventDefault(); dernier = t; const pas = Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 30 : 1))), z = Math.min(MAX, Math.max(1, but.z * Math.exp(-pas * (e.ctrlKey ? .012 : .004)))), b = scene.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, k = z / but.z;
    if (z < 1.01) return reculer(); but = {x:x - (x - but.x) * k, y:y - (y - but.y) * k, z}; aller(); }, {passive:false});
  const doigts = new Map(), viser = (x, y, z) => { z = Math.min(MAX, Math.max(1, z)); const k = z / but.z; if (z < 1.05) return reculer(); but = {x:x - (x - but.x) * k, y:y - (y - but.y) * k, z}; aller(); };
  let ecart = 0, touche = null;
  scene.addEventListener('pointerdown', e => { glisse = false; if (e.target.closest('.outils')) return; doigts.set(e.pointerId, e); if (doigts.size === 2) { const [a, b] = [...doigts.values()]; ecart = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); prise = null; glisse = true; } else if (but.z > 1 && !e.button) prise = {x:e.clientX - but.x, y:e.clientY - but.y, X:e.clientX, Y:e.clientY}; });
  addEventListener('pointermove', e => {
    if (doigts.has(e.pointerId)) doigts.set(e.pointerId, e);
    if (doigts.size === 2) { const [a, b] = [...doigts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), r = scene.getBoundingClientRect(); viser((a.clientX + b.clientX) / 2 - r.left, (a.clientY + b.clientY) / 2 - r.top, but.z * d / ecart); ecart = d; return; }
    if (!prise) return; if (!glisse && Math.hypot(e.clientX - prise.X, e.clientY - prise.Y) < 5) return; glisse = true; scene.classList.add('tenu'); but.x = e.clientX - prise.x; but.y = e.clientY - prise.y; aller(); });
  ['pointerup', 'pointercancel'].forEach(n => addEventListener(n, e => { doigts.delete(e.pointerId); prise = null; scene.classList.remove('tenu'); }));
  scene.addEventListener('click', e => { if (glisse) { e.preventDefault(); e.stopPropagation(); glisse = false; return; }
    if (e.target.closest('.outils')) return; const r = scene.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, lien = e.target.closest('#orbites a');
    if (petit && lien && e.detail) { const p = P.find(p => p.a === lien); if (p !== choisi) { e.preventDefault(); choisir(p); } return; }   // sur téléphone, un premier appui présente l’œuvre dans le cartel, le second l’ouvre
    if (petit && !e.target.closest('a')) { const t = performance.now(); if (touche && t - touche < 320) { but.z > 1 ? reculer() : viser(x, y, 2.6); touche = null; } else touche = t; } }, true);
  scene.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => viser(W / 2, petit ? cy : H / 2, but.z * (b.dataset.zoom > 0 ? 1.7 : 1 / 1.7)));
  scene.addEventListener('dragstart', e => e.preventDefault());
  scene.addEventListener('focusin', e => { if (but.z > 1 && e.target.matches(':focus-visible')) reculer(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && but.z > 1) reculer(); });
  addEventListener('resize', reculer);
  document.getElementById('distance').textContent = PRESENT - Math.min(...ANS);   // une année-lumière par année de travail

  /* sur téléphone, les titres sont aussi en liste sous le système */
  const titres = document.createElement('ul'); titres.className = 'titres wrap'; titres.innerHTML = TOUT.map(o => `<li><a href="${o.lien || 'projet.html#' + o.id}"><b>${o.t}</b><span>${o.lien ? '2018 — 2024' : o.y}</span></a></li>`).join(''); scene.after(titres);

  /* sur téléphone, les noms ne sont pas posés sur les orbites (ils s’y chevauchent) : un cartel, comme au musée, présente l’œuvre touchée */
  const cartel = document.createElement('div'); cartel.className = 'cartel';
  cartel.innerHTML = `<button type="button" class="prec" aria-label="Œuvre précédente"><svg viewBox="0 0 24 24"><path d="M14.5 6l-6 6 6 6"/></svg></button><a class="fiche" href="#"><span class="mono">Touchez une icône</span><b>Œuvres</b><i>ou suivez les flèches</i></a><button type="button" class="suiv" aria-label="Œuvre suivante"><svg viewBox="0 0 24 24"><path d="M9.5 6l6 6-6 6"/></svg></button>`;
  scene.append(cartel); const fiche = cartel.querySelector('.fiche');
  fiche.onclick = e => { if (!choisi) { e.preventDefault(); choisir(P[0]); } };
  function choisir(p){ if (choisi) { choisi.allumer(false); choisi.a.classList.remove('choisi'); } choisi = p; p.allumer(true); p.a.classList.add('choisi'); scene.classList.add('focus');
    const o = p.o; fiche.href = p.a.getAttribute('href'); fiche.innerHTML = `<span class="mono">${o.lien ? o.s : o.y}</span><b>${o.t}</b><i>${o.lien ? 'La série' : o.s.replace('-', '‑')}</i><em>Voir ↗</em>`;
    fiche.animate?.([{opacity:0, translate:'0 6px'}, {opacity:1, translate:'0 0'}], {duration:280, easing:'ease-out'});
    if (but.z > 1) { const m = new DOMMatrix(getComputedStyle(p.a).transform); but = {x:W / 2 - m.e * but.z, y:cy - m.f * but.z, z:but.z}; aller(); } }
  cartel.querySelector('.prec').onclick = () => choisir(P[((choisi ? P.indexOf(choisi) : 0) - 1 + P.length) % P.length]);
  cartel.querySelector('.suiv').onclick = () => choisir(P[choisi ? (P.indexOf(choisi) + 1) % P.length : 0]);

  /* ---------- L’entrée : le système se déploie, et chaque œuvre arrive avec son orbite ---------- */
  const garde = (n, v) => { try { return v === undefined ? sessionStorage.getItem(n) : sessionStorage.setItem(n, v); } catch { return v === undefined && n === 'oeuvres-vue' && /projet|peinture|dessins/.test(document.referrer) ? '1' : null; } };
  const son = scene.querySelector('.son');
  let audio = null, sortie = null, muet = garde('oeuvres-muet') === '1', minuteur = 0;
  const etatSon = () => { const on = !muet && audio?.state === 'running'; son.setAttribute('aria-pressed', on); son.setAttribute('aria-label', on ? 'Couper le son' : 'Rejouer l’entrée avec le son'); };
  const ouvrirSon = () => { if (muet) return; try { audio ||= new AudioContext(); audio.onstatechange = etatSon; audio.resume().catch(() => {}); } catch {} };
  /* le son du déploiement : une onde grave qui monte, puis s’éteint */
  const jouerSon = () => { const t = audio.currentTime + .01; sortie = audio.createGain(); sortie.gain.value = .9; sortie.connect(audio.destination);
    [55, 82.4, 110.2].forEach((f, i) => { const o = audio.createOscillator(), v = audio.createGain(); o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 1.5, t + 1.9); v.gain.setValueAtTime(.0001, t); v.gain.exponentialRampToValueAtTime(.05 / (i + 1), t + .7); v.gain.exponentialRampToValueAtTime(.0001, t + 2.5); o.connect(v).connect(sortie); o.start(t); o.stop(t + 2.6); }); };
  const finir = () => { clearTimeout(minuteur); scene.classList.remove('deploie'); if (sortie) { sortie.gain.setTargetAtTime(0, audio.currentTime, .25); sortie = null; } };
  const entrer = () => { finir(); void scene.offsetWidth; scene.classList.add('la', 'deploie'); if (!muet && audio?.state === 'running') jouerSon(); minuteur = setTimeout(() => scene.classList.remove('deploie'), 3800); };
  son.onclick = () => { if (son.getAttribute('aria-pressed') === 'true') { muet = true; garde('oeuvres-muet', '1'); finir(); etatSon(); return; }
    muet = false; garde('oeuvres-muet', '0'); ouvrirSon(); (audio ? audio.resume() : Promise.resolve()).then(() => { etatSon(); reculer(); entrer(); }); };
  ['pointerdown', 'wheel', 'keydown'].forEach(n => addEventListener(n, e => { if (scene.classList.contains('deploie') && !e.target.closest?.('.son')) finir(); }, {passive:true}));
  /* l’entrée se joue à la première visite et depuis le menu, pas au retour d’une œuvre */
  const jouer = DOUX && (garde('oeuvres-jouer') === '1' || garde('oeuvres-vue') !== '1'); garde('oeuvres-jouer', '0'); garde('oeuvres-vue', '1');
  if (jouer) { ouvrirSon(); Promise.all([document.fonts.ready, ...P.map(p => p.a.firstChild.decode().catch(() => {}))]).then(() => setTimeout(entrer, 120)); } else scene.classList.add('la');

  /* ---------- Téléphone : le système déroulé. Les orbites deviennent des bandes, une par année, la plus récente au plus près du Manifeste ---------- */
  const der = document.createElement('section'); der.className = 'deroule'; der.setAttribute('aria-label', 'Les projets, une bande par année');
  /* une œuvre qui court sur plusieurs années (Molière, CSAN) porte sa durée, et trace ses bandes quand elle s’allume */
  const ligne = o => `<a class="d-oeuvre" href="${o.lien || 'projet.html#' + o.id}"${o.depuis && !o.lien ? ` data-depuis="${o.depuis}" data-fin="${o.fin}"` : ''}><img alt="" src="images/pictos/${o.id}.webp" loading="lazy"><span><b>${o.t}</b><i>${o.s.replace('-', '‑')}</i>${o.ar ? `<i lang="ar" dir="rtl">${o.ar}</i>` : ''}${o.depuis && !o.lien ? `<small>${o.depuis} — ${o.fin}</small>` : ''}</span><em aria-hidden="true">↗</em></a>`;
  const bandes = ANS.map((an, k) => { const ici = O.filter(o => +o.y === an); return {an, k, ici}; });
  der.innerHTML = `<div class="d-tete"><h1>Œuvres</h1><p class="mono">Une orbite par année,<br>la plus récente au plus près du Manifeste</p></div>
    <a class="d-centre" href="recherche.html">Manifeste</a>
    <div class="d-bandes">${bandes.map(({an, k, ici}) => `<div class="d-bande${ici.length ? '' : ' vide'}${an > PRESENT ? ' avenir' : ''}" data-an="${an}" style="--c:${COULEURS[Math.min(k, COULEURS.length - 1)]};--n:${ANS.length + 2 - k}"><span class="d-an">${an}</span>${ici.map(ligne).join('')}</div>`).join('')}
      <div class="d-bande series" style="--c:#FDEEF4;--n:1"><span class="d-an">2018 — 2024</span>${TOUT.filter(o => o.lien).map(o => ligne({...o, s:'Série'})).join('')}</div></div>`;
  scene.after(der);
  /* l’œuvre au milieu de l’écran s’allume, comme au survol sur ordinateur */
  const oeuvres = [...der.querySelectorAll('.d-oeuvre')];
  let allume = null, attente = 0; const centrer = () => { attente = 0; if (!der.offsetParent) return; const m = innerHeight / 2; let mieux = null, d = 1e9; oeuvres.forEach(a => { const r = a.getBoundingClientRect(), e = Math.abs(r.top + r.height / 2 - m); if (e < d) { d = e; mieux = a; } }); if (d > innerHeight * .4) mieux = null; if (mieux !== allume) { allume?.classList.remove('ici'); mieux?.classList.add('ici'); allume = mieux; const de = +mieux?.dataset.depuis, a = +mieux?.dataset.fin; der.querySelectorAll('.d-bande[data-an]').forEach(b => b.classList.toggle('trace', b.dataset.an >= de && b.dataset.an <= a)); } };
  addEventListener('scroll', () => { attente ||= requestAnimationFrame(centrer); }, {passive:true}); addEventListener('resize', centrer); centrer();
  const parait = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); parait.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
  oeuvres.forEach(a => { parait.observe(a); });
  etatSon();
})();
