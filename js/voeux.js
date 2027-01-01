/* Vœux 2027 : affichés une fois par visite, à l’ouverture du site, jusqu’au 31 janvier 2027 inclus.
   Chargé dans l’en-tête pour que le site n’apparaisse pas avant les vœux. */
{
const racine = document.documentElement;
const dejaVus = () => { try { return sessionStorage.getItem('voeux-2027'); } catch { return null; } };

if (new Date() < new Date(2027, 1, 1) && !dejaVus()) {
  racine.classList.add('voeux-on');
  const prepare = () => {
    const voeux = document.getElementById('voeux');
    if (!voeux) { racine.classList.remove('voeux-on'); return; }
    const reste = [...document.body.children].filter(e => e !== voeux);
    const calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let fini = false;
    reste.forEach(e => { e.inert = true; });
    voeux.focus({ preventScroll: true });

    const retire = () => racine.classList.remove('voeux-on', 'voeux-go', 'voeux-fin');
    const ferme = () => {
      if (fini) return;
      fini = true;
      reste.forEach(e => { e.inert = false; });
      racine.classList.add('voeux-fin');
      setTimeout(retire, calme ? 0 : 750);
    };
    const touche = e => { if (e.key === 'Escape') ferme(); };
    voeux.addEventListener('click', ferme);
    document.addEventListener('keydown', touche);

    /* Départ quand la page est vraiment à l’écran et que la police du titre est prête */
    const depart = () => {
      if (document.hidden) return;
      document.removeEventListener('visibilitychange', depart);
      const police = document.fonts?.load('800 1em "Red Hat Display"').catch(() => {});
      Promise.race([police, new Promise(r => setTimeout(r, 800))]).then(() => {
        try { sessionStorage.setItem('voeux-2027', '1'); } catch { /* stockage refusé : sans conséquence */ }
        racine.classList.add('voeux-go');
        setTimeout(ferme, 4200);
      });
    };
    document.addEventListener('visibilitychange', depart);
    depart();
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', prepare);
  else prepare();
}
}
