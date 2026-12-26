/* Contenu des pages. Modifier ici, puis lancer : node construire.cjs */
const instances = [['Comité de direction', 'CODIR', 'Fixe le cap stratégique, valide les budgets et arbitre les priorités.'], ['Comité de pilotage', 'COPIL', 'Suit les délais, les budgets et les risques avec les directions métiers.'], ['Bureau des projets', 'PMO', 'Anime les chantiers, consolide l’avancement et prépare le relais avec le pôle Projets.']];
const poles = [
 { n:1, id:'pole-numerique', nom:'Numérique', art:'consulting', tag:'Transformation numérique &amp; IA',
  titre:'Transformer votre système d’information en levier stratégique.',
  intro:'Le pôle Numérique accompagne les directions générales et les directions informatiques, du schéma directeur à l’intégration concrète de l’IA et à l’automatisation des processus.',
  action:'Parler de votre projet numérique', lien:'Découvrir le pôle Numérique',
  resume:['Stratégie et schéma directeur des systèmes d’information','Modernisation des infrastructures (Cloud, hybridation) et des processus métiers','Intégration de l’IA, automatisation et conduite du changement'],
  domaines:'Trois chantiers pour moderniser durablement votre organisation',
  offres:[['compas','Schéma directeur des SI','Audit de l’existant, organisation cible des applications, budget sur plusieurs années et feuille de route validée par la direction.',['Cartographie des applications et des flux','Scénarios d’évolution','Priorisation des investissements']],
   ['nuage','Modernisation Cloud et processus','Migration par étapes, infrastructures hybrides sécurisées et processus métiers simplifiés pour mieux travailler ensemble.',['Cadrage Cloud et hybridation','Plan de migration par étapes','Simplification des processus']],
   ['ia','Intégration de l’IA et automatisation','Identification des cas d’usage utiles, automatisation des tâches répétitives et accompagnement au changement des équipes.',['Qualification des cas d’usage de l’IA','Prototypes et déploiement sécurisé','Conduite du changement']]],
  suite:['Gouvernance et passage à l’action','Trois instances pour piloter votre schéma directeur',instances],
  appel:['Un projet de transformation numérique ou d’IA ?','Échangez avec nous pour cadrer vos priorités.'] },
 { n:2, id:'pole-projets', nom:'Projets', art:'project', tag:'Pilotage stratégique &amp; PMO',
  titre:'Tenir vos projets stratégiques jusqu’au bout.',
  intro:'Le pôle Projets dirige vos projets et programmes complexes, et met en place le bureau des projets (PMO) et les comités qui permettent de décider à temps.',
  action:'Faire le point sur votre projet', lien:'Découvrir le pôle Projets',
  resume:['Direction de projet et de programme complexe de bout en bout','Mise en place et animation de la gouvernance (PMO, COPIL, CODIR)','Maîtrise des délais, budgets, risques et gestion des parties prenantes'],
  domaines:'Trois leviers pour garder la maîtrise de vos projets',
  offres:[['drapeau','Direction de projet et de programme','Conduite de bout en bout, du cadrage à la clôture, avec des responsabilités claires à chaque étape.',['Cadrage des objectifs et du périmètre','Coordination des équipes et des fournisseurs','Recette, mise en service et clôture']],
   ['reseau','Gouvernance et PMO','Création ou renforcement des instances qui suivent le portefeuille de projets et préparent les décisions.',['Rôles et rythme des instances','Animation des COPIL et des CODIR','Méthodes et modèles communs']],
   ['jauge','Délais, budgets et risques','Suivi régulier qui fait apparaître les écarts tôt et garde chaque partie prenante informée.',['Tableau de bord d’avancement','Registre des risques et plans d’action','Communication aux parties prenantes']]],
  suite:['Notre rôle','Trois façons d’intervenir à vos côtés',[['Vous n’avez pas de directeur de projet','Diriger','Nous prenons la conduite du projet ou du programme, du cadrage à la clôture.'],['Vos chefs de projet sont en place','Appuyer','Nous mettons en place le PMO, préparons les comités et suivons délais, budgets et risques.'],['Vous voulez être autonomes','Transmettre','Nous remettons les méthodes et les modèles, puis formons les équipes avec le pôle Formation.']]],
  appel:['Un projet à lancer ou à remettre sur les rails ?','Échangez avec nous pour faire le point sur la situation.'] },
 { n:3, id:'pole-formation', nom:'Formation', art:'academy', tag:'Formation &amp; montée en compétences',
  titre:'Former vos équipes pour qu’elles avancent seules.',
  intro:'Nous formons vos équipes métiers, vos chefs de projet et vos dirigeants, à partir de leurs situations de travail.',
  action:'Construire un parcours', lien:'Découvrir le pôle Formation',
  resume:['Management de projet, Agile et amélioration continue (Lean Six Sigma, qualité)','Acculturation digitale, Microsoft 365 et adoption de l’IA','Programmes sur mesure pour les équipes métiers et les dirigeants'],
  domaines:'Trois axes pour faire grandir les compétences',
  offres:[['marches','Méthodes de projet et amélioration continue','Une même façon de conduire les projets et d’améliorer les processus dans toute l’organisation.',['Management de projet','Méthodes Agiles','Lean Six Sigma et qualité']],
   ['ecran','Culture digitale, Microsoft 365 et IA','Les repères et les réflexes pour bien travailler avec les outils d’aujourd’hui.',['Acculturation digitale','Usages collaboratifs de Microsoft 365','Adoption de l’IA et bonnes pratiques']],
   ['pieces','Programmes sur mesure et transfert','Un parcours adapté à vos métiers, puis un transfert des compétences en interne.',['Analyse des besoins','Parcours par profil','Accompagnement des relais internes']]],
  suite:['À qui s’adressent les parcours','Trois publics, trois façons d’apprendre',[['Au quotidien','Équipes métiers','Prendre en main les outils et améliorer leurs façons de travailler.'],['En projet','Chefs de projet','Partager une méthode, des modèles et des repères communs.'],['En décision','Dirigeants','Comprendre ce que le numérique et l’IA changent pour l’organisation.']]],
  appel:['Une équipe à faire monter en compétences ?','Dites-nous qui former et sur quoi : nous construirons le parcours avec vous.'] }];
const besoins = [
 ['si-sans-plan',1,'Notre système d’information a grandi sans plan d’ensemble'],['programme-retard',2,'Un programme stratégique prend du retard'],['m365',3,'Nos équipes utilisent mal Microsoft 365'],
 ['cloud',1,'Nous voulons moderniser nos infrastructures ou passer au Cloud'],['comites',2,'Nos comités de pilotage n’aident plus à décider'],['methode',3,'Nos chefs de projet ont besoin d’une méthode commune'],
 ['automatiser',1,'Trop de tâches répétitives pourraient être automatisées'],['pmo',2,'Nous devons créer ou renforcer un PMO'],['dirigeants-ia',3,'Nos dirigeants veulent comprendre ce que l’IA change'],
 ['outils-isoles',1,'Nos outils ne communiquent pas entre eux'],['budgets-risques',2,'Nous suivons mal nos budgets et nos risques'],['qualite',3,'Nous voulons structurer notre démarche qualité']];
const themes = [
 ['formation-projet','Management de projet','Conduire un projet, du cadrage à la clôture','Chefs de projet, responsables métiers','Cadrage, planification, suivi des délais et du budget, gestion des risques, animation d’équipe, clôture.'],
 ['formation-agile','Méthodes Agiles','Organiser le travail par étapes courtes et ajuster en continu','Équipes projet, produit et métiers','Principes Agiles, rôles et rituels, priorisation, suivi visuel du travail, amélioration après chaque étape.'],
 ['formation-lean','Lean Six Sigma et qualité','Améliorer les processus et réduire les défauts','Responsables de processus, équipes qualité et opérations','Description du processus, mesure, recherche des causes, plan d’amélioration, maintien des résultats.'],
 ['formation-m365','Microsoft 365','Mieux collaborer avec les outils du quotidien','Tous les collaborateurs','Réunions et échanges, partage de documents, travail à plusieurs, organisation des équipes et des fichiers.'],
 ['formation-ia','Acculturation digitale et IA','Comprendre les usages et adopter les bons réflexes','Équipes métiers et dirigeants','Repères essentiels, cas d’usage par métier, rédaction de consignes, vérification des réponses, confidentialité.'],
 ['formation-mesure','Programme sur mesure','Un parcours construit pour vos équipes métiers ou vos dirigeants','Groupes constitués par votre organisation','Contenu, rythme et exercices définis avec vous à partir de vos objectifs et de vos situations réelles.']];
const etapes = [
 ['Fédérer','Réunir autour d’un même cap','Dirigeants, métiers et équipes partagent les mêmes priorités.','Nous partons de vos objectifs et du terrain. Nous écoutons la direction, les métiers et les équipes techniques, puis nous mettons les options à plat pour que vous puissiez choisir.',['Entretiens et analyse de l’existant','Objectifs, périmètre et indicateurs de suivi','Feuille de route validée avec vous']],
 ['Accompagner','Avancer à vos côtés','Un appui à chaque étape, de la décision au terrain.','Nous avançons avec vos équipes : les comités sont préparés pour décider, les chefs de projet sont épaulés et chacun sait ce qui change pour lui.',['COPIL et CODIR préparés pour décider','Appui aux chefs de projet','Accompagnement des équipes concernées']],
 ['Livrer','Passer du plan aux résultats','Un pilotage attentif aux délais, au budget et aux risques.','Les décisions deviennent des chantiers, avec des responsables, des échéances et des points réguliers. Les écarts sont signalés dès qu’ils apparaissent.',['Pilotage des chantiers et des fournisseurs','Suivi des délais, du budget et des risques','Recette et mise en service']],
 ['Transformer','Faire durer le changement','Vos équipes gagnent en compétences et prennent le relais.','La mission se termine quand vos équipes savent poursuivre. La formation se prépare donc dès le début et s’appuie sur le projet réel.',['Parcours de formation par profil','Documents et modèles remis à vos équipes','Relais internes accompagnés']]];
module.exports = { poles, besoins, themes, etapes };
