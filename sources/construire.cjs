/* Génère les pages HTML du site : node construire.cjs [dossier de sortie] */
const fs = require('fs'), path = require('path');
const { poles, besoins, formations, etapes } = require('./contenu.cjs');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
/* Adresse publique, à changer ici quand le domaine sera choisi */
const SITE = 'https://realaronaba.github.io/horizon-conseil/';
const li = a => a.map(x => `<li>${x}</li>`).join('');
const bouton = (h, t, k = '') => `<a class="bouton ${k}" href="${h}">${t}</a>`;
/* Symbole de la charte, tracé officiel. Fond foncé : teintes éclaircies. Page de pôle : le trait du pôle est allumé. */
const symbole = c => `<svg class="symbole" viewBox="0 0 100 100" aria-hidden="true"><path fill="${c[0]}" d="M0 30L27 21.9V100H0Z"/><path fill="${c[1]}" d="M32 50H68V73H32Z"/><path fill="${c[2]}" d="M73 8.1L100 0V100H73Z"/></svg>`;
const allume = { 1: ['#fff', '#7990F1', '#7990F1'], 2: ['#B5361A', '#15172B', '#B5361A'], 3: ['#6CAFA7', '#6CAFA7', '#fff'] };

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
<meta property="og:url" content="${SITE}${p.f === 'index' ? '' : p.f + '.html'}"><meta property="og:image" content="${SITE}img/partage.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Horizon Impact. Conseil en numérique, pilotage de projet et formation."><meta name="twitter:card" content="summary_large_image">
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
      ${[...poles.map(q => [q.id, q.metier]), ['approche', 'Notre approche']].map(([f, t]) => `<a href="${f}.html"${p.f === f ? ' aria-current="page"' : ''}>${t}</a>`).join('')}
      <a class="bouton" href="contact.html">Contact</a>
    </nav>
  </div>
</header>
<main id="contenu">
`;
const bas = p => `
${p.sansAppel ? '' : `<section class="appel"><div class="wrap"><div><h2>${p.appel || 'Un projet ? Parlons-en.'}</h2><p><span data-c="telephone">[téléphone]</span><span data-c="email">[adresse e-mail]</span></p></div>${bouton('contact.html' + (p.pole ? '#' + p.f : ''), 'Contactez-nous')}</div></section>`}
</main>
<footer>
  <div class="wrap">
    <div class="pied">
      <a href="index.html"><img src="img/logo-fond-fonce.svg" alt="Horizon Impact. Stratégie, Transformation, Compétences" width="210" height="99"></a>
      ${poles.map(q => `<a href="${q.id}.html" class="c${q.n}"><b>${q.nom}</b>${q.tag}</a>`).join('\n      ')}
    </div>
    <div class="legal"><span>© 2026 Horizon Impact</span>
      <p><a href="contact.html">Contact</a><a href="mentions-legales.html">Mentions légales</a></p></div>
  </div>
</footer>
<script src="js/config.js"></script>
<script src="js/site.js"></script>
</body>
</html>
`;
const tete = (h, i, q) => `<section class="tete${q ? ' p' + q.n : ''}"><div class="wrap"><div><p class="fil"><a href="index.html">Accueil</a> / <span>${h}</span></p><h1>${h}</h1><p>${i}</p>${q ? bouton('contact.html#' + q.id, 'Contactez-nous') : ''}</div>${q ? symbole(allume[q.n]) : ''}</div></section>`;
const liens = l => `<ul class="besoins">${l.map(([id, , t]) => `<li><a href="contact.html#${id}">${t}</a></li>`).join('')}</ul>`;
const listeFormations = `<ul class="formations">${formations.map(([id, h, p, t, d]) => `<li id="${id}"><div><h3>${h}</h3>${d ? `<b>${d}</b>` : ''}</div><p>${t}</p><p><b>Pour qui</b>${p}</p><a href="contact.html#${id}" aria-label="Demander le programme : ${h}">Demander le programme</a></li>`).join('')}</ul><p class="note">Microsoft 365, Teams, OneDrive, SharePoint, Planner et Loop sont des marques de Microsoft. Horizon Impact n’est pas affilié à Microsoft.</p>`;
const formulaire = (h = 'h2') => `<section id="contact"><div class="wrap">
  <div><${h}>Contact</${h}><p>Expliquez votre besoin en quelques lignes, par e-mail ou par téléphone. Nous reviendrons vers vous.</p>
    <dl><dt>E-mail</dt><dd data-c="email">[adresse e-mail]</dd><dt>Téléphone</dt><dd data-c="telephone">[téléphone]</dd></dl></div>
  <form id="form" novalidate>
    <label for="f-nom">Votre nom<input id="f-nom" name="nom" autocomplete="name" maxlength="100" placeholder="Prénom et nom" required></label>
    <label for="f-org">Organisation (facultatif)<input id="f-org" name="organisation" autocomplete="organization" maxlength="120" placeholder="Entreprise ou institution"></label>
    <label for="f-mail">Votre e-mail<input id="f-mail" name="email" type="email" autocomplete="email" maxlength="254" placeholder="prenom.nom@organisation.sn" required></label>
    <label for="f-pole">Votre demande concerne<select id="f-pole" name="pole"><option>Je ne sais pas encore</option>${poles.map(q => `<option>${q.metier}</option>`).join('')}</select></label>
    <label class="large" for="f-msg">Votre message<textarea id="f-msg" name="message" rows="5" maxlength="2000" placeholder="Expliquez votre besoin en quelques lignes" required></textarea></label>
    <div class="large acts"><button class="bouton" type="submit">Préparer mon message</button><button id="copier" class="lien" type="button" hidden>Copier le message</button></div>
    <p class="large note">Votre messagerie s’ouvrira avec le message rédigé. Il ne vous restera qu’à l’envoyer. N’y mettez ni mot de passe ni donnée bancaire. <a href="mentions-legales.html#donnees">Vos données</a></p>
    <p id="etat" class="large" role="status"></p>
  </form>
</div></section>
<script id="sujets" type="application/json">${JSON.stringify(Object.fromEntries([...poles.map(q => [q.id, [q.metier, '']]), ...besoins.map(([i, n, t]) => [i, [poles[n - 1].metier, t]]), ...formations.map(([i, h]) => [i, ['Formation', 'Formation : ' + h]])]))}</script>`;

const pages = [];
const page = (f, titre, desc, corps, plus = {}) => pages.push({ f, titre, desc, corps, ...plus });

page('index', 'Horizon Impact | Numérique, pilotage de projet et formation', 'Horizon Impact est un cabinet de conseil en numérique, pilotage de projet et formation.', `
<section class="tete accueil"><div class="wrap"><div>
    <p class="slogan">Bâtir aujourd’hui les organisations de demain</p>
    <h1>Conseil en numérique, pilotage de projet et formation</h1>
    <p>Nous aidons les entreprises et les institutions à moderniser leurs outils, à réussir leurs projets et à former leurs équipes.</p>
    <div class="acts">${bouton('contact.html', 'Contactez-nous')}<a class="lien" href="#services">Voir nos services</a></div>
  </div>${symbole(['#6F8BFF', '#FF7A57', '#3CC4AF'])}</div></section>
<section id="services" class="wrap bloc"><h2>Nos services</h2>
  <div class="trois">${poles.map(q => `<article class="service c${q.n}"><h3><a href="${q.id}.html">${q.metier}</a></h3><p>${q.court}</p><ul>${li(q.resume)}</ul><a class="lien" href="${q.id}.html" aria-label="En savoir plus : ${q.metier}">En savoir plus</a></article>`).join('')}</div></section>
<section id="besoins" class="voile"><div class="wrap bloc"><h2>Vous cherchez à…</h2><p class="chapo">Cliquez sur votre besoin pour nous écrire.</p>
  <div class="trois">${poles.map(q => `<div class="c${q.n}"><h3>${q.metier}</h3>${liens(besoins.filter(b => b[1] === q.n))}</div>`).join('')}</div></div></section>
<section id="approche" class="wrap bloc"><h2>Notre approche</h2><p class="chapo">Quatre étapes, avec vos équipes.</p>
  <ol class="etapes">${etapes.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol>
  <p class="suite"><a class="lien" href="approche.html">En savoir plus sur notre approche</a></p></section>
<section id="formations" class="wrap bloc colle c3"><h2>Nos formations</h2>${listeFormations}</section>`);

for (const q of poles) page(q.id, `${q.metier} | Horizon Impact`, q.intro, `
${tete(q.titre, q.intro, q)}
<section class="wrap bloc c${q.n}">${q.services ? `<h2>Nos services</h2>
  <div class="trois">${q.services.map(([h, t, a]) => `<article class="service"><h3>${h}</h3><p>${t}</p><ul>${li(a)}</ul></article>`).join('')}</div>` : `<h2>Nos formations</h2>${listeFormations}`}</section>
<section class="voile c${q.n}"><div class="wrap bloc"><h2>Vous cherchez à…</h2><p class="chapo">Cliquez sur votre besoin pour nous écrire.</p>${liens(besoins.filter(b => b[1] === q.n))}</div></section>`, { pole: q.nom, appel: q.appel });

page('approche', 'Notre approche | Horizon Impact', 'Fédérer, accompagner, livrer, transformer : les quatre étapes de travail d’Horizon Impact.', `
${tete('Notre approche', 'Nous travaillons en quatre étapes, avec vos équipes.')}
<section class="wrap bloc"><ol class="detail">${etapes.map(([h, t, a]) => `<li><h2>${h}</h2><p>${t}</p><ul>${li(a)}</ul></li>`).join('')}</ol></section>`);

page('contact', 'Contact | Horizon Impact', 'Contactez Horizon Impact par e-mail, par téléphone ou avec le formulaire.', formulaire('h1'), { sansAppel: 1 });

page('mentions-legales', 'Mentions légales | Horizon Impact', 'Mentions légales et confidentialité du site Horizon Impact.', `
${tete('Mentions légales', 'Éditeur du site et traitement de vos données.')}
<section class="wrap bloc prose"><h2>Éditeur</h2><p>Horizon Impact est un nom utilisé par CGS, SUARL<span data-si hidden> au capital de <span data-c="capital"></span> FCFA</span>.<span data-si hidden><br>Siège : <span data-c="adresse"></span></span><span data-si hidden><br>RCCM : <span data-c="rccm"></span></span><span data-si hidden><br>NINEA : <span data-c="ninea"></span></span><span data-si hidden><br>Directeur de la publication : <span data-c="directeur"></span></span></p>
<p>E-mail : <span data-c="email">[adresse e-mail]</span><br>Téléphone : <span data-c="telephone">[téléphone]</span></p>
<div data-si hidden><h2>Hébergeur</h2><p><span data-c="hebergeur"></span></p></div>
<h2 id="donnees">Vos données</h2><p>Ce site ne dépose pas de cookie et ne mesure pas l’audience. Le formulaire prépare un message dans votre propre messagerie : le site n’enregistre rien. Le cabinet reçoit seulement ce que vous choisissez de lui envoyer.</p>
<p>Votre nom, votre organisation, votre e-mail et votre message servent uniquement à répondre à votre demande.<span data-si hidden> Ils sont conservés <span data-c="conservation"></span>.</span></p>
<p>Vous pouvez demander à consulter, corriger ou supprimer ces informations, ou vous opposer à leur utilisation, en écrivant à l’adresse ci-dessus. Le traitement des données personnelles est encadré au Sénégal par la loi n° 2008-12 du 25 janvier 2008, sous le contrôle de la Commission de protection des données personnelles (CDP).</p></section>`, { sansAppel: 1 });

page('404', 'Page introuvable | Horizon Impact', 'Cette page n’existe pas.', `
${tete('Page introuvable', 'Le lien est peut-être ancien ou incomplet.')}<section class="wrap bloc">${bouton('index.html', 'Retour à l’accueil')}</section>`, { sansAppel: 1 });

for (const p of pages) fs.writeFileSync(path.join(OUT, p.f + '.html'), (haut(p) + p.corps.trim() + bas(p)).replace(/ ([:?;!])(?=[ <])/g, '\u00a0$1'));
/* Anciennes adresses des pôles : renvoi vers les nouvelles pages */
for (const [f, vers] of [['consulting', 'pole-numerique'], ['project', 'pole-projets'], ['academy', 'pole-formation'], ['formations', 'pole-formation']]) fs.writeFileSync(path.join(OUT, f + '.html'), `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Page déplacée | Horizon Impact</title>
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${vers}.html"></head>
<body><p>Cette page a changé d’adresse : <a href="${vers}.html">ouvrir la nouvelle page</a>.</p></body></html>
`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.filter(p => p.f !== '404').map(p => `<url><loc>${SITE}${p.f === 'index' ? '' : p.f + '.html'}</loc></url>`).join('')}</urlset>\n`);
console.log(pages.length + ' pages écrites dans ' + OUT);
