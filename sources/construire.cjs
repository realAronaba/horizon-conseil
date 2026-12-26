/* Génère les pages HTML du site : node construire.cjs [dossier de sortie] */
const fs = require('fs'), path = require('path');
const { poles, besoins, themes, etapes } = require('./contenu.cjs');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const li = a => a.map(x => `<li>${x}</li>`).join('');
const pil = (h, t, k = 'light') => `<a class="pill ${k}" href="${h}"><i></i>${t}</a>`;

/* Illustrations, sur le trait biseauté du logo */
const trait = (x, y, w, h, c, o = 1) => `<path fill="${c}" opacity="${o}" d="M${x} ${y + w * .3}L${x + w} ${y}V${y + h}H${x}Z"/>`;
const art = {
  consulting: trait(48, 96, 61, 200, '#6F8BFF', .75) + trait(130, 62, 61, 200, '#fff') + trait(212, 88, 61, 200, '#A5B6FF', .85),
  project: [[58, 52, 122, '#fff'], [118, 87, 146, '#15172B'], [189, 121, 126, '#fff']].map(([x, y, w, c]) => `<path fill="${c}" d="M${x} ${y}H${x + w}L${x + w - 9} ${y + 23}H${x}Z"/>`).join(''),
  academy: trait(60, 118, 50, 200, '#6DC4B5') + trait(140, 90, 50, 200, '#95E6D6') + trait(221, 61, 50, 200, '#fff')
};
const dessin = id => `<svg viewBox="0 0 400 190" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${art[id]}</svg>`;
/* Symbole de la charte ; n = pôle allumé, 0 = les trois */
const symbole = (n = 0, cl = '') => { const c = ['#6F8BFF', '#FF7A57', '#3CC4AF'].map((x, i) => !n || n === i + 1 ? x : '#363852');
  return `<svg class="symbole ${cl}" viewBox="0 0 100 100" aria-hidden="true"><path fill="${c[0]}" d="M0 30L27 21.9V100H0Z"/><path fill="${c[1]}" d="M32 50H68V73H32Z"/><path fill="${c[2]}" d="M73 8.1L100 0V100H73Z"/></svg>`; };
const icones = {
  compas: '<circle cx="12" cy="5" r="2"/><path d="M11 7L6 21M13 7l5 14M8 15h8"/>', nuage: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.500a4.300 4.300 0 0 1-.5 8.500zM12 16v-5m-2.500 2.200L12 10.700l2.500 2.500"/>',
  ia: '<path d="M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', drapeau: '<path d="M5 21V4h13l-3 4.500 3 4.500H5"/>',
  reseau: '<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>', jauge: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>',
  marches: '<path d="M3 20h18V5h-5v5h-5v5H3z"/>', ecran: '<path d="M3 4h18v12H3zM8 21h8M12 16v5"/>', pieces: '<path d="M4 4h7v7H4zM13 13h7v7h-7zM4 13h7v7H4zM16.500 4v7M13 7.500h7"/>' };
const icone = k => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icones[k]}</g></svg>`;

/* Règles de sécurité appliquées par le navigateur : seuls les fichiers du site sont chargés,
   aucun script ni style écrit dans la page, aucun envoi de formulaire vers un serveur.
   Un service externe (vidéo, statistiques, carte) devra être ajouté ici pour fonctionner. */
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'";

const haut = p => `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<title>${p.titre}</title>
<meta name="claude:search" content="${p.desc} Page du site vitrine d’un cabinet de conseil, aux couleurs cobalt, vermillon et lagon.">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${p.desc}">
<meta name="theme-color" content="#15172B">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${p.titre}"><meta property="og:description" content="${p.desc}">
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
        <button id="exp" type="button" aria-expanded="false" aria-controls="sous"${p.pole ? ' class="ici"' : ''}>Nos expertises <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg></button>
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
${p.sansAppel ? '' : `<section class="appel"><div class="wrap"><div><h2>${p.appel ? p.appel[0] : 'Parlons de votre projet'}</h2><p>${p.appel ? p.appel[1] : 'Décrivez votre besoin en quelques lignes. Nous reviendrons vers vous pour en discuter.'}</p></div>${pil('contact.html' + (p.pole ? '#' + p.f : ''), p.pole ? 'Échanger avec le pôle ' + p.pole : 'Contactez-nous')}</div></section>`}
</main>
<footer>
  <div class="wrap">
    <div class="pied">
      <a href="index.html"><img src="img/logo-fond-fonce.svg" alt="Horizon Impact. Stratégie, Transformation, Compétences" width="210" height="99"></a>
      ${poles.map(q => `<a href="${q.id}.html" class="c${q.n}"><b>${q.nom}</b>${q.tag}</a>`).join('\n      ')}
    </div>
    <div class="legal"><strong>Horizon Impact</strong>
      <p><a href="mentions-legales.html">Mentions légales</a></p></div>
  </div>
</footer>
<script src="js/config.js"></script>
<script src="js/site.js"></script>
</body>
</html>
`;
const cas = (l, seul) => l.map(([id, n, t]) => `<li class="c${n}" data-p="${n}"><a href="contact.html#${id}"><span>${seul ? '' : `<small>${poles[n - 1].nom}</small>`}<b>${t}</b></span><i></i></a></li>`).join('\n');
const marches = `<ol class="etapes quatre">${etapes.map(([h, a, c]) => `<li><h3>${h}</h3><b>${a}</b><p>${c}</p></li>`).join('')}</ol>`;
const tete = (h, i, fil = h, sy = '') => `<section class="tete"><div class="wrap"><div><p class="fil"><a href="index.html">Accueil</a> / <span>${fil}</span></p><h1>${h}.</h1><p>${i}</p></div>${sy}</div></section>`;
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
<script id="sujets" type="application/json">${JSON.stringify(Object.fromEntries([...poles.map(q => [q.id, [q.nom, '']]), ['projet-ia', ['Numérique', 'Intégrer l’IA dans nos métiers']], ...besoins.map(([i, n, t]) => [i, [poles[n - 1].nom, t]]), ...themes.map(([i, h]) => [i, ['Formation', 'Formation : ' + h]])]))}</script>`;

const pages = [];
const page = (f, titre, desc, corps, plus = {}) => pages.push({ f, titre, desc, corps, ...plus });

page('index', 'Horizon Impact | Stratégie, transformation, compétences', 'Horizon Impact accompagne les organisations : transformation numérique et IA, pilotage stratégique et PMO, formation et montée en compétences.', `
<section class="tete accueil"><div class="wrap"><div>
    <h1>Bâtir aujourd’hui les organisations de&nbsp;demain.</h1>
    <p>Nous accompagnons les organisations dans leur transformation numérique, leurs projets stratégiques et la montée en compétences de leurs équipes.</p>
    <div class="acts">${pil('#expertises', 'Découvrir nos expertises')}<a class="lien" href="#contact">Parler de votre projet</a></div>
  </div>${symbole(0, 'monte')}</div></section>
<nav id="reperes" aria-label="Sections de la page"><div class="wrap"><a href="#cabinet">Le cabinet</a><a href="#expertises">Nos expertises</a><a href="#besoins">Vos besoins</a><a href="#approche">Notre approche</a><a href="#formations">Formations</a><a href="#contact">Contact</a></div></nav>
<section id="cabinet" class="wrap bloc">
  <h2 class="etroit">Un cabinet, trois métiers : <span>conseiller, piloter, former.</span></h2>
  <article class="focus"><ul class="nuit">${[['Numérique', 'Choisir les cas d’usage et automatiser'], ['Projets', 'Tenir le calendrier, le budget et les risques'], ['Formation', 'Former les équipes et ancrer les usages']].map(([p, t], i) => `<li class="c${i + 1}"><b>${p}</b>${t}</li>`).join('')}</ul>
    <div><h3>Focus : l’IA, du projet à l’usage</h3>
      <p>Intégrer l’IA ne se résume pas à choisir un outil. Il faut des priorités claires, des processus revus et des équipes qui savent s’en servir.</p>
      <p class="plus">Nos trois pôles se relaient sur ce parcours.</p>
      ${pil('contact.html#projet-ia', 'Parler de votre projet IA')}</div></article>
</section>
<section id="expertises" class="wrap bloc colle">
  <h2>Nos expertises</h2>
  <p class="chapo">Du schéma directeur au transfert de compétences, chaque pôle peut intervenir seul ou avec les deux autres.</p>
  <div class="cartes">${poles.map(q => `
    <article class="c${q.n}">${dessin(q.art)}
      <div><p class="tag">${q.tag}</p><h3>${q.nom}</h3><ul>${li(q.resume)}</ul><a class="lien" href="${q.id}.html">${q.lien}</a></div></article>`).join('')}
  </div>
</section>
<section id="besoins" class="voile"><div class="wrap bloc">
  <div class="rang"><div><h2>Vos besoins</h2>
  <p class="chapo">Choisissez la situation la plus proche de la vôtre : elle sera reprise dans votre message.</p></div>
  <div class="filtres" role="group" aria-label="Filtrer par pôle"><button type="button" aria-pressed="true" data-f="">Tous</button>${poles.map(q => `<button type="button" aria-pressed="false" data-f="${q.n}">${q.nom}</button>`).join('')}</div></div>
  <ul class="cas">${cas(besoins)}</ul>
  <p class="suite"><button id="tout" class="lien" type="button" hidden>Voir les ${besoins.length} situations</button></p>
</div></section>
<section id="approche" class="wrap bloc">
  <h2>Notre approche</h2>
  <p class="chapo">Quatre verbes, un cap : le vôtre.</p>
  ${marches}<p class="suite"><a class="lien" href="approche.html">Voir notre approche en détail</a></p>
</section>
<section id="formations" class="wrap bloc colle c3">
  <h2>Nos thèmes <span>de formation</span></h2>
  <ul class="lignes">${[themes[0], themes[1], themes[4]].map(([id, h, c]) => `<li><h3>${h}</h3><p>${c}</p><a class="lien" href="contact.html#${id}" aria-label="Demander le programme : ${h}">Demander le programme</a></li>`).join('')}</ul>
  <p class="suite"><a class="lien" href="formations.html">Voir tous les thèmes</a></p>
</section>
${formulaire()}`, { sansAppel: 1 });

for (const q of poles) page(q.id, `Pôle ${q.nom} | Horizon Impact`, q.intro, `
<section class="tete c${q.n}"><div class="wrap"><div><p class="fil"><a href="index.html">Accueil</a> / <span>Pôle ${q.nom}</span></p><h1>${q.titre}</h1><p>${q.intro}</p>
  <div class="acts">${pil('contact.html#' + q.id, q.action)}<a class="lien" href="#domaines">Voir nos domaines d’intervention</a></div></div>${symbole(q.n)}</div></section>
<section id="domaines" class="wrap bloc c${q.n}"><p class="tag">Domaines d’intervention</p><h2 class="moyen">${q.domaines}</h2>
  <div class="trois">${q.offres.map(([k, h, t, a]) => `<article class="fiche">${icone(k)}<h3>${h}</h3><p>${t}</p><ul>${li(a)}</ul></article>`).join('')}</div>
  ${q.n === 3 ? '<p class="suite"><a class="lien" href="formations.html">Voir tous les thèmes de formation</a></p>' : ''}</section>
<section class="voile c${q.n}"><div class="wrap bloc"><p class="tag">${q.suite[0]}</p><h2 class="moyen">${q.suite[1]}</h2>
  <div class="trois">${q.suite[2].map(([a, h, t]) => `<article class="fiche simple"><small>${a}</small><h3>${h}</h3><p>${t}</p></article>`).join('')}</div></div></section>
<section class="wrap bloc c${q.n}"><h2 class="moyen">Quelle est votre situation ?</h2>
  <p class="chapo">Choisissez la plus proche de la vôtre : elle sera reprise dans votre message.</p>
  <ul class="cas">${cas(besoins.filter(b => b[1] === q.n), 1)}</ul></section>`, { pole: q.nom, appel: q.appel });

page('approche', 'Notre approche | Horizon Impact', 'Fédérer, accompagner, livrer, transformer : la façon dont Horizon Impact conduit ses missions.', `
${tete('Fédérer, accompagner, livrer, transformer', 'Quatre verbes, un cap : le vôtre. Une mission réussie laisse des résultats, et des équipes capables de les prolonger.', 'Notre approche', symbole())}
<section class="wrap bloc"><ol class="detail">${etapes.map(([h, s, , t, a]) => `<li><div><h2>${h}</h2><b>${s}</b></div><p>${t}</p><div><h3>Concrètement</h3><ul>${li(a)}</ul></div></li>`).join('')}</ol></section>`, { appel: ['Par où commencer ?', 'Décrivez-nous votre situation : le cadrage part de là.'] });

page('formations', 'Formations | Horizon Impact', 'Management de projet, Agile, Lean Six Sigma, Microsoft 365, IA et programmes sur mesure pour vos équipes et vos dirigeants.', `
${tete('Se former sur des situations réelles', 'Six thèmes, à combiner selon vos équipes. Le contenu et le rythme se fixent avec vous.', 'Formations', symbole(3))}
<section class="wrap bloc themes">${themes.map(([id, h, c, p, t]) => `<details id="${id}"><summary><h2>${h}</h2><span>${c}</span><i></i></summary><div><p><b>Pour qui</b>${p}</p><p><b>Contenu</b>${t}</p><a class="lien" href="contact.html#${id}">Demander le programme</a></div></details>`).join('')}</section>`, { appel: ['Une équipe à former ?', 'Dites-nous qui former et sur quoi : nous construirons le parcours avec vous.'] });

page('contact', 'Contact | Horizon Impact', 'Contactez Horizon Impact pour parler de votre projet de transformation, de pilotage ou de formation.', formulaire('h1'), { sansAppel: 1 });

page('mentions-legales', 'Mentions légales | Horizon Impact', 'Mentions légales et confidentialité du site Horizon Impact.', `
${tete('Mentions légales', 'Éditeur du site et traitement de vos données.')}
<section class="wrap bloc prose"><h2>Éditeur</h2><p>Horizon Impact est un nom utilisé par CGS, SUARL<span data-si hidden> au capital de <span data-c="capital"></span> FCFA</span>.<span data-si hidden><br>Siège : <span data-c="adresse"></span></span><span data-si hidden><br>RCCM : <span data-c="rccm"></span></span><span data-si hidden><br>NINEA : <span data-c="ninea"></span></span><span data-si hidden><br>Directeur de la publication : <span data-c="directeur"></span></span></p>
<p>E-mail : <span data-c="email">[adresse e-mail]</span><br>Téléphone : <span data-c="telephone">[téléphone]</span></p>
<div data-si hidden><h2>Hébergeur</h2><p><span data-c="hebergeur"></span></p></div>
<h2 id="donnees">Vos données</h2><p>Ce site ne dépose pas de cookie et ne mesure pas l’audience. Le formulaire prépare un message dans votre propre messagerie : le site n’enregistre rien. Le cabinet reçoit seulement ce que vous choisissez de lui envoyer.</p>
<p>Votre nom, votre organisation, votre e-mail et votre message servent uniquement à répondre à votre demande.<span data-si hidden> Ils sont conservés <span data-c="conservation"></span>.</span></p>
<p>Vous pouvez demander à consulter, corriger ou supprimer ces informations, ou vous opposer à leur utilisation, en écrivant à l’adresse ci-dessus. Le traitement des données personnelles est encadré au Sénégal par la loi n° 2008-12 du 25 janvier 2008, sous le contrôle de la Commission de protection des données personnelles (CDP).</p></section>`, { sansAppel: 1 });

page('404', 'Page introuvable | Horizon Impact', 'Cette page n’existe pas.', `
${tete('Cette page n’existe pas', 'Le lien est peut-être ancien ou incomplet.')}<section class="wrap bloc prose">${pil('index.html', 'Retour à l’accueil', '')}</section>`, { sansAppel: 1 });

for (const p of pages) fs.writeFileSync(path.join(OUT, p.f + '.html'), (haut(p) + p.corps.trim() + bas(p)).replace(/ ([:?;!])(?=[ <])/g, '\u00a0$1'));
/* Anciennes adresses des pôles : renvoi vers les nouvelles pages */
for (const [f, vers] of [['consulting', 'pole-numerique'], ['project', 'pole-projets'], ['academy', 'pole-formation']]) fs.writeFileSync(path.join(OUT, f + '.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | Horizon Impact</title>
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${vers}.html"></head>
<body><p>Cette page a changé d’adresse : <a href="${vers}.html">ouvrir la nouvelle page</a>.</p></body></html>
`);
console.log(pages.length + ' pages écrites dans ' + OUT);
