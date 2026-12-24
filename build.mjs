// Assemble les trois pages : node build.mjs
import fs from 'node:fs';
const MAIL = 'support@elmariniapp.com';
const page = (title, desc, body) => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<link rel="icon" href="assets/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="style.css"></head><body>
<header><div class="wrap"><img src="assets/logo.svg" alt=""><b>Bledna</b>
<nav><a class="opt" href="index.html#application">L'application</a><a class="opt" href="index.html#engagements">Engagements</a><a href="confidentialite.html">Confidentialité</a></nav></div></header>
${body}
<footer><div class="wrap"><b>Bledna · EL MARINI APP</b><a href="confidentialite.html">Confidentialité</a><a href="suppression.html">Supprimer mon compte</a><a href="mailto:${MAIL}">${MAIL}</a></div></footer>
<script src="app.js"></script></body></html>`;

// Emblème : globe, étoile qui se dessine, membres en orbite.
// Le tracé part du milieu d'un côté : partir d'une pointe la laisserait entaillée.
const star = 'M288.5 237.5L327 356L125 210L375 210L173 356L250 119Z';
const member = (x, y) => `<g transform="translate(${x} ${y})"><g class="back"><circle r="25" fill="#fff7ea"/><circle cy="-7" r="7" fill="#b3121e"/><path d="M-13 14c0-9 6-13 13-13s13 4 13 13z" fill="#b3121e"/></g></g>`;
const emblem = `<svg viewBox="0 0 500 500" aria-label="Emblème Bledna : une étoile verte au cœur d'un globe entouré de ses membres" role="img">
<g fill="none" stroke="#fff7ea" stroke-width="2" opacity=".75">
<circle class="draw" pathLength="1" cx="250" cy="250" r="162"/><ellipse class="draw" pathLength="1" style="--d:.2s" cx="250" cy="250" rx="82" ry="162"/><ellipse class="draw" pathLength="1" style="--d:.4s" cx="250" cy="250" rx="162" ry="63"/></g>
<circle class="draw" pathLength="1" style="--d:.3s" cx="250" cy="250" r="178" fill="none" stroke="#e9b949" stroke-width="5"/>
<path class="draw" pathLength="1" style="--d:.8s" d="${star}" fill="none" stroke="#e9b949" stroke-width="28"/>
<path class="draw" pathLength="1" style="--d:1s" d="${star}" fill="none" stroke="#006b3f" stroke-width="20"/>
<circle cx="250" cy="250" r="226" fill="none" stroke="#e9b94955" stroke-width="1.5" stroke-dasharray="3 9"/>
<g class="turn">${member(250, 24)}${member(465, 180)}${member(383, 433)}${member(117, 433)}${member(35, 180)}</g></svg>`;

// Zellige : étoile à huit branches répétée en couronnes.
const zel = `<svg class="zel" viewBox="-500 -500 1000 1000" aria-hidden="true" fill="none" stroke="#e9b949" stroke-width="1.4">${[120, 230, 340, 450].map((r, k) => Array.from({ length: 8 + k * 4 }, (_, i) => `<g transform="rotate(${i * 360 / (8 + k * 4)}) translate(0 ${-r})"><rect x="-34" y="-34" width="68" height="68"/><rect x="-34" y="-34" width="68" height="68" transform="rotate(45)"/></g>`).join('') + `<circle r="${r}"/>`).join('')}</svg>`;

const icon = d => `<div class="ico"><svg viewBox="0 0 24 24">${d}</svg></div>`;
const card = (cls, d, title, text, delay) => `<article class="card rv ${cls}" style="--d:${delay}s">${icon(d)}<h3>${title}</h3><p>${text}</p></article>`;
const cities = ['Agadir', 'Paris', 'Casablanca', 'Bruxelles', 'Rabat', 'Amsterdam', 'Marrakech', 'Madrid', 'Tanger', 'Milan', 'Fès', 'Montréal'].map(c => `<span>${c}</span>`).join('');

fs.writeFileSync('index.html', page('Bledna — notre bled, où que tu vives', "La communauté des Marocains du monde : entraide, démarches, directs, professionnels vérifiés et vie de famille.", `
<main>
<div class="hero">${zel}<canvas aria-hidden="true"></canvas><div class="wrap">
<div><span class="pill"><i></i>Bientôt sur Android</span>
<h1><span><em style="--d:.05s">Notre bled,</em></span><span><em style="--d:.18s">où que</em></span><span><em class="g" style="--d:.31s">tu vives.</em></span></h1>
<p class="lead">Bledna rassemble les Marocains du monde : on s'entraide, on suit ses démarches, on garde le lien avec sa ville et sa famille.</p>
<div class="cta"><a class="btn gold" href="#application">Découvrir l'application</a><a class="btn line" href="#engagements">Nos engagements</a></div>
<p class="ar" lang="ar" dir="rtl">بلادنا فين ما كنتي</p></div>
<div class="orbit">${emblem}
<div class="chip" style="left:-4%;top:-7%;--d:0s">Échanges<small>Questions et réponses publiques</small></div>
<div class="chip" style="right:-2%;top:47%;--d:-2s">En direct<small>Lives de la communauté</small></div>
<div class="chip" style="left:4%;bottom:9%;--d:-4s">Ta ville<small>Météo et taux du jour</small></div></div>
</div></div>
<div class="band" aria-hidden="true"><div>${cities}${cities}</div></div>

<section id="application"><div class="wrap">
<p class="kicker rv">L'application</p><h2 class="rv">Tout ce qui te relie au pays, au même endroit.</h2>
<p class="sub rv">Pensée pour celles et ceux qui vivent loin, et pour leurs proches.</p>
<div class="grid">
${card('wide dark', '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>', 'Échanges', "Pose ta question, partage ton expérience, réponds par écrit ou en vocal. Tout est public et modéré : pas de messagerie privée, pour éviter les arnaques.", 0)}
${card('wide', '<circle cx="12" cy="12" r="3"/><path d="M6.3 6.3a8 8 0 0 0 0 11.4M17.7 6.3a8 8 0 0 1 0 11.4"/>', 'Lives', "Des directs vidéo animés par des membres autorisés, avec commentaires, réactions, un invité et la modération. Rien n'est enregistré.", .1)}
${card('', '<path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>', 'Professionnels', 'Un annuaire de professionnels, contrôlés avant de recevoir leur badge.', 0)}
${card('green', '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.4"/><path d="M3 19c0-3 2-5 5-5s5 2 5 5M14 18c0-2 1-4 3-4s4 1 4 4"/>', 'Ma famille', 'Un espace privé sur invitation pour les échéances et les tâches des proches.', .1)}
${card('', '<path d="M4 12a8 8 0 1 0 16 0 8 8 0 0 0-16 0"/><path d="M4 12h16M12 4c3 3 3 13 0 16-3-3-3-13 0-16"/>', 'Au quotidien', 'Météo de grandes villes marocaines, taux de change, TV et radios officielles.', .2)}
</div></div></section>

<section class="promise" id="engagements"><div class="wrap">
<p class="kicker rv">Nos engagements</p><h2 class="rv">Une communauté où l'on se sent chez soi.</h2>
<ol>
${[['Gratuite pour les membres', "L'application est gratuite. La visibilité payante concerne uniquement les professionnels, et le sponsorisé est toujours étiqueté."],
['Aucune vente de données', 'Tes informations servent à faire fonctionner Bledna, pas à être revendues.'],
['Protégée des arnaques', "Coordonnées, liens de paiement et demandes d'argent sont bloqués dans les échanges publics."],
['Tu restes libre', 'La newsletter est décochée par défaut, et tu peux demander la suppression de ton compte depuis l’application.']]
    .map(([t, p], i) => `<li class="rv" style="--d:${i * .06}s"><b>0${i + 1}</b><h3>${t}</h3><p>${p}</p></li>`).join('')}
</ol></div></section>

<section class="end"><div class="wrap"><img class="rv" src="assets/logo.svg" alt="Logo Bledna"><h2 class="rv">Marhaba bik.</h2>
<p class="sub rv">Une question, une idée, un partenariat ? Écris-nous.</p><a class="btn rv" href="mailto:${MAIL}">${MAIL}</a></div></section>
</main>`));

const doc = (file, title, intro, body) => fs.writeFileSync(file, page(`${title} — Bledna`, intro, `<main><div class="doc-head"><div class="wrap"><span class="pill"><i></i>Bledna</span><h1>${title}</h1><p class="lead">${intro}</p></div></div><article class="doc">${body}</article></main>`));

doc('confidentialite.html', 'Confidentialité', 'Ce que Bledna collecte, pourquoi, et comment garder la main.', `
<p class="note">Dernière mise à jour : 24 décembre 2026. Responsable du traitement : EL MARINI APP. Contact : <a href="mailto:${MAIL}">${MAIL}</a>.</p>
<h2>Les données collectées</h2><ul>
<li><b>Compte :</b> adresse e-mail, nom ou pseudo, photo de profil, ville d'origine et de résidence.</li>
<li><b>Contenus :</b> messages, photos, messages vocaux, commentaires de live, signalements.</li>
<li><b>Données techniques :</b> identifiant d'appareil pour les notifications, journaux de sécurité.</li>
<li><b>Professionnels :</b> informations d'activité affichées sur leur fiche.</li></ul>
<h2>Connexion avec Google ou Facebook</h2><p>Nous recevons seulement ce qui est nécessaire au compte : identifiant, nom, adresse e-mail et, le cas échéant, photo de profil. Nous ne recevons jamais ton mot de passe et ne publions rien en ton nom. Les données reçues de Google ne servent qu'à créer et sécuriser ton compte ; elles ne sont ni vendues, ni utilisées pour de la publicité.</p>
<h2>Pourquoi</h2><p>Faire fonctionner le compte et les échanges, modérer et lutter contre les arnaques, envoyer les notifications choisies et respecter nos obligations légales. La newsletter n'est envoyée qu'avec ton accord, décoché par défaut, et chaque envoi permet de se désinscrire.</p>
<h2>Les services qui nous aident</h2><ul>
<li><b>Supabase</b> : base de données et authentification, hébergées à Paris.</li>
<li><b>Brevo</b> : envoi des e-mails.</li>
<li><b>LiveKit</b> : transport de la vidéo et du son des lives, sans enregistrement ; traitement possible hors de l'Union européenne.</li>
<li><b>Google Firebase</b> : envoi des notifications.</li>
<li><b>MyMemory</b> : traduction d'un message, seulement quand tu touches « Traduire » ; le texte de ce message lui est alors envoyé.</li>
<li><b>MET Norway</b> et <b>Frankfurter</b> : météo et taux de change ; ils ne reçoivent aucune donnée te concernant.</li></ul>
<p>Aucune vente de données personnelles.</p>
<h2>Durées</h2><p>Les données sont gardées tant que le compte est actif. Après une demande de suppression, le compte est supprimé au bout de 7 jours, sauf obligation légale de conservation.</p>
<h2>Tes droits</h2><p>Accès, rectification, effacement, portabilité, opposition et limitation : écris à <a href="mailto:${MAIL}">${MAIL}</a>. Réponse sous un mois. Tu peux aussi saisir l'autorité de protection des données de ton pays (CNIL en France, CNDP au Maroc).</p>
<h2>Enfants</h2><p>Le compte est réservé aux personnes ayant l'âge requis par la loi de leur pays de résidence.</p>`);

doc('suppression.html', 'Supprimer mon compte', 'Depuis l’application ou par e-mail, à tout moment.', `
<h2>Depuis l'application</h2><ol><li>Ouvre Bledna et connecte-toi.</li><li>Va dans <b>Profil</b>.</li><li>Touche <b>Supprimer mon compte et mes données</b>, puis confirme.</li></ol>
<p>La suppression est programmée 7 jours plus tard. Tu peux l'annuler pendant ce délai depuis ton profil.</p>
<h2>Sans l'application</h2><p>Écris à <a href="mailto:${MAIL}?subject=Suppression%20de%20mon%20compte">${MAIL}</a> depuis l'adresse de ton compte, avec pour objet « Suppression de mon compte ». Cela vaut aussi si tu t'es inscrit avec Google ou Facebook.</p>
<h2>Ce qui est effacé</h2><p>Ton profil, tes identifiants et tes fichiers. Tes messages publics sont supprimés ou rendus anonymes : les réponses utiles à la communauté peuvent rester, sans ton nom.</p>`);
console.log('3 pages');
