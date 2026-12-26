{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cfg = window.HORIZON || {};

/* Coordonnées et mentions, depuis js/config.js */
for (const e of $$('[data-c]')) {
  const k = e.dataset.c, v = cfg[k];
  if (!v) continue;
  e.textContent = v;
  e.closest('[data-si]')?.removeAttribute('hidden');
  if (k === 'email' || k === 'telephone') {
    const a = document.createElement('a');
    a.href = k === 'email' ? 'mailto:' + v : 'tel:' + v.replace(/[^+\d]/g, '');
    a.textContent = v; e.replaceChildren(a);
  }
}

/* Filtre des besoins : six situations d’abord, les autres à la demande */
const tout = $('#tout'), lignes = $$('#besoins [data-p]');
if (tout) {
  tout.hidden = false;
  lignes.slice(6).forEach(l => { l.hidden = true; });
  tout.addEventListener('click', () => { tout.hidden = true; lignes.forEach(l => { l.hidden = false; }); $('summary', lignes[6]).focus(); });
}
for (const b of $$('.filtres button')) b.addEventListener('click', () => {
  $$('.filtres button').forEach(x => x.setAttribute('aria-pressed', x === b));
  tout.hidden = true;
  lignes.forEach(l => { l.hidden = !!b.dataset.f && l.dataset.p !== b.dataset.f; });
});

/* Formations : ouvrir le thème demandé, sinon le premier */
if ($('.themes')) ((/^#[\w-]+$/.test(location.hash) && $('.themes ' + location.hash)) || $('.themes details')).open = true;

/* Faire le point : trois réponses déplacent la structure et donnent un point de départ */
const diag = $('#diag');
if (diag && window.STRUCTURE) {
  const vive = $('.scene.vive'), soleil = $('.soleil', vive), calme = matchMedia('(prefers-reduced-motion:reduce)');
  const verdict = $('#verdict'), PILIER = [0, .34, .68, 1], POUTRE = [0, 0, .55, 1];
  const NOMS = ['les outils', 'le pilotage des projets', 'les compétences'];
  const UN = [
    ['Commencez par les outils.', 'C’est votre appui le moins solide. Tant que les données et les applications freinent le travail, les projets et les formations donnent moins que ce qu’ils pourraient.'],
    ['Commencez par le pilotage.', 'C’est la pièce qui relie tout le reste. Des décisions préparées et un suivi régulier permettent d’aller au bout avec les moyens que vous avez déjà.'],
    ['Commencez par les compétences.', 'Un outil ou une méthode ne vaut que par ceux qui s’en servent. Former les équipes sur leurs propres dossiers est le premier pas le plus sûr.']];
  let ici = [0, 0, 0, 140], anim = 0;
  const pose = v => { ici = v; const f = STRUCTURE.formes(v[0], v[1], v[2]); for (const e of $$('[data-f]', vive)) e.setAttribute('points', f[e.dataset.f]); soleil.setAttribute('cy', v[3]); };
  const vers = but => {
    cancelAnimationFrame(anim);
    if (calme.matches) return pose(but);
    const de = ici, t0 = performance.now();
    const pas = t => { const x = Math.min(1, Math.max(0, (t - t0) / 700)), y = 1 - (1 - x) ** 3; pose(de.map((d, i) => d + (but[i] - d) * y)); if (x < 1) anim = requestAnimationFrame(pas); };
    anim = requestAnimationFrame(pas);
  };
  const lit = () => [1, 2, 3].map(n => +($(`input[name=q${n}]:checked`, diag)?.value || 0));
  const point = e => {
    const r = lit(), faits = r.filter(Boolean);
    for (const e of $$('[data-f]', vive)) e.classList.toggle('pose', !!r['abc'.indexOf(e.dataset.f[0])]);
    vers([PILIER[r[0]], POUTRE[r[1]], PILIER[r[2]], 140 - r.reduce((x, y) => x + y) * 9.4]);
    verdict.hidden = faits.length < 3;
    if (verdict.hidden) return;
    const m = Math.min(...r), bas = [0, 1, 2].filter(i => r[i] === m);
    const [titre, texte] = m === 3 ? ['Votre structure tient. Voyons plus loin.', 'Vos trois appuis sont solides. La question devient : quel projet lancer ensuite, et comment garder ce niveau quand l’organisation grandit ?']
      : bas.length === 3 ? ['Commencez par un cap commun.', 'Vos trois appuis demandent de l’attention. Avant d’ouvrir des chantiers, réunissez la direction, les métiers et les équipes autour de quelques priorités.']
      : bas.length === 2 ? [`Deux appuis à reprendre ensemble : ${NOMS[bas[0]]} et ${NOMS[bas[1]]}.`, 'Mieux vaut les traiter dans un même plan : ce que vous gagnez sur l’un se perd si l’autre ne suit pas.'] : UN[bas[0]];
    $('#v-titre').textContent = titre; $('#v-texte').textContent = texte;
    if (e) verdict.scrollIntoView({ block: 'nearest' });
    $('#v-lien').href = 'contact.html#point-' + r.join('');
  };
  diag.addEventListener('change', point);
  diag.addEventListener('reset', () => setTimeout(() => { point(); $('input', diag).focus({ preventScroll: true }); }));
  diag.addEventListener('submit', e => e.preventDefault());
  point();
}

/* Menu */
const burger = $('#burger'), menu = $('#menu'), exp = $('#exp');
const ouvre = (b, v) => b.setAttribute('aria-expanded', v);
burger.addEventListener('click', () => { const v = menu.classList.toggle('on'); ouvre(burger, v); });
exp.addEventListener('click', () => ouvre(exp, exp.getAttribute('aria-expanded') !== 'true'));
const ferme = () => { ouvre(exp, false); ouvre(burger, false); menu.classList.remove('on'); };
document.addEventListener('click', e => { if (!e.target.closest('header') || e.target.closest('#menu a')) ferme(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') ferme(); });

if ($('#form')) {
/* Formulaire : prépare un message, le site n’envoie rien lui-même */
const form = $('#form'), etat = $('#etat'), copier = $('#copier'), msg = $('#f-msg');
/* Le lien suivi (contact.html#sujet) choisit le pôle et amorce le message */
const sujets = JSON.parse($('#sujets').textContent);
const remplit = t => { if (!msg.value.trim() || msg.value === msg.dataset.auto) msg.value = msg.dataset.auto = t; };
const amorce = () => {
  const k = location.hash.slice(1), pt = /^point-([1-3])([1-3])([1-3])$/.exec(k);
  if (pt) {
    const r = pt.slice(1).map(Number), m = Math.min(...r), bas = r.flatMap((x, i) => x === m ? [i] : []);
    $('#f-pole').selectedIndex = bas.length === 1 ? bas[0] + 1 : 0;
    return remplit(`Notre point de départ, fait sur votre site.\nOutils : ${['fragiles', 'inégaux', 'solides'][r[0] - 1]}\nProjets : ${['fragiles', 'inégaux', 'solides'][r[1] - 1]}\nCompétences : ${['fragiles', 'inégales', 'solides'][r[2] - 1]}\n\n`);
  } if (!Object.prototype.hasOwnProperty.call(sujets, k)) return;
  const v = sujets[k];
  $('#f-pole').value = v[0];
  if (v[1]) remplit(v[1] + '.\n');
};
amorce(); addEventListener('hashchange', amorce);
let texte = '';
form.addEventListener('submit', e => {
  e.preventDefault();
  const faux = $$('input,textarea', form).filter(x => { const ko = !x.checkValidity() || (x.required && !x.value.trim()); x.setAttribute('aria-invalid', ko); return ko; });
  if (faux.length) { etat.textContent = 'Indiquez votre nom, une adresse e-mail valide et votre besoin.'; faux[0].focus(); return; }
  const d = new FormData(form);
  texte = `Nom : ${d.get('nom')}\nOrganisation : ${d.get('organisation') || 'non précisée'}\nE-mail : ${d.get('email')}\nPôle : ${d.get('pole')}\n\n${d.get('message')}`;
  copier.hidden = false;
  if (cfg.email) {
    etat.textContent = `Votre messagerie s’ouvre avec le message : il reste à l’envoyer. Sinon, copiez-le et écrivez à ${cfg.email}.`;
    location.href = `mailto:${cfg.email}?subject=${encodeURIComponent('Demande de contact, ' + d.get('nom'))}&body=${encodeURIComponent(texte)}`;
  } else etat.textContent = 'Message prêt, mais non envoyé : l’adresse de réception du cabinet n’est pas encore renseignée.';
});
copier.addEventListener('click', () => navigator.clipboard.writeText(texte).then(() => etat.textContent = 'Message copié.', () => etat.textContent = 'La copie a été refusée par le navigateur.'));
}
}
