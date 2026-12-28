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

/* Filtre des besoins : six besoins d’abord, les autres à la demande */
const tout = $('#tout'), lignes = $$('#besoins [data-p]');
if (tout) {
  tout.hidden = false;
  lignes.slice(6).forEach(l => { l.hidden = true; });
  tout.addEventListener('click', () => { tout.hidden = true; lignes.forEach(l => { l.hidden = false; }); $('a', lignes[6]).focus(); });
}
for (const b of $$('.filtres button')) b.addEventListener('click', () => {
  $$('.filtres button').forEach(x => x.setAttribute('aria-pressed', x === b));
  tout.hidden = true;
  lignes.forEach(l => { l.hidden = !!b.dataset.f && l.dataset.p !== b.dataset.f; });
});

/* Vidéo : rien ne se charge ni ne démarre avant le clic */
for (const ecran of $$('.ecran')) {
  const v = $('video', ecran), lire = $('.lire', ecran);
  v.controls = false; lire.hidden = false;
  const lance = () => { if (lire.hidden) return; lire.hidden = true; v.controls = true; v.focus(); v.play().catch(() => {}); };
  lire.addEventListener('click', lance);
  v.addEventListener('click', lance);
  /* Une seule vidéo à la fois */
  v.addEventListener('play', () => $$('.ecran video').forEach(x => { if (x !== v) x.pause(); }));
}

/* Menu */
const burger = $('#burger'), menu = $('#menu'), services = $('#services');
const ouvre = (b, v) => b.setAttribute('aria-expanded', v);
burger.addEventListener('click', () => { const v = menu.classList.toggle('on'); ouvre(burger, v); services.open = v; });
const ferme = () => { ouvre(burger, false); menu.classList.remove('on'); services.open = false; };
document.addEventListener('click', e => { if (!e.target.closest('header') || e.target.closest('#menu a')) ferme(); });
document.addEventListener('keydown', e => { if (e.key !== 'Escape') return; const retour = services.open && services.contains(document.activeElement); ferme(); if (retour) $('summary', services).focus(); });
services.addEventListener('focusout', e => { if (e.relatedTarget && !services.contains(e.relatedTarget) && !menu.classList.contains('on')) services.open = false; });

if ($('#form')) {
/* Formulaire : prépare un message, le site n’envoie rien lui-même */
const form = $('#form'), etat = $('#etat'), copier = $('#copier'), msg = $('#f-msg');
/* Le lien suivi (contact.html#sujet) choisit le pôle et amorce le message */
const sujets = JSON.parse($('#sujets').textContent);
const amorce = () => {
  const k = location.hash.slice(1); if (!Object.prototype.hasOwnProperty.call(sujets, k)) return;
  const v = sujets[k];
  $('#f-pole').value = v[0];
  if (v[1] && (!msg.value.trim() || msg.value === msg.dataset.auto)) msg.value = msg.dataset.auto = v[1] + '.\n';
};
amorce(); addEventListener('hashchange', amorce);
let texte = '';
form.addEventListener('submit', e => {
  e.preventDefault();
  const faux = $$('input,textarea', form).filter(x => { const ko = !x.checkValidity() || (x.required && !x.value.trim()); x.setAttribute('aria-invalid', ko); return ko; });
  if (faux.length) { etat.textContent = 'Indiquez votre nom, une adresse e-mail valide et votre message.'; faux[0].focus(); return; }
  const d = new FormData(form);
  texte = `Nom : ${d.get('nom')}\nOrganisation : ${d.get('organisation') || 'non précisée'}\nE-mail : ${d.get('email')}\nDemande : ${d.get('pole')}\n\n${d.get('message')}`;
  copier.hidden = false;
  if (cfg.email) {
    etat.textContent = `Votre messagerie s’ouvre avec le message : il reste à l’envoyer. Sinon, copiez-le et écrivez à ${cfg.email}.`;
    location.href = `mailto:${cfg.email}?subject=${encodeURIComponent('Demande de contact, ' + d.get('nom'))}&body=${encodeURIComponent(texte)}`;
  } else etat.textContent = 'Message prêt, mais non envoyé : l’adresse de réception du cabinet n’est pas encore renseignée.';
});
copier.addEventListener('click', () => navigator.clipboard.writeText(texte).then(() => etat.textContent = 'Message copié.', () => etat.textContent = 'La copie a été refusée par le navigateur.'));
}
}
