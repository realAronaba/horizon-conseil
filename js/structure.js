/* La structure : le H du logo, dessiné comme une construction.
   Sert à la génération des pages (Node) et à l’accueil, où elle réagit aux réponses.
   a et c = hauteur des deux piliers, p = position de la poutre ; 1, 1, 1 donne le logo exact. */
{
const pts = l => l.map(q => q.map(v => +v.toFixed(2)).join(',')).join(' ');
const pilier = (x, g, d) => [pts([[x, 100], [x, 100 - g], [x + 27, 100 - d], [x + 27, 100]]), pts([[x + 27, 100 - d], [x + 31.5, 100 - d * .965], [x + 31.5, 100], [x + 27, 100]])];
const formes = (a, p, c) => {
  const g = 27 * a * p, d = 27 * c * p, b = e => 100 - e + Math.min(3, e * .12);
  const [a1, a2] = pilier(0, 70 * a, 78.1 * a), [c1, c2] = pilier(73, 91.9 * c, 100 * c);
  return { a1, a2, c1, c2, b1: pts([[32, 77 - g], [68, 77 - d], [68, 100 - d], [32, 100 - g]]), b2: pts([[32, 100 - g], [68, 100 - d], [68, b(d)], [32, b(g)]]) };
};
if (typeof module === 'object') module.exports = { formes }; else window.STRUCTURE = { formes };
}
