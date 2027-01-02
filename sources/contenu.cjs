/* Textes du site. Modifier ici, puis lancer : node construire.cjs
   Règle d’écriture : des mots simples, des phrases courtes, un sigle toujours expliqué. */
const poles = [
 { n: 1, id: 'pole-numerique', nom: 'Numérique', metier: 'Numérique',
  tag: 'Transformation numérique &amp; IA',
  court: 'Nous vous aidons à choisir, moderniser et relier vos outils informatiques.',
  resume: ['Plan informatique (schéma directeur)', 'Cloud et infrastructures', 'Intelligence artificielle et automatisation'],
  titre: 'Moderniser votre informatique', intro: 'Nous vous aidons à choisir les bons outils, à passer au Cloud et à utiliser l’intelligence artificielle pour gagner du temps.',
  icones: ['compas', 'nuage', 'ia'],
  services: [
   ['Plan informatique (schéma directeur)', 'Nous faisons le point sur vos outils actuels et nous préparons avec vous un plan clair pour les prochaines années.', ['État des lieux de vos applications', 'Choix des priorités', 'Budget et calendrier']],
   ['Cloud et infrastructures', 'Nous préparons le passage au Cloud, en totalité ou en partie, et nous le réalisons par étapes.', ['Étude de votre installation actuelle', 'Plan de migration', 'Processus de travail plus simples']],
   ['IA et automatisation', 'Nous cherchons où l’intelligence artificielle est utile chez vous et nous automatisons les tâches répétitives.', ['Choix des usages utiles', 'Essai, puis mise en place', 'Accompagnement des équipes']]],
  appel: 'Un projet numérique ? Parlons-en.' },
 { n: 2, id: 'pole-projets', nom: 'Projets', metier: 'Pilotage de projet',
  tag: 'Pilotage stratégique &amp; PMO',
  court: 'Nous dirigeons vos projets et suivons les délais, le budget et les risques.',
  resume: ['Direction de projet et de programme', 'Bureau des projets (PMO) et comités', 'Suivi des délais, du budget et des risques'],
  titre: 'Réussir vos projets, dans les délais et le budget', intro: 'Nous dirigeons vos projets du début à la fin, ou nous aidons vos équipes à mieux les suivre : délais, budget, risques et décisions.',
  icones: ['drapeau', 'reseau', 'jauge'],
  services: [
   ['Direction de projet et de programme', 'Nous prenons en charge votre projet, de la préparation à la mise en service.', ['Objectifs et périmètre', 'Coordination des équipes et des fournisseurs', 'Tests, mise en service et clôture']],
   ['Bureau des projets (PMO) et comités', 'Nous mettons en place l’équipe et les réunions qui suivent vos projets et préparent les décisions.', ['Mise en place du PMO', 'Comités de pilotage (COPIL) et de direction (CODIR)', 'Modèles de documents communs']],
   ['Suivi des délais, du budget et des risques', 'Nous suivons votre projet régulièrement et nous vous prévenons dès qu’un écart apparaît.', ['Tableau de bord', 'Liste des risques et des actions', 'Information des personnes concernées']]],
  appel: 'Un projet à lancer ou en retard ? Parlons-en.' },
 { n: 3, id: 'pole-formation', nom: 'Formation', metier: 'Formation',
  tag: 'Formation &amp; montée en compétences',
  court: 'Nous formons vos équipes et vos dirigeants, à partir de votre travail réel.',
  resume: ['Gestion de projet, Agile et qualité', 'Microsoft 365, Power BI et outils numériques', 'Intelligence artificielle'],
  titre: 'Former vos équipes et vos dirigeants', intro: 'Nous formons vos équipes, vos chefs de projet et vos dirigeants. Les exercices partent de votre travail de tous les jours.',
  appel: 'Une équipe à former ? Parlons-en.' }];
/* Adresse du lien, pôle, besoin */
const besoins = [
 ['si-sans-plan', 1, 'Mettre de l’ordre dans nos outils informatiques'], ['cloud', 1, 'Passer au Cloud'],
 ['automatiser', 1, 'Automatiser des tâches répétitives'], ['outils-isoles', 1, 'Relier nos outils entre eux'],
 ['programme-retard', 2, 'Remettre sur les rails un projet en retard'], ['comites', 2, 'Rendre nos comités de pilotage plus utiles'],
 ['pmo', 2, 'Créer un bureau des projets (PMO)'], ['budgets-risques', 2, 'Mieux suivre le budget et les risques'],
 ['m365', 3, 'Mieux utiliser Microsoft 365'], ['methode', 3, 'Donner une méthode commune à nos chefs de projet'],
 ['dirigeants-ia', 3, 'Faire découvrir l’IA à nos dirigeants'], ['qualite', 3, 'Améliorer la qualité de notre travail']];
/* Adresse du lien, formation, pour qui, programme */
const formations = [
 ['formation-m365', 'Microsoft 365', 'Tous les collaborateurs', 'Teams, OneDrive, SharePoint, Planner et Loop : échanger, partager ses fichiers, suivre ses tâches et écrire à plusieurs.', '2 jours'],
 ['formation-power-bi', 'Power BI', 'Contrôleurs de gestion, comptables et managers', 'Réunir ses fichiers Excel, calculer ses indicateurs et construire un tableau de bord clair pour décider.', '2 jours'],
 ['formation-projet', 'Gestion de projet', 'Chefs de projet et responsables', 'Préparer un projet, faire un planning, suivre le budget, gérer les risques et animer une équipe.'],
 ['formation-agile', 'Méthodes Agiles', 'Équipes projet et équipes métiers', 'Travailler par étapes courtes, choisir les priorités et s’améliorer après chaque étape.'],
 ['formation-lean', 'Lean Six Sigma et qualité', 'Responsables qualité et opérations', 'Décrire un processus, mesurer, trouver les causes des défauts et les corriger durablement.'],
 ['formation-ia', 'Outils numériques et IA', 'Équipes et dirigeants', 'Comprendre l’intelligence artificielle, bien formuler ses demandes, vérifier les réponses et protéger ses données.'],
 ['formation-mesure', 'Formation sur mesure', 'Groupes de votre organisation', 'Le contenu, la durée et les exercices sont choisis avec vous.']];
const etapes = [
 ['Fédérer', 'Se mettre d’accord sur les objectifs', 'Nous écoutons la direction et les équipes, puis nous fixons ensemble les objectifs.', ['Entretiens et état des lieux', 'Objectifs et priorités', 'Plan d’action validé avec vous']],
 ['Accompagner', 'Avancer avec vos équipes', 'Nous travaillons à côté de vos équipes à chaque étape.', ['Réunions et comités préparés', 'Appui aux chefs de projet', 'Information des équipes concernées']],
 ['Livrer', 'Respecter les délais et le budget', 'Nous réalisons ce qui est prévu, en suivant les délais, le budget et les risques.', ['Suivi des travaux et des fournisseurs', 'Points réguliers avec vous', 'Tests et mise en service']],
 ['Transformer', 'Rendre vos équipes autonomes', 'Nous formons vos équipes pour qu’elles continuent sans nous.', ['Formation des utilisateurs', 'Documents et modèles remis', 'Appui aux référents internes']]];
/* Les trois groupes qui suivent un projet */
const instances = [
 ['Comité de direction', 'CODIR', 'Il fixe les objectifs, valide le budget et choisit les priorités.'],
 ['Comité de pilotage', 'COPIL', 'Il suit les délais, le budget et les risques.'],
 ['Bureau des projets', 'PMO', 'Il coordonne les équipes et prépare les réunions.']];
/* Page « Qui sommes-nous » */
const valeurs = [
  ['Écouter d’abord', 'Nous partons de votre besoin, pas d’une solution toute faite.'],
  ['Parler simplement', 'Vous comprenez ce que nous faisons, et pourquoi.'],
  ['Tenir nos engagements', 'Nous suivons les délais, le budget et les risques avec vous.'],
  ['Transmettre', 'À la fin, vos équipes savent continuer sans nous.'],
];
module.exports = { poles, besoins, formations, etapes, instances, valeurs };
