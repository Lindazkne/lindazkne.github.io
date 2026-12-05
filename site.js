(() => {
  const $ = s => document.querySelector(s);

  /* Filigrane, à peine lisible */
  const fil = $('#filigrane');
  if (fil) for (let i = 0; i < 9; i++) {
    const s = document.createElement('span');
    s.style.top = (i * 12 - 4) + '%';
    s.textContent = 'DOCUMENT NON CONTRACTUEL · TOUT CECI EST UN DÉCOR · '.repeat(7);
    fil.appendChild(s);
  }

  /* ---------- Recherche-création : le lexique du manifeste ---------- */
  const C = [
    {n:'I', t:'La sacralisation de la représentation', s:'L’aliénation par le « Faux-Beau »', p:[
      'Ce concept définit le processus par lequel l’individu est dépossédé de son rapport à la vérité dès le plus jeune âge. La sacralisation de la représentation n’est pas un choix conscient, mais un conditionnement systémique : une liturgie de la forme qui finit par automatiser nos comportements.',
      '<b>Processus de l’aliénation.</b> L’aliénation n’est pas le propre des personnes superficielles. Le dogme du « lisse » contamine même les esprits les plus critiques. Malgré une conscience intellectuelle aiguë, l’individu finit par reproduire les codes de l’apparat sans s’en rendre compte : il participe à la mise en scène du pouvoir et de la norme, car le système a réussi à rendre la superficialité synonyme de légitimité sociale.',
      '<b>Le conditionnement précoce.</b> De l’école à l’environnement familial, on apprend à mimer les rituels du « Faux-Beau » pour exister au sein du groupe. Ce masque devient une seconde peau ; l’artifice est si profondément intégré que la vérité brute, jugée trop dense ou abrupte, peut être perçue comme un dysfonctionnement social.',
      '<b>La mécanique de l’artifice.</b> Le culte de l’image agit comme une armure structurelle. On vénère le vernis des institutions par une nécessité de maintenir une cohésion, même artificielle, face au vide que révélerait la fin des apparences. Ma pratique identifie ces zones de fétichisme pour comprendre comment elles nous dépossèdent de nous-mêmes au profit d’un dogme visuel et normatif.']},
    {n:'II', t:'La scénographie des systèmes illusoires', s:'Une machine à produire de la crédibilité', p:[
      'Ce concept définit l’étude et la manipulation des structures dont l’autorité repose sur une stratégie de l’apparence. Un « système illusoire » est une organisation fondée sur la superficialité de l’agrément : il fonctionne comme une machine à produire de la crédibilité par l’accumulation de signes.',
      'Cette accumulation de strates, qu’elles soient statutaires (titres, grades, postures) ou de cadre (architecture, mobilier, protocole), vise à saturer l’espace de signes de solennité pour imposer une autorité de façade et neutraliser le discernement du public. Dans ces systèmes, la représentation n’est pas un accessoire, mais la condition même de la validation d’un statut.',
      'Ma démarche consiste à décortiquer cette mécanique de l’accumulation. En reproduisant ces couches de signes avec précision, j’expose comment cette crédibilité imposée se construit artificiellement. Par le détournement du cadre, je mets en évidence que la pression sociale et la reconnaissance d’un rang ne sont que le résultat d’une ingénierie de la surface, au travers du pouvoir de l’image.']},
    {n:'III', t:'Le protocole de discernement', s:'Utiliser le faux pour faire dire des vérités', p:[
      'Le protocole de discernement définit l’expérience de confrontation que je propose entre le cadre de l’illusion et la réalité du vécu. Mon travail ne cherche pas à opposer deux mensonges, mais à utiliser le faux pour faire dire des vérités humaines souvent étouffées par les représentations normatives.',
      'Par le détournement du cadre, je conçois des dispositifs réalistes qui font illusion dans l’environnement : cybercafé, bureau institutionnel ou espace protocolaire. Le cadre factice s’avère être l’outil nécessaire pour ouvrir le public à un espace de parole authentique.',
      'Le cœur du protocole réside dans la <b>collecte de la vérité nue</b> : le recueil de l’intime face au fantasme collectif. C’est le récit qui fait s’effondrer l’illusion. Une fois la parole captée, elle est mise en tension par le montage avec le monde extérieur.',
      'Le spectateur, souvent à son insu, se trouve face à son propre libre arbitre : un cadre artificiel qui abrite une vérité par le témoignage. Il réalise alors que la véritable illusion ne réside pas dans le dispositif, mais dans les systèmes de pouvoir qui nous gouvernent.']},
    {n:'IV', t:'L’ingénierie de la situation', s:'L’infrastructure invisible', p:[
      'L’ingénierie de la situation constitue l’infrastructure invisible qui permet le passage du cadre factice à la vérité du vécu. Mon processus débute systématiquement par une immersion : je m’immerge au sein du sujet pour l’observer et le décortiquer sous tous ses angles, afin d’en comprendre précisément les rouages.',
      'Pour l’<i>Émission spéciale Molière</i>, je me suis rendue à plusieurs reprises sur des plateaux d’émissions en direct pour analyser leur mécanisme. Vient ensuite une étape de <b>superposition</b> : je calque ma mise en scène exactement sur les formes déjà existantes dans la réalité, pour bâtir une illusion totale.',
      'Mon rôle consiste alors à orchestrer cette mécanique de précision en pilotant des systèmes de représentation complexes et des équipes hybrides au sein de plannings cadencés. En me superposant aux codes existants, je transforme la scénographie en un outil d’autopsie des structures sociales où la vérité humaine peut s’exprimer.']},
    {n:'→', t:'Conclusion', s:'Un réveil du discernement', p:[
      'Mon travail ne cherche pas à imposer une vérité absolue, mais à créer les conditions d’un réveil du discernement. À travers mes dispositifs, je propose à chaque individu de se confronter à ses propres croyances et de briser le conformisme né d’un conditionnement social et culturel ancré depuis la naissance.',
      'Ma démarche s’inscrit dans une recherche conceptuelle menée sur un temps long : observer, collecter, confronter et archiver une matière vivante et située, issue directement du terrain. Enregistrements audio, rendez-vous Zoom, captures d’écran de correspondances constituent un corpus documentaire à la fois sensible et critique.',
      'Ces traces deviennent la matière première de mes dispositifs artistiques, révélant les rouages invisibles des structures de pouvoir et de représentation.']}
  ];
  const chap = $('#chapitres'), lect = $('#lecture');
  if (chap) {
  chap.insertAdjacentHTML('afterbegin', C.map((c,i) => `<button role="tab" data-i="${i}" aria-selected="${i===0}"><span>${c.n}</span>${c.t}</button>`).join(''));
  const lire = i => {
    const c = C[i];
    lect.innerHTML = `<span class="mono sur">Lexique du manifeste · ${c.n}</span><h3>${c.t}</h3><p class="sous">${c.s}</p>${c.p.map(x => `<p>${x}</p>`).join('')}`;
    chap.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.i == i));
  };
  chap.addEventListener('click', e => { const b = e.target.closest('button'); if (b) lire(+b.dataset.i); });
  lire(0);
  }

  /* Apparitions */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vu'); io.unobserve(e.target); } }), {threshold:.08});
  document.querySelectorAll('.apparait').forEach(el => io.observe(el));
})();

/* Renvois manifeste → lexique */
document.querySelectorAll('.lx[data-lx]').forEach(a => a.addEventListener('click', e => {
  e.preventDefault();
  const b = document.querySelector(`#chapitres button[data-i="${a.dataset.lx}"]`);
  if (b) b.click();
  document.querySelector('#lexique').scrollIntoView({behavior:'smooth', block:'start'});
  const l = document.querySelector('#lecture'); l.classList.remove('flash'); void l.offsetWidth; l.classList.add('flash');
}));

/* Biographie : lire la suite */
const ls = document.querySelector('#lire-suite');
if (ls) ls.addEventListener('click', () => {
  const s = document.querySelector('#suite-bio'), ouvert = s.hidden;
  s.hidden = !ouvert; ls.setAttribute('aria-expanded', ouvert);
  ls.firstChild.textContent = ouvert ? 'Réduire ' : 'Lire la suite ';
});

/* Accueil : biographie courte en panneau (au clic, refermée par Échap ou clic ailleurs) */
const bb = document.querySelector('.bio-btn'), bp = document.querySelector('#bio-pop');
if (bb && bp) {
  const basculer = o => { bp.classList.toggle('ouvert', o); bb.setAttribute('aria-expanded', o); bb.textContent = o ? 'Qui est-elle ? −' : 'Qui est-elle ? +'; };
  bb.addEventListener('click', e => { e.stopPropagation(); basculer(!bp.classList.contains('ouvert')); });
  document.addEventListener('click', e => { if (!e.target.closest('.bio-zone')) basculer(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') basculer(false); });
}

/* Arrivée depuis la page Œuvres : ouvre la définition visée (recherche.html#notion-1 … 4) */
(() => {
  const n = /^#notion-(\d)$/.exec(location.hash), b = n && document.querySelector(`#chapitres button[data-i="${n[1] - 1}"]`);
  if (!b) return;
  b.click();
  requestAnimationFrame(() => document.querySelector('#lexique').scrollIntoView({block:'start'}));
})();

/* Téléphone : une petite flèche à côté du nom ouvre le menu déroulant ; le nom ramène à l'accueil */
(() => {
  const barre = document.querySelector('header .barre'), sig = barre && barre.querySelector('.signature'), nav = barre && barre.querySelector('nav');
  if (!sig || !nav) return;
  const mobile = matchMedia('(max-width:980px)');
  const zone = document.createElement('div'); zone.className = 'nom-menu';
  sig.replaceWith(zone); zone.append(sig);
  const fl = document.createElement('button');
  fl.type = 'button'; fl.className = 'fleche-menu'; fl.setAttribute('aria-label', 'Ouvrir le menu'); fl.setAttribute('aria-expanded', 'false');
  zone.append(fl);
  const basculer = o => { barre.classList.toggle('menu-ouvert', o); fl.setAttribute('aria-expanded', o); };
  fl.addEventListener('click', e => { e.stopPropagation(); basculer(!barre.classList.contains('menu-ouvert')); });
  document.addEventListener('click', e => { if (!e.target.closest('header .barre nav')) basculer(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') basculer(false); });
  mobile.addEventListener('change', () => basculer(false));
})();

/* Page Œuvres : l’entrée animée se rejoue quand on y va par le menu */
document.querySelectorAll('header nav a[href="oeuvres.html"]').forEach(a => a.addEventListener('click', () => { try { sessionStorage.setItem('oeuvres-jouer', '1'); } catch {} }));
