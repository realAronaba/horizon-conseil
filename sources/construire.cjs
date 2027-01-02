/* Génère les pages HTML du site : node construire.cjs [dossier de sortie] */
const fs = require('fs'), path = require('path');
const { poles, besoins, formations, etapes, instances, metiers, experts, engagements, debut } = require('./contenu.cjs');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
/* Adresse publique, à changer ici quand le domaine sera choisi */
const SITE = 'https://horizon-impact.com/';
/* Empreinte du contenu dans l'adresse : après une mise à jour, le navigateur ne réutilise pas l'ancien fichier */
const version = f => `${f}?v=${require('crypto').createHash('sha256').update(fs.readFileSync(path.join(__dirname, '..', f))).digest('hex').slice(0, 8)}`;
const li = a => a.map(x => `<li>${x}</li>`).join('');
const pil = (h, t, k = 'light') => `<a class="pill ${k}" href="${h}"><i></i>${t}</a>`;
const photo = (n, cl = '', paresse = 1) => `<img class="photo ${cl}" src="${version(`img/${n}.jpg`)}" alt="" width="1280" height="853"${paresse ? ' loading="lazy"' : ''}>`;
/* Symbole de la charte ; n = pôle allumé, 0 = les trois */
const symbole = (n = 0, cl = '') => { const c = ['#6F8BFF', '#FF7A57', '#3CC4AF'].map((x, i) => !n || n === i + 1 ? x : '#363852');
  return `<svg class="symbole ${cl}" viewBox="0 0 100 100" aria-hidden="true"><path fill="${c[0]}" d="M0 30L27 21.9V100H0Z"/><path fill="${c[1]}" d="M32 50H68V73H32Z"/><path fill="${c[2]}" d="M73 8.1L100 0V100H73Z"/></svg>`; };
/* Accueil : le H en relief ; deux faces, les six côtés et les deux dessus des traits, placés en CSS */
const anneau = () => `<div class="anneau" aria-hidden="true"><div>${symbole()}${symbole()}${'<b></b>'.repeat(6)}<s></s><s></s></div></div>`;
/* Vœux de début d'année, affichés par js/voeux.js ; à retirer après janvier 2027 */
const voeux = () => `<div id="voeux" role="dialog" aria-modal="true" aria-labelledby="voeux-t" aria-describedby="voeux-p" tabindex="-1">
  <div class="voeux-c">${symbole()}<div><p id="voeux-t"><span><span>Bonne année</span></span> <b>${[...'2027'].map(c => `<i>${c}</i>`).join('')}</b></p><p id="voeux-p">Horizon Impact vous présente ses meilleurs vœux.</p></div></div>
  <button type="button">Passer</button>
</div>`;
const film = (n, affiche, titre, cl = '') => `<div class="ecran ${cl}"><video controls playsinline preload="none" poster="${version(`img/${affiche}.jpg`)}" width="1280" height="720" aria-label="${titre}"><source src="${version(`video/${n}.mp4`)}" type="video/mp4"><a href="video/${n}.mp4">Ouvrir la vidéo</a></video>
  <button class="pill light lire" type="button" hidden><i></i>Voir la vidéo</button></div>`;
const icones = {
  compas: '<circle cx="12" cy="5" r="2"/><path d="M11 7L6 21M13 7l5 14M8 15h8"/>', nuage: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9.500a4.300 4.300 0 0 1-.5 8.500zM12 16v-5m-2.500 2.200L12 10.700l2.500 2.500"/>',
  ia: '<path d="M7 7h10v10H7zM10 10h4v4h-4zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4"/>', drapeau: '<path d="M5 21V4h13l-3 4.500 3 4.500H5"/>',
  reseau: '<path d="M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4"/>', jauge: '<path d="M4 18a9 9 0 1 1 16 0M12 14l4-5"/><circle cx="12" cy="14" r="1.500"/>',
  marches: '<path d="M3 20h18V5h-5v5h-5v5H3z"/>', ecran: '<path d="M3 4h18v12H3zM8 21h8M12 16v5"/>', pieces: '<path d="M4 4h7v7H4zM13 13h7v7h-7zM4 13h7v7H4zM16.500 4v7M13 7.500h7"/>' };
const icone = k => `<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${icones[k]}</g></svg>`;

/* Règles de sécurité appliquées par le navigateur : seuls les fichiers du site sont chargés,
   aucun script ni style écrit dans la page, aucun envoi de formulaire vers un serveur.
   Un service externe (vidéo, statistiques, carte) devra être ajouté ici pour fonctionner. */
const csp = "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; media-src 'self'; base-uri 'none'; form-action 'none'; require-trusted-types-for 'script'; trusted-types 'none'; upgrade-insecure-requests";

const lien = (p, f, t) => `<a href="${f}.html"${p.f === f ? ' aria-current="page"' : ''}>${t}</a>`;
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
<meta property="og:url" content="${SITE}${p.f === 'index' ? '' : p.f}"><meta property="og:image" content="${SITE}${version('img/partage.png')}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Horizon Impact. Conseil en numérique, pilotage de projet et formation."><meta name="twitter:card" content="summary_large_image">
${p.f === '404' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${SITE}${p.f === 'index' ? '' : p.f}">`}
<link rel="icon" href="${version('img/icone-32px.png')}" sizes="32x32"><link rel="apple-touch-icon" href="${version('img/icone-180px.png')}">
<link rel="stylesheet" href="${version('css/style.css')}">
<script src="${version('js/voeux.js')}"></script>
</head>
<body>
${voeux()}
<a class="skip" href="#contenu">Aller au contenu</a>
<div class="infos"><div class="wrap"><span data-c="telephone"></span><span data-c="email"></span></div></div>
<header id="haut">
  <div class="bar">
    <a class="logo" href="index.html"><img src="${version('img/logo.svg')}" alt="Horizon Impact, accueil" width="177" height="52"></a>
    <button id="burger" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav id="menu" aria-label="Menu principal">
      ${lien(p, 'qui-sommes-nous', 'Qui sommes-nous')}
      <details id="services"><summary${p.pole ? ' class="ici"' : ''}>Nos services</summary><div>${poles.map(q => lien(p, q.id, q.metier)).join('')}</div></details>
      ${lien(p, 'approche', 'Notre approche')}
      <a class="pill" href="contact.html">Contactez-nous</a>
    </nav>
  </div>
</header>
<main id="contenu">
`;
const bas = p => `
${p.sansAppel ? '' : `<section class="appel"><div class="wrap"><div><h2>${p.appel || 'Un projet ? Parlons-en.'}</h2><p>Expliquez-nous votre besoin. Nous reviendrons vers vous.</p></div>${pil('contact.html' + (p.pole ? '#' + p.f : ''), 'Contactez-nous')}</div></section>`}
</main>
<footer>
  <div class="wrap">
    <div class="pied">
      <a href="index.html"><img src="${version('img/logo-fond-fonce.svg')}" alt="Horizon Impact. Stratégie, Transformation, Compétences" width="230" height="89"></a>
      ${poles.map(q => `<a href="${q.id}.html" class="c${q.n}"><b>${q.nom}</b>${q.tag}</a>`).join('\n      ')}
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Horizon Impact</span>
      <p><a href="qui-sommes-nous.html">Qui sommes-nous</a><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a></p></div>
  </div>
</footer>
<script src="${version('js/config.js')}"></script>
<script src="${version('js/site.js')}"></script>
</body>
</html>
`;
const tete = (h, i, sy = '') => `<section class="tete"><div class="wrap"><div><p class="fil"><a href="index.html">Accueil</a> / <span>${h}</span></p><h1>${h}</h1><p>${i}</p></div>${sy}</div></section>`;
const cas = (l, seul) => l.map(([id, n, t]) => `<li class="c${n}" data-p="${n}"><a href="contact.html#${id}"><span>${seul ? '' : `<small>${poles[n - 1].metier}</small>`}<b>${t}</b></span><i></i></a></li>`).join('\n');
const lignes = `<ul class="lignes">${formations.map(([id, h, p, t, d]) => `<li id="${id}"><div><h3>${h}</h3><small>${p}${d ? `, ${d}` : ''}</small></div><p>${t}</p><a class="lien" href="contact.html#${id}" aria-label="Demander le programme : ${h}">Demander le programme</a></li>`).join('')}</ul><p class="marques">Microsoft 365, Teams, OneDrive, SharePoint, Planner, Loop et Power BI sont des marques de Microsoft. Horizon Impact n’est pas affilié à Microsoft.</p>`;
const formulaire = (h = 'h2') => `<section id="contact"><div class="wrap">
  <div><${h}>Parlons de votre projet</${h}><p>Expliquez votre besoin en quelques lignes, par e-mail ou par téléphone. Nous reviendrons vers vous.</p>
    <dl><dt>E-mail</dt><dd data-c="email">[adresse e-mail]</dd><dt>Téléphone</dt><dd data-c="telephone">[téléphone]</dd></dl></div>
  <form id="form" novalidate>
    <label for="f-nom">Votre nom<input id="f-nom" name="nom" autocomplete="name" maxlength="100" placeholder="Prénom et nom" required></label>
    <label for="f-org">Organisation (facultatif)<input id="f-org" name="organisation" autocomplete="organization" maxlength="120" placeholder="Entreprise ou institution"></label>
    <label for="f-mail">Votre e-mail<input id="f-mail" name="email" type="email" autocomplete="email" maxlength="254" placeholder="prenom.nom@organisation.sn" required></label>
    <label for="f-pole">Votre demande concerne<select id="f-pole" name="pole"><option>Je ne sais pas encore</option>${poles.map(q => `<option>${q.metier}</option>`).join('')}</select></label>
    <label class="large" for="f-msg">Votre message<textarea id="f-msg" name="message" rows="5" maxlength="2000" placeholder="Expliquez votre besoin en quelques lignes" required></textarea></label>
    <div class="large acts"><button class="pill light" type="submit"><i></i>Préparer mon message</button><button id="copier" class="lien" type="button" hidden>Copier le message</button></div>
    <p class="large note">Votre messagerie s’ouvrira avec le message rédigé. Il ne vous restera qu’à l’envoyer. N’y mettez ni mot de passe ni donnée bancaire. <a href="mentions-legales.html#donnees">Vos données</a></p>
    <p id="etat" class="large" role="status"></p>
  </form>
</div></section>
<script id="sujets" type="application/json">${JSON.stringify(Object.fromEntries([...poles.map(q => [q.id, [q.metier, '']]), ['projet-ia', ['Numérique', 'Un projet d’intelligence artificielle']], ...besoins.map(([i, n, t]) => [i, [poles[n - 1].metier, t]]), ...formations.map(([i, h]) => [i, ['Formation', 'Formation : ' + h]])]))}</script>`;

const pages = [];
const page = (f, titre, desc, corps, plus = {}) => pages.push({ f, titre, desc, corps, ...plus });

page('index', 'Horizon Impact | Numérique, pilotage de projet et formation', 'Horizon Impact est un cabinet de conseil et de formation : data et IA, transformation numérique, pilotage de projet.', `
<section class="tete accueil"><div class="wrap"><div>
    <p class="metier">Cabinet de conseil et de formation&nbsp;:<br>Data et IA, transformation numérique, pilotage&nbsp;de&nbsp;projet</p>
    <h1>Bâtir aujourd’hui les organisations de&nbsp;demain.</h1>
    <div class="acts">${pil('#expertises', 'Voir nos expertises')}<a class="lien" href="#contact">Parler de votre projet</a></div>
    <a class="une" href="pole-formation.html#ia-dirigeants"><span><b>Dirigeants :</b> une journée pour décider avec l’IA</span><i></i></a>
  </div>${anneau()}</div></section>
<nav id="reperes" aria-label="Sections de la page"><div class="wrap"><a href="#expertises">Nos expertises</a><a href="#video">En vidéo</a><a href="#besoins">Vos besoins</a><a href="#ia">Focus IA</a><a href="#approche">Notre approche</a><a href="#formations">Formations</a><a href="#contact">Contact</a></div></nav>
<section id="expertises" class="wrap bloc">
  <h2>Vos métiers changent. Prenez de l’avance.</h2>
  <p class="chapo">Numérique, projets, formation : nos expertises réunies pour préparer votre entreprise à demain.</p>
  <div class="cartes">${poles.map(q => `
    <article class="c${q.n}">${photo(q.id)}
      <div><p class="tag">${q.tag}</p><h3><a href="${q.id}.html">${q.metier}</a></h3><p>${q.court}</p><ul>${li(q.resume)}</ul><a class="lien" href="${q.id}.html" aria-label="En savoir plus : ${q.metier}">En savoir plus</a></div></article>`).join('')}
  </div>
</section>
<section id="video" class="nuit film"><div class="wrap bloc">
  <div><h2>Horizon Impact en vidéo</h2>
  <p class="chapo">Les problèmes que rencontrent les entreprises, et comment nos expertises y répondent.</p></div>
  ${film('horizon-impact', 'video', 'Vidéo de présentation d’Horizon Impact')}
</div></section>
<section id="besoins" class="voile"><div class="wrap bloc">
  <div class="rang"><div><h2>Vos besoins</h2><p class="chapo">Choisissez votre besoin pour nous écrire.</p></div>
  <div class="filtres" role="group" aria-label="Filtrer par métier"><button type="button" aria-pressed="true" data-f="">Tous</button>${poles.map(q => `<button type="button" aria-pressed="false" data-f="${q.n}">${q.metier}</button>`).join('')}</div></div>
  <ul class="cas">${cas([0, 4, 8, 1, 5, 9, 2, 6, 10, 3, 7, 11].map(i => besoins[i]))}</ul>
  <p class="suite"><button id="tout" class="lien" type="button" hidden>Voir les ${besoins.length} besoins</button></p>
</div></section>
<section id="ia" class="focus"><img class="photo" src="img/ia-duo.jpg" alt="Une jeune femme montre un assistant IA à son collègue sur une tablette ; tous deux sourient." width="1280" height="720" loading="lazy"><div><h2>L’intelligence artificielle, utile à vos équipes</h2>
  <p>Choisir un outil ne suffit pas. Il faut savoir à quoi il sert, organiser le travail et former les équipes. Nos pôles vous aident à chaque étape.</p>
  <div class="acts">${pil('contact.html#projet-ia', 'Parler de votre projet IA')}<a class="lien" href="pole-formation.html#ia-dirigeants">Voir la formation pour les dirigeants</a></div></div></section>
<section id="approche" class="wrap bloc">
  <h2>Notre approche</h2><p class="chapo">Quatre étapes, avec vos équipes.</p>
  <ol class="etapes quatre">${etapes.map(([h, a, t]) => `<li><h3>${h}</h3><b>${a}</b><p>${t}</p></li>`).join('')}</ol>
  <p class="suite"><a class="lien" href="approche.html">Voir notre approche en détail</a></p>
</section>
<section id="formations" class="wrap bloc colle c3"><h2>Nos formations</h2>${lignes}</section>
${formulaire()}`, { sansAppel: 1 });

const videosFormation = [
  ['ia-dirigeants', 'nuit', 'light', 'L’IA pour les dirigeants', 'Une journée avec votre équipe de direction pour comprendre, choisir et décider. Une demi-journée de suivi est comprise.',
    ['trois usages de l’IA choisis pour votre entreprise', 'une page de règles à donner à vos salariés', 'un plan de 90 jours'], 'dirigeants-ia'],
  ['microsoft-365', 'voile', '', 'Mieux collaborer avec Microsoft 365', 'Deux jours de pratique avec vos équipes sur Teams, OneDrive, SharePoint, Planner et Loop.',
    ['un espace de travail complet, prêt à servir', 'une charte d’équipe d’une page', 'un guide des bons réflexes pour les cinq outils'], 'formation-m365'],
  ['power-bi', 'nuit', 'light', 'Piloter votre activité avec Power BI', 'Deux jours pour passer de vos fichiers Excel à un tableau de bord qui aide à décider.',
    ['le tableau de bord construit pendant la formation', 'un modèle à réutiliser avec vos chiffres', 'un guide des formules essentielles'], 'formation-power-bi']
].map(([id, fond, bouton, h, t, a, sujet]) => `<section id="${id}" class="${fond} film c3"><div class="wrap bloc">
  <div><h2>${h}</h2>
  <p class="chapo">${t}</p>
  <p>Vous repartez avec :</p><ul>${li(a)}</ul>
  ${pil('contact.html#' + sujet, 'Parler de cette formation', bouton)}</div>
  ${film(id, 'video-' + id, 'Vidéo de la formation ' + h, 'droite')}
</div></section>
`).join('');

for (const q of poles) page(q.id, `${q.metier} | Horizon Impact`, q.intro, `
<section class="tete pole c${q.n}"><div class="wrap"><div><p class="fil"><a href="index.html">Accueil</a> / <span>${q.metier}</span></p><h1>${q.titre}</h1><p>${q.intro}</p>
  <div class="acts">${pil('contact.html#' + q.id, 'Contactez-nous')}<a class="lien" href="#domaines">${q.services ? 'Voir nos services' : 'Voir nos formations'}</a></div></div></div>${photo(q.id, '', 0)}</section>
${q.n === 3 ? videosFormation : ''}<section id="domaines" class="wrap bloc c${q.n}">${q.services ? `<h2>Nos services</h2>
  <div class="trois">${q.services.map(([h, t, a], i) => `<article class="fiche">${icone(q.icones[i])}<h3>${h}</h3><p>${t}</p><ul>${li(a)}</ul></article>`).join('')}</div>` : `<h2>Nos formations</h2>${lignes}`}</section>
${q.n === 2 ? `<section class="nuit c2"><div class="wrap bloc"><h2>Qui suit votre projet ?</h2><p class="chapo">Trois groupes, chacun avec un rôle clair.</p>
  <div class="trois">${instances.map(([a, h, t]) => `<article class="simple"><small>${a}</small><h3>${h}</h3><p>${t}</p></article>`).join('')}</div></div></section>` : ''}
<section class="voile c${q.n}"><div class="wrap bloc"><h2>Vos besoins</h2><p class="chapo">Choisissez votre besoin pour nous écrire.</p><ul class="cas">${cas(besoins.filter(b => b[1] === q.n), 1)}</ul></div></section>`, { pole: q.nom, appel: q.appel });

page('approche', 'Notre approche | Horizon Impact', 'Fédérer, accompagner, livrer, transformer : les quatre étapes de travail d’Horizon Impact.', `
${tete('Notre approche', 'Fédérer, accompagner, livrer, transformer : nous travaillons en quatre étapes, avec vos équipes.', symbole())}
<section class="wrap bloc"><ol class="detail">${etapes.map(([h, s, t, a]) => `<li><div><h2>${h}</h2><b>${s}</b></div><p>${t}</p><ul>${li(a)}</ul></li>`).join('')}</ol></section>`);

page('qui-sommes-nous', 'Qui sommes-nous | Horizon Impact', 'Horizon Impact est un cabinet sénégalais de conseil et de formation : data et IA, transformation numérique, pilotage de projet.', `
${tete('Qui sommes-nous', 'Horizon Impact est un cabinet sénégalais de conseil et de formation. Nous aidons les entreprises et les institutions à tirer parti de la data et de l’IA, à moderniser leurs outils et à réussir leurs projets.', symbole())}
<section class="wrap bloc pourquoi"><h2>Pourquoi Horizon Impact ?</h2>
  <div><p>La data et l’IA changent tous les métiers. Mais un nouvel outil ne sert à rien si le projet prend du retard ou si les équipes ne savent pas l’utiliser.</p>
  <p>C’est pourquoi nous réunissons le conseil et la formation dans un seul cabinet : nous vous aidons à choisir, à réaliser, puis à bien utiliser.</p></div></section>
<section class="nuit"><div class="wrap bloc"><h2>Nos experts</h2><p class="chapo">Horizon Impact réunit des experts de la data, de l’IA, du numérique, de la gestion de projet et de la formation. Nous mettons nos années d’expérience au service de vos équipes.</p>
  <ul class="valeurs six">${experts.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ul></div></section>
<section class="voile"><div class="wrap bloc"><h2>Nos engagements</h2><p class="chapo">Ce que vous pouvez attendre de nous, à chaque mission.</p>
  <ul class="valeurs six">${engagements.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ul></div></section>
<section class="wrap bloc"><h2>Comment nous commençons</h2>
  <ol class="etapes debut">${debut.map(([h, t], i) => `<li><b>Étape ${i + 1}</b><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol>
  <p class="suite"><a class="lien" href="approche.html">Voir notre approche complète</a></p></section>
<section class="voile"><div class="wrap bloc"><h2>Ce que nous faisons</h2>
  <ul class="lignes">${metiers.map(([h, t, p]) => `<li><div><h3>${h}</h3></div><p>${t}</p><a class="lien" href="${p}.html" aria-label="En savoir plus : ${h}">En savoir plus</a></li>`).join('')}</ul></div></section>`);

page('contact', 'Contact | Horizon Impact', 'Contactez Horizon Impact par e-mail, par téléphone ou avec le formulaire.', formulaire('h1'), { sansAppel: 1 });

page('mentions-legales', 'Mentions légales | Horizon Impact', 'Mentions légales et confidentialité du site Horizon Impact.', `
${tete('Mentions légales', 'Éditeur du site et traitement de vos données.')}
<section class="wrap bloc prose"><h2>Éditeur</h2><p>Horizon Impact<span data-si hidden><br>Capital : <span data-c="capital"></span> FCFA</span><span data-si hidden><br>Siège : <span data-c="adresse"></span></span><span data-si hidden><br>RCCM : <span data-c="rccm"></span></span><span data-si hidden><br>NINEA : <span data-c="ninea"></span></span><span data-si hidden><br>Directeur de la publication : <span data-c="directeur"></span></span></p>
<p>E-mail : <span data-c="email">[adresse e-mail]</span><br>Téléphone : <span data-c="telephone">[téléphone]</span></p>
<div data-si hidden><h2>Hébergeur</h2><p><span data-c="hebergeur"></span></p></div>
<h2 id="donnees">Vos données</h2><p>Ce site ne dépose pas de cookie et ne mesure pas l’audience. Le formulaire prépare un message dans votre propre messagerie : le site n’enregistre rien. Le cabinet reçoit seulement ce que vous choisissez de lui envoyer.</p>
<p>Votre nom, votre organisation, votre e-mail et votre message servent uniquement à répondre à votre demande.<span data-si hidden> Ils sont conservés <span data-c="conservation"></span>.</span></p>
<p>Vous pouvez demander à consulter, corriger ou supprimer ces informations, ou vous opposer à leur utilisation, en écrivant à l’adresse ci-dessus. Le traitement des données personnelles est encadré au Sénégal par la loi n° 2008-12 du 25 janvier 2008, sous le contrôle de la Commission de protection des données personnelles (CDP).</p></section>`, { sansAppel: 1 });

page('404', 'Page introuvable | Horizon Impact', 'Cette page n’existe pas.', `
${tete('Page introuvable', 'Le lien est peut-être ancien ou incomplet.')}<section class="wrap bloc">${pil('index.html', 'Retour à l’accueil', '')}</section>`, { sansAppel: 1 });

for (const p of pages) fs.writeFileSync(path.join(OUT, p.f + '.html'), (haut(p) + p.corps.trim() + bas(p)).replace(/ ([:?;!])(?=[ <])/g, '\u00a0$1'));
/* Anciennes adresses des pôles : renvoi vers les nouvelles pages */
for (const [f, vers] of [['consulting', 'pole-numerique'], ['project', 'pole-projets'], ['academy', 'pole-formation'], ['formations', 'pole-formation']]) fs.writeFileSync(path.join(OUT, f + '.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | Horizon Impact</title>
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${vers}.html"></head>
<body><p>Cette page a changé d’adresse : <a href="${vers}.html">ouvrir la nouvelle page</a>.</p></body></html>
`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => p.f !== '404').map(p => `<url><loc>${SITE}${p.f === 'index' ? '' : p.f}</loc></url>`).join('')}</urlset>\n`);
console.log(pages.length + ' pages écrites dans ' + OUT);
/* Cloudflare lit ses en-têtes dans _headers : mêmes règles que vercel.json */
fs.writeFileSync(path.join(OUT, '_headers'), '/*\n' + require('../vercel.json').headers[0].headers.map(h => `  ${h.key}: ${h.value}\n`).join(''));
