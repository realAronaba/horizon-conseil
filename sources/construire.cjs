/* Génère les pages HTML du site : node construire.cjs [dossier de sortie] */
const fs = require('fs'), path = require('path');
const { poles, besoins, themes, etapes, questions, m365, gardez, faq } = require('./contenu.cjs');
const { formes } = require('../js/structure.js');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
/* Adresse publique, à changer ici quand le domaine sera choisi */
const SITE = 'https://realaronaba.github.io/horizon-conseil/';
const li = a => a.map(x => `<li>${x}</li>`).join('');
const pil = (h, t, k = 'light') => `<a class="pill ${k}" href="${h}"><i></i>${t}</a>`;

/* Le H construit sur la ligne d'horizon. k = [pilier gauche, poutre, pilier droit], n = pôle mis en couleur (0 = tous) */
const teintes = [['#1F46E8', '#1434B8'], ['#F0502D', '#B5361A'], ['#0A7A6C', '#06564C']], papier = ['#FFFFFF', '#CDD4F1'];
const gens = l => l.map(([x, h = 1, d = 1]) => `<g transform="translate(${x} 100) scale(${h * d} ${h})"><circle cy="-4.900" r=".72"/><path d="M-.75 0L-.3-2.200V-3.500Q-.3-3.900 0-3.900T.35-3.500V-2.200L.95 0M.3-3.400L1.150-2.300"/></g>`).join('');
const scene = ({ k = [1, 1, 1], n = 0, vb = '-14 -10 130 110', monde = [], soleil = 60, plan = '', plus = '', cl = '' } = {}) => {
  const f = formes(...k), t = i => !n || n === i + 1 ? teintes[i] : papier;
  const q = (id, c) => `<polygon data-f="${id}" fill="${c}" points="${f[id]}"/>`;
  return `<svg class="scene ${cl}" viewBox="${vb}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${soleil === null ? '' : `<circle class="soleil" cx="50" cy="${soleil}" r="36"/>`}${plan ? `<path class="plan" d="M0 100V30L27 21.900V100M32 50H68V73H32ZM73 100V8.100L100 0V100"/>` : ''}
  ${q('a2', t(0)[1])}${q('a1', t(0)[0])}${q('b2', t(1)[1])}${q('b1', t(1)[0])}${q('c2', t(2)[1])}${q('c1', t(2)[0])}${plus}<g class="gens">${gens(monde)}</g></svg>`; };
/* Ville lointaine, faite du même trait biseauté */
const loin = `<svg class="loin" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${[[0, 60, 90], [70, 44, 150], [124, 70, 70], [250, 50, 120], [310, 38, 190], [358, 66, 84], [470, 48, 60], [640, 54, 110], [704, 40, 170], [754, 72, 76], [880, 46, 140], [1010, 60, 96], [1080, 42, 210], [1132, 62, 130], [1250, 50, 80], [1310, 44, 160], [1364, 76, 100]].map(([x, w, h]) => `<path d="M${x} 260V${260 - h}L${x + w} ${260 - h - w * .3}V260Z"/>`).join('')}</svg>`;
const icones = {
  compas: '<circle cx="12" cy="5" r="2"/><path d="M11 7L6 21M13 7l5 14M8 15h8"/>', nuage: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.500a4.300 4.300 0 0 1-.5 8.500zM12 16v-5m-2.500 2.200L12 10.700l2.500 2.500"/>',
  ia: '<path d="M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', drapeau: '<path d="M5 21V4h13l-3 4.500 3 4.500H5"/>',
  reseau: '<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>', jauge: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>',
  marches: '<path d="M3 20h18V5h-5v5h-5v5H3z"/>', ecran: '<path d="M3 4h18v12H3zM8 21h8M12 16v5"/>', pieces: '<path d="M4 4h7v7H4zM13 13h7v7h-7zM4 13h7v7H4zM16.500 4v7M13 7.500h7"/>' };
const icone = k => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icones[k]}</g></svg>`;

/* Règles de sécurité appliquées par le navigateur : seuls les fichiers du site sont chargés,
   aucun script ni style écrit dans la page, aucun envoi de formulaire vers un serveur.
   Un service externe (vidéo, statistiques, carte) devra être ajouté ici pour fonctionner. */
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types 'none'; upgrade-insecure-requests";

const haut = p => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="no-referrer">
<title>${p.titre}</title>
<meta name="claude:search" content="${p.desc} Page du site vitrine d’un cabinet de conseil, aux couleurs cobalt, vermillon et lagon.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${p.desc}">
<meta name="theme-color" content="#15172B">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${p.titre}"><meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${SITE}${p.f === 'index' ? '' : p.f + '.html'}"><meta property="og:image" content="${SITE}img/partage.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Horizon Impact. Bâtir aujourd’hui les organisations de demain."><meta name="twitter:card" content="summary_large_image">
${p.f === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${p.f === 'index' ? '' : p.f + '.html'}">`}
<link rel="icon" href="img/icone-32px.png" sizes="32x32"><link rel="apple-touch-icon" href="img/icone-180px.png">
<link rel="stylesheet" href="css/style.css">
</head>
<body>
<a class="skip" href="#contenu">Aller au contenu</a>
<header id="haut">
  <div class="bar">
    <a class="logo" href="index.html"><img src="img/logo.svg" alt="Horizon Impact, accueil" width="270" height="30"></a>
    <button id="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" aria-label="Menu principal">
      <div class="drop">
        <button id="exp" type="button" aria-expanded="false" aria-controls="sous"${p.pole && !p.lienAppel ? ' class="ici"' : ''}>Nos expertises <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
        <div id="sous">${poles.map(q => `<a href="${q.id}.html" class="c${q.n}"${p.f === q.id ? ' aria-current="page"' : ''}><b>${q.nom}</b><span>${q.tag}</span></a>`).join('')}</div>
      </div>
      <a href="index.html#besoins">Vos besoins</a>${[['approche', 'Notre approche'], ['formations', 'Formations']].map(([f, t]) => `<a href="${f}.html"${p.f === f ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      <a class="pill" href="contact.html">Contactez-nous</a>
    </nav>
  </div>
</header>
<main id="contenu">
`;
const bas = p => `
${p.sansAppel ? '' : `<section class="appel${p.pole ? ' f' + (poles.findIndex(q => q.nom === p.pole) + 1) : ''}"><div class="wrap"><div><h2>${p.appel ? p.appel[0] : 'Parlons de votre projet'}</h2><p>${p.appel ? p.appel[1] : 'Décrivez votre besoin en quelques lignes. Nous reviendrons vers vous pour en discuter.'}</p></div>${pil('contact.html' + (p.pole ? '#' + (p.lienAppel || p.f) : ''), p.pole ? 'Échanger avec le pôle ' + p.pole : 'Contactez-nous')}</div></section>`}
</main>
<footer>
  <div class="wrap">
    <div class="pied">
      <a href="index.html"><img src="img/logo-fond-fonce.svg" alt="Horizon Impact. Stratégie, Transformation, Compétences" width="210" height="99"></a>
      ${poles.map(q => `<a href="${q.id}.html" class="c${q.n}"><b>${q.nom}</b>${q.tag}</a>`).join('\n      ')}
    </div>
    <div class="legal"><strong>Horizon Impact</strong>
      <p><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a></p></div>
  </div>
</footer>
<script src="js/config.js"></script>
${p.f === 'index' ? '<script src="js/structure.js"></script>\n' : ''}<script src="js/site.js"></script>
</body>
</html>
`;
const cas = (l, seul) => l.map(([id, n, t, c, q]) => `<li class="c${n}" data-p="${n}"><details><summary>${seul ? '' : `<small>${poles[n - 1].nom}</small>`}<h3>${t}</h3><i></i></summary><div><p><b>Souvent, la cause</b>${c}</p><p><b>Le premier pas</b>${q}</p><a class="lien" href="contact.html#${id}">C’est notre situation, parlons-en</a></div></details></li>`).join('\n');
const fil = t => `<p class="fil"><a href="index.html">Accueil</a> / <span>${t}</span></p>`;
const tete = (h, i, f, sc, plus = '', c = '') => `<section class="ciel tete ${c}">${loin}<div class="wrap"><div class="dit">${fil(f)}<h1>${h}</h1><p>${i}</p>${plus}</div>${sc}</div></section>`;
const formulaire = (h = 'h2') => `<section id="contact"><div class="wrap">
  <div><${h}>Parlons de votre projet</${h}><p>Décrivez votre besoin en quelques lignes. Nous reviendrons vers vous pour en discuter.</p>
    <dl><dt>E-mail</dt><dd data-c="email">[adresse e-mail]</dd><dt>Téléphone</dt><dd data-c="telephone">[téléphone]</dd></dl></div>
  <form id="form" novalidate>
    <label for="f-nom">Votre nom<input id="f-nom" name="nom" autocomplete="name" maxlength="100" placeholder="Prénom et nom" required></label>
    <label for="f-org">Organisation (facultatif)<input id="f-org" name="organisation" autocomplete="organization" maxlength="120" placeholder="Entreprise ou institution"></label>
    <label for="f-mail">Votre e-mail<input id="f-mail" name="email" type="email" autocomplete="email" maxlength="254" placeholder="prenom.nom@organisation.sn" required></label>
    <label for="f-pole">Pôle concerné<select id="f-pole" name="pole"><option>Je ne sais pas encore</option>${poles.map(q => `<option>${q.nom}</option>`).join('')}</select></label>
    <label class="large" for="f-msg">Votre besoin<textarea id="f-msg" name="message" rows="5" maxlength="2000" placeholder="Précisez votre contexte, vos objectifs ou l’échéance visée" required></textarea></label>
    <div class="large acts"><button class="pill light" type="submit"><i></i>Préparer mon message</button><button id="copier" class="lien" type="button" hidden>Copier le message</button></div>
    <p class="large note">Votre messagerie s’ouvrira avec le message rédigé. Il ne vous restera qu’à l’envoyer. N’y mettez ni mot de passe ni donnée bancaire. <a href="mentions-legales.html#donnees">Vos données</a></p>
    <p id="etat" class="large" role="status"></p>
  </form>
</div></section>
<script id="sujets" type="application/json">${JSON.stringify(Object.fromEntries([...poles.map(q => [q.id, [q.nom, '']]), ['projet-ia', ['Numérique', 'Intégrer l’IA dans nos métiers']], ...besoins.map(([i, n, t]) => [i, [poles[n - 1].nom, t]]), ['m365-2-jours', ['Formation', 'Formation : ' + m365.titre + ' (2 jours)']], ...themes.map(([i, h]) => [i, ['Formation', 'Formation : ' + h]])]))}</script>`;

const pages = [];
const page = (f, titre, desc, corps, plus = {}) => pages.push({ f, titre, desc, corps, ...plus });

const marque = '<p class="marque">Microsoft 365, Teams, OneDrive, SharePoint, Planner et Loop sont des marques de Microsoft. Horizon Impact n’est pas affilié à Microsoft.</p>';
/* Le chantier en quatre temps : même terrain, du plan à la vie quotidienne */
const cable = '<path class="cable" d="M50-14V22M38 50L50 22L62 50"/>';
const temps = [
 { k: [.1, 0, .1], plan: 1, soleil: null, monde: [[8, 2.2], [41, 2.200], [50, 2.200, -1], [59, 2.200, -1], [92, 2.200, -1]] },
 { k: [.72, 0, .5], plan: 1, soleil: 112, monde: [[38, 2.200], [62, 2.200, -1]] },
 { k: [1, 1, 1], soleil: 84, plus: cable, monde: [[44, 2.200], [56, 2.200, -1]] },
 { k: [1, 1, 1], soleil: 50, monde: [[-6, 2.200], [38, 2.200], [46, 2.200], [58, 2.200, -1], [111, 2.200, -1]] }];
const chantier = i => scene({ vb: '-14 -14 130 114', ...temps[i] });

page('index', 'Horizon Impact | Stratégie, transformation, compétences', 'Horizon Impact accompagne les organisations : transformation numérique et IA, pilotage stratégique et PMO, formation et montée en compétences.', `
<section class="ciel tete accueil">${loin}<div class="wrap"><div class="dit">
    <h1>Bâtir aujourd’hui les organisations de&nbsp;demain.</h1>
    <p>Une organisation tient sur trois appuis : ses outils, ses projets, ses compétences. Nous renforçons celui qui vous manque, et nous relions les trois.</p>
    <div class="acts">${pil('#point', 'Faire le point', '')}<a class="lien" href="#expertises">Découvrir nos expertises</a></div>
  </div>${scene({ soleil: 56, monde: [[-8, 1], [40, 1], [43.5, 1.080], [57, 1, -1], [108, 1, -1]] })}</div></section>
<section id="point"><form class="wrap" id="diag">
  <h2>Et votre organisation, sur quoi tient-elle ?</h2>
  <p class="chapo">Trois réponses suffisent. La structure se monte avec vos réponses et vous indique par où commencer.</p>
  <div class="essai">${scene({ cl: 'vive', k: [0, 0, 0], plan: 1, soleil: 140, vb: '-14 -6 130 106', monde: [[-8, 1.400], [41, 1.400], [46, 1.500], [57, 1.400, -1], [111, 1.400, -1]] })}<div>${questions.map(([n, nom, q, r]) => `<fieldset class="c${n}"><legend><b>${nom}</b>${q}</legend><div>${r.map((t, i) => `<label for="q${n}${i + 1}"><input type="radio" id="q${n}${i + 1}" name="q${n}" value="${i + 1}"><span>${t}</span></label>`).join('')}</div></fieldset>`).join('')}</div></div>
  <div class="verdict" id="verdict" hidden><div role="status"><h3 id="v-titre"></h3><p id="v-texte"></p></div><div class="acts"><a class="pill light" id="v-lien" href="contact.html"><i></i>En parler avec nous</a><button class="lien" type="reset">Recommencer</button></div></div>
  <p class="note">C’est un repère pour ouvrir la discussion, pas un audit. Vos réponses restent dans votre navigateur.</p>
</form></section>
<section id="expertises" class="portique">
  <a class="mont c1" href="pole-numerique.html"><p>${poles[0].tag}</p><h3>${poles[0].nom}</h3><ul>${li(poles[0].resume)}</ul><span class="lien">${poles[0].lien}</span></a>
  <div class="entre"><div><h2>Trois métiers, une seule structure.</h2><p>Conseiller, piloter, former : chaque pôle peut intervenir seul. Ensemble, ils mènent une décision jusqu’à l’usage.</p></div>
  <a class="poutre c2" href="pole-projets.html"><p>${poles[1].tag}</p><h3>${poles[1].nom}</h3><ul>${li(poles[1].resume)}</ul><span class="lien">${poles[1].lien}</span></a>
  <div class="sous"><h3>Exemple : l’IA, du projet à l’usage</h3><p>Le pôle Numérique choisit les cas d’usage. Le pôle Projets tient le calendrier, le budget et les risques. Le pôle Formation ancre les usages.</p><a class="lien" href="contact.html#projet-ia">Parler de votre projet IA</a></div></div>
  <a class="mont c3" href="pole-formation.html"><p>${poles[2].tag}</p><h3>${poles[2].nom}</h3><ul>${li(poles[2].resume)}</ul><span class="lien">${poles[2].lien}</span></a>
</section>
<section id="besoins" class="voile"><div class="wrap bloc">
  <div class="rang"><div><h2>Vous vous reconnaissez ?</h2>
  <p class="chapo">Ouvrez la situation la plus proche de la vôtre : ce qui la provoque souvent, et par où nous commencerions.</p></div>
  <div class="filtres" role="group" aria-label="Filtrer par pôle"><button type="button" aria-pressed="true" data-f="">Tous</button>${poles.map(q => `<button type="button" aria-pressed="false" data-f="${q.n}">${q.nom}</button>`).join('')}</div></div>
  <ul class="cas">${cas(besoins)}</ul>
  <p class="suite"><button id="tout" class="lien" type="button" hidden>Voir les ${besoins.length} situations</button></p>
</div></section>
<section id="approche" class="frise"><div class="wrap"><h2>Quatre verbes, un cap : le vôtre.</h2><p class="chapo">Une mission avance comme un chantier. Personne ne pose la poutre avant d’avoir dressé les piliers.</p></div>
  <ol>${etapes.map(([h, a, c], i) => `<li class="t${i + 1}">${chantier(i)}<div><h3>${h}</h3><b>${a}</b><p>${c}</p></div></li>`).join('')}</ol>
  <p class="wrap"><a class="lien" href="approche.html">Voir notre approche en détail</a></p></section>
<section id="garder" class="wrap bloc"><h2 class="moyen">Ce qui reste chez vous quand la mission s’arrête.</h2>
  <dl class="reste">${gardez.map(([n, h, t]) => `<div class="c${n}"><dt>${h}</dt><dd>${t}</dd></div>`).join('')}</dl></section>
<section id="formations" class="deux-jours"><div class="wrap"><div><h2 class="moyen">${m365.titre}, en deux jours.</h2><p>${m365.texte}</p><div class="acts">${pil('contact.html#m365-2-jours', 'Demander le programme')}<a class="lien" href="formations.html">Voir tous les thèmes</a></div></div>
  <ul>${m365.outils.map(([o, r]) => `<li><b>${o}</b><span>${r}</span></li>`).join('')}</ul>${marque}</div></section>`);

const liens = [['Le pôle Projets prend le relais pour tenir le calendrier et le budget. Le pôle Formation prépare les équipes à utiliser ce qui est livré.'], ['Le pôle Numérique apporte les choix techniques. Le pôle Formation transmet la méthode à vos chefs de projet.'], ['Le pôle Numérique met en place les outils. Le pôle Projets fournit les cas réels sur lesquels les équipes s’exercent.']];
for (const q of poles) page(q.id, `Pôle ${q.nom} | Horizon Impact`, q.intro, `
${tete(q.titre, q.intro, 'Pôle ' + q.nom, scene({ n: q.n, soleil: 60, monde: [[-7, 1], [42, 1], [57, 1, -1]] }), `<div class="acts">${pil('contact.html#' + q.id, q.action, '')}<a class="lien" href="#domaines">Voir nos domaines d’intervention</a></div>`, 'c' + q.n)}
<section id="domaines" class="wrap bloc c${q.n}"><h2 class="moyen">${q.domaines}</h2>
  <ul class="offres">${q.offres.map(([k, h, t, a]) => `<li>${icone(k)}<div><h3>${h}</h3><p>${t}</p></div><ul>${li(a)}</ul></li>`).join('')}</ul>
  ${q.n === 3 ? '<p class="suite"><a class="lien" href="formations.html">Voir tous les thèmes de formation</a></p>' : ''}</section>
<section class="nuit c${q.n}"><div class="wrap bloc"><p class="tag">${q.suite[0]}</p><h2 class="moyen">${q.suite[1]}</h2>
  <div class="trois colonnes">${q.suite[2].map(([a, h, t]) => `<article><small>${a}</small><h3>${h}</h3><p>${t}</p></article>`).join('')}</div></div></section>
<section class="voile c${q.n}"><div class="wrap bloc"><h2 class="moyen">Vous vous reconnaissez ?</h2>
  <p class="chapo">Ouvrez la situation la plus proche de la vôtre : ce qui la provoque souvent, et par où nous commencerions.</p>
  <ul class="cas">${cas(besoins.filter(b => b[1] === q.n), 1)}</ul></div></section>
<section class="wrap bloc relais"><h2 class="moyen">Relié aux deux autres pôles.</h2><div><p>${liens[q.n - 1]}</p><p class="acts">${poles.filter(r => r !== q).map(r => `<a class="lien c${r.n}" href="${r.id}.html">${r.lien}</a>`).join('')}</p></div></section>`, { pole: q.nom, appel: q.appel });

page('approche', 'Notre approche | Horizon Impact', 'Fédérer, accompagner, livrer, transformer : la façon dont Horizon Impact conduit ses missions.', `
${tete('Fédérer, accompagner, livrer, transformer.', 'Quatre verbes, un cap : le vôtre. Une mission réussie laisse des résultats, et des équipes capables de les prolonger.', 'Notre approche', scene({ soleil: 56, monde: [[-7, 1], [40, 1], [44, 1.080], [57, 1, -1], [108, 1, -1]] }))}
<ol class="phases">${etapes.map(([h, s, , t, a], i) => `<li class="t${i + 1}">${chantier(i)}<div><h2>${h}</h2><b>${s}</b><p>${t}</p><h3>Concrètement</h3><ul>${li(a)}</ul></div></li>`).join('')}</ol>
<section class="wrap bloc"><h2 class="moyen">Ce qui reste chez vous quand la mission s’arrête.</h2>
  <dl class="reste">${gardez.map(([n, h, t]) => `<div class="c${n}"><dt>${h}</dt><dd>${t}</dd></div>`).join('')}</dl></section>`, { appel: ['Par où commencer ?', 'Décrivez-nous votre situation : le cadrage part de là.'] });

page('formations', 'Formations | Horizon Impact', 'Management de projet, Agile, Lean Six Sigma, Microsoft 365, IA et programmes sur mesure pour vos équipes et vos dirigeants.', `
${tete('Se former sur des situations réelles.', 'Six thèmes, à combiner selon vos équipes. Le contenu et le rythme se fixent avec vous.', 'Formations', scene({ n: 3, soleil: 60, monde: [[-7, 1], [38, 1], [42, 1], [46, 1], [57, 1.100, -1]] }), '', 'c3')}
<section class="wrap bloc themes">${themes.map(([id, h, c, p, t]) => `<details id="${id}"><summary><h2>${h}</h2><span>${c}</span><i></i></summary><div><p><b>Pour qui</b>${p}</p><p><b>Contenu</b>${t}</p><a class="lien" href="contact.html#${id}">Demander le programme</a></div></details>`).join('')}</section>
<section class="deux-jours"><div class="wrap"><div><h2 class="moyen">${m365.titre}, en deux jours.</h2><p>${m365.texte}</p><div class="acts">${pil('contact.html#m365-2-jours', 'Demander le programme')}</div></div>
  <ul>${m365.outils.map(([o, r]) => `<li><b>${o}</b><span>${r}</span></li>`).join('')}</ul>${marque}</div></section>`, { appel: ['Une équipe à former ?', 'Dites-nous qui former et sur quoi : nous construirons le parcours avec vous.'], pole: 'Formation', lienAppel: 'pole-formation' });

page('contact', 'Contact | Horizon Impact', 'Contactez Horizon Impact pour parler de votre projet de transformation, de pilotage ou de formation.', formulaire('h1') + `
<section class="wrap bloc faq"><h2 class="moyen">Avant d’écrire</h2><dl>${faq.map(([q, r]) => `<div><dt>${q}</dt><dd>${r}</dd></div>`).join('')}</dl></section>`, { sansAppel: 1 });

page('mentions-legales', 'Mentions légales | Horizon Impact', 'Mentions légales et confidentialité du site Horizon Impact.', `
${tete('Mentions légales', 'Éditeur du site et traitement de vos données.', 'Mentions légales', '', '', 'court')}
<section class="wrap bloc prose"><h2>Éditeur</h2><p>Horizon Impact est un nom utilisé par CGS, SUARL<span data-si hidden> au capital de <span data-c="capital"></span> FCFA</span>.<span data-si hidden><br>Siège : <span data-c="adresse"></span></span><span data-si hidden><br>RCCM : <span data-c="rccm"></span></span><span data-si hidden><br>NINEA : <span data-c="ninea"></span></span><span data-si hidden><br>Directeur de la publication : <span data-c="directeur"></span></span></p>
<p>E-mail : <span data-c="email">[adresse e-mail]</span><br>Téléphone : <span data-c="telephone">[téléphone]</span></p>
<div data-si hidden><h2>Hébergeur</h2><p><span data-c="hebergeur"></span></p></div>
<h2 id="donnees">Vos données</h2><p>Ce site ne dépose pas de cookie et ne mesure pas l’audience. Les réponses données dans « Faire le point » restent dans votre navigateur. Le formulaire prépare un message dans votre propre messagerie : le site n’enregistre rien. Le cabinet reçoit seulement ce que vous choisissez de lui envoyer.</p>
<p>Votre nom, votre organisation, votre e-mail et votre message servent uniquement à répondre à votre demande.<span data-si hidden> Ils sont conservés <span data-c="conservation"></span>.</span></p>
<p>Vous pouvez demander à consulter, corriger ou supprimer ces informations, ou vous opposer à leur utilisation, en écrivant à l’adresse ci-dessus. Le traitement des données personnelles est encadré au Sénégal par la loi n° 2008-12 du 25 janvier 2008, sous le contrôle de la Commission de protection des données personnelles (CDP).</p></section>`, { sansAppel: 1 });

page('404', 'Page introuvable | Horizon Impact', 'Cette page n’existe pas.', `
${tete('Cette page n’a pas été bâtie.', 'Le lien est peut-être ancien ou incomplet.', 'Page introuvable', scene({ k: [.72, 0, .5], plan: 1, soleil: 90, monde: [[40, 1.600]] }), `<div class="acts">${pil('index.html', 'Retour à l’accueil', '')}</div>`)}`, { sansAppel: 1 });

for (const p of pages) fs.writeFileSync(path.join(OUT, p.f + '.html'), (haut(p) + p.corps.trim() + bas(p)).replace(/ ([:?;!])(?=[ <])/g, '\u00a0$1'));
/* Anciennes adresses des pôles : renvoi vers les nouvelles pages */
for (const [f, vers] of [['consulting', 'pole-numerique'], ['project', 'pole-projets'], ['academy', 'pole-formation']]) fs.writeFileSync(path.join(OUT, f + '.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | Horizon Impact</title>
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${vers}.html"></head>
<body><p>Cette page a changé d’adresse : <a href="${vers}.html">ouvrir la nouvelle page</a>.</p></body></html>
`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => p.f !== '404').map(p => `<url><loc>${SITE}${p.f === 'index' ? '' : p.f + '.html'}</loc></url>`).join('')}</urlset>\n`);
console.log(pages.length + ' pages écrites dans ' + OUT);
