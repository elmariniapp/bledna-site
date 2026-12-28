// Désinscription et lecture en ligne de la newsletter. Aucun compte, aucun cookie.
// En essai sur ce PC seulement, une autre adresse peut être donnée.
const API = (location.hostname === 'localhost' && new URLSearchParams(location.search).get('api')) || 'https://pagcxmxgluxlxwnkdoud.supabase.co/functions/v1/api/v1/newsletter/';
// titre, question, bouton, confirmé, compte conservé, lien invalide, panne, réessayer, essai, chargement, lettre introuvable
const T = {
  fr: ['Désinscription de la newsletter', 'Ne plus envoyer la newsletter à {a} ?', 'Me désinscrire', 'C’est fait : {a} ne recevra plus la newsletter.', 'Votre compte Bledna reste inchangé.', 'Ce lien n’est pas valable. Utilisez celui du dernier e-mail reçu.', 'La page ne répond pas pour le moment.', 'Réessayer', 'Pour vous désinscrire, ouvrez le lien placé en bas de l’e-mail que vous avez reçu.', 'Chargement…', 'Cette lettre n’est pas disponible.'],
  en: ['Newsletter unsubscribe', 'Stop sending the newsletter to {a}?', 'Unsubscribe', 'Done: {a} will no longer receive the newsletter.', 'Your Bledna account is unchanged.', 'This link is not valid. Use the one in the latest email you received.', 'The page is not responding right now.', 'Try again', 'To unsubscribe, open the link at the bottom of the email you received.', 'Loading…', 'This letter is not available.'],
  nl: ['Uitschrijven van de nieuwsbrief', 'De nieuwsbrief niet meer naar {a} sturen?', 'Uitschrijven', 'Klaar: {a} ontvangt de nieuwsbrief niet meer.', 'Je Bledna-account blijft ongewijzigd.', 'Deze link is niet geldig. Gebruik die uit de laatste e-mail.', 'De pagina reageert nu niet.', 'Opnieuw proberen', 'Open de link onderaan de ontvangen e-mail om je uit te schrijven.', 'Laden…', 'Deze brief is niet beschikbaar.'],
  es: ['Baja del boletín', '¿Dejar de enviar el boletín a {a}?', 'Darme de baja', 'Hecho: {a} ya no recibirá el boletín.', 'Tu cuenta de Bledna no cambia.', 'Este enlace no es válido. Usa el del último correo recibido.', 'La página no responde por ahora.', 'Reintentar', 'Para darte de baja, abre el enlace al final del correo que recibiste.', 'Cargando…', 'Esta carta no está disponible.'],
  it: ['Disiscrizione dalla newsletter', 'Non inviare più la newsletter a {a}?', 'Annulla iscrizione', 'Fatto: {a} non riceverà più la newsletter.', 'Il tuo account Bledna resta invariato.', 'Questo link non è valido. Usa quello dell’ultima e-mail ricevuta.', 'La pagina non risponde al momento.', 'Riprova', 'Per disiscriverti, apri il link in fondo all’e-mail ricevuta.', 'Caricamento…', 'Questa lettera non è disponibile.'],
  de: ['Newsletter abbestellen', 'Den Newsletter nicht mehr an {a} senden?', 'Abmelden', 'Erledigt: {a} erhält den Newsletter nicht mehr.', 'Dein Bledna-Konto bleibt unverändert.', 'Dieser Link ist ungültig. Nutze den aus der letzten E-Mail.', 'Die Seite antwortet gerade nicht.', 'Erneut versuchen', 'Zum Abmelden öffne den Link am Ende der erhaltenen E-Mail.', 'Wird geladen…', 'Dieser Brief ist nicht verfügbar.'],
  ar: ['إلغاء الاشتراك في النشرة', 'هل تريد التوقف عن إرسال النشرة إلى {a}؟', 'إلغاء الاشتراك', 'تم: لن تصل النشرة بعد الآن إلى {a}.', 'يبقى حسابك في بلدنا كما هو.', 'هذا الرابط غير صالح. استعمل رابط آخر رسالة وصلتك.', 'الصفحة لا تستجيب حالياً.', 'أعد المحاولة', 'لإلغاء الاشتراك، افتح الرابط في أسفل الرسالة التي وصلتك.', 'جارٍ التحميل…', 'هذه الرسالة غير متاحة.'],
  pt: ['Cancelar a newsletter', 'Deixar de enviar a newsletter para {a}?', 'Cancelar subscrição', 'Feito: {a} não voltará a receber a newsletter.', 'A tua conta Bledna mantém-se.', 'Esta ligação não é válida. Usa a do último e-mail recebido.', 'A página não responde neste momento.', 'Tentar de novo', 'Para cancelar, abre a ligação no fim do e-mail recebido.', 'A carregar…', 'Esta carta não está disponível.'],
};
const q = new URLSearchParams(location.search);
let lang = (q.get('lang') || navigator.language || 'fr').slice(0, 2).toLowerCase();
const mots = () => T[lang] ?? T.fr;
const box = document.getElementById('nl');

function parler(l) {
  if (T[l]) lang = l;
  document.documentElement.lang = T[lang] ? lang : 'fr';
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
}
function montrer(...nodes) { box.replaceChildren(...nodes); }
const el = (tag, text, props = {}) => Object.assign(document.createElement(tag), { textContent: text, ...props });
const appel = async (chemin, method = 'GET') => {
  const r = await fetch(API + chemin, { method });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(r.status);
  return r.json();
};
const panne = (again) => montrer(el('p', mots()[6]), el('button', mots()[7], { className: 'btn', onclick: again }));

async function desinscription() {
  const t = q.get('t');
  parler(lang);
  const titre = () => { document.title = mots()[0] + ' · Bledna'; return el('h1', mots()[0]); };
  if (!t) return montrer(titre(), el('p', mots()[8]));
  montrer(el('p', mots()[9]));
  try {
    let a = await appel('abonne?t=' + encodeURIComponent(t));
    if (!a) return montrer(titre(), el('p', mots()[5]));
    parler(a.lang);
    const fini = () => montrer(titre(), el('p', mots()[3].replace('{a}', a.adresse), { className: 'ok' }), el('p', mots()[4]));
    if (!a.abonne) return fini();
    const bouton = el('button', mots()[2], { className: 'btn' });
    bouton.onclick = async () => {
      bouton.disabled = true;
      try { a = await appel('quitter?t=' + encodeURIComponent(t), 'POST'); a ? fini() : montrer(titre(), el('p', mots()[5])); } catch { panne(desinscription); }
    };
    montrer(titre(), el('p', mots()[1].replace('{a}', a.adresse)), bouton, el('p', mots()[4], { className: 'muted' }));
  } catch { panne(desinscription); }
}

async function lettre() {
  const l = q.get('l');
  parler(lang);
  montrer(el('p', mots()[9]));
  try {
    const d = l ? await appel('lettre?l=' + encodeURIComponent(l)) : null;
    if (!d) return montrer(el('p', mots()[10]));
    if (d.lang !== 'all') parler(d.lang);
    document.title = d.subject + ' · Bledna';
    // Sans script dans le cadre : la lettre s'affiche, elle n'exécute rien.
    const cadre = el('iframe', '', { title: d.subject, className: 'lettre' });
    cadre.setAttribute('sandbox', 'allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    cadre.srcdoc = d.html.replace('<head>', '<head><base target="_blank">');
    const taille = () => { cadre.style.height = cadre.contentDocument.documentElement.scrollHeight + 'px'; };
    cadre.onload = () => { taille(); new ResizeObserver(taille).observe(cadre.contentDocument.body); };
    montrer(cadre);
  } catch { panne(lettre); }
}

box.dataset.page === 'lettre' ? lettre() : desinscription();
