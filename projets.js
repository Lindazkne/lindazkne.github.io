/* Données des œuvres : utilisées par la frise (oeuvres.html) et par chaque page projet (projet.html?p=…).
   Pour ajouter une œuvre : copier un bloc, changer l'id, et la frise comme la page se mettent à jour. */
const PERIODES = [
  {t:'Pendant les études · EnsAD', de:'hamlet', a:'emission'},
  {t:'Depuis le diplôme', de:'tsahal', a:'culture'}
];

const O = [
  {id:'hamlet', y:'2018', t:'Hamlet', s:'Scénographie des corps célestes', type:'Recherche scénographique', lieu:'EnsAD, Paris',
    vignette:'images/hamlet-vignette.jpg', theme:['Pendant les études', 'Sciences · relativité générale'],
    meta:[['Année','2018'],['Forme','Scénographie, lumière, animation'],['Cadre','EnsAD']],
    lead:'À l’image de la mort d’une étoile qui viendrait déformer tout son système solaire, la mort du Roi provoque une déformation spatio-temporelle à l’échelle des personnages.',
    blocs:[
      {k:'texte', h:'De l’étoile à l’empreinte', p:[
        'En relativité générale, la matière et l’énergie courbent l’espace-temps, et cette courbure guide le mouvement des corps. Dans Hamlet, <mark>le Roi est le Soleil de ce système</mark> : sa masse tient chaque personnage à sa place.',
        'Quand une étoile comme le Soleil meurt, il en reste une naine blanche : un astre très dense, à peu près de la taille de la Terre, qui garde une grande partie de sa masse. Je pense le Roi ainsi. Il est mort, mais son poids continue d’agir sur toutes les trajectoires.',
        'Pour rendre cela visible, je pars de la cymatique, l’étude des formes que le son dessine dans la matière. Du sable posé sur une plaque qui vibre se range en figures ; si la fréquence change, la figure change aussi.',
        'Je transpose ce principe à la pièce de Shakespeare. Chaque personnage a sa fréquence, donc sa forme. <mark>L’empreinte qu’il laisse au sol devient son identité</mark>, et elle se transforme avec ses émotions.']},
      {k:'video', src:'videos/hamlet.mp4', poster:'images/hamlet.jpg', leg:'Hamlet, la bande-annonce'},
      {k:'citation', t:'C’est une perturbation de l’espace-temps introduite par la masse énergétique du Soleil qui est à l’origine du mouvement de la Terre.', source:'Principe de relativité générale, Albert Einstein'},
      {k:'texte', h:'Note d’intention', p:[
        'De la même manière, le monde des personnages de cette tragédie se trouve être totalement déformé après l’implosion au cœur de la famille royale, se traduisant par le meurtre et le mariage incestueux de la Reine. À l’image de la mort d’une étoile qui viendrait déformer tout son système solaire, la mort du Roi, dans ces circonstances, provoque une déformation spatio-temporelle à leurs échelles. L’échelle de l’immensité spatiale vient s’associer à l’idée de l’intelligence de la matière même et de sa mémoire, étudiée par de nombreuses civilisations ancestrales ainsi qu’aujourd’hui en physique quantique.',
        'Le mouvement des corps est déterminé par la configuration de l’espace-temps. Dans cet espace temporel, le lieu est doté d’une intelligence qui lui permet de se souvenir et de retranscrire des événements déjà survenus ou, en tout cas, les émotions qui s’en sont dégagées. Les émotions et les intentions de chacun des personnages sont traduites physiquement par des jeux de motifs au sol qui déterminent leurs places dans l’espace ainsi que l’ampleur de l’espace qu’ils prennent. La quantité d’espace est déterminée par la masse énergétique de chaque personnage ainsi que sa variabilité, qui dépend de leurs interactions.',
        'Leurs intentions et leurs émotions deviennent visibles au travers du lieu et plus précisément par le sol : celui-ci agit au contact des personnages et, par le mouvement des dessins, il retranscrit toutes les variations émotionnelles et énergétiques de cette tragédie.']},
      {k:'diapo', depart:1, h:'Acte III, scène 1, en lumière', leg:'Ce que les frises émotionnelles font au plateau : chaque personnage s’allume et occupe le sol selon sa masse énergétique.', imgs:[
        'images/hamlet-scene-05.jpg','images/hamlet-scene-06.jpg','images/hamlet-scene-07.jpg','images/hamlet-scene-08.jpg',
        'images/hamlet-scene-09.jpg','images/hamlet-scene-10.jpg','images/hamlet-scene-11.jpg','images/hamlet-scene-12.jpg']},
      {k:'frises', h:'Les frises émotionnelles', p:[
        'Les variations sont faites à partir d’une frise émotionnelle que j’ai créée, allant du bas vers le haut, de la soumission à la confiance. La soumission serait l’état dans lequel l’intensité lumineuse serait à son minimum, et donc le motif au sol serait également rétréci. La confiance est l’état le plus élevé de la frise : il correspondrait à une intensité lumineuse maximale, et donc accompagné d’un motif au sol beaucoup plus imposant.',
        'À chaque interaction, la lumière varie selon les dialogues et les personnages se retrouvent plus ou moins illuminés.'], imgs:[
        ['images/hamlet-frise-acte3-scene1.png','Acte III, scène 1'],
        ['images/hamlet-frise-acte3-scene2.png','Acte III, scène 2'],
        ['images/hamlet-frise-hamlet-ophelie.png','Hamlet et Ophélie']]},
      {k:'planche', h:'Les empreintes', cols:2, ar:'1.414/1', p:[
        'Au sol, sera visible la place que le personnage prend dans l’espace par des jeux de motifs qui correspondent à des empreintes respectives à chaque personnage.'], imgs:[
        ['images/hamlet-recherches-graphiques.png','Recherches graphiques · dégénérescence de forme'],
        ['images/hamlet-recherches-2.png','Recherches graphiques']]},
      {k:'chapitre', h:'Carnet de recherche', p:'Notes d’intention, construction des empreintes et plans.'},
      {k:'texte', h:'Intention lumière', p:[
        'Dans ma scénographie, la lumière a un rôle primordial : grâce à elle, la position des personnages sera précisée visuellement. Les personnages apparaissent comme des êtres de lumière dont l’intensité lumineuse varie selon leurs intentions et leurs émotions, qui déterminent leur masse énergétique.',
        'C’est finalement cet espace temporel qui choisit de mettre plus ou moins de lumière sur les personnages selon la variation de leur masse énergétique, car elles lui sont directement transmises au travers du sol.',
        'Quant à l’apparition du spectre, elle se traduirait par un éblouissement : l’espace entier serait blanc de lumière, ce qui correspondrait à l’idée que l’entité du spectre absorbe la totalité de l’espace par son omniscience, l’idée que la vérité qui surgit des ténèbres éclaire les esprits.']},
      {k:'planche', h:'Construction des empreintes et plans', cols:3, ar:'1.414/1', imgs:[
        ['images/hamlet-empreintes.png','Échantillons d’empreintes et leurs variations'],
        ['images/hamlet-construction-44.jpg','Construction d’une empreinte'],
        ['images/hamlet-construction-45.jpg','Densification'],
        ['images/hamlet-plan-54.jpg','Plan · vue de haut'],
        ['images/hamlet-plan-55.jpg','Plan']]},
      {k:'note', p:'Remerciements à Cyril Teste, Leïla Adhan, Annabel Vergne et Maryse Gautier. Projet dédié aux travaux de Galilée, de Giordano Bruno ainsi qu’aux autres hommes qui sont morts pour l’avancée de l’astrophysique.'}
    ]},

  {id:'cleo', y:'2019', t:'Philopatôr polymorphée', s:'ou l’éternelle Cléopâtre', type:'Spectacle vivant', lieu:'CENTQUATRE-PARIS',
    vignette:'images/cleopatre.jpg', theme:['Pendant les études', 'Reconstitution'],
    meta:[['Dates','24, 25 et 26 mai 2019'],['Lieu','CENTQUATRE-PARIS, événements Spectaculaires'],['Avec','Ando Razafindrazaka et Nausicaa Périchon'],['Distribution','24 comédiens']],
    lead:'Rejouer 14 fois la mort de Cléopâtre, au 104.',
    blocs:[
      {k:'texte', h:'Deux metteurs en scène', p:[
        'C’est l’histoire de deux metteurs en scène qui cherchent absolument à <mark>reproduire la fameuse scène de la mort de Cléopâtre</mark>. L’un est invisible ; l’autre est sur scène et reçoit ses ordres par téléphone.',
        'Ces ordres le font passer par la réalisation de quatorze tableaux, en changeant constamment de point de vue, pour tenter de trouver le plus juste : celui qui fera revivre de façon réaliste <mark>une scène que personne n’a vue</mark>, et que la peinture n’a cessé de réinventer.']},
      {k:'video', src:'v/philopator-a.mp4#9.4|v/philopator-b.mp4#9.43', poster:'images/cleopatre/scenes/11-3.jpg', leg:'Philopatôr polymorphée, captation'},
      {k:'tableaux', h:'14 tableaux, 3 jours', dossier:'images/cleopatre/scenes/', rangs:[['01','02','03'],['04'],['05'],['06','08'],['07'],['09'],['10','12'],['11'],['13'],['14']], peintures:[['01','02','03','04','05'],['06','11','12','13','14']],
        r:{'01-1':1.269, '02-1':1.460, '03-1':1.396, '04-1':1.337, '04-3':1.495, '05-1':1.200, '05-2':1.495, '05-3':0.952, '06-1':1.525, '07-1':0.832, '07-2':0.853, '07-3':0.669, '08-1':0.699, '08-2':0.832, '09-1':1.413, '09-2':1.444, '10-2':0.755, '10-3':0.925, '11-2':1.495, '11-3':1.495, '12-2':1.495, '13-2':1.641, '13-3':1.495, '14-2':1.248, '14-3':1.431, 'modele-01':1.070, 'modele-02':1.330, 'modele-03':1.370, 'modele-04':0.968, 'modele-05':1.263, 'modele-06':1.395, 'modele-11':1.399, 'modele-12':1.342, 'modele-13':1.523, 'modele-14':1.749},
        liste:[
        ['01','I','Alessandro Turchi','1640',[1],1], ['02','II','Lagrenée','1755',[1],1], ['03','III','Pierre Mignard','1635',[1],1], ['04','IV','Domingos Sequeira','',[1,3],1,3],
        ['05','V','Joseph-Benoît Suvée','1785',[1,2,3],1,3], ['06','VI','Louis-Marie Baader','1899',[1],1], ['07','VII','Gravure anonyme','',[1,2,3],0,3], ['08','VIII','Fortunino Matania','',[1,2],0,2],
        ['09','IX','Valentine Cameron','',[1,2],0], ['10','X','John Collier','1890',[2,3],0], ['11','XI','Charles Boulanger','1824',[2,3],1,3], ['12','XII','Juan Luna','1881',[2],1],
        ['13','XIII','Reginald Arthur','1892',[2,3],1,3], ['14','XIV','Alexandre Cabanel','1887',[2,3],1]]},
      {k:'texte', h:'Rejouer, ailleurs', p:[
        'Du 24 au 26 mai 2019, les scènes se déplacent dans le CENTQUATRE. <mark>Le même tableau revient, jamais au même endroit</mark> : devant une porte technique, sous la halle, contre un mur de pierre, au milieu des passants.',
        'Le premier jour, les comédiens portent une tenue blanche numérotée. Puis viennent les satins, les bijoux, les fleurs. Cléopâtre passe d’un corps à l’autre ; la pose, elle, reste.']},
      {k:'texte', h:'Jusqu’à la dernière', p:[
        'À force de chercher le bon endroit, en vain, le metteur en scène retire des personnages, change de Cléopâtre, recommence. Sans le savoir, il construit un à un <mark>les tableaux du carnet que tient l’autre</mark>.',
        'Au fil de la journée, les scènes se dépouillent, jusqu’à ce qu’il ne reste plus que Cléopâtre, seule.']},
      {k:'galerie', cols:3, fond:'mur', imgs:[
        ['images/cleopatre/scenes/coulisses-05.jpg','La halle du CENTQUATRE',1.5], ['images/cleopatre/scenes/coulisses-06.jpg','Les ordres, par talkie-walkie',1.5], ['images/cleopatre/scenes/coulisses-01.jpg','Maquillage',1.5],
        ['images/cleopatre/scenes/coulisses-02.jpg','Mise en place',1.5], ['images/cleopatre/scenes/coulisses-09.jpg','Détail du tableau XI',1.5], ['images/cleopatre/scenes/coulisses-07.jpg','Le cercueil',1.5]]},
      {k:'texte', h:'L’ingénierie de la situation', p:[
        'Trois jours de représentation : direction de 24 comédiens, plannings, déplacements, régie et accessoires. Une première expérience de ce qui deviendra le cœur de la pratique : <mark>orchestrer une mécanique de précision pour fabriquer une image crédible</mark>.']}
    ]},

  {id:'moliere', y:'2021', depuis:2021, fin:2028, t:'L’Assemblée de Molière', s:'ou l’Impromptu(e) du Palais-Bourbon', type:'Spectacle-performance', lieu:'Projet en cours',
    vignette:'images/moliere-poster.jpg', theme:['Commencé pendant les études', 'Simulacre politique', 'Institutions'],
    meta:[['Depuis','2021'],['Forme','Spectacle inter-institutionnel'],['Destiné à','l’Assemblée nationale'],['Soutien','Club des Sociétaires de l’Assemblée nationale (CSAN)']],
    lead:'Un véritable coup de théâtre au cœur des institutions : faire jouer Molière aux députés, dans une session extraordinaire présidée par Molière lui-même.',
    blocs:[
      {k:'texte', h:'Le concept', p:[
        'Penser un hommage national au père de la langue française à travers un projet qui appelle à une participation collective : <mark>faire jouer Molière aux députés français</mark>, dans un spectacle à l’Assemblée nationale.',
        'L’œuvre s’appuie sur un mashup de 16 pièces de Molière, après une étude des personnages et des sujets qu’elles abordent, et un travail de découpage et de collage pour adapter son œuvre à notre époque, dans le cadre d’une séance parlementaire, que dis-je, une session extraordinaire !',
        'Deux hémicycles se font face : celui des élus, et celui des comédiens. Les véritables députés interrogent les comédiens députés et s’engagent dans un jeu de miroir verbal, avec les codes et le vocabulaire politique d’aujourd’hui. <mark>Ils sont amenés à voir ce qu’ils sont dans leur représentation.</mark>']},
      {k:'video', src:'yt:n8eqay8Lrd4', poster:'images/moliere-poster.jpg', leg:'Présentation du projet'},
      {k:'texte', h:'L’ordre du jour', p:[
        '<b>Acte I. La santé.</b> Entre rationalité et bon sens : le statut de médecin et sa remise en cause.',
        '<b>Acte II. La place des femmes.</b> La séance est suspendue, et l’Assemblée devient témoin d’une conversation qui ne lui était pas destinée.',
        '<b>Acte III. Les groupes de pression.</b> Avare ou hypocrite ? Molière, qui préside, comprend que la séance est en train de devenir une pièce, et se met à l’écrire.']},
      {k:'citation', t:'Un hommage rendu à la fois au verbe et à l’épée.'},

      {k:'chapitre', h:'La genèse', p:'2021'},
      {k:'recit', h:'Le récit', sous:'Depuis 2021, une recherche-création sur le temps long', dates:[
        ['2021','L’appel','En quatrième année aux Arts Décoratifs de Paris, je participe à un workshop avec la Comédie-Française, pour les 400 ans de Molière. J’imagine un spectacle à l’Assemblée nationale, qui relierait ses pièces à des situations réelles de la vie politique, et dans lequel joueraient des députés.',
          'Je présente l’idée à Éric Ruf et à son équipe. Elle les intéresse, mais il leur faut des preuves que des députés pourraient vraiment participer. <mark>Alors j’appelle les élus, un par un.</mark>'],
        ['2021','Les preuves','Je trouve les numéros sur le site de l’Assemblée. Le plus souvent, je tombe sur les collaborateurs, et plusieurs me confirment que leur député serait partant. J’enchaîne les entretiens, en visioconférence ou par mail, et je garde tout.',
          'Peu après, la Comédie-Française m’apprend que le ministère de la Culture a entendu parler du projet, intrigué par cette étudiante qui appelle les parlementaires.'],
        ['2021','La réponse','Le président de la commission des Affaires culturelles écrit à Richard Ferrand, alors président de l’Assemblée nationale. La réponse est favorable, et la direction de la communication me contacte pour chercher une date.'],
        ['2022','Aucune date','En janvier, la décision tombe : il n’y a plus de date possible avant la fermeture de l’Assemblée et les élections. On m’encourage à attendre la nouvelle présidence. Je reprends tout après l’élection de Yaël Braun-Pivet. Les échanges sont plus lents, les réponses moins directes.'],
        ['Ensuite','L’Assemblée de Molière','De cette attente naît une autre idée : <mark>ne plus chercher à faire entrer Molière à l’Assemblée nationale, mais créer l’Assemblée de Molière.</mark>'],
        ['Aujourd’hui','Une matière vivante','Les appels, les mails et les rendez-vous sont devenus la matière de mes autres pièces. Le projet continue avec des habitants, qui formeront à leur tour cette assemblée.']],
       h2:'Dans quoi il s’inscrit', notions:[
        [1,'La sacralisation de la représentation','<b>Pierre Bourdieu</b>, dans « Les rites d’institution » (1982), étudie les rituels qui consacrent un rang et le font reconnaître. Ici, l’hémicycle et le protocole suffisent à donner du poids à une parole.'],
        [2,'La scénographie des systèmes illusoires','<b>Georges Balandier</b>, dans <i>Le pouvoir sur scènes</i> (1980), observe que les dirigeants de toutes les époques recourent aux symboles, au cérémonial et aux rites. Le projet reprend ces signes, et les confie à Molière.'],
        [3,'Le protocole de discernement','<b>Augusto Boal</b>, élu à Rio de Janeiro dans les années 1990, invente le théâtre législatif : des idées nées sur scène, avec le public, deviennent des propositions de loi. Ici aussi, la fiction laisse passer de vraies revendications.'],
        [4,'L’ingénierie de la situation','<b>Marc Abélès</b>, dans <i>Un ethnologue à l’Assemblée</i> (2000), étudie l’Assemblée nationale de l’intérieur. Je pars aussi d’une immersion, puis j’en fais une mise en scène.']]},
      {k:'texte', h:'Les entretiens', p:[
        'Tout commence par des appels. Au printemps 2021, des députés et leurs collaborateurs répondent en visioconférence à une proposition inattendue : jouer Molière à l’Assemblée nationale.']},
      {k:'video', src:'yt:NMbDMZeYdVE', poster:'images/entretiens.jpg', leg:'Les entretiens'},
      {k:'texte', h:'Une infiltration au long cours', p:[
        'En juin 2021, la présidence de l’Assemblée nationale donne un avis favorable, et la Galerie des Fêtes est envisagée pour accueillir la séance. L’élection présidentielle de 2022 interrompt tout.',
        'Le projet devient alors une enquête : des années de correspondances, d’appels et de rendez-vous avec les bureaux des députés, des ministères et de la présidence. Ces archives deviennent à leur tour la matière d’autres pièces.']},

      {k:'chapitre', h:'Les pièces nées du projet', p:'2022 — 2026'},
      {k:'bandeau', id:'emission', img:'images/emission-8.jpg'},
      {k:'video', titre:'Avez-vous des problèmes ?', sous:'Micros-trottoirs · Mai 2024', leg:'Avez-vous des problèmes ?'},
      {k:'bandeau', id:'miss', img:'images/miss-culture.jpg', pos:'50% 6%'},
      {k:'texte', h:'Karambolage', p:[
        'Une satire en cours de montage, qui emprunte le format d’une émission d’Arte. Au départ, une blague, et une façon d’ouvrir mes archives du Palais-Bourbon.',
        'Elle a pourtant révélé ce que tout le projet interroge : <mark>il suffit d’un format crédible, ou d’un logo, pour qu’un récit le devienne.</mark> Ici, le logo d’une institution médiatique.',
        'Mis bout à bout, ces petits objets vidéo forment une étude de terrain : ils observent comment l’image fabrique la confiance.']},
      {k:'image', src:'images/karambolage.jpg', leg:'Karambolage · en cours de montage', large:true},

      {k:'chapitre', h:'L’assemblée citoyenne', p:'Aujourd’hui'},
      {k:'texte', h:'Les habitants prennent place', p:[
        'L’idée, aujourd’hui, est de constituer L’Assemblée de Molière avec des habitants des quartiers prioritaires de la ville. Pendant un an, ils participent à des ateliers de théâtre : écriture, incarnation, interprétation et jeu.',
        'Ils partent de leur quotidien, de leurs préoccupations et de leurs combats, pour en faire des discours parlementaires. <mark>Ils sont les auteurs et les interprètes de leur propre parole politique.</mark>',
        'Au terme de cette année, ce sont eux, L’Assemblée de Molière. Ils siègent en séance extraordinaire, face aux élus, dans un lieu de pouvoir.']},
      {k:'recit', h:'Le parcours', sous:'2027, huit ateliers itinérants dans Paris', dates:[
        ['Mars — Nov.','Huit ateliers','Un parcours porté par Les Amis de la Place de Clichy, dans des lieux de quartier des 8e, 9e, 17e et 18e arrondissements. Douze à quinze habitants par séance, sans expérience du théâtre.'],
        ['3 heures','Une séance','Prise de parole et débat, écriture du discours, direction d’acteur, puis l’assemblée elle-même : chacun monte à la tribune. <mark>Les témoignages deviennent des interventions parlementaires.</mark>'],
        ['Août','Le montage','Relire, structurer et assembler les discours nés des premiers ateliers.'],
        ['Déc. 2027','La restitution','Une séance publique réunit la troupe des volontaires.'],
        ['2028','Le spectacle','La création de L’Assemblée de Molière ou l’Impromptu(e) du Palais-Bourbon.']]},
      {k:'bandeau', id:'atelier', img:'images/moliere-palais.jpg'},

      {k:'chapitre', h:'Pourquoi Molière', p:'De 1658 à nos jours'},
      {k:'texte', h:'Démarche artistique', p:[
        'L’Assemblée de Molière est une expérience à vivre dans laquelle Molière vient posséder les lieux l’espace d’un instant, car les sujets qu’il aborde sont intemporels. Il utilisait la satire pour croquer les puissants, les bourgeois et les travers de toute la population.',
        'En faisant dialoguer ses textes avec les joutes oratoires de notre vie politique, le spectacle opère un mariage entre le langage politique et le langage théâtral. La volonté profonde est de réinvestir les lieux publics et institutionnels par la culture, pour que ces espaces ne soient jamais tenus éloignés de la population.']},
      {k:'texte', h:'La petite histoire', refs:[['images/moliere-gravure-1.jpg','Fig. A · Spectacle de cour'],['images/moliere-gravure-2.jpg','Fig. B · Salle du Petit-Bourbon, 1614'],['images/moliere-gravure-3.jpg','Fig. C · Vue de Paris']], p:[
        'Investir ce lieu renvoie à une réalité historique : l’hôtel du Petit-Bourbon fut, dès octobre 1658, attribué par le roi à Molière et à sa troupe, après leur succès devant Louis XIV. Dans cette vaste salle des grands divertissements de la Cour, la troupe s’est sédentarisée et a créé nombre de ses chefs-d’œuvre, comme Les Précieuses ridicules en 1659, avant sa démolition en 1660.',
        'Faire revivre le dramaturge au Palais-Bourbon, c’est renouer avec cette histoire.']},
      {k:'liens', h:'Soutenir le projet', ids:['csan']}
    ]},

  {id:'emission', y:'2022', t:'Émission spéciale', s:'Molière du Petit-Bourbon à l’Assemblée nationale', type:'Performance', lieu:'Soutenance, EnsAD',
    vignette:'images/emission-8.jpg', theme:['Soutenance de diplôme', 'Recherche', 'Simulacre politique'],
    meta:[['Date','Juin 2022'],['Forme','Fausse émission de télévision en direct'],['Cadre','Soutenance de diplôme, EnsAD'],['Photographies','Béryl&nbsp;Libault']],
    lead:'Une fausse émission de télévision, « Culture et Vous », pour poser une question : est-il légitime de faire théâtre au sein de l’Assemblée nationale ?',
    blocs:[
      {k:'image', src:'images/emission-8.jpg', leg:'Le plateau de « Culture et Vous »', large:true, credit:'© Béryl&nbsp;Libault'},
      {k:'texte', h:'Un plateau, un débat', p:[
        'Archives audiovisuelles, entretiens avec des élus et interventions fictionnelles : l’émission rejoue tous les codes d’un plateau en direct pour débattre du projet L’Assemblée de Molière.',
        'Pour la construire, je me suis rendue à plusieurs reprises sur des plateaux d’émissions en direct afin d’en analyser le mécanisme, puis j’ai calqué la mise en scène exactement sur ces formes existantes. Entre documentaire et fiction, le débat devient un espace de réflexion sur la sacralité des institutions.']},
      {k:'video', src:'yt:kGJhS27ENyU', poster:'images/emission-6.jpg', leg:'Émission spéciale, captation'},
      {k:'galerie', cols:2, credit:'© Béryl&nbsp;Libault', imgs:[
        ['images/emission-2.jpg','Le plateau'],['images/emission-3.jpg','Le public'],
        ['images/emission-5.jpg','Archives projetées'],['images/emission-6.jpg','Pendant l’émission']]},
      {k:'galerie', cols:3, credit:'© Béryl&nbsp;Libault', imgs:[
        ['images/emission-7.jpg','Interlude'],['images/emission-4.jpg','La régie'],['images/emission-9.jpg','Revue de presse détournée']]},
      {k:'liens', h:'Les projets reliés', ids:['culture','moliere','atelier','csan','miss']}
    ]},

  {id:'polysemie', y:'2021', t:'Une vie en polysémie', s:'Mémoire', type:'Mémoire de recherche', lieu:'EnsAD, Paris',
    vignette:'images/polysemie/linda.jpg',
    theme:['Identité multiple', 'Récits migratoires'],
    meta:[['Année','2021'],['Forme','Mémoire de recherche, 60 pages'],['Cadre','École des Arts Décoratifs']],
    lead:'On parle souvent d’avoir « le cul entre deux chaises ». Moi, je parle de ceux qui sont assis sur les deux.',
    blocs:[
      {k:'lire', h:'Le mémoire', p:'Le texte, à lire page par page.'},
      {k:'texte', h:'Sur deux chaises', p:[
        'Je cherche un autre point de vue sur la construction de soi : une identité qui puisse être <mark>multiple, distincte et liée à la fois</mark>. Choisir n’est pas la seule voie.',
        'Je pars de mon histoire et de celles des autres : des amis, des chauffeurs de taxi, des jeunes femmes, une voisine, entre la France, le Maroc, le Portugal et le Japon.',
        'Certains se sentent étrangers partout. D’autres sont aussi à l’aise dans une identité que dans l’autre. Entre les deux, il y a <mark>un trait d’union</mark>, sans que l’une prenne le dessus.']},
      {k:'galerie', cols:2, imgs:[['images/polysemie/linda.jpg','Linda, 1 jour<br>Hôpital Bichat, Paris 18e'],['images/polysemie/zineb.jpg','Zineb, 10 jours<br>Derb Chadia, Hay Hassani, Casablanca']]},
      {k:'texte', h:'Linda et Zineb', p:[
        'Je suis née à Paris. Dix jours plus tard, j’étais à Casablanca. Ma mère voulait Zineb ; à la mairie, mon père a déclaré Linda. Au Maroc, ce sera Zineb. <mark>Une partie de ma famille ne sait même pas que je m’appelle aussi Linda.</mark>',
        'Chaque été, à l’arrivée, ma cousine me racontait tout : qui faisait quoi, ce qui avait changé, quelles expressions ne se disaient plus. J’appelle cela le processus de synchronisation. C’était une mise à jour.',
        '« Tu préfères ici ou là-bas ? » Mais les deux.']},
      {k:'passage', h:'L’endormissement et l’éveil', p:'Une identité ne disparaît pas quand on s’éloigne du lieu. Elle s’endort, et le retour la réveille.',
        couches:[
          ['Le quartier', 'La Fourche, à Paris', 'Hay Hassani, à Casablanca', 'الحي الحسني، فكازا'],
          ['La langue', 'Le français, avec ma mère', 'La darija, avec ma cousine', 'الدارجة، مع بنت خالتي'],
          ['La voix', 'Je chuchote', 'J’imite, tout le monde rit', 'كنقلّد، وكلشي كيضحك'],
          ['La table', 'Les invités apportent à boire et à manger', 'Le buffet est prêt, ce sont les hôtes qui servent', 'الماكلة واجدة، ومالين الدار هوما اللي كيسربيو'],
          ['La saison', 'L’hiver', 'Les premiers rayons de soleil', 'الشعاع اللول ديال الشمس'],
          ['Le regard des autres', '« T’es marocaine ! »', '« Tu préfères le Maroc ou la France ? »', '« شنو كيعجبك كتر، المغرب ولا فرنسا؟ »']]},
      {k:'texte', h:'Plusieurs soi', p:[
        'Je fais un parallèle avec la dissociation, celle de tous les jours et celle du <mark>trouble dissociatif de l’identité</mark>. Ce n’est pas un diagnostic : c’est une manière de penser plusieurs « soi » dans un même esprit, et ce qui leur permet de communiquer.',
        'J’y relie la cymatique, que j’avais explorée pour <a href="projet.html#hamlet">Hamlet</a>. Le son dessine une forme dans la matière ; si la fréquence change, la forme change. Un lieu ferait la même chose à l’esprit.']},
      {k:'citation', t:'C’est ni l’un ni l’autre ou alors l’un et l’autre, mais jamais l’un ou l’autre.', source:'Une vie en polysémie'},
      {k:'texte', h:'Avec qui je pense', p:[
        '<b>Amin Maalouf</b> <i>Les identités meurtrières</i>',
        '<b>Frantz Fanon</b> <i>Peau noire, masques blancs</i>',
        '<b>René Kaës</b> <i>Différence culturelle et souffrances de l’identité</i>',
        '<b>Abdessalem Yahyaoui</b> <i>Exil et déracinement</i>',
        '<b>Houria Alami M’Chichi</b> <i>Un autre regard sur les migrations</i>']},
      {k:'liens', h:'Les projets reliés', ids:['zone','fete','hamlet']}
    ]},

  {id:'fete', y:'2022', t:'Jour de fête', ar:'يوم الحفلة', s:'Yawm el hafala', type:'Film', lieu:'Le Sample, Bagnolet',
    theme:[],
    meta:[['Date','Octobre 2022'],['Lieu','Le Sample, Bagnolet'],['Exposition','Première exposition du collectif Taxiphone'],['Prochaine projection','Vidéodrome 2, Marseille · 2027']],
    lead:'Un film sur la mémoire, la transmission et les souvenirs que l’on rapporte du Maroc.',
    blocs:[
      {k:'texte', h:'Filmer avant de repartir', p:[
        'Au Maroc, Linda Zineb Kaine passe des périodes courtes, en dehors de son quotidien. Elle filme alors de manière presque frénétique, <mark>par peur de ne plus rien avoir de palpable</mark> une fois rentrée.',
        'En France, ces images deviennent des témoignages. Elle raconte aux siens, ici, une réalité qu’ils ont beaucoup fantasmée.',
        'Elle collecte ainsi les preuves de plusieurs époques : le passé, au travers des ruines, et le présent, celui qu’elle est en train de vivre.']},
      {k:'texte', h:'Un regard fait de beaucoup d’images', p:[
        'Sa vision est nourrie par une double culture et par toutes les images qui l’ont construite. <mark>« C’est un peu comme si je filmais à la Delacroix »</mark>, dit-elle.',
        'En 1832, le peintre remplit des carnets de croquis et de notes pendant son voyage au Maroc. Il en tire ensuite des tableaux, dont la <i>Noce juive dans le Maroc</i>, présentée au Salon de 1841.',
        'Delacroix découvrait un pays. Elle retourne dans celui de sa famille, caméra à la main, avec la même urgence de tout garder.']},
      {k:'texte', h:'Mémoire et transmission', p:[
        'Dans <i>La double absence</i> (1999), le sociologue <b>Abdelmalek Sayad</b> étudie la condition de celui qui a quitté un pays sans être pleinement reconnu dans l’autre. Les images font partie de ce qui circule entre les deux.',
        '<b>Marianne Hirsch</b> appelle « postmémoire » le lien d’une génération avec ce que la précédente a vécu, et qu’elle connaît par les récits et les images au milieu desquels elle a grandi. La notion est née de ses travaux sur les enfants de survivants de la Shoah.',
        'Dans Jour de fête, <mark>la transmission repart dans l’autre sens</mark> : c’est elle qui rapporte des images aux siens.']},
      {k:'bientot', h:'Le film', p:'Le film arrive bientôt.'}]},

  {id:'tsahal', y:'2024', t:'Tsahal Videogame', s:'Installation vidéo et jeu', type:'Installation vidéo', lieu:'Galerie Tesson, Paris',
    vignette:'images/tsahal.jpg', theme:['Virtualisation de la guerre'],
    meta:[['Date','Décembre 2024'],['Lieu','Galerie Tesson, Paris 11ᵉ'],['Exposition','From South to South : Moroccan Artists for Palestine'],['Photographie','Meddy&nbsp;Aït']],
    lead:'La dilution de la responsabilité individuelle dans un conflit hyper-numérisé.',
    blocs:[
      {k:'texte', h:'Entrer dans la conversation', p:[
        'Le projet naît d’un désir de confrontation directe avec une société israélienne que l’artiste percevait, à travers les réseaux sociaux, comme <mark>déconnectée d’une guerre d’une violence inouïe</mark>. Elle passe par Ome.tv, une plateforme de chat vidéo où l’on rencontre des inconnus au hasard, et utilise la géolocalisation pour les trouver.',
        'Elle y rencontre surtout de très jeunes soldats, de 18 à 23 ans. Ils s’ennuient, parlent de PlayStation, cherchent à tromper l’attente. C’est là, sur un site fait pour se distraire, que l’absurdité de cette guerre apparaît.']},
      {k:'video', src:'yt:RMbCZvbQQAI', poster:'images/tsahal-jeu.jpg', leg:'Tsahal Videogame', net:true},
      {k:'texte', h:'Une question-seuil', p:[
        'La discussion commence légèrement, puis une question la fait basculer : <mark>« As-tu déjà tué ? »</mark> L’interlocuteur quitte la posture collective, celle de l’uniforme et de l’obéissance, pour revenir à un acte précis. Les silences s’installent, les mots se raréfient, et souvent il coupe l’appel.']},
      {k:'galerie', cols:2, credit:'© Meddy&nbsp;Aït', imgs:[['images/tsahal-visiteurs.jpg','Les visiteurs face à l’écran'],['images/tsahal-ecran.jpg','Vue de l’installation']]},
      {k:'galerie', cols:2, fond:'mur', imgs:[['images/tsahal-tesson-1.jpg','Le poste de jeu, galerie Tesson',.61],['images/tsahal-tesson-2.jpg','Le poste de jeu, galerie Tesson',.72]]},
      {k:'texte', h:'La guerre virtualisée', p:[
        'Tsahal Videogame reprend les outils de la guerre à distance : l’interface, la webcam, la vue du drone, les codes du war game. L’artiste <mark>les retourne vers les soldats et leur tend un miroir</mark>.',
        'Le projet rejoint les recherches de <b>Harun Farocki</b>. Dans <i>War at a Distance</i> (2003), il étudie les images produites par les machines de guerre et la distance qu’elles installent avec l’acte. Dans <i>Serious Games</i> (2009-2010), il filme l’armée américaine, qui entraîne ses soldats sur des jeux vidéo puis soigne leurs traumatismes avec des simulations.',
        '<b>Jean Baudrillard</b>, dans <i>La guerre du Golfe n’a pas eu lieu</i> (1991), décrit une guerre que l’on ne connaît plus qu’à travers ses écrans. <b>Grégoire Chamayou</b>, dans <i>Théorie du drone</i> (2013), analyse une violence exercée à distance, où celui qui tue ne s’expose plus.']},
      {k:'texte', h:'Yaser', p:[
        'Entre deux sessions avec des soldats, la même plateforme la met en contact avec <mark>Yaser, un jeune Palestinien de Gaza</mark>. Ils ne se connaissent pas. Ils se rappellent.',
        'De là naît une correspondance vidéo qui dure plusieurs années, pendant la guerre.',
        'Sur le même écran, l’un s’ennuie à la base et l’autre cherche à survivre. C’est vers lui que tout le projet conduit.']},
      {k:'texte', h:'Tsahal Videogame, le jeu', p:[
        'Le jeu est construit avec les échanges enregistrés. Le joueur choisit une session, gagne la confiance du soldat, puis pose ses questions : la mort, la politique, l’origine. <mark>Quand le soldat quitte l’appel, c’est le K.O.</mark>',
        'Chaque session montre un rapport différent à la guerre : l’un garde des armes, un autre renvoie tout à la politique, un troisième raconte ses onze jours à la base et ses trois jours à la maison. Le joueur avance avec les codes qu’ils connaissent, des niveaux, des jauges, des quêtes.',
        'Ces quêtes ouvrent peu à peu une autre couche. Après deux K.O., un dossier se déverrouille : la correspondance avec Yaser. Le joueur passe alors de la vue du drone au sol, et suit son parcours pendant la guerre.']},
      {k:'bientot', h:'Jouer à Tsahal Videogame', p:'Le jeu est jouable en ligne, directement dans le navigateur.', lien:'https://lindazkne.github.io/tsahal-videogame/', bouton:'Jouer en ligne ↗'},
      {k:'pioche', h:'Point de rupture', sous:'Jeu de cartes psychologique, 2 joueurs', dos:'images/rupture/dos.jpg', n:18, dossier:'images/rupture/', p:[
        'Chaque joueur commence avec cent points d’équilibre mental et cherche à réduire à zéro ceux de son adversaire, par des questions et des actions déstabilisantes. Les cartes Miroir renvoient l’attaque à celui qui l’a lancée.',
        'En hommage à toutes les victimes de ce jeu macabre qu’est la guerre.']},
      {k:'texte', h:'Vingt-cinq exemplaires, une vente', p:[
        'Point de rupture a été imprimé en 25 exemplaires, vendus lors de la <mark>vente aux enchères du vernissage</mark>, parmi d’autres œuvres, puis tout au long de l’exposition.',
        'L’argent récolté est allé à une association au Liban.',
        'Yaser a reçu une partie de la somme réunie le soir du vernissage.']}
    ]},

  {id:'zone', y:'2025', t:'Zone de contact', ar:'منطقة للاتصال', s:'Mintaqat liltisaal', type:'Installation vidéo', lieu:'1-54, Marrakech',
    vignette:'images/zone-mini.jpg', theme:['Illusion migratoire'],
    meta:[['Date','Février 2025'],['Lieu','1-54 Contemporary African Art Fair, Marrakech'],['Exposition','Nostalgie du présent'],['Commissariat','Farah Maakel et El&nbsp;Mehdi&nbsp;Largo']],
    lead:'Le cybercafé comme trait d’union entre le pays d’origine et la terre d’exil.',
    blocs:[
      {k:'texte', h:'Une conversation entre deux rives', p:[
        'Un cybercafé reconstitué, <mark>ancien lieu de connexion entre ceux d’ici et ceux de là-bas</mark>. Isolé dans une cabine, casque sur les oreilles, le spectateur découvre un montage polyphonique de paroles recueillies au téléphone.',
        'Marocains de France et Marocains du Maroc se répondent : une conversation inédite sur les illusions et les désillusions de l’exil, et sur les faces cachées de l’immigration.']},
      {k:'video', src:'zone-v5-1.mp4#390|v/zone-2a.mp4#69|v/zone-2b.mp4#17|v/zone-2b1.mp4#17.5|v/zone-2b2.mp4#34.5|v/zone-2c.mp4#68|v/zone-3a.mp4#115|v/zone-3b.mp4#115|v/zone-4a.mp4#107|v/zone-4b.mp4#107|v/zone-4c.mp4#106.84', poster:'images/zone/04.jpg', leg:'Zone de contact'},
      {k:'texte', h:'Raconter les migrations', p:[
        'Des immigrés des années 1980, d’autres arrivés dans les années 2000, et des Marocains qui ne sont jamais partis. Ils n’ont pas la même histoire, mais <mark>chaque famille a quelqu’un de l’autre côté</mark>.',
        'Chacun raconte son rapport au Maroc et à l’immigration. Le montage fait dialoguer ces paroles, et laisse entendre des sentiments qui n’avaient pas toujours été exprimés.']},
      {k:'galerie', cols:2, imgs:[['images/zone/01.jpg','L’exposition, le soir',1.5],['images/zone/02.jpg','Dans la cabine',1.5]]},
      {k:'texte', h:'Activer des lieux de parole', p:[
        'Zone de contact s’inscrit dans une recherche plus large : <mark>activer des espaces qui laissent place à la parole et au dialogue</mark>, autour de sujets qui touchent tout le monde. Ici, tous les Marocains.',
        'Le cybercafé était déjà l’un de ces espaces. C’est là que les familles gardaient le lien entre la France et le Maroc. L’installation lui rend cet usage.']},
      {k:'galerie', cols:2, imgs:[['images/zone/05.jpg','La cabine',.66],['images/zone/03.jpg','Le poste',.66]]},
      {k:'galerie', cols:2, imgs:[['images/zone/06.jpg','Dans la cabine, le soir du vernissage',1.5],['images/zone/07.jpg','Le cybercafé dans l’exposition',1.5]]},
      {k:'presse', img:'images/zone/presse.jpg', media:'Bondy Blog', t:'La diaspora marocaine s’expose à l’Art Fair de Marrakech', par:'Najat Saidi', date:'1ᵉʳ février 2025', cit:'Je voulais créer un dialogue entre les Marocains sur l’immigration', p:'L’article présente l’exposition Nostalgie du présent, qui réunit seize artistes de la diaspora marocaine d’Europe, et s’arrête dans le cybercafé de Linda Zineb Kaine.'}
    ]},

  {id:'miss', y:'2025', t:'Miss Culture', s:'Prix de l’Infiltration culturelle', type:'Happening', lieu:'Maison de l’Europe, Paris',
    vignette:'images/miss-culture.jpg', theme:['Institutions', 'Simulacre politique'],
    meta:[['Date','20 mars 2025'],['Lieu','Maison de l’Europe, Paris 16ᵉ'],['Forme','Cérémonie de remise de prix'],['Exposition','Identité artistique européenne et démocratie créative']],
    lead:'Linda Zineb Kaine reçoit le Prix national de l’Infiltration culturelle française, lors d’une cérémonie dont elle est à la fois la lauréate et la metteuse en scène.',
    blocs:[
      {k:'image', src:'images/miss-culture.jpg', leg:'Le discours de la lauréate', large:true},
      {k:'texte', h:'La cérémonie', p:[
        'À la Maison de l’Europe de Paris, Linda Zineb Kaine est faite Miss Culture 2025 pour son projet L’Assemblée de Molière. Le prix lui est remis par Emmanuel Tibloux, directeur de l’École des Arts Décoratifs de Paris.',
        'Invitation officielle, pupitre, drapeau européen, discours, applaudissements : pendant quarante-cinq minutes, <mark>tout se déroule comme dans une véritable remise de prix</mark>. Pour le public, c’en est une.']},
      {k:'image', src:'images/miss-culture-invitation.jpg', leg:'L’invitation'},
      {k:'texte', h:'Le protocole rejoué', p:[
        'Miss Culture détourne les codes habituels des récompenses pour en faire une œuvre à part entière, pensée pour la Maison de l’Europe. Le format est à la fois solennel et satirique.',
        'Le happening interroge les mécanismes de la légitimation culturelle et la manière dont les institutions produisent leurs propres récits. Il est l’une des premières expérimentations de l’infiltration institutionnelle.']},
      {k:'galerie', cols:2, imgs:[['images/miss-culture-2.jpg','Le public'],['images/miss-culture-visuel.jpg','Visuel de la cérémonie']]},
      {k:'citation', t:'La politique fait-elle, ou est-elle, théâtre ?'},
      {k:'texte', h:'Une entrée vers le club', p:[
        'La remise de prix est aussi <mark>une introduction au Club des Sociétaires</mark>. Elle fait connaître le projet en le récompensant, et invite des personnalités politiques et culturelles à le soutenir, depuis l’intérieur même de la fiction.']},
      {k:'bandeau', id:'csan', img:'images/csan-fondatrice.jpg'},
      {k:'bientot', h:'La captation', p:'La captation de la cérémonie est en cours de montage.'}
    ]},

  {id:'csan', y:'2025', depuis:2025, fin:2030, t:'CSAN', s:'Club des Sociétaires de l’Assemblée nationale', type:'Club', lieu:'Paris',
    vignette:'images/csan-cocarde.png', puce:'images/csan-cocarde.png', theme:['Institutions'],
    meta:[['Nom','Club des Sociétaires de l’Assemblée nationale'],['Soutient','L’Assemblée de Molière'],['Site','<a href="https://clubsan.fr" target="_blank" rel="noopener">clubsan.fr ↗</a>']],
    lead:'Faire du théâtre un acteur du véritable débat public.',
    blocs:[
      {k:'texte', h:'Le club', p:[
        'Le Club des Sociétaires de l’Assemblée nationale (CSAN) est un club de soutien au projet de spectacle inter-institutionnel L’Assemblée de Molière ou l’Impromptu(e) du Palais-Bourbon.',
        'Il réunit <mark>des artistes, des penseurs, des citoyens, des figures politiques et des fonctionnaires d’État</mark> autour d’une ambition commune : faire du théâtre un acteur du véritable débat public. Le CSAN accompagne cette démarche pensée pour l’Assemblée nationale, mais aussi destinée à investir d’autres espaces politiques et culturels.']},
      {k:'texte', h:'Ce qu’il défend', p:[
        'Le club soutient des formes artistiques qui adoptent une démarche sociologique et visent à faire de l’art un acteur de <mark>la désacralisation de l’image et des institutions</mark>.',
        'Par la mise en scène, elles cherchent à amener le public à la remise en question, à l’introspection et à l’émancipation de l’esprit.']},
      {k:'texte', h:'L’objectif', p:[
        '<b>Soutenir.</b> Faire exister les spectacles et leurs prochaines représentations.',
        '<b>Se retrouver.</b> Répétitions ouvertes, soirées, rencontres avec la troupe.',
        '<b>Suivre les coulisses.</b> Vidéos, photos et nouvelles du projet.']},
      {k:'texte', h:'Devenir membre', p:[
        'On rejoint le club en tant que pensionnaire, sociétaire ou mécène.',
        'Le CSAN est une association indépendante, sans lien avec l’Assemblée nationale. Son nom relève de la farce et de la fiction artistique.']},
      {k:'bandeau', id:'moliere', img:'images/moliere-poster.jpg'}
    ]},

  {id:'atelier', y:'2026', depuis:2026, fin:2028, t:'Atelier itinérant', s:'Les Ateliers de l’Assemblée de Molière', type:'Laboratoire citoyen', lieu:'Paris, puis Île-de-France',
    vignette:'images/moliere-palais.jpg', theme:['Institutions', 'En cours', 'Ateliers et transmission'],
    meta:[['Depuis','2026'],['Forme','Laboratoire citoyen, ateliers itinérants'],['Public','Adultes et publics intergénérationnels'],['Prolonge','L’Assemblée de Molière']],
    lead:'Des habitants forment une assemblée citoyenne et prennent la parole face aux élus, qui redeviennent, le temps d’une séance, des habitants.',
    blocs:[
      {k:'texte', h:'Un laboratoire citoyen', p:[
        'Les Ateliers de l’Assemblée de Molière sont un laboratoire citoyen. L’artiste travaille avec les habitants autour des sujets qui leur importent : ce qu’ils vivent dans leur quartier, leurs questions, leurs revendications.',
        'Ensemble, ils en font des discours et des propositions, travaillent la prise de parole en public et constituent peu à peu une assemblée : l’Assemblée de Molière. Les habitants y deviennent <mark>acteurs, au sens propre comme au sens civique</mark>.']},
      {k:'texte', h:'Un miroir sociétal', p:[
        'Au départ, il y a l’idée d’amener les députés <mark>face à un miroir</mark> : une institution parallèle, L’Assemblée de Molière, qui peut incarner à la fois les gens de pouvoir et les gens du peuple.',
        'L’Assemblée de Molière ou l’Impromptu(e) du Palais-Bourbon est d’abord un projet de spectacle interinstitutionnel : plusieurs pièces de Molière réécrites en une session extraordinaire présidée par Molière, pensée pour être jouée à l’Assemblée nationale, face aux députés. Le projet s’est transformé en laboratoire citoyen : ce sont désormais les habitants qui constituent l’Assemblée de Molière.',
        'Le temps d’une pièce, <mark>chacun se met à la place de l’autre</mark>. Les habitants portent de véritables revendications, dans les codes du monde politique. Les élus, eux, les écoutent en habitants.']},
      {k:'recit', h:'Le déroulé', sous:'Six étapes, jusqu’à la restitution publique', dates:[
        ['1','Présentation','Présentation du projet, de l’artiste et du contexte.'],
        ['2','Recueil de la parole','Discussion collective autour des sujets qui importent aux participants.'],
        ['3','Écriture','Discours et propositions rédigés collectivement, nourris de la verve de Molière.'],
        ['4','Interprétation','Prise de parole, posture de l’orateur, travail de la joute verbale.'],
        ['5','Répétition générale','L’ensemble des participants se réunit pour une répétition complète.'],
        ['6','Restitution publique','L’Assemblée de Molière, constituée par les habitants, fait face à l’Assemblée nationale : deux hémicycles en miroir.']]},
      {k:'texte', h:'Public et format', p:[
        'Les ateliers s’adressent aux adultes et aux publics intergénérationnels. Ils sont itinérants et se déploient dans différents quartiers de Paris, puis en Île-de-France : tiers-lieux, espaces culturels, centres Paris Anim’, associations culturelles.',
        'Le projet s’inscrit dans une démarche d’éducation populaire et d’éducation à la citoyenneté, au croisement de la création artistique et de la participation citoyenne.']},
      {k:'texte', h:'Les objectifs', p:[
        'Faire des habitants des habitants-acteurs : acteurs de la scène et <mark>acteurs du débat public</mark>.',
        'Donner la parole à des habitants peu représentés et la porter jusqu’aux élus.',
        'Faire comprendre de l’intérieur le fonctionnement et les codes de la représentation politique.',
        'Créer du lien et une nouvelle forme de dialogue entre habitants et élus.']},
      {k:'texte', h:'Le workshop costumes', p:[
        'Un workshop costumes est imaginé en parallèle, entre Casa 93 et l’atelier vêtement de l’EnsAD, pour concevoir les costumes et accessoires de l’Assemblée de Molière.']},
      {k:'texte', h:'La restitution', p:[
        'Le parcours doit se conclure par une grande restitution dans un lieu de pouvoir, envisagée en 2028 : l’hôtel de ville, ou l’Assemblée nationale, qui était le point de départ.']},
      {k:'bientot', h:'Les étapes', p:'Le projet est en cours. Les lieux et les dates seront annoncés ici.'},
      {k:'liens', h:'Les projets reliés', ids:['moliere','culture','csan','miss','emission']}
    ]},
  {id:'culture', y:'2026', depuis:2026, fin:2027, t:'Culture et vous', s:'Avez-vous des problèmes ?', type:'Spectacle immersif et participatif', lieu:'Maison de la Conversation, Paris',
    vignette:'images/emission.jpg', theme:['En cours', 'Ateliers et transmission'],
    meta:[['Dates','Mars — avril 2027'],['Lieu','Maison de la Conversation, Paris 18ᵉ'],['Forme','Atelier d’écriture et spectacle, environ 1 h'],['Public','Jeunes de 15 à 25 ans'],['Statut','En cours de confirmation']],
    lead:'Une fausse émission de télévision en direct, qui aborde des sujets de société et d’actualité. Le public est invité à participer en réagissant aux sujets abordés pendant l’émission.',
    blocs:[
      {k:'texte', h:'Le spectacle', p:[
        'Culture et vous est un spectacle immersif et participatif d’environ 1 h, qui prend la forme d’une fausse émission de télévision jouée comme un vrai tournage. Le public s’installe face au plateau, un chauffeur de salle le fait applaudir, le générique se lance.',
        'La présentatrice reçoit Linda Zineb Kaine, dans son propre rôle, et deux invités joués par des comédiens : un éditorialiste pour qui le théâtre n’a rien à faire dans un lieu de pouvoir, et un comédien qui le défend. Ensemble, ils retracent l’histoire vraie du projet, nourrie d’archives réelles : entretiens filmés avec des figures du pouvoir, échanges avec les services de communication, et une capsule de micros-trottoirs avec des riverains.',
        'Le fil conducteur est une question posée aux passants, puis au public : <mark>« Avez-vous des problèmes ? Si oui, qui est responsable de vos problèmes ? »</mark> À quelques semaines de l’élection présidentielle, l’émission demande : la politique est-elle, ou fait-elle, théâtre ? Et le pouvoir nous écoute-t-il encore ?',
        'Dans une seconde partie, le dispositif se renverse : ce sont les spectateurs qui parlent. Ils réagissent à ce qu’ils viennent de voir, répondent aux questions posées pendant l’émission et interrogent les intervenants.']},
      {k:'texte', h:'Pourquoi', p:[
        'L’ambition est de faire du théâtre un acteur du véritable débat public et de redonner la parole aux citoyens à travers le spectacle vivant. Le spectacle joue sur le vrai et le faux : le public adhère au cadre de l’émission, puis découvre que le sujet et les archives sont authentiques, qu’il est lui-même acteur de la mise en scène, et cherche à <mark>discerner le vrai du faux</mark>.',
        'Ce basculement invite à réfléchir à la façon dont les images, les plateaux télé et les discours politiques fabriquent notre opinion. Le théâtre devient un lieu où l’on s’exerce au débat public.']},
      {k:'texte', h:'L’atelier d’écriture', p:[
        'En amont de la représentation, un atelier d’écriture invite les 15-25 ans à nourrir l’émission. L’émission s’appuie sur des éléments déjà réalisés, dont des micros-trottoirs, diffusés tels quels. Les participants écrivent les séquences nouvelles à partir des sujets qu’ils souhaitent aborder, puis construisent l’émission autour de ces textes.',
        'L’atelier propose ainsi une première approche de la culture politique : comprendre comment l’information se fabrique, <mark>se forger un point de vue</mark> et prendre la parole en public.']},
      {k:'recit', h:'Le déroulé des séances', sous:'Six séances en mars et avril, une par semaine', dates:[
        ['Séance 1','Introduction au projet','Présentation de l’atelier et de l’émission. Visionnage d’un extrait de l’émission spéciale et des micros-trottoirs, puis échange sur ce qui a été vu.'],
        ['Séance 2','Écriture','À partir de la question « Avez-vous des problèmes ? Si oui, qui est responsable ? », temps d’écriture individuel sur un sujet choisi par chacun, puis lecture à voix haute.'],
        ['Séance 3','Construction de l’émission','Répartition des textes dans les rubriques, choix de l’ordre des séquences et de la place des micros-trottoirs, attribution des rôles.'],
        ['Séance 4','Réécriture','Relecture de chaque texte à sa place dans l’émission, écriture des transitions, assemblage d’un texte complet.'],
        ['Séance 5','Mise à l’oral','Textes dits à voix haute sur le plateau, essais de ton, de rythme et de placement, travail de l’adresse au public.'],
        ['Séance 6','Filage','L’émission jouée du début à la fin dans la grande salle, derniers ajustements avant la restitution.'],
        ['Fin avril','La restitution','La version de l’émission nourrie par les textes des participants est présentée dans la grande salle de la Maison de la Conversation. Les participants qui le souhaitent prennent la parole depuis le public.']]},
      {k:'texte', h:'Et ensuite', p:[
        'Le projet commence avec les jeunes du 18ᵉ, dans le quartier Amiraux-Simplon-Poissonniers. Il doit ensuite se poursuivre avec d’autres lieux culturels, comme les centres d’animation.']},
      {k:'bientot', h:'Les dates', p:'Le projet est en cours de confirmation. Les dates seront annoncées ici.'},
      {k:'liens', h:'Les projets reliés', ids:['emission','moliere','atelier','csan']}
    ]}
];

/* En réserve : pour remettre une œuvre en ligne, déplacer son bloc dans la liste O ci-dessus. */
const RESERVE = [
  {id:'icono', y:'2026', t:'Iconographies administratives', s:'Cocardes, bannières et reliques', type:'Iconographie administrative', lieu:'En cours',
    vignette:'images/cocarde-11.jpg', theme:['Institutions', 'En cours'],
    meta:[['Depuis','2026'],['Matière','Les lettres, mails et messages de L’Assemblée de Molière'],['Couleurs','Noir et or pour le sacré ; bleu-blanc-rouge du pastel au saturé pour l’institution']],
    lead:'La série transforme les correspondances de L’Assemblée de Molière en objets de culte républicain. Le sacré vient de la forme et du rituel.',
    blocs:[
      {k:'galerie', cols:4, fond:'ivoire', imgs:[
        ['images/cocarde-11.jpg','Cocarde'],['images/cocarde-13.jpg','Cocarde à rubans'],['images/cocarde-15.jpg','Cocarde de deuil'],['images/cocarde-19.jpg','Cocarde d’honneur']]},
      {k:'texte', h:'Les cocardes', p:[
        'Cocardes, rosettes, insignes : les petits signes de la distinction officielle. Ruban plissé en rosace, en satin noir, gris et blanc, la cocarde représente la Nation. Accrochée au revers ou exposée au-dessus d’une cheminée, elle suffit à conférer un rang.']},
      {k:'image', src:'images/icono-scene-21.jpg', leg:'La cocarde exposée, comme une relique domestique', large:true},
      {k:'texte', h:'Les reliques', p:[
        'Les cadres-versets sont des versets calligraphiés en or sur fond noir, encadrés, qu’on offre aux familles et qu’on accroche chez soi pour la protection, la bénédiction, la mémoire. Ils jouent le même rôle que les photos de présidents ou les lettres officielles encadrées.',
        'La série détourne ce registre vers les formules administratives : calligraphiée ainsi, « Je vous prie d’agréer l’expression de ma considération distinguée » devient une formule de bénédiction. Chaque pièce prend la forme d’un symbole de l’institution, découpée dans le bois comme un chantourné : le sceau pour l’État, l’hémicycle pour l’Assemblée, la cocarde pour la Nation.']},
      {k:'galerie', cols:2, imgs:[['images/icono-scene-22.jpg','Dans un salon officiel'],['images/icono-scene-26.jpg','Devant l’Assemblée']]},
      {k:'texte', h:'Les bannières de procession', p:[
        'Les lettres reçues de la présidence, du ministère de la Culture et de la commission des affaires culturelles deviennent des bannières, portées en cortège devant l’Assemblée nationale. La lettre prend la place de l’image sainte ; l’en-tête et la signature jouent le rôle de la figure. La bannière est à la fois procession et manifestation, le sacré et le politique.']},
      {k:'galerie', cols:2, imgs:[['images/icono-scene-24.jpg','Les bannières'],['images/icono-scene-27.jpg','La procession']]}
    ]}
];
