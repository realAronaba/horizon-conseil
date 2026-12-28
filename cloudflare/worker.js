/* Cloudflare envoie les fichiers d'un seul bloc ; Safari (iPhone, Mac) refuse alors la vidéo.
   Ce programme répond aux demandes par morceaux pour /video/*, et renvoie www et http vers https://horizon-impact.com/. */
export default {
  async fetch(requete, env) {
    const adresse = new URL(requete.url);
    const www = adresse.hostname.startsWith('www.');
    if (www || (adresse.protocol === 'http:' && adresse.hostname === 'horizon-impact.com')) {
      if (www) adresse.hostname = adresse.hostname.slice(4);
      adresse.protocol = 'https:';
      adresse.port = '';
      return Response.redirect(adresse.href, 301);
    }

    const reponse = await env.ASSETS.fetch(requete);
    if (reponse.status !== 200 || !adresse.pathname.startsWith('/video/')) return reponse;
    const entetes = new Headers(reponse.headers);
    entetes.set('Accept-Ranges', 'bytes');

    const plage = /^bytes=(\d*)-(\d*)$/.exec(requete.headers.get('Range') || '');
    const siInchange = requete.headers.get('If-Range');
    if (requete.method !== 'GET' || !plage || (!plage[1] && !plage[2]) || (siInchange && siInchange !== entetes.get('ETag'))) {
      return new Response(reponse.body, { status: 200, headers: entetes });
    }

    const fichier = await reponse.arrayBuffer(), taille = fichier.byteLength;
    /* « bytes=-500 » demande les 500 derniers octets */
    const debut = plage[1] ? Number(plage[1]) : Math.max(0, taille - Number(plage[2]));
    const fin = plage[1] && plage[2] ? Math.min(Number(plage[2]), taille - 1) : taille - 1;
    entetes.delete('Content-Length');
    if (debut > fin) {
      entetes.set('Content-Range', `bytes */${taille}`);
      return new Response(null, { status: 416, headers: entetes });
    }
    entetes.set('Content-Range', `bytes ${debut}-${fin}/${taille}`);
    return new Response(fichier.slice(debut, fin + 1), { status: 206, headers: entetes });
  }
};
