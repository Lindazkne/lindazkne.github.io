/* Construit la page d'une œuvre à partir de projets.js (projet.html?p=identifiant) */
/* Visionneuse vidéo : un clic sur l’image ouvre une salle pleine page à la couleur du projet, et c’est là qu’on lance la vidéo */
function cinema(racine, an){
  const vignettes = racine.querySelectorAll('[data-video]'); if (!vignettes.length) return;
  const c = document.createElement('dialog'), ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  c.className = 'cinema';
  c.innerHTML = `<div class="salle"><div class="enseigne"><div><b></b><small>${an}</small></div><button type="button" class="trait fermer" aria-label="Fermer">${ico('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>
    <div class="ecran"><video playsinline preload="metadata"></video><button type="button" class="rond lancer" aria-label="Lancer la vidéo">${ico('<path d="M8.500 5.500v13l10.500-6.500z"/>')}</button>
    <div class="commandes"><button type="button" class="trait jouer" aria-label="Lecture">${ico('<path class="lire" d="M8.500 5.500v13l10.500-6.500z"/><path class="pauser" d="M9 6.500v11M15 6.500v11"/>')}</button>
      <time>0:00</time><input type="range" min="0" max="1" step="any" value="0" aria-label="Position dans la vidéo"><time>–:––</time>
      <button type="button" class="trait son" aria-label="Couper le son">${ico('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z"/><path class="ondes" d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/><path class="muet" d="M16 9.500l5 5m0-5l-5 5"/>')}</button>
      <button type="button" class="trait grand" aria-label="Plein écran">${ico('<path d="M5 10V5h5M14 5h5v5M19 14v5h-5M10 19H5v-5"/>')}</button></div></div></div>`;
  document.body.append(c);
  const $ = s => c.querySelector(s), l = $('.salle'), v = $('video'), pos = $('input'), [ecoule, total] = c.querySelectorAll('time');
  const duree = s => isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '–:––';
  const basculer = () => v.paused ? v.play().catch(() => {}) : v.pause();
  let morceaux = [], debuts = [0], ici = 0, prete;
  const fin = () => morceaux.length > 1 ? debuts[morceaux.length] : v.duration, temps = () => debuts[ici] + v.currentTime;
  const monter = liste => { morceaux = liste.split('|').map(x => x.split('#')); debuts = [0]; morceaux.forEach(([, d]) => debuts.push(debuts.at(-1) + +(d || 0))); ici = 0; v.src = morceaux[0][0]; };
  const aller = (s, lire = !v.paused) => { const k = morceaux.length > 1 ? Math.max(0, morceaux.findLastIndex((_, n) => debuts[n] <= s)) : 0, t = s - debuts[k];
    if (k === ici) v.currentTime = t; else { ici = k; v.removeAttribute('poster'); v.src = morceaux[k][0]; v.currentTime = t; if (lire) v.play().catch(() => {}); } };
  v.onended = () => { if (ici < morceaux.length - 1) aller(debuts[ici + 1], true); };
  v.addEventListener('timeupdate', () => { if (ici < morceaux.length - 1 && v.duration - v.currentTime < 20 && prete !== ici + 1) { prete = ici + 1; const x = document.createElement('video'); x.preload = 'auto'; x.muted = true; x.src = morceaux[prete][0]; v.suivante = x; } });   // le morceau suivant se charge avant la fin
  const placer = () => { const t = fin() ? temps() / fin() : 0; pos.value = t; pos.style.setProperty('--t', t); pos.setAttribute('aria-valuetext', duree(temps())); ecoule.textContent = duree(temps()); total.textContent = duree(fin()); };
  const suivre = () => { placer(); if (!v.paused) requestAnimationFrame(suivre); };
  const etat = () => { l.classList.toggle('joue', !v.paused); $('.jouer').setAttribute('aria-label', v.paused ? 'Lecture' : 'Pause'); reveiller(); };
  let essais = 0, repos, video = '';
  const deplier = b => { const r = b.getBoundingClientRect(), p = `inset(${Math.max(0, r.top)}px ${innerWidth - r.right}px ${Math.max(0, innerHeight - r.bottom)}px ${r.left}px round 24px)`; if (!matchMedia('(prefers-reduced-motion:reduce)').matches) l.animate([{clipPath:p}, {clipPath:'inset(0px 0px 0px 0px round 0px)'}], {duration:700, easing:'cubic-bezier(.7,0,.15,1)'}); };
  vignettes.forEach(b => b.onclick = () => { const yt = b.dataset.video.startsWith('yt:'); l.classList.toggle('yt', yt); if (yt) { v.removeAttribute('src'); video = b.dataset.video; } else if (video !== b.dataset.video) { monter(video = b.dataset.video); essais = 0; } v.poster = b.querySelector('img').src; $('b').textContent = b.dataset.titre; c.showModal(); document.documentElement.classList.add('fige'); $('.lancer').focus({focusVisible:false}); placer(); deplier(b); });
  const plein = oui => { l.classList.toggle('plein', oui); $('.grand').setAttribute('aria-label', oui ? 'Quitter le plein écran' : 'Plein écran'); reveiller(); };
  const reveiller = () => { l.classList.remove('calme'); clearTimeout(repos); repos = setTimeout(() => !v.paused && l.classList.add('calme'), 2600); };
  const quitter = () => { if (document.fullscreenElement) document.exitFullscreen(); plein(false); };
  $('.jouer').onclick = v.onclick = basculer;
  /* les vidéos longues sont sur YouTube : le lecteur s'ouvre dans la même salle, seulement après le clic */
  $('.lancer').onclick = () => { if (!l.classList.contains('yt')) return basculer(); const f = document.createElement('iframe'); f.className = 'yt-lecteur'; f.src = `https://www.youtube-nocookie.com/embed/${video.slice(3)}?autoplay=1&rel=0&modestbranding=1`; f.allow = 'autoplay; encrypted-media; fullscreen; picture-in-picture'; f.allowFullscreen = true; f.title = $('b').textContent; $('.ecran').append(f); l.classList.add('lance'); };
 $('.fermer').onclick = () => c.close();
  c.onclick = e => { if (e.target === l) c.close(); };
  c.onclose = () => { v.pause(); c.querySelector('.yt-lecteur')?.remove(); l.classList.remove('lance'); quitter(); document.documentElement.classList.remove('fige'); };
  c.oncancel = e => { if (l.classList.contains('plein')) { e.preventDefault(); quitter(); } };
  v.onplay = () => { l.classList.add('lance'); etat(); suivre(); }; v.onpause = etat;
  v.onloadedmetadata = v.ontimeupdate = v.onseeked = placer;
  v.onerror = () => { if (!v.currentTime || essais++ > 4) return; const t = v.currentTime; v.load(); v.currentTime = t; v.play().catch(() => {}); };   // chargement coupé : on reprend au même endroit
  pos.oninput = () => { if (fin()) { aller(pos.value * fin()); placer(); } };
  pos.onkeydown = e => { const d = {ArrowRight:5, ArrowUp:5, ArrowLeft:-5, ArrowDown:-5}[e.key]; if (d && fin()) { e.preventDefault(); aller(Math.min(fin() - .1, Math.max(0, temps() + d))); } };
  $('.son').onclick = () => { v.muted = !v.muted; l.classList.toggle('coupe', v.muted); $('.son').setAttribute('aria-label', v.muted ? 'Remettre le son' : 'Couper le son'); };
  /* si le navigateur refuse le plein écran, la vidéo remplit la fenêtre */
  $('.grand').onclick = () => { if (l.classList.contains('plein')) return quitter(); if (!l.requestFullscreen && v.webkitEnterFullscreen) return v.webkitEnterFullscreen(); plein(true); l.requestFullscreen?.().catch(() => {}); };
  l.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) plein(false); });
  ['pointermove', 'pointerdown', 'focusin'].forEach(n => l.addEventListener(n, reveiller));
}

(() => {
  const racine = document.querySelector('#projet');
  if (!racine) return cinema(document, '');
  const id = location.hash.slice(1) || new URLSearchParams(location.search).get('p') || O[0].id;
  window.addEventListener('hashchange', () => location.reload());
  const SEULE = window.PAGE_SEULE;   // page hors atlas (Ateliers et transmission) : mêmes blocs, sans œuvre précédente ni suivante
  const i = SEULE ? 0 : Math.max(0, O.findIndex(o => o.id === id));
  const o = SEULE || O[i];
  const TEINTES = {2018:'#F3B6D0',2019:'#EE9DC1',2021:'#E982B0',2022:'#E5609C',2023:'#E44D94',2024:'#E23A8B',2025:'#E6007E',2026:'#B8005E'};
  const COULEURS = {hamlet:'#B7B4F2', cleo:'#F2B45C', moliere:'#A9DDBB', emission:'#9DBFF5', fete:'#FFD65C', tsahal:'#5C7DFF', polysemie:'#9DB8F2', zone:'#8FDDE0', miss:'#F5A3C7', csan:'#F0705F', atelier:'#FFB08A', icono:'#C9B8E8', culture:'#C7A8F5', transmission:'#9FDDBE'};
  document.body.style.setProperty('--c', COULEURS[o.id]);
  const VERRE = {tsahal:'#5C7DFF', zone:'#6FCFD6', hamlet:'#A9A4F0', cleo:'#F2A65C'}; if (VERRE[o.id]) document.body.style.setProperty('--v', VERRE[o.id]);   // couleur de la visionneuse, rose sinon
  document.title = `${o.t} · Linda Zineb Kaine`;
  racine.style.setProperty('--teinte', TEINTES[o.y] || TEINTES[2026]);

  const fig = (src, leg, credit, r) => `<figure${r ? ` style="--r:${r}"` : ''}><img src="${src}" alt="${(leg || '').replace('<br>', ', ')}" loading="lazy">${leg || credit ? `<figcaption><span>${leg || ''}</span>${credit ? `<span class="credit">${credit}</span>` : ''}</figcaption>` : ''}</figure>`;

  const insec = x => x.replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");   // espaces insécables
  const bloc = b => {
    switch (b.k) {
      case 'texte': { const t = b.p.map(insec).join('</p><p>').replace(/<mark>/g, '<mark class="surligne">');   // même cartouche que la Biographie et le Manifeste
        return `<section class="p-carte surface revele"><h2 class="sur-titre mono">${b.h}</h2><div class="${b.p.every(x => x.startsWith('<b>')) ? 'liste' : b.p.length > 1 ? 'texte' : 'court'}"><p>${t}</p></div>${b.refs ? `<div class="p-refs">${b.refs.map(([s, l]) => `<figure><img src="${s}" alt="${l}" loading="lazy"><figcaption>${l.replace(' · ', '<br>')}</figcaption></figure>`).join('')}</div>` : ''}</section>`; }
      case 'recit': return `<details class="p-carte surface p-recit revele"><summary><span><span class="sur-titre mono">${b.h}</span><b>${b.sous}</b></span><i aria-hidden="true"></i></summary>
          ${b.dates.map(([d, t, ...p]) => `<div class="r-date"><time>${d}</time><div><h3>${t}</h3>${p.map(x => `<p>${insec(x).replace(/<mark>/g, '<mark class="surligne">')}</p>`).join('')}</div></div>`).join('')}
          ${b.notions ? `<h2 class="sur-titre mono">${b.h2}</h2><div class="r-notions">${b.notions.map(([n, t, p]) => `<div><a href="recherche.html#notion-${n}">${t}</a><p>${insec(p)}</p></div>`).join('')}</div>` : ''}</details>`;
      case 'passage': return `<section class="p-carte surface p-passage revele" style="--n:${b.couches.length + 1}"><h2 class="sur-titre mono">${b.h}</h2><p class="dit">${b.p}</p>
          <div class="couche noms" style="--i:0"><b>Linda</b><i>Zineb</i></div><input type="range" min="0" max="1" step="any" value=".5" aria-label="De Paris à Casablanca"><div class="lieux"><button type="button" value="0">Paris</button><button type="button" value=".5">Les deux</button><button type="button" value="1">Casablanca</button></div>
          ${b.couches.map(([q, l, z, d], i) => `<div class="couche" style="--i:${i + 1}"><span class="mono">${q}</span><b>${l}</b><i><span lang="ary" dir="rtl">${d}</span><small>${z}</small></i></div>`).join('')}</section>`;
      case 'lire': return `<section class="p-carte surface p-lire revele"><div><h2 class="sur-titre mono">${b.h}</h2><p>${b.p}</p></div><button type="button" class="glace-btn">Lire le mémoire</button></section>`;
      case 'frises': return `<section class="p-frises revele"><div class="p-carte surface"><h2 class="sur-titre mono">${b.h}</h2><div class="texte">${b.p.map(x => `<p>${insec(x)}</p>`).join('')}</div></div>${b.imgs.map(([s, l]) => `<figure><img src="${s}" alt="${l}" loading="lazy"><figcaption>${l}</figcaption></figure>`).join('')}</section>`;
      case 'presse': return `<section class="p-carte surface p-presse revele"><img src="${b.img}" alt="${b.media} : ${b.t}" loading="lazy"><div><h2 class="sur-titre mono">Presse · ${b.media}</h2><p class="pr-t">${b.t}</p><p><mark class="surligne">«\u00a0${b.cit}\u00a0»</mark></p><p>${b.p}</p><p class="pr-s">Par ${b.par}, ${b.date}</p></div></section>`;
      case 'video': if (!b.src) return `<figure class="p-media revele"><div class="lecteur vide"><h2>${b.titre}</h2>${b.sous ? `<p>${b.sous}</p>` : ''}<span class="mono">Vidéo · bientôt ici</span></div></figure>`;
        return `<figure class="p-media revele"><button type="button" class="lecteur" data-video="${b.src}" data-titre="${b.leg}" aria-label="Voir la vidéo : ${b.leg}"><img src="${b.poster}" alt="" loading="lazy"><i class="rond" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8.500 5.500v13l10.500-6.500z"/></svg></i>${b.net ? "" : `<em>${b.leg}</em>`}</button></figure>`;
      case 'image': return `<figure class="p-media revele ${b.traite ? 'traite' : ''}"><img src="${b.src}" alt="${b.leg}" loading="lazy">
          <figcaption><span>${b.leg}</span>${b.credit ? `<span class="credit">${b.credit}</span>` : ''}</figcaption></figure>`;
      case 'galerie': return `<section class="p-galerie revele ${b.fond || ''}" data-cols="${b.cols}" style="--cols:${b.cols}"><div class="grille-g">${b.imgs.map(([s, l, r]) => fig(s, l, b.credit, r)).join('')}</div></section>`;
      case 'bandeau': { const x = O.find(y => y.id === b.id); return `<a class="p-bandeau revele" href="projet.html#${x.id}"><img src="${b.img}" alt="" loading="lazy"${b.pos ? ` style="object-position:${b.pos}"` : ''}><span><small>${x.type} · ${x.y}</small><b>${x.t}</b></span><i aria-hidden="true">→</i></a>`; }
      case 'citation': return `<figure class="p-cit revele"><p class="p-citation">${b.t}</p>${b.source ? `<figcaption class="mono">${b.source}</figcaption>` : ''}</figure>`;
      case 'bientot': return b.lien ? `<a class="p-bientot p-jouer revele" href="${b.lien}" target="_blank" rel="noopener"><div><h2>${b.h}</h2><p>${b.p}</p></div><span class="mono">${b.bouton}</span></a>` : `<section class="p-bientot revele"><div><h2>${b.h}</h2><p>${b.p}</p></div><span class="mono">Bientôt ici</span></section>`;
      case 'liens': return `<section class="p-liens revele"><h2>${b.h}</h2><div class="cartes-l">${b.ids.map(k => { const x = O.find(y => y.id === k); return x ? `<a href="projet.html#${x.id}"><img src="${x.vignette || `images/pictos/${x.id}.webp`}" alt=""><span><b>${x.t}</b><small>${x.type} · ${x.y}</small></span></a>` : ''; }).join('')}</div></section>`;
      case 'sequence': return `<section class="p-seq revele" data-seq><div class="seq-scene">${b.imgs.map((s, n) => `<img src="${s}" alt="${b.h}, image ${n + 1}" class="${n ? '' : 'actif'}" loading="lazy">`).join('')}</div>
          <div class="seq-barre"><div><b>${b.h}</b><span>${b.leg}</span></div><div class="seq-cmd"><button type="button" data-s="-1" aria-label="Image précédente">‹</button><button type="button" class="seq-pause" aria-label="Pause">❙❙</button><button type="button" data-s="1" aria-label="Image suivante">›</button></div></div>
          <div class="seq-points">${b.imgs.map((_, n) => `<i class="${n ? '' : 'actif'}"><em></em></i>`).join('')}</div></section>`;
      case 'chapitre': return `<div class="p-chapitre revele"><h2>${b.h}</h2><p>${b.p}</p></div>`;
      case 'note': return `<p class="p-note revele">${b.p}</p>`;
      case 'planche': return `<section class="p-planche revele ${b.cote ? 'cote' : ''} ${b.fond || ''}" style="--cols:${b.cols || 3};--ar:${b.ar || '4/3'}">
          ${b.h || b.p ? `<div class="pl-txt">${b.h ? `<h2>${b.h}</h2>` : ''}${(b.p || []).map(x => `<p>${x}</p>`).join('')}</div>` : ''}
          <div class="pl-grille">${b.imgs.map(([s, l]) => `<figure><button type="button" class="pl-vig" aria-label="Agrandir : ${l}"><img src="${s}" alt="${l}" loading="lazy"><span class="pl-loupe" aria-hidden="true">⤢</span></button><figcaption>${l}</figcaption></figure>`).join('')}</div></section>`;
      case 'pioche': return `<section class="p-pioche revele" data-dossier="${b.dossier}" data-n="${b.n}"><div><h2>${b.h}</h2><small>${b.sous}</small>${b.p.map(x => `<p>${insec(x)}</p>`).join('')}<button type="button" class="glace-btn piocher">Piocher une carte</button></div>
          <button type="button" class="paquet piocher" aria-label="Piocher une carte"><img src="${b.dos}" alt="" loading="lazy"></button><div class="tiree" aria-live="polite"><img src="${b.dossier}05.jpg" alt="Carte du jeu" loading="lazy"></div></section>`;
      case 'tableaux': { const T = Object.fromEntries(b.liste.map(t => [t[0], t])), im = (n, alt) => `<figure style="--r:${b.r[n]}"><img src="${b.dossier}${n}.jpg" alt="${alt}" loading="lazy"></figure>`;
        const auteur = ([, , nom, an]) => `${nom === 'Gravure anonyme' ? 'une gravure anonyme' : nom}${an ? `, ${an}` : ''}`;
        return `<section class="p-galerie p-fresque revele"><h2 class="sur-titre mono">Les peintures</h2>${b.peintures.map(l => `<div class="suite-im">${l.map(k => im('modele-' + k, `${T[k][1]}. ${T[k][2]}${T[k][3] ? `, ${T[k][3]}` : ''}`)).join('')}</div>`).join('')}</section>
          <section class="p-galerie p-fresque vivants"><h2 class="sur-titre mono">${b.h}</h2>${b.rangs.map(l => `<div class="rang revele">${l.map(k => { const t = T[k], j = t[4];
            return `<div class="poly" style="--r:${j.reduce((s, x) => s + b.r[`${k}-${x}`], 0)}"><div class="suite-im">${j.map(x => im(`${k}-${x}`, `Tableau ${t[1]}, jour ${x}`)).join('')}</div><p><b>${t[1]}</b>D’après ${auteur(t)}<span>${j.length > 1 ? 'Jours' : 'Jour'} ${j.join(', ').replace(/, (\d)$/, ' et $1')}</span></p></div>`; }).join('')}</div>`).join('')}</section>`; }
      case 'diapo': return `<section class="p-diapo revele" data-diapo><div class="dp-txt"><span class="mono">Diaporama · ${b.imgs.length} images</span><h2>${b.h}</h2><p>${b.leg}</p>
          <button type="button" class="glace-btn dp-ouvrir">Voir le diaporama <span aria-hidden="true">⤢</span></button></div>
          <button type="button" class="dp-apercu" aria-label="Ouvrir le diaporama">${b.imgs.map((s, n) => `<img src="${s}" alt="${b.h}, image ${n + 1}" class="${n === (b.depart || 0) ? 'actif' : ''}" loading="lazy">`).join('')}<span class="dp-play" aria-hidden="true"></span></button></section>`;
      default: return '';
    }
  };

  const prec = O[(i - 1 + O.length) % O.length], suiv = O[(i + 1) % O.length];
  racine.innerHTML = `
    ${SEULE ? '' : '<a class="p-retour" href="oeuvres.html">← Toutes les œuvres</a>'}
    <div class="p-tete">
      <div>
        <span class="p-an">${o.y}</span>
        <h1>${o.puce ? `<img class="p-puce" src="${o.puce}" alt="">` : ''}${o.t}</h1>
        <p class="p-sous">${o.s}</p>${o.ar ? `<p class="p-sous" lang="ar" dir="rtl">${o.ar}</p>` : ''}
        <div class="p-themes">${o.theme.map(t => `<span>${t}</span>`).join('')}</div>
      </div>
      <dl class="p-meta">${o.meta.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
    </div>
    <p class="p-lead">${o.lead}</p>
    <div class="p-corps">${o.blocs.map(bloc).join('')}</div>
    ${SEULE ? '' : `<nav class="p-suite" aria-label="Autres œuvres">
      <a href="projet.html#${prec.id}"><span>← Œuvre précédente</span><b>${prec.t}</b></a>
      <a href="projet.html#${suiv.id}"><span>Œuvre suivante →</span><b>${suiv.t}</b></a>
    </nav>`}`;

  cinema(racine, o.y);
  racine.querySelectorAll('.p-lire button').forEach(b => b.onclick = () => liseuse(o.t));
  if (new URLSearchParams(location.search).has('lire') && racine.querySelector('.p-lire')) liseuse(o.t);
  racine.querySelectorAll('.p-passage').forEach(s => veille(s));

  /* Jeu de cartes : un clic sur le paquet retourne une nouvelle carte, sans répétition avant la fin du paquet */
  racine.querySelectorAll('.p-pioche').forEach(s => {
    const img = s.querySelector('.tiree img'), vite = matchMedia('(prefers-reduced-motion:reduce)').matches; let tas = [], derniere = 5, occupe = false;
    s.querySelectorAll('.piocher').forEach(b => b.onclick = async () => {
      if (occupe) return; occupe = true;
      if (!tas.length) tas = Array.from({length:+s.dataset.n}, (_, k) => k + 1).filter(k => k !== derniere).sort(() => Math.random() - .5);
      derniere = tas.pop(); const suivante = new Image(); suivante.src = s.dataset.dossier + String(derniere).padStart(2, '0') + '.jpg';
      await suivante.decode().catch(() => {});
      const tourner = (a, z, e) => vite ? 0 : new Promise(r => { img.animate([{transform:`perspective(1200px) rotateY(${a}deg)`}, {transform:`perspective(1200px) rotateY(${z}deg)`}], {duration:200, easing:e, fill:'forwards'}).onfinish = r; setTimeout(r, 300); });
      await tourner(0, 90, 'ease-in'); img.src = suivante.src; await tourner(-90, 0, 'ease-out'); occupe = false; });
  });

  /* Apparition au défilement */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }), {threshold:.12});
  racine.querySelectorAll('.revele').forEach(el => io.observe(el));
})();

/* Visionneuse : clic sur une image → plein écran, navigation dans la série, zoom et déplacement */
(() => {
  const v = document.createElement('div');
  v.className = 'visionneuse'; v.hidden = true;
  v.innerHTML = `<div class="v-scene"><img alt=""></div>
    <button type="button" class="v-fleche v-prec" aria-label="Image précédente">‹</button>
    <button type="button" class="v-fleche v-suiv" aria-label="Image suivante">›</button>
    <div class="v-vignettes"></div>
    <div class="v-barre"><span class="v-num mono"></span><span class="v-leg"></span><div class="v-btns">
      <button type="button" data-z="-1" aria-label="Dézoomer">−</button><span class="v-pct">100 %</span>
      <button type="button" data-z="1" aria-label="Zoomer">+</button><button type="button" class="v-fermer" aria-label="Fermer">✕</button></div></div>`;
  document.body.appendChild(v);
  const scene = v.querySelector('.v-scene'), img = v.querySelector('.v-scene img'), pct = v.querySelector('.v-pct'), vign = v.querySelector('.v-vignettes');
  let z = 1, x = 0, y = 0, drag = null, groupe = [], idx = 0, lecture = null;
  const maj = () => { img.style.transform = `translate(${x}px, ${y}px) scale(${z})`; pct.textContent = Math.round(z * 100) + ' %'; scene.classList.toggle('zoome', z > 1); };
  const zoomA = (nz, cx, cy) => {
    nz = Math.min(8, Math.max(1, nz));
    const r = scene.getBoundingClientRect(); cx = (cx ?? r.left + r.width / 2) - r.left - r.width / 2; cy = (cy ?? r.top + r.height / 2) - r.top - r.height / 2;
    x = cx - (cx - x) * nz / z; y = cy - (cy - y) * nz / z; z = nz; if (z === 1) { x = 0; y = 0; } maj();
  };
  const montrer = k => {
    idx = (k + groupe.length) % groupe.length; const g = groupe[idx];
    img.src = g.currentSrc || g.src; img.style.clipPath = getComputedStyle(g).clipPath; v.querySelector('.v-leg').textContent = g.alt || '';
    v.querySelector('.v-num').textContent = groupe.length > 1 ? `${idx + 1} / ${groupe.length}` : '';
    vign.querySelectorAll('button').forEach((b, m) => b.classList.toggle('actif', m === idx));
    z = 1; x = y = 0; maj();
  };
  const ouvrir = (el, auto) => {
    clearInterval(lecture); v.classList.toggle('auto', !!auto); if (auto) lecture = setInterval(() => montrer(idx + 1), 3600);
    const gal = el.closest('.p-galerie, .p-planche, .p-diapo, .p-refs');
    groupe = gal ? [...gal.querySelectorAll('img')] : [el];
    v.classList.toggle('multi', groupe.length > 1);
    vign.innerHTML = groupe.length > 1 ? groupe.map((g, m) => `<button type="button" aria-label="Image ${m + 1}"><img src="${g.currentSrc || g.src}" alt=""></button>`).join('') : '';
    vign.querySelectorAll('button').forEach((b, m) => b.addEventListener('click', () => montrer(m)));
    montrer(groupe.indexOf(el));
    v.hidden = false; document.body.style.overflow = 'hidden'; requestAnimationFrame(() => v.classList.add('ouvert'));
  };
  const fermer = () => { clearInterval(lecture); v.classList.remove('ouvert'); document.body.style.overflow = ''; setTimeout(() => v.hidden = true, 250); };
  document.addEventListener('click', e => {
    const dp = e.target.closest('.p-diapo .dp-ouvrir, .p-diapo .dp-apercu');
    if (dp) { const sec = dp.closest('.p-diapo'); ouvrir(sec.querySelector('.dp-apercu img'), true); return; }
    const im = e.target.closest('.p-galerie img, .p-media > img, .p-planche img, .p-refs img'); if (!im) return;
    ouvrir(im);
  });
  v.querySelector('.v-fermer').addEventListener('click', fermer);
  v.querySelector('.v-prec').addEventListener('click', () => { clearInterval(lecture); v.classList.remove('auto'); montrer(idx - 1); });
  v.querySelector('.v-suiv').addEventListener('click', () => { clearInterval(lecture); v.classList.remove('auto'); montrer(idx + 1); });
  v.querySelectorAll('[data-z]').forEach(b => b.addEventListener('click', () => zoomA(z * (b.dataset.z > 0 ? 1.6 : 1 / 1.6))));
  scene.addEventListener('wheel', e => { e.preventDefault(); zoomA(z * Math.exp(-e.deltaY * 0.0022), e.clientX, e.clientY); }, {passive:false});
  scene.addEventListener('pointerdown', e => { drag = {px:e.clientX, py:e.clientY, x, y, bouge:false, surImg:e.target === img}; scene.setPointerCapture(e.pointerId); });
  scene.addEventListener('pointermove', e => { if (!drag || z === 1) return; const dx = e.clientX - drag.px, dy = e.clientY - drag.py; if (Math.abs(dx) + Math.abs(dy) > 3) drag.bouge = true; x = drag.x + dx; y = drag.y + dy; maj(); });
  scene.addEventListener('pointerup', e => { if (drag && !drag.bouge) { if (!drag.surImg) fermer(); else zoomA(z > 1 ? 1 : 2.5, e.clientX, e.clientY); } drag = null; });
  document.addEventListener('keydown', e => {
    if (v.hidden) return;
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowRight' && groupe.length > 1) montrer(idx + 1);
    if (e.key === 'ArrowLeft' && groupe.length > 1) montrer(idx - 1);
    if (e.key === '+' || e.key === '=') zoomA(z * 1.6);
    if (e.key === '-') zoomA(z / 1.6);
  });
})();

/* Séquences : diaporama en fondu, avance seule, pause au survol */
document.querySelectorAll('[data-seq]').forEach(s => {
  const imgs = [...s.querySelectorAll('.seq-scene img')], pts = [...s.querySelectorAll('.seq-points i')];
  const DUREE = 3800; let n = 0, t = null, pause = false;
  s.style.setProperty('--duree', DUREE + 'ms');
  const aller = k => {
    imgs[n].classList.remove('actif'); pts[n].classList.remove('actif');
    pts.forEach((p, m) => p.classList.toggle('vu', m < (k + imgs.length) % imgs.length));
    n = (k + imgs.length) % imgs.length; imgs[n].classList.add('actif'); pts[n].classList.remove('actif'); void pts[n].offsetWidth; pts[n].classList.add('actif');
  };
  const lancer = () => { clearInterval(t); if (!pause) t = setInterval(() => aller(n + 1), DUREE); };
  s.querySelectorAll('[data-s]').forEach(b => b.addEventListener('click', () => { aller(n + +b.dataset.s); lancer(); }));
  pts.forEach((p, m) => p.addEventListener('click', () => { aller(m); lancer(); }));
  const bp = s.querySelector('.seq-pause');
  bp.addEventListener('click', () => { pause = !pause; s.classList.toggle('en-pause', pause); bp.textContent = pause ? '▶' : '❙❙'; bp.setAttribute('aria-label', pause ? 'Lecture' : 'Pause'); lancer(); });
  s.addEventListener('mouseenter', () => { clearInterval(t); s.classList.add('survol'); });
  s.addEventListener('mouseleave', () => { s.classList.remove('survol'); lancer(); });
  new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? lancer() : clearInterval(t)), {threshold:.4}).observe(s);
});

/* Aperçu du diaporama : fondu automatique dans la vignette */
document.querySelectorAll('[data-diapo] .dp-apercu').forEach(a => {
  const imgs = [...a.querySelectorAll('img')]; let n = Math.max(0, imgs.findIndex(i => i.classList.contains('actif')));
  setInterval(() => { imgs[n].classList.remove('actif'); n = (n + 1) % imgs.length; imgs[n].classList.add('actif'); }, 2600);
});

/* Une vie en polysémie : en quittant un lieu, l’identité qui y vit s’endort couche par couche, le prénom en dernier. Au milieu, les deux sont éveillées */
function veille(s) {
  const curseur = s.querySelector('input'), poser = v => { s.style.setProperty('--t', v); curseur.value = v; }; let tour = 0;
  curseur.oninput = () => { tour++; s.style.setProperty('--t', curseur.value); };
  s.querySelectorAll('.lieux button').forEach(b => b.onclick = () => { const moi = ++tour, de = +curseur.value, vers = +b.value, t0 = performance.now(), duree = matchMedia('(prefers-reduced-motion:reduce)').matches ? 1 : 2600 * Math.abs(vers - de) + 400;
    const pas = t => { if (moi !== tour) return; const k = Math.min(1, Math.max(0, (t - t0) / duree)); poser(de + (vers - de) * (k * k * (3 - 2 * k))); if (k < 1) requestAnimationFrame(pas); }; requestAnimationFrame(pas); });
}

/* La liseuse : le mémoire s’ouvre en grand et se lit page à page, sur deux colonnes (une seule sur téléphone). On retrouve sa page en revenant. */
async function liseuse(titre) {
  if (!window.MEMOIRE) await new Promise((ok, non) => { const x = document.createElement('script'); x.src = 'memoire.js'; x.onload = ok; x.onerror = non; document.head.append(x); });
  let c = document.querySelector('.liseuse'); const ico = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  if (!c) {
    c = document.createElement('dialog'); c.className = 'cinema liseuse';
    c.innerHTML = `<div class="salle"><div class="enseigne"><button type="button" class="menu" aria-expanded="false">Sommaire</button><button type="button" class="menu retour" hidden>Revenir à ma page</button><b>${titre}</b><button type="button" class="trait fermer" aria-label="Fermer">${ico('<path d="M6 6l12 12M18 6L6 18"/>')}</button></div>
      <div class="livre"><div class="pages" tabindex="0" aria-label="${titre}">${MEMOIRE}</div><nav class="table" hidden></nav></div>
      <div class="commandes"><button type="button" class="trait" data-p="-1" aria-label="Page précédente">${ico('<path d="M14.500 5.500L8 12l6.500 6.500"/>')}</button><input type="range" min="0" step="1" aria-label="Page"><time></time><button type="button" class="trait" data-p="1" aria-label="Page suivante">${ico('<path d="M9.500 5.500L16 12l-6.500 6.500"/>')}</button></div></div>`;
    document.body.append(c);
    const $ = s => c.querySelector(s), l = $('.pages'), table = $('.table'), menu = $('.menu'), pos = $('input'), doux = matchMedia('(prefers-reduced-motion:reduce)').matches ? 'instant' : 'smooth';
    /* les témoignages : bleu quand c’est Linda qui parle, rose quand c’est Zineb */
    let bande; [...l.children].forEach(p => { if (!p.matches('.dit,.jeu')) { bande = null; return; } if (!bande) { bande = document.createElement('div'); bande.className = 'temoin'; p.before(bande); } bande.append(p); });
    let voix = 'linda'; l.querySelectorAll('.temoin').forEach(t => { if (t.querySelector('b.z')) voix = 'zineb'; else if (t.querySelector('b.l')) voix = 'linda'; t.classList.add(voix);
      /* comme une messagerie : moi d’un côté, l’autre en face ; le nom ne revient que s’il change */
      let moi, lui; t.querySelectorAll('.dit').forEach(p => { const b = p.firstElementChild, a = b.matches('.l,.z'); p.classList.toggle('moi', a); p.classList.toggle('z', b.matches('.z')); if (b.textContent === (a ? moi : lui)) p.classList.add('suite'); a ? moi = b.textContent : lui = b.textContent; }); });
    /* une couleur de papier par chapitre */
    const PAPIERS = ['#A9DDBB', '#FFD65C', '#FFB08A', '#C9CFD6'], chap = [...l.querySelectorAll('h1')];
    const garde = v => { try { return v === undefined ? +localStorage.getItem('memoire') || 0 : localStorage.setItem('memoire', v); } catch { return 0; } };
    const pas = () => l.getBoundingClientRect().width + parseFloat(getComputedStyle(l).columnGap), nb = () => Math.max(1, Math.ceil((l.scrollWidth - 4) / pas())), page = () => Math.min(nb() - 1, Math.ceil(l.scrollLeft / pas() - .5));
    const aller = (n, b = Math.abs(n - page()) > 1 ? 'instant' : doux) => l.scrollTo({left:Math.max(0, Math.min(nb() - 1, n)) * pas(), behavior:b});
    const retour = $('.retour'), vers = e => aller(Math.floor((e.getClientRects()[0].left - l.getBoundingClientRect().left + l.scrollLeft + 2) / pas()), 'instant');
    const sommaire = oui => { table.hidden = !oui; menu.setAttribute('aria-expanded', oui); };
    const etat = () => { const n = page(), N = nb(), x = l.getBoundingClientRect(), k = chap.filter(h => h.getBoundingClientRect().left < x.right - 20).length; c.style.setProperty('--c', PAPIERS[Math.max(0, k - 1)]); pos.max = N - 1; pos.value = n; pos.style.setProperty('--t', N > 1 ? n / (N - 1) : 0); $('time').textContent = `${n + 1} / ${N}`; c.querySelector('[data-p="-1"]').disabled = !n; c.querySelector('[data-p="1"]').disabled = n === N - 1; };
    l.querySelectorAll('h1,h2,h3').forEach(h => { const b = document.createElement('button'); b.type = 'button'; b.className = h.localName; b.textContent = h.textContent; if (chap.includes(h)) b.style.setProperty('--p', PAPIERS[chap.indexOf(h)]); b.onclick = () => { sommaire(false); retour.hidden = true; vers(h); l.focus({preventScroll:true}); }; table.append(b); });
    /* certaines phrases surlignées mènent au moment où l’idée est développée ; on peut revenir d’où l’on vient */
    let depart; l.querySelectorAll('.renvoi').forEach(a => a.onclick = e => { e.preventDefault(); const m = l.querySelector(a.hash); depart = a; retour.hidden = false; vers(m); l.focus({preventScroll:true}); m.classList.remove('ici'); void m.offsetWidth; m.classList.add('ici'); });
    retour.onclick = () => { retour.hidden = true; sommaire(false); vers(depart); l.focus({preventScroll:true}); };
    menu.onclick = () => sommaire(table.hidden);
    c.querySelectorAll('[data-p]').forEach(b => b.onclick = () => aller(page() + +b.dataset.p));
    pos.oninput = () => aller(+pos.value, 'instant');
    let roue = 0, arret;
    l.addEventListener('scroll', () => { etat(); clearTimeout(arret); arret = setTimeout(() => { if (Math.abs(l.scrollLeft - page() * pas()) > 3 && l.scrollLeft < l.scrollWidth - l.clientWidth - 3) aller(page()); if (c.open) garde(l.scrollLeft / l.scrollWidth); }, 140); }, {passive:true});
    l.addEventListener('wheel', e => { e.preventDefault(); const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX; if (Math.abs(d) < 8 || e.timeStamp - roue < 550) return; roue = e.timeStamp; aller(page() + Math.sign(d)); }, {passive:false});
    c.addEventListener('keydown', e => { const d = {ArrowRight:1, PageDown:1, ArrowLeft:-1, PageUp:-1}[e.key]; if (d && e.target !== pos) { e.preventDefault(); aller(page() + d); } });
    c.oncancel = e => { if (!table.hidden) { e.preventDefault(); sommaire(false); } };
    $('.fermer').onclick = () => c.close(); c.onclose = () => document.documentElement.classList.remove('fige');
    let part = garde(); c.placer = () => { part = garde(); aller(Math.round(part * l.scrollWidth / pas()), 'instant'); etat(); };
    new ResizeObserver(() => { if (c.open) c.placer(); }).observe(l);
  }
  c.showModal(); document.documentElement.classList.add('fige'); await document.fonts.ready; c.placer(); c.querySelector('.pages').focus({preventScroll:true});
}
