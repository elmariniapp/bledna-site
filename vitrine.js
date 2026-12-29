/* Bledna — vitrine Muse et huit langues ; textes juridiques intégrés depuis les sources existantes. */
(function () {
  "use strict";
  var LANGS = ["fr", "en", "nl", "es", "it", "de", "ar", "pt"];
  var STORE_KEY = "bledna-lang";

  /* Chaque clé : [français, anglais, néerlandais, espagnol, italien,
     allemand, arabe, portugais] */
  var I18N = {
  "skipLink": ["Aller au contenu","Skip to content","Naar de inhoud","Ir al contenido","Vai al contenuto","Zum Inhalt springen","انتقل إلى المحتوى","Ir para o conteúdo"],
  "aboutLabel": ["À propos","About","Over ons","Quiénes somos","Chi siamo","Über uns","من نحن","Quem somos"],
  "aboutTitle": ["Qui est Bledna ?","What is Bledna?","Wat is Bledna?","¿Qué es Bledna?","Che cos’è Bledna?","Was ist Bledna?","ما هي Bledna؟","O que é a Bledna?"],
  "aboutBody": ["Bledna est une application indépendante éditée par EL MARINI APP, pensée pour les Marocains vivant à l’étranger. Elle réunit les services essentiels, un annuaire de professionnels vérifiés et des espaces d’échange, pour garder le lien avec le Maroc. Elle est gratuite pour les membres, et tes données personnelles ne sont pas vendues.","Bledna is an independent app published by EL MARINI APP, designed for Moroccans living abroad. It brings together essential services, a directory of verified professionals and places to talk, so you stay connected with Morocco. It is free for members, and your personal data is not sold.","Bledna is een onafhankelijke app van EL MARINI APP, bedoeld voor Marokkanen in het buitenland. Ze bundelt essentiële diensten, een gids van geverifieerde professionals en plekken om te praten, zodat je verbonden blijft met Marokko. Ze is gratis voor leden en je persoonsgegevens worden niet verkocht.","Bledna es una aplicación independiente editada por EL MARINI APP, pensada para los marroquíes que viven en el extranjero. Reúne los servicios esenciales, un directorio de profesionales verificados y espacios para conversar, para mantener el vínculo con Marruecos. Es gratuita para los miembros y tus datos personales no se venden.","Bledna è un’app indipendente pubblicata da EL MARINI APP, pensata per i marocchini che vivono all’estero. Riunisce i servizi essenziali, un elenco di professionisti verificati e spazi di confronto, per restare legati al Marocco. È gratuita per i membri e i tuoi dati personali non vengono venduti.","Bledna ist eine unabhängige App von EL MARINI APP für Marokkaner im Ausland. Sie vereint wichtige Services, ein Verzeichnis geprüfter Profis und Orte zum Austausch, damit du mit Marokko verbunden bleibst. Für Mitglieder ist sie kostenlos, und deine persönlichen Daten werden nicht verkauft.","Bledna تطبيق مستقل تنشره EL MARINI APP، موجّه للمغاربة المقيمين بالخارج. يجمع الخدمات الأساسية ودليلاً للمهنيين الموثّقين وفضاءات للنقاش، لتبقى مرتبطاً بالمغرب. وهو مجاني للأعضاء، ولا تُباع معطياتك الشخصية.","A Bledna é uma aplicação independente publicada pela EL MARINI APP, pensada para os marroquinos que vivem no estrangeiro. Reúne os serviços essenciais, um diretório de profissionais verificados e espaços de conversa, para manter a ligação a Marrocos. É gratuita para os membros e os teus dados pessoais não são vendidos."],
  "metaTitle": [
    "Bledna — Le Maroc, où que tu vives",
    "Bledna — Morocco, wherever you live",
    "Bledna — Marokko, waar je ook woont",
    "Bledna — Marruecos, vivas donde vivas",
    "Bledna — Il Marocco, ovunque tu viva",
    "Bledna — Marokko, wo immer du lebst",
    "Bledna — المغرب، أينما كنت تعيش",
    "Bledna — Marrocos, onde quer que vivas"
  ],
  "metaDesc": [
    "Bledna — l'application gratuite des Marocains vivant à l'étranger : services essentiels, professionnels vérifiés, communauté, lives et Atlas, ton guide.",
    "Bledna — the free app for Moroccans living abroad: essential services, verified professionals, community, live streams and Atlas, your guide.",
    "Bledna — de gratis app voor Marokkanen in het buitenland: essentiële diensten, geverifieerde professionals, community, lives en Atlas, je gids.",
    "Bledna — la aplicación gratuita de los marroquíes que viven en el extranjero: servicios esenciales, profesionales verificados, comunidad, directos y Atlas, tu guía.",
    "Bledna — l'app gratuita dei marocchini che vivono all'estero: servizi essenziali, professionisti verificati, community, live e Atlas, la tua guida.",
    "Bledna — die kostenlose App für Marokkaner im Ausland: wichtige Services, geprüfte Profis, Community, Lives und Atlas, dein Guide.",
    "Bledna — التطبيق المجاني للمغاربة المقيمين بالخارج: خدمات أساسية، مهنيون موثّقون، مجتمع، بث مباشر، وأطلس، دليلك.",
    "Bledna — a aplicação gratuita dos marroquinos que vivem no estrangeiro: serviços essenciais, profissionais verificados, comunidade, diretos e Atlas, o teu guia."
  ],
  "brandAria": [
    "Bledna — haut de page",
    "Bledna — back to top",
    "Bledna — naar boven",
    "Bledna — volver arriba",
    "Bledna — torna su",
    "Bledna — nach oben",
    "Bledna — العودة إلى الأعلى",
    "Bledna — voltar ao topo"
  ],
  "mainNavAria": [
    "Navigation principale",
    "Main navigation",
    "Hoofdnavigatie",
    "Navegación principal",
    "Navigazione principale",
    "Hauptnavigation",
    "التنقل الرئيسي",
    "Navegação principal"
  ],
  "menuAria": [
    "Menu",
    "Menu",
    "Menu",
    "Menú",
    "Menu",
    "Menü",
    "القائمة",
    "Menu"
  ],
  "openMenu": [
    "Ouvrir le menu",
    "Open the menu",
    "Menu openen",
    "Abrir el menú",
    "Apri il menu",
    "Menü öffnen",
    "فتح القائمة",
    "Abrir o menu"
  ],
  "closeMenu": [
    "Fermer le menu",
    "Close the menu",
    "Menu sluiten",
    "Cerrar el menú",
    "Chiudi il menu",
    "Menü schließen",
    "إغلاق القائمة",
    "Fechar o menu"
  ],
  "languageLabel": [
    "Langue",
    "Language",
    "Taal",
    "Idioma",
    "Lingua",
    "Sprache",
    "اللغة",
    "Idioma"
  ],
  "chooseLanguage": [
    "Choisir la langue",
    "Choose your language",
    "Kies je taal",
    "Elige tu idioma",
    "Scegli la tua lingua",
    "Sprache wählen",
    "اختر لغتك",
    "Escolhe o teu idioma"
  ],
  "navServices": [
    "Services",
    "Services",
    "Diensten",
    "Servicios",
    "Servizi",
    "Services",
    "الخدمات",
    "Serviços"
  ],
  "navPros": [
    "Pros vérifiés",
    "Verified pros",
    "Geverifieerde professionals",
    "Profesionales verificados",
    "Professionisti verificati",
    "Geprüfte Profis",
    "مهنيون موثّقون",
    "Profissionais verificados"
  ],
  "navLive": [
    "Échanges live",
    "Live exchanges",
    "Live-uitwisselingen",
    "Intercambios en directo",
    "Scambi live",
    "Live-Austausch",
    "نقاشات مباشرة",
    "Conversas ao vivo"
  ],
  "navAtlas": [
    "Atlas",
    "Atlas",
    "Atlas",
    "Atlas",
    "Atlas",
    "Atlas",
    "أطلس",
    "Atlas"
  ],
  "navHeritage": [
    "Patrimoine",
    "Heritage",
    "Erfgoed",
    "Patrimonio",
    "Patrimonio",
    "Kulturerbe",
    "التراث",
    "Património"
  ],
  "navPrivacy": [
    "Confidentialité",
    "Privacy",
    "Privacy",
    "Privacidad",
    "Privacy",
    "Datenschutz",
    "الخصوصية",
    "Privacidade"
  ],
  "joinCircle": [
    "Rejoindre le cercle",
    "Join the circle",
    "Word lid van de kring",
    "Unirse al círculo",
    "Unisciti al cerchio",
    "Dem Kreis beitreten",
    "انضم إلى الدائرة",
    "Juntar-se ao círculo"
  ],
  "joinCircleHtml": [
    "Rejoindre le cercle <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Join the circle <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Word lid van de kring <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Unirse al círculo <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Unisciti al cerchio <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Dem Kreis beitreten <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "انضم إلى الدائرة <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Juntar-se ao círculo <span class=\"arr\" aria-hidden=\"true\">↓</span>"
  ],
  "flagAlt": [
    "Drapeau du Maroc",
    "Flag of Morocco",
    "Vlag van Marokko",
    "Bandera de Marruecos",
    "Bandiera del Marocco",
    "Flagge Marokkos",
    "علم المغرب",
    "Bandeira de Marrocos"
  ],
  "welcomeHtml": [
    "Assalam Aleykoum <span class=\"dot\">●</span> Bienvenue chez toi",
    "Assalam Aleykoum <span class=\"dot\">●</span> Welcome home",
    "Assalam Aleykoum <span class=\"dot\">●</span> Welkom thuis",
    "Assalam Aleykoum <span class=\"dot\">●</span> Bienvenido a casa",
    "Assalam Aleykoum <span class=\"dot\">●</span> Benvenuto a casa",
    "Assalam Aleykoum <span class=\"dot\">●</span> Willkommen zu Hause",
    "السلام عليكم <span class=\"dot\">●</span> مرحباً بك في دارك",
    "Assalam Aleykoum <span class=\"dot\">●</span> Bem-vindo a casa"
  ],
  "appLine": [
    "L'application des Marocains vivant à l'étranger",
    "The app for Moroccans living abroad",
    "De app voor Marokkanen in het buitenland",
    "La aplicación de los marroquíes que viven en el extranjero",
    "L'app dei marocchini che vivono all'estero",
    "Die App für Marokkaner im Ausland",
    "تطبيق المغاربة المقيمين بالخارج",
    "A aplicação dos marroquinos que vivem no estrangeiro"
  ],
  "heroTagHtml": [
    "Le Maroc, <em>où que</em><br>tu <span class=\"g\">vives.</span>",
    "Morocco, <em>wherever</em><br>you <span class=\"g\">live.</span>",
    "Marokko, <em>waar je</em><br>ook <span class=\"g\">woont.</span>",
    "Marruecos, <em>vivas</em><br>donde <span class=\"g\">vivas.</span>",
    "Il Marocco, <em>ovunque</em><br>tu <span class=\"g\">viva.</span>",
    "Marokko, <em>wo immer</em><br>du <span class=\"g\">lebst.</span>",
    "المغرب، <em>أينما كنت</em><br><span class=\"g\">تعيش.</span>",
    "Marrocos, <em>onde quer</em><br>que <span class=\"g\">vivas.</span>"
  ],
  "heroSide": [
    "Services essentiels, professionnels vérifiés, communauté et lives : tout ce qui relie les Marocains de l'étranger à leur bled, dans une seule application gratuite.",
    "Essential services, verified professionals, community and live streams: everything that connects Moroccans abroad to their bled, in one free app.",
    "Essentiële diensten, geverifieerde professionals, community en lives: alles wat Marokkanen in het buitenland met hun bled verbindt, in één gratis app.",
    "Servicios esenciales, profesionales verificados, comunidad y directos: todo lo que une a los marroquíes en el extranjero con su bled, en una sola aplicación gratuita.",
    "Servizi essenziali, professionisti verificati, community e live: tutto ciò che lega i marocchini all'estero al loro bled, in un'unica app gratuita.",
    "Wichtige Services, geprüfte Profis, Community und Lives: alles, was Marokkaner im Ausland mit ihrem Bled verbindet, in einer kostenlosen App.",
    "خدمات أساسية، مهنيون موثّقون، مجتمع وبث مباشر: كل ما يربط المغاربة بالخارج ببلادهم، في تطبيق واحد مجاني.",
    "Serviços essenciais, profissionais verificados, comunidade e diretos: tudo o que liga os marroquinos no estrangeiro ao seu bled, numa só aplicação gratuita."
  ],
  "discoverHtml": [
    "Découvrir Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Discover Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Ontdek Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Descubrir Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Scopri Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Bledna entdecken <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "اكتشف Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>",
    "Descobrir a Bledna <span class=\"arr\" aria-hidden=\"true\">↓</span>"
  ],
  "heroCaption": [
    "Le retour au bled, en famille",
    "Back to the bled, with family",
    "Terug naar de bled, met familie",
    "La vuelta al bled, en familia",
    "Il ritorno al bled, in famiglia",
    "Zurück ins Bled, mit der Familie",
    "العودة إلى البلاد، مع العائلة",
    "O regresso ao bled, em família"
  ],
  "heroAlt": [
    "Famille marocaine vivant à l'étranger arrivant au Maroc avec ses valises, devant une porte bleue et verte, ville blanche en arrière-plan",
    "Moroccan family living abroad arriving in Morocco with their suitcases, in front of a blue and green door, white town in the background",
    "Marokkaanse familie uit het buitenland die met koffers in Marokko aankomt, voor een blauwe en groene deur, witte stad op de achtergrond",
    "Familia marroquí que vive en el extranjero llegando a Marruecos con sus maletas, ante una puerta azul y verde, ciudad blanca al fondo",
    "Famiglia marocchina che vive all'estero e arriva in Marocco con le valigie, davanti a una porta blu e verde, città bianca sullo sfondo",
    "Marokkanische Familie aus dem Ausland bei der Ankunft in Marokko mit Koffern, vor einer blauen und grünen Tür, weiße Stadt im Hintergrund",
    "عائلة مغربية مقيمة بالخارج تصل إلى المغرب بحقائبها، أمام باب أزرق وأخضر، ومدينة بيضاء في الخلفية",
    "Família marroquina que vive no estrangeiro a chegar a Marrocos com as malas, diante de uma porta azul e verde, cidade branca ao fundo"
  ],
  "servicesLabel": [
    "Les services essentiels",
    "Essential services",
    "De essentiële diensten",
    "Los servicios esenciales",
    "I servizi essenziali",
    "Die wichtigen Services",
    "الخدمات الأساسية",
    "Os serviços essenciais"
  ],
  "servicesTitleHtml": [
    "Tout le bled,<br><em>huit portes</em> d'entrée.",
    "All of the bled,<br><em>eight ways</em> in.",
    "De hele bled,<br><em>acht deuren</em> om binnen te komen.",
    "Todo el bled,<br><em>ocho puertas</em> de entrada.",
    "Tutto il bled,<br><em>otto porte</em> d'ingresso.",
    "Das ganze Bled,<br><em>acht Türen</em> hinein.",
    "البلاد كلها،<br><em>ثمانية أبواب</em> للدخول.",
    "Todo o bled,<br><em>oito portas</em> de entrada."
  ],
  "servicesIntro": [
    "Huit services pensés pour la vie réelle des Marocains de l'étranger : préparer, gérer, revenir, s'installer — avec des guides clairs et des professionnels vérifiés.",
    "Eight services built for the real life of Moroccans abroad: preparing, managing, coming back, settling — with clear guides and verified professionals.",
    "Acht diensten voor het echte leven van Marokkanen in het buitenland: voorbereiden, beheren, terugkeren, je vestigen — met duidelijke gidsen en geverifieerde professionals.",
    "Ocho servicios pensados para la vida real de los marroquíes en el extranjero: preparar, gestionar, volver, instalarse, con guías claras y profesionales verificados.",
    "Otto servizi pensati per la vita reale dei marocchini all'estero: preparare, gestire, tornare, stabilirsi — con guide chiare e professionisti verificati.",
    "Acht Services für das echte Leben von Marokkanern im Ausland: vorbereiten, verwalten, zurückkehren, sich niederlassen — mit klaren Guides und geprüften Profis.",
    "ثماني خدمات مصممة للحياة الحقيقية للمغاربة بالخارج: التحضير، التدبير، العودة، الاستقرار — مع أدلة واضحة ومهنيين موثّقين.",
    "Oito serviços pensados para a vida real dos marroquinos no estrangeiro: preparar, gerir, regressar, instalar-se — com guias claros e profissionais verificados."
  ],
  "svc1Title": [
    "Démarches",
    "Paperwork",
    "Administratie",
    "Trámites",
    "Pratiche",
    "Behörden & Papiere",
    "الإجراءات",
    "Trâmites"
  ],
  "svc1Desc": [
    "Papiers et administrations, guidés pas à pas, sans te perdre dans les formulaires.",
    "Paperwork and administrations, guided step by step, without getting lost in forms.",
    "Papieren en administratie, stap voor stap begeleid, zonder te verdwalen in formulieren.",
    "Papeles y administraciones, guiados paso a paso, sin perderte en los formularios.",
    "Documenti e amministrazioni, guidati passo dopo passo, senza perderti nei moduli.",
    "Papiere und Behörden, Schritt für Schritt begleitet, ohne dich in Formularen zu verlieren.",
    "الوثائق والإدارات، خطوة بخطوة، دون أن تضيع في الاستمارات.",
    "Papéis e administrações, guiados passo a passo, sem te perderes nos formulários."
  ],
  "svc2Title": [
    "Immobilier",
    "Real estate",
    "Vastgoed",
    "Inmobiliaria",
    "Immobiliare",
    "Immobilien",
    "العقار",
    "Imobiliário"
  ],
  "svc2Desc": [
    "Acheter, louer ou gérer ton bien au Maroc, avec des professionnels vérifiés.",
    "Buy, rent or manage your property in Morocco, with verified professionals.",
    "Koop, huur of beheer je woning in Marokko, met geverifieerde professionals.",
    "Comprar, alquilar o gestionar tu vivienda en Marruecos, con profesionales verificados.",
    "Comprare, affittare o gestire la tua casa in Marocco, con professionisti verificati.",
    "Kaufen, mieten oder deine Immobilie in Marokko verwalten, mit geprüften Profis.",
    "شراء أو كراء أو تدبير عقارك في المغرب، مع مهنيين موثّقين.",
    "Comprar, arrendar ou gerir a tua casa em Marrocos, com profissionais verificados."
  ],
  "svc3Title": [
    "Argent",
    "Money",
    "Geld",
    "Dinero",
    "Denaro",
    "Geld",
    "المال",
    "Dinheiro"
  ],
  "svc3Desc": [
    "Taux de change et repères clairs pour ton argent entre deux pays.",
    "Exchange rates and clear reference points for your money between two countries.",
    "Wisselkoersen en duidelijke ijkpunten voor je geld tussen twee landen.",
    "Tipos de cambio y referencias claras para tu dinero entre dos países.",
    "Tassi di cambio e riferimenti chiari per i tuoi soldi tra due paesi.",
    "Wechselkurse und klare Anhaltspunkte für dein Geld zwischen zwei Ländern.",
    "أسعار الصرف ومعالم واضحة لأموالك بين بلدين.",
    "Taxas de câmbio e referências claras para o teu dinheiro entre dois países."
  ],
  "svc4Title": [
    "Voyage",
    "Travel",
    "Reizen",
    "Viaje",
    "Viaggio",
    "Reise",
    "السفر",
    "Viagem"
  ],
  "svc4Desc": [
    "Préparer ton retour : météo des villes que tu choisis et services sur place.",
    "Prepare your return: weather for the cities you choose and services on the ground.",
    "Bereid je terugkeer voor: weer van de steden die je kiest en diensten ter plaatse.",
    "Prepara tu vuelta: el tiempo de las ciudades que eliges y servicios sobre el terreno.",
    "Prepara il tuo ritorno: meteo delle città che scegli e servizi sul posto.",
    "Bereite deine Rückkehr vor: Wetter der Städte deiner Wahl und Services vor Ort.",
    "حضّر عودتك: طقس المدن التي تختارها وخدمات على عين المكان.",
    "Prepara o teu regresso: meteorologia das cidades que escolhes e serviços no local."
  ],
  "svc5Title": [
    "Santé",
    "Health",
    "Gezondheid",
    "Salud",
    "Salute",
    "Gesundheit",
    "الصحة",
    "Saúde"
  ],
  "svc5Desc": [
    "Trouver des professionnels de santé vérifiés, pour toi et pour tes proches.",
    "Find verified healthcare professionals, for you and your loved ones.",
    "Vind geverifieerde zorgprofessionals, voor jou en je naasten.",
    "Encuentra profesionales de salud verificados, para ti y para los tuyos.",
    "Trova professionisti sanitari verificati, per te e per i tuoi cari.",
    "Finde geprüfte Gesundheitsprofis, für dich und deine Angehörigen.",
    "اعثر على مهنيي صحة موثّقين، لك ولأقاربك.",
    "Encontra profissionais de saúde verificados, para ti e para os teus."
  ],
  "svc6Title": [
    "Famille",
    "Family",
    "Familie",
    "Familia",
    "Famiglia",
    "Familie",
    "العائلة",
    "Família"
  ],
  "svc6Desc": [
    "Un espace famille chiffré et des rappels pour ne rien oublier, des deux côtés.",
    "An encrypted family space and reminders so nothing is forgotten, on both sides.",
    "Een versleutelde familieruimte en herinneringen om niets te vergeten, aan beide kanten.",
    "Un espacio familiar cifrado y recordatorios para no olvidar nada, en ambos lados.",
    "Uno spazio famiglia cifrato e promemoria per non dimenticare nulla, da entrambe le parti.",
    "Ein verschlüsselter Familienbereich und Erinnerungen, damit nichts vergessen wird, auf beiden Seiten.",
    "فضاء عائلي مشفّر وتذكيرات حتى لا تنسى شيئاً، من الجانبين.",
    "Um espaço familiar encriptado e lembretes para não esquecer nada, dos dois lados."
  ],
  "svc7Title": [
    "Patrimoine",
    "Assets",
    "Bezittingen",
    "Bienes",
    "Patrimonio",
    "Vermögen",
    "الممتلكات",
    "Bens"
  ],
  "svc7Desc": [
    "Suivre tes biens et tes projets au Maroc, en toute clarté.",
    "Keep track of your property and projects in Morocco, with total clarity.",
    "Volg je bezittingen en projecten in Marokko, in alle duidelijkheid.",
    "Sigue tus bienes y tus proyectos en Marruecos, con total claridad.",
    "Segui i tuoi beni e i tuoi progetti in Marocco, in tutta chiarezza.",
    "Behalte deine Besitztümer und Projekte in Marokko im Blick, in aller Klarheit.",
    "تابع ممتلكاتك ومشاريعك في المغرب، بكل وضوح.",
    "Acompanha os teus bens e projetos em Marrocos, com total clareza."
  ],
  "svc8Title": [
    "S'installer",
    "Settling in",
    "Je vestigen",
    "Instalarse",
    "Stabilirsi",
    "Sich niederlassen",
    "الاستقرار",
    "Instalar-se"
  ],
  "svc8Desc": [
    "Revenir vivre au Maroc : les étapes essentielles, dans le bon ordre.",
    "Moving back to live in Morocco: the essential steps, in the right order.",
    "Terugkeren om in Marokko te wonen: de essentiële stappen, in de juiste volgorde.",
    "Volver a vivir a Marruecos: los pasos esenciales, en el orden correcto.",
    "Tornare a vivere in Marocco: i passi essenziali, nell'ordine giusto.",
    "Zurückkehren und in Marokko leben: die wichtigsten Schritte, in der richtigen Reihenfolge.",
    "العودة للعيش في المغرب: الخطوات الأساسية، بالترتيب الصحيح.",
    "Voltar a viver em Marrocos: os passos essenciais, pela ordem certa."
  ],
  "prosLabel": [
    "Annuaire vérifié",
    "Verified directory",
    "Geverifieerde gids",
    "Directorio verificado",
    "Elenco verificato",
    "Geprüftes Verzeichnis",
    "الدليل الموثّق",
    "Diretório verificado"
  ],
  "prosTitleHtml": [
    "Vérifiés.<br><span class=\"g\">Vraiment.</span>",
    "Verified.<br><span class=\"g\">Really.</span>",
    "Geverifieerd.<br><span class=\"g\">Echt.</span>",
    "Verificados.<br><span class=\"g\">De verdad.</span>",
    "Verificati.<br><span class=\"g\">Davvero.</span>",
    "Geprüft.<br><span class=\"g\">Wirklich.</span>",
    "موثّقون.<br><span class=\"g\">حقاً.</span>",
    "Verificados.<br><span class=\"g\">A sério.</span>"
  ],
  "prosIntro": [
    "Trouver un professionnel de confiance depuis l'étranger, c'est le cœur de Bledna. Chaque fiche est contrôlée avant d'apparaître.",
    "Finding a trusted professional from abroad is the heart of Bledna. Every listing is checked before it appears.",
    "Een betrouwbare professional vinden vanuit het buitenland: dat is het hart van Bledna. Elk profiel wordt gecontroleerd voordat het verschijnt.",
    "Encontrar un profesional de confianza desde el extranjero es el corazón de Bledna. Cada ficha se comprueba antes de aparecer.",
    "Trovare un professionista di fiducia dall'estero è il cuore di Bledna. Ogni scheda viene controllata prima di apparire.",
    "Einen vertrauenswürdigen Profi aus dem Ausland zu finden, ist das Herz von Bledna. Jeder Eintrag wird geprüft, bevor er erscheint.",
    "العثور على مهني موثوق من الخارج هو قلب Bledna. كل بطاقة تُراقَب قبل أن تظهر.",
    "Encontrar um profissional de confiança a partir do estrangeiro é o coração da Bledna. Cada ficha é verificada antes de aparecer."
  ],
  "prosAlt": [
    "Professionnels vérifiés au travail dans un bureau lumineux au Maroc : démarches, immobilier et santé, avec un stéthoscope",
    "Verified professionals at work in a bright office in Morocco: paperwork, real estate and health, with a stethoscope",
    "Geverifieerde professionals aan het werk in een licht kantoor in Marokko: administratie, vastgoed en gezondheid, met een stethoscoop",
    "Profesionales verificados trabajando en una oficina luminosa en Marruecos: trámites, inmobiliaria y salud, con un estetoscopio",
    "Professionisti verificati al lavoro in un ufficio luminoso in Marocco: pratiche, immobiliare e salute, con uno stetoscopio",
    "Geprüfte Profis bei der Arbeit in einem hellen Büro in Marokko: Behörden, Immobilien und Gesundheit, mit Stethoskop",
    "مهنيون موثّقون يعملون في مكتب مضيء بالمغرب: إجراءات وعقار وصحة، مع سماعة طبية",
    "Profissionais verificados a trabalhar num escritório luminoso em Marrocos: trâmites, imobiliário e saúde, com um estetoscópio"
  ],
  "check1Html": [
    "<b>Zéro faux pro.</b> Aucune fiche inventée pour remplir l'annuaire.",
    "<b>Zero fake pros.</b> No invented listings to fill the directory.",
    "<b>Nul nepprofessionals.</b> Geen verzonnen profielen om de gids te vullen.",
    "<b>Cero profesionales falsos.</b> Ninguna ficha inventada para rellenar el directorio.",
    "<b>Zero falsi professionisti.</b> Nessuna scheda inventata per riempire l'elenco.",
    "<b>Null falsche Profis.</b> Keine erfundenen Einträge, um das Verzeichnis zu füllen.",
    "<b>صفر مهنيين وهميين.</b> لا بطاقات مخترعة لملء الدليل.",
    "<b>Zero profissionais falsos.</b> Nenhuma ficha inventada para encher o diretório."
  ],
  "check2Html": [
    "<b>Zéro faux avis, zéro fausse note.</b> La confiance ne s'achète pas.",
    "<b>Zero fake reviews, zero fake ratings.</b> Trust cannot be bought.",
    "<b>Nul nepbeoordelingen, nul nepcijfers.</b> Vertrouwen koop je niet.",
    "<b>Cero reseñas falsas, cero notas falsas.</b> La confianza no se compra.",
    "<b>Zero recensioni false, zero voti falsi.</b> La fiducia non si compra.",
    "<b>Null falsche Bewertungen, null falsche Noten.</b> Vertrauen kann man nicht kaufen.",
    "<b>صفر آراء مزيفة، صفر نقاط مزيفة.</b> الثقة لا تُشترى.",
    "<b>Zero avaliações falsas, zero notas falsas.</b> A confiança não se compra."
  ],
  "check3Html": [
    "<b>Le badge se mérite.</b> Bledna vérifie avant d'afficher « Pro vérifié » ; aucun achat ne le donne.",
    "<b>The badge is earned.</b> Bledna checks before showing “Verified pro”; no purchase grants it.",
    "<b>De badge moet je verdienen.</b> Bledna controleert voordat “Geverifieerde professional” verschijnt; een abonnement geeft hem nooit.",
    "<b>La insignia se gana.</b> Bledna comprueba antes de mostrar «Profesional verificado»; una suscripción nunca la concede.",
    "<b>Il badge si merita.</b> Bledna controlla prima di mostrare «Professionista verificato»; un abbonamento non lo concede mai.",
    "<b>Das Abzeichen muss man sich verdienen.</b> Bledna prüft, bevor „Geprüfter Profi“ erscheint; kein Kauf verleiht es.",
    "<b>الشارة تُستحق.</b> تتحقق Bledna قبل إظهار «مهني موثّق»؛ والاشتراك لا يمنحها أبداً.",
    "<b>O distintivo conquista-se.</b> A Bledna verifica antes de mostrar «Profissional verificado»; uma subscrição nunca o concede."
  ],
  "circleTitleHtml": [
    "Professionnel ?<br>Voici comment entrer.",
    "Are you a professional?<br>Here's how to get in.",
    "Ben je professional?<br>Zo kom je erin.",
    "¿Eres profesional?<br>Así es como entrar.",
    "Sei un professionista?<br>Ecco come entrare.",
    "Bist du Profi?<br>So kommst du hinein.",
    "هل أنت مهني؟<br>إليك كيفية الانضمام.",
    "És profissional?<br>Eis como entrar."
  ],
  "circleIntro": [
    "Le cercle, c'est l'annuaire des pros vérifiés de Bledna. Pas d'inscription automatique sur cette page : tout commence par un e-mail, et Bledna vérifie avant d'afficher quoi que ce soit.",
    "The circle is Bledna's directory of verified pros. No automatic sign-up on this page: everything starts with an email, and Bledna checks before showing anything.",
    "De kring is de gids met geverifieerde professionals van Bledna. Geen automatische inschrijving op deze pagina: alles begint met een e-mail, en Bledna controleert voordat er iets verschijnt.",
    "El círculo es el directorio de profesionales verificados de Bledna. No hay inscripción automática en esta página: todo empieza con un correo, y Bledna comprueba antes de mostrar nada.",
    "Il cerchio è l'elenco dei professionisti verificati di Bledna. Nessuna iscrizione automatica su questa pagina: tutto inizia con un'e-mail, e Bledna controlla prima di mostrare qualsiasi cosa.",
    "Der Kreis ist Blednas Verzeichnis geprüfter Profis. Keine automatische Anmeldung auf dieser Seite: Alles beginnt mit einer E-Mail, und Bledna prüft, bevor irgendetwas angezeigt wird.",
    "الدائرة هي دليل المهنيين الموثّقين في Bledna. لا تسجيل تلقائي في هذه الصفحة: كل شيء يبدأ برسالة بريدية، وتتحقق Bledna قبل إظهار أي شيء.",
    "O círculo é o diretório de profissionais verificados da Bledna. Sem inscrição automática nesta página: tudo começa com um e-mail, e a Bledna verifica antes de mostrar qualquer coisa."
  ],
  "step1Title": [
    "Écris-nous",
    "Write to us",
    "Schrijf ons",
    "Escríbenos",
    "Scrivici",
    "Schreib uns",
    "راسلنا",
    "Escreve-nos"
  ],
  "step1BodyHtml": [
    "Ton métier, ta ville et ton activité, à <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "Your trade, your city and your business, to <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "Je beroep, je stad en je activiteit, naar <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "Tu oficio, tu ciudad y tu actividad, a <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "Il tuo mestiere, la tua città e la tua attività, a <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "Dein Beruf, deine Stadt und deine Tätigkeit, an <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "مهنتك ومدينتك ونشاطك، إلى <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>.",
    "A tua profissão, a tua cidade e a tua atividade, para <a href=\"mailto:support@elmariniapp.com\" dir=\"ltr\">support@elmariniapp.com</a>."
  ],
  "step2Title": [
    "Bledna vérifie",
    "Bledna checks",
    "Bledna controleert",
    "Bledna comprueba",
    "Bledna controlla",
    "Bledna prüft",
    "تتحقق Bledna",
    "A Bledna verifica"
  ],
  "step2Body": [
    "Chaque fiche est contrôlée avant d'apparaître. Le badge « Pro vérifié » se mérite, il ne s'achète jamais.",
    "Every listing is checked before it appears. The “Verified pro” badge is earned, never bought.",
    "Elk profiel wordt gecontroleerd voordat het verschijnt. De badge “Geverifieerde professional” verdien je, je koopt hem nooit.",
    "Cada ficha se comprueba antes de aparecer. La insignia «Profesional verificado» se gana, nunca se compra.",
    "Ogni scheda viene controllata prima di apparire. Il badge «Professionista verificato» si merita, non si compra mai.",
    "Jeder Eintrag wird geprüft, bevor er erscheint. Das Abzeichen „Geprüfter Profi“ verdient man sich, man kauft es nie.",
    "كل بطاقة تُراقَب قبل أن تظهر. شارة «مهني موثّق» تُستحق، ولا تُشترى أبداً.",
    "Cada ficha é verificada antes de aparecer. O distintivo «Profissional verificado» conquista-se, nunca se compra."
  ],
  "step3Title": [
    "Tu deviens visible",
    "You become visible",
    "Je wordt zichtbaar",
    "Te vuelves visible",
    "Diventi visibile",
    "Du wirst sichtbar",
    "تصبح مرئياً",
    "Tornas-te visível"
  ],
  "step3Body": [
    "Une fois ta fiche vérifiée, tu choisis ta visibilité pour 30 ou 90 jours. Un seul paiement, sans renouvellement. Bledna reste gratuite pour les membres.",
    "Once your listing is verified, you choose your visibility for 30 or 90 days. One payment, no renewal. Bledna stays free for members.",
    "Zodra je vermelding geverifieerd is, kies je je zichtbaarheid voor 30 of 90 dagen. Eén betaling, geen verlenging. Bledna blijft gratis voor leden.",
    "Cuando tu ficha esté verificada, eliges tu visibilidad por 30 o 90 días. Un solo pago, sin renovación. Bledna sigue siendo gratis para los miembros.",
    "Una volta verificata la scheda, scegli la tua visibilità per 30 o 90 giorni. Un solo pagamento, senza rinnovo. Bledna resta gratuita per i membri.",
    "Sobald dein Profil geprüft ist, wählst du deine Sichtbarkeit für 30 oder 90 Tage. Eine Zahlung, keine Verlängerung. Bledna bleibt für Mitglieder kostenlos.",
    "بعد التحقق من بطاقتك تختار ظهورك لمدة 30 أو 90 يومًا. دفعة واحدة دون تجديد. تبقى Bledna مجانية للأعضاء.",
    "Depois de verificada a ficha, escolhes a tua visibilidade por 30 ou 90 dias. Um único pagamento, sem renovação. O Bledna continua gratuito para os membros."
  ],
  "writeHtml": [
    "Écrire à Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "Write to Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "Schrijf naar Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "Escribir a Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "Scrivi a Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "An Bledna schreiben <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "راسل Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>",
    "Escrever à Bledna <span class=\"arr\" aria-hidden=\"true\">↗</span>"
  ],
  "copyEmail": [
    "Copier l'adresse e-mail",
    "Copy the email address",
    "Kopieer het e-mailadres",
    "Copiar la dirección de correo",
    "Copia l'indirizzo e-mail",
    "E-Mail-Adresse kopieren",
    "نسخ عنوان البريد",
    "Copiar o endereço de e-mail"
  ],
  "copyNote": [
    "Si ton application e-mail ne s'ouvre pas, copie l'adresse et écris-nous depuis ta messagerie habituelle.",
    "If your email app doesn't open, copy the address and write to us from your usual mailbox.",
    "Als je e-mailapp niet opent, kopieer het adres en schrijf ons vanuit je gewone mailbox.",
    "Si tu aplicación de correo no se abre, copia la dirección y escríbenos desde tu correo habitual.",
    "Se la tua app e-mail non si apre, copia l'indirizzo e scrivici dalla tua casella abituale.",
    "Wenn sich deine E-Mail-App nicht öffnet, kopiere die Adresse und schreib uns aus deinem üblichen Postfach.",
    "إذا لم يفتح تطبيق بريدك، انسخ العنوان وراسلنا من بريدك المعتاد.",
    "Se a tua aplicação de e-mail não abrir, copia o endereço e escreve-nos a partir do teu correio habitual."
  ],
  "mailSubject": [
    "Rejoindre le cercle Bledna — professionnel",
    "Join the Bledna circle — professional",
    "Lid worden van de Bledna-kring — professional",
    "Unirse al círculo Bledna — profesional",
    "Unisciti al cerchio Bledna — professionista",
    "Dem Bledna-Kreis beitreten — Profi",
    "الانضمام إلى دائرة Bledna — مهني",
    "Juntar-se ao círculo Bledna — profissional"
  ],
  "mailBody": [
    "Assalam Aleykoum,\n\nJe suis professionnel et je souhaite rejoindre le cercle Bledna.\n\nMétier : \nVille : \nActivité : \n\nMerci.",
    "Assalam Aleykoum,\n\nI am a professional and I would like to join the Bledna circle.\n\nTrade: \nCity: \nBusiness: \n\nThank you.",
    "Assalam Aleykoum,\n\nIk ben professional en ik wil lid worden van de Bledna-kring.\n\nBeroep: \nStad: \nActiviteit: \n\nBedankt.",
    "Assalam Aleykoum,\n\nSoy profesional y quiero unirme al círculo Bledna.\n\nOficio: \nCiudad: \nActividad: \n\nGracias.",
    "Assalam Aleykoum,\n\nSono un professionista e vorrei unirmi al cerchio Bledna.\n\nMestiere: \nCittà: \nAttività: \n\nGrazie.",
    "Assalam Aleykoum,\n\nIch bin Profi und möchte dem Bledna-Kreis beitreten.\n\nBeruf: \nStadt: \nTätigkeit: \n\nDanke.",
    "السلام عليكم،\n\nأنا مهني وأرغب في الانضمام إلى دائرة Bledna.\n\nالمهنة: \nالمدينة: \nالنشاط: \n\nشكراً.",
    "Assalam Aleykoum,\n\nSou profissional e gostaria de me juntar ao círculo Bledna.\n\nProfissão: \nCidade: \nAtividade: \n\nObrigado."
  ],
  "liveLabel": [
    "Échanges & lives",
    "Exchanges & live streams",
    "Uitwisselingen & lives",
    "Intercambios y directos",
    "Scambi e live",
    "Austausch & Lives",
    "نقاشات وبث مباشر",
    "Conversas e diretos"
  ],
  "liveTitleHtml": [
    "Échanges <em>live.</em>",
    "Live <em>exchanges.</em>",
    "Live-<em>uitwisselingen.</em>",
    "Intercambios <em>en directo.</em>",
    "Scambi <em>live.</em>",
    "Live-<em>Austausch.</em>",
    "نقاشات <em>مباشرة.</em>",
    "Conversas <em>ao vivo.</em>"
  ],
  "liveIntro": [
    "Des salons par ville et par sujet, des messages vocaux, la traduction en un toucher et des lives pour poser tes questions en direct. Et la darija à écouter, phrase par phrase, pour toi et tes enfants. Essaie tout, ici même.",
    "Rooms by city and topic, voice messages, one-tap translation and live streams to ask your questions live. And darija to listen to, phrase by phrase, for you and your children. Try it all, right here.",
    "Salons per stad en onderwerp, spraakberichten, vertaling met één tik en lives om je vragen live te stellen. En darija om te beluisteren, zin voor zin, voor jou en je kinderen. Probeer alles, hier.",
    "Salas por ciudad y tema, mensajes de voz, traducción con un toque y directos para hacer tus preguntas en vivo. Y la dariya para escuchar, frase a frase, para ti y tus hijos. Pruébalo todo, aquí mismo.",
    "Stanze per città e argomento, messaggi vocali, traduzione con un tocco e live per fare le tue domande in diretta. E la darija da ascoltare, frase per frase, per te e i tuoi figli. Prova tutto, qui.",
    "Räume nach Stadt und Thema, Sprachnachrichten, Übersetzung mit einem Fingertipp und Lives für deine Fragen live. Und Darija zum Anhören, Satz für Satz, für dich und deine Kinder. Probier alles aus, genau hier.",
    "قاعات حسب المدينة والموضوع، رسائل صوتية، ترجمة بلمسة واحدة وبث مباشر لطرح أسئلتك مباشرة. والدارجة للاستماع، جملة بجملة، لك ولأطفالك. جرّب كل شيء، هنا.",
    "Salas por cidade e tema, mensagens de voz, tradução com um toque e diretos para fazeres as tuas perguntas ao vivo. E a darija para ouvir, frase a frase, para ti e para os teus filhos. Experimenta tudo, aqui mesmo."
  ],
  "demoBadge": [
    "Démonstration — tous les messages ci-dessous sont des exemples",
    "Demo — all the messages below are examples",
    "Demo — alle berichten hieronder zijn voorbeelden",
    "Demostración: todos los mensajes de abajo son ejemplos",
    "Dimostrazione — tutti i messaggi qui sotto sono esempi",
    "Demo — alle Nachrichten unten sind Beispiele",
    "عرض توضيحي — كل الرسائل أدناه أمثلة",
    "Demonstração — todas as mensagens abaixo são exemplos"
  ],
  "roomsAria": [
    "Choisir un salon d'échanges",
    "Choose an exchange room",
    "Kies een salon",
    "Elige una sala de intercambio",
    "Scegli una stanza di scambio",
    "Einen Austauschraum wählen",
    "اختر قاعة نقاش",
    "Escolhe uma sala de conversa"
  ],
  "cityCasablanca": [
    "Casablanca",
    "Casablanca",
    "Casablanca",
    "Casablanca",
    "Casablanca",
    "Casablanca",
    "الدار البيضاء",
    "Casablanca"
  ],
  "cityRabat": [
    "Rabat",
    "Rabat",
    "Rabat",
    "Rabat",
    "Rabat",
    "Rabat",
    "الرباط",
    "Rabat"
  ],
  "cityMarrakech": [
    "Marrakech",
    "Marrakech",
    "Marrakech",
    "Marrakech",
    "Marrakech",
    "Marrakesch",
    "مراكش",
    "Marraquexe"
  ],
  "cityTangier": [
    "Tanger",
    "Tangier",
    "Tanger",
    "Tánger",
    "Tangeri",
    "Tanger",
    "طنجة",
    "Tânger"
  ],
  "topicReturn": [
    "Retour au bled",
    "Back to the bled",
    "Terug naar de bled",
    "Vuelta al bled",
    "Ritorno al bled",
    "Zurück ins Bled",
    "العودة إلى البلاد",
    "Regresso ao bled"
  ],
  "topicAdmin": [
    "Démarches",
    "Paperwork",
    "Administratie",
    "Trámites",
    "Pratiche",
    "Behörden & Papiere",
    "الإجراءات",
    "Trâmites"
  ],
  "topicRealEstate": [
    "Immobilier",
    "Real estate",
    "Vastgoed",
    "Inmobiliaria",
    "Immobiliare",
    "Immobilien",
    "العقار",
    "Imobiliário"
  ],
  "topicTravel": [
    "Voyage",
    "Travel",
    "Reizen",
    "Viaje",
    "Viaggio",
    "Reise",
    "السفر",
    "Viagem"
  ],
  "roomSubtitle": [
    "Salon public · modéré · exemples de démonstration",
    "Public room · moderated · demo examples",
    "Openbare salon · gemodereerd · demo-voorbeelden",
    "Sala pública · moderada · ejemplos de demostración",
    "Stanza pubblica · moderata · esempi di dimostrazione",
    "Öffentlicher Raum · moderiert · Demo-Beispiele",
    "قاعة عامة · مُراقَبة · أمثلة توضيحية",
    "Sala pública · moderada · exemplos de demonstração"
  ],
  "soundOn": [
    "Son activé",
    "Sound on",
    "Geluid aan",
    "Sonido activado",
    "Audio attivo",
    "Ton an",
    "الصوت مفعّل",
    "Som ativado"
  ],
  "soundOff": [
    "Son coupé",
    "Sound off",
    "Geluid uit",
    "Sonido desactivado",
    "Audio disattivato",
    "Ton aus",
    "الصوت متوقف",
    "Som desligado"
  ],
  "soundMuteAria": [
    "Couper les sons de la démonstration",
    "Mute the demo sounds",
    "Demo-geluiden dempen",
    "Silenciar los sonidos de la demostración",
    "Disattiva i suoni della dimostrazione",
    "Demo-Töne stummschalten",
    "كتم أصوات العرض التوضيحي",
    "Silenciar os sons da demonstração"
  ],
  "soundEnableAria": [
    "Activer les sons de la démonstration",
    "Enable the demo sounds",
    "Demo-geluiden inschakelen",
    "Activar los sonidos de la demostración",
    "Attiva i suoni della dimostrazione",
    "Demo-Töne einschalten",
    "تفعيل أصوات العرض التوضيحي",
    "Ativar os sons da demonstração"
  ],
  "liveAlt": [
    "Exemple de live Bledna : la communauté réunie autour d'un thé à la menthe",
    "Example of a Bledna live stream: the community gathered around mint tea",
    "Voorbeeld van een Bledna-live: de community rond muntthee",
    "Ejemplo de directo de Bledna: la comunidad reunida en torno a un té de menta",
    "Esempio di live Bledna: la community riunita attorno a un tè alla menta",
    "Beispiel für ein Bledna-Live: die Community rund um Minztee",
    "مثال على بث مباشر في Bledna: المجتمع مجتمعاً حول شاي بالنعناع",
    "Exemplo de direto da Bledna: a comunidade reunida à volta de um chá de menta"
  ],
  "camOff": [
    "Caméra coupée",
    "Camera off",
    "Camera uit",
    "Cámara apagada",
    "Fotocamera spenta",
    "Kamera aus",
    "الكاميرا متوقفة",
    "Câmara desligada"
  ],
  "camOn": [
    "Caméra activée",
    "Camera on",
    "Camera aan",
    "Cámara encendida",
    "Fotocamera accesa",
    "Kamera an",
    "الكاميرا مفعّلة",
    "Câmara ligada"
  ],
  "hostDemo": [
    "Hôte — exemple de démonstration",
    "Host — demo example",
    "Host — demo-voorbeeld",
    "Anfitrión: ejemplo de demostración",
    "Host — esempio di dimostrazione",
    "Host — Demo-Beispiel",
    "المضيف — مثال توضيحي",
    "Anfitrião — exemplo de demonstração"
  ],
  "liveDemo": [
    "Live de démonstration · exemples",
    "Demo live stream · examples",
    "Demo-live · voorbeelden",
    "Directo de demostración · ejemplos",
    "Live di dimostrazione · esempi",
    "Demo-Live · Beispiele",
    "بث توضيحي · أمثلة",
    "Direto de demonstração · exemplos"
  ],
  "guestMounted": [
    "Invité monté",
    "Guest on stage",
    "Gast op het podium",
    "Invitado en escena",
    "Ospite sul palco",
    "Gast auf der Bühne",
    "ضيف على المنصة",
    "Convidado em palco"
  ],
  "exampleDemo": [
    "Exemple de démonstration",
    "Demo example",
    "Demo-voorbeeld",
    "Ejemplo de demostración",
    "Esempio di dimostrazione",
    "Demo-Beispiel",
    "مثال توضيحي",
    "Exemplo de demonstração"
  ],
  "liveControlsAria": [
    "Contrôles du live de démonstration",
    "Demo live stream controls",
    "Bediening van de demo-live",
    "Controles del directo de demostración",
    "Controlli della live di dimostrazione",
    "Steuerung des Demo-Lives",
    "أزرار تحكم البث التوضيحي",
    "Controlos do direto de demonstração"
  ],
  "micOn": [
    "Micro activé",
    "Microphone on",
    "Microfoon aan",
    "Micrófono activado",
    "Microfono attivo",
    "Mikrofon an",
    "الميكروفون مفعّل",
    "Microfone ligado"
  ],
  "micOff": [
    "Micro coupé",
    "Microphone off",
    "Microfoon uit",
    "Micrófono desactivado",
    "Microfono disattivato",
    "Mikrofon aus",
    "الميكروفون متوقف",
    "Microfone desligado"
  ],
  "guestUp": [
    "Faire monter un invité",
    "Bring a guest on stage",
    "Een gast op het podium halen",
    "Subir a un invitado",
    "Fai salire un ospite",
    "Einen Gast auf die Bühne holen",
    "إصعاد ضيف إلى المنصة",
    "Trazer um convidado ao palco"
  ],
  "guestDown": [
    "Faire descendre l'invité",
    "Take the guest off stage",
    "De gast van het podium halen",
    "Bajar al invitado",
    "Fai scendere l'ospite",
    "Den Gast von der Bühne holen",
    "إنزال الضيف من المنصة",
    "Retirar o convidado do palco"
  ],
  "example": [
    "Exemple",
    "Example",
    "Voorbeeld",
    "Ejemplo",
    "Esempio",
    "Beispiel",
    "مثال",
    "Exemplo"
  ],
  "translation": [
    "Traduction",
    "Translation",
    "Vertaling",
    "Traducción",
    "Traduzione",
    "Übersetzung",
    "الترجمة",
    "Tradução"
  ],
  "translate": [
    "Traduire",
    "Translate",
    "Vertalen",
    "Traducir",
    "Traduci",
    "Übersetzen",
    "ترجم",
    "Traduzir"
  ],
  "hideTranslation": [
    "Masquer la traduction",
    "Hide the translation",
    "Vertaling verbergen",
    "Ocultar la traducción",
    "Nascondi la traduzione",
    "Übersetzung ausblenden",
    "إخفاء الترجمة",
    "Ocultar a tradução"
  ],
  "like": [
    "J'aime",
    "Like",
    "Vind ik leuk",
    "Me gusta",
    "Mi piace",
    "Gefällt mir",
    "أعجبني",
    "Gosto"
  ],
  "thanks": [
    "Merci",
    "Thank you",
    "Bedankt",
    "Gracias",
    "Grazie",
    "Danke",
    "شكراً",
    "Obrigado"
  ],
  "voicePlayAria": [
    "Écouter le message vocal d'exemple de {name}",
    "Listen to {name}'s example voice message",
    "Luister naar het voorbeeld-spraakbericht van {name}",
    "Escuchar el mensaje de voz de ejemplo de {name}",
    "Ascolta il messaggio vocale di esempio di {name}",
    "Beispiel-Sprachnachricht von {name} anhören",
    "الاستماع إلى الرسالة الصوتية التجريبية من {name}",
    "Ouvir a mensagem de voz de exemplo de {name}"
  ],
  "voicePauseAria": [
    "Mettre le message vocal en pause",
    "Pause the voice message",
    "Spraakbericht pauzeren",
    "Pausar el mensaje de voz",
    "Metti in pausa il messaggio vocale",
    "Sprachnachricht pausieren",
    "إيقاف الرسالة الصوتية مؤقتاً",
    "Pausar a mensagem de voz"
  ],
  "cityBrussels": [
    "Bruxelles",
    "Brussels",
    "Brussel",
    "Bruselas",
    "Bruxelles",
    "Brüssel",
    "بروكسل",
    "Bruxelas"
  ],
  "cityMontreal": [
    "Montréal",
    "Montreal",
    "Montreal",
    "Montreal",
    "Montréal",
    "Montreal",
    "مونتريال",
    "Montreal"
  ],
  "cityGeneva": [
    "Genève",
    "Geneva",
    "Genève",
    "Ginebra",
    "Ginevra",
    "Genf",
    "جنيف",
    "Genebra"
  ],
  "msgCasa1": [
    "Assalam Aleykoum ! Je rentre à Casablanca le mois prochain incha'Allah. Vous préparez quoi en premier, les papiers ou le logement ?",
    "Assalam Aleykoum! I'm going back to Casablanca next month incha'Allah. What do you prepare first, the paperwork or the housing?",
    "Assalam Aleykoum! Ik ga volgende maand terug naar Casablanca incha'Allah. Wat bereiden jullie eerst voor, de papieren of de woning?",
    "¡Assalam Aleykoum! Vuelvo a Casablanca el mes que viene incha'Allah. ¿Qué preparáis primero, los papeles o la vivienda?",
    "Assalam Aleykoum! Torno a Casablanca il mese prossimo incha'Allah. Cosa preparate prima, i documenti o la casa?",
    "Assalam Aleykoum! Ich fahre nächsten Monat nach Casablanca zurück incha'Allah. Was bereitet ihr zuerst vor, die Papiere oder die Wohnung?",
    "السلام عليكم! سأعود إلى الدار البيضاء الشهر المقبل إن شاء الله. ماذا تحضّرون أولاً، الوثائق أم السكن؟",
    "Assalam Aleykoum! Volto a Casablanca no próximo mês incha'Allah. O que preparam primeiro, os papéis ou a casa?"
  ],
  "msgCasaTrans": [
    "Ça va, comment vas-tu ? Je viens au Maroc le mois prochain, je veux voir la maison familiale.",
    "How are you? I'm coming to Morocco next month, I want to see the family house.",
    "Hoe gaat het? Ik kom volgende maand naar Marokko, ik wil het familiehuis zien.",
    "¿Qué tal, cómo estás? Vengo a Marruecos el mes que viene, quiero ver la casa familiar.",
    "Come stai? Vengo in Marocco il mese prossimo, voglio vedere la casa di famiglia.",
    "Wie geht es dir? Ich komme nächsten Monat nach Marokko, ich möchte das Familienhaus sehen.",
    "كيف حالك؟ سآتي إلى المغرب الشهر المقبل، أريد أن أرى دار العائلة.",
    "Como estás? Venho a Marrocos no próximo mês, quero ver a casa da família."
  ],
  "msgRabat1": [
    "Pour renouveler ma carte nationale depuis l'étranger, je commence par le consulat ou directement à Rabat ?",
    "To renew my national ID card from abroad, do I start at the consulate or directly in Rabat?",
    "Om mijn nationale identiteitskaart vanuit het buitenland te vernieuwen, begin ik bij het consulaat of rechtstreeks in Rabat?",
    "Para renovar mi tarjeta nacional desde el extranjero, ¿empiezo por el consulado o directamente en Rabat?",
    "Per rinnovare la mia carta nazionale dall'estero, inizio dal consolato o direttamente a Rabat?",
    "Um meinen nationalen Ausweis aus dem Ausland zu erneuern, fange ich beim Konsulat an oder direkt in Rabat?",
    "لتجديد بطاقتي الوطنية من الخارج، هل أبدأ من القنصلية أم مباشرة في الرباط؟",
    "Para renovar o meu cartão nacional a partir do estrangeiro, começo pelo consulado ou diretamente em Rabat?"
  ],
  "msgRabatTrans": [
    "Merci beaucoup, mes papiers sont prêts, j'y vais demain si Dieu le veut.",
    "Thank you very much, my papers are ready, I'm going tomorrow God willing.",
    "Hartelijk bedankt, mijn papieren zijn klaar, ik ga morgen als God het wil.",
    "Muchas gracias, mis papeles están listos, voy mañana si Dios quiere.",
    "Grazie mille, i miei documenti sono pronti, ci vado domani se Dio vuole.",
    "Vielen Dank, meine Papiere sind bereit, ich gehe morgen, so Gott will.",
    "شكراً جزيلاً، وثائقي جاهزة، سأذهب غداً إن شاء الله.",
    "Muito obrigado, os meus papéis estão prontos, vou amanhã se Deus quiser."
  ],
  "msgMarra1": [
    "On cherche un appartement à Marrakech pour les vacances et plus tard la retraite. Vous vérifiez quoi avant de signer ?",
    "We're looking for a flat in Marrakech for holidays and later retirement. What do you check before signing?",
    "We zoeken een appartement in Marrakech voor vakanties en later voor ons pensioen. Wat controleren jullie voor het tekenen?",
    "Buscamos un piso en Marrakech para las vacaciones y más tarde la jubilación. ¿Qué comprobáis antes de firmar?",
    "Cerchiamo un appartamento a Marrakech per le vacanze e più tardi la pensione. Cosa controllate prima di firmare?",
    "Wir suchen eine Wohnung in Marrakesch für den Urlaub und später die Rente. Was prüft ihr vor dem Unterschreiben?",
    "نبحث عن شقة في مراكش للعطل وللتقاعد لاحقاً. ماذا تتحققون منه قبل التوقيع؟",
    "Procuramos um apartamento em Marraquexe para as férias e mais tarde a reforma. O que verificam antes de assinar?"
  ],
  "msgMarraTrans": [
    "Je veux une maison près de la médina, mais il me faut quelqu'un de confiance pour la visiter pour moi.",
    "I want a house near the medina, but I need someone I trust to visit it for me.",
    "Ik wil een huis dicht bij de medina, maar ik heb iemand nodig die ik vertrouw om het voor mij te bezoeken.",
    "Quiero una casa cerca de la medina, pero necesito a alguien de confianza que la visite por mí.",
    "Voglio una casa vicino alla medina, ma mi serve qualcuno di fiducia che la visiti per me.",
    "Ich möchte ein Haus in der Nähe der Medina, aber ich brauche jemanden, dem ich vertraue, der es für mich besichtigt.",
    "أريد داراً قرب المدينة القديمة، لكن أحتاج إلى شخص أثق به لزيارتها نيابة عني.",
    "Quero uma casa perto da medina, mas preciso de alguém de confiança para a visitar por mim."
  ],
  "msgTangier1": [
    "Arrivée à Tanger cet été avec les enfants. La météo là-bas en août, ça donne quoi pour la plage ?",
    "Arriving in Tangier this summer with the children. What's the weather like there in August for the beach?",
    "Aankomst in Tanger deze zomer met de kinderen. Hoe is het weer daar in augustus voor het strand?",
    "Llegada a Tánger este verano con los niños. ¿Qué tiempo hace allí en agosto para la playa?",
    "Arrivo a Tangeri quest'estate con i bambini. Che tempo fa lì ad agosto per la spiaggia?",
    "Ankunft in Tanger diesen Sommer mit den Kindern. Wie ist das Wetter dort im August für den Strand?",
    "الوصول إلى طنجة هذا الصيف مع الأطفال. كيف يكون الطقس هناك في غشت للشاطئ؟",
    "Chegada a Tânger este verão com as crianças. Como é o tempo lá em agosto para a praia?"
  ],
  "msgTangierTrans": [
    "Bon voyage à tous ! On arrive vendredi, on se voit là-bas.",
    "Safe travels everyone! We arrive on Friday, see you there.",
    "Goede reis iedereen! We komen vrijdag aan, tot daar.",
    "¡Buen viaje a todos! Llegamos el viernes, nos vemos allí.",
    "Buon viaggio a tutti! Arriviamo venerdì, ci vediamo lì.",
    "Gute Reise allen! Wir kommen am Freitag an, wir sehen uns dort.",
    "سفر سعيد للجميع! سنصل يوم الجمعة، نراكم هناك.",
    "Boa viagem a todos! Chegamos na sexta-feira, vemo-nos lá."
  ],
  "comment1": [
    "Assalam Aleykoum tout le monde !",
    "Assalam Aleykoum everyone!",
    "Assalam Aleykoum iedereen!",
    "¡Assalam Aleykoum a todos!",
    "Assalam Aleykoum a tutti!",
    "Assalam Aleykoum alle zusammen!",
    "السلام عليكم جميعاً!",
    "Assalam Aleykoum a todos!"
  ],
  "comment2": [
    "Je rentre cet été incha'Allah, je prends des notes.",
    "I'm going back this summer incha'Allah, I'm taking notes.",
    "Ik ga deze zomer terug incha'Allah, ik maak aantekeningen.",
    "Vuelvo este verano incha'Allah, estoy tomando notas.",
    "Torno quest'estate incha'Allah, prendo appunti.",
    "Ich fahre diesen Sommer zurück incha'Allah, ich mache mir Notizen.",
    "سأعود هذا الصيف إن شاء الله، أدوّن الملاحظات.",
    "Volto este verão incha'Allah, estou a tirar notas."
  ],
  "comment3": [
    "Merci pour les conseils démarches !",
    "Thanks for the paperwork advice!",
    "Bedankt voor de administratietips!",
    "¡Gracias por los consejos de trámites!",
    "Grazie per i consigli sulle pratiche!",
    "Danke für die Tipps zu den Papieren!",
    "شكراً على نصائح الإجراءات!",
    "Obrigado pelos conselhos sobre trâmites!"
  ],
  "comment4": [
    "Quelqu'un connaît un pro vérifié à Rabat ?",
    "Does anyone know a verified pro in Rabat?",
    "Kent iemand een geverifieerde professional in Rabat?",
    "¿Alguien conoce a un profesional verificado en Rabat?",
    "Qualcuno conosce un professionista verificato a Rabat?",
    "Kennt jemand einen geprüften Profi in Rabat?",
    "هل يعرف أحد مهنياً موثّقاً في الرباط؟",
    "Alguém conhece um profissional verificado em Rabat?"
  ],
  "comment5": [
    "La darija du salon m'aide beaucoup, choukran !",
    "The room's darija helps me a lot, choukran!",
    "De darija in de salon helpt me enorm, choukran!",
    "La dariya de la sala me ayuda mucho, ¡choukran!",
    "La darija della stanza mi aiuta molto, choukran!",
    "Das Darija im Raum hilft mir sehr, choukran!",
    "دارجة القاعة تساعدني كثيراً، شكراً!",
    "A darija da sala ajuda-me muito, choukran!"
  ],
  "comment6": [
    "On se voit à Tanger cet été incha'Allah.",
    "See you in Tangier this summer incha'Allah.",
    "Tot ziens in Tanger deze zomer incha'Allah.",
    "Nos vemos en Tánger este verano incha'Allah.",
    "Ci vediamo a Tangeri quest'estate incha'Allah.",
    "Wir sehen uns diesen Sommer in Tanger incha'Allah.",
    "نراكم في طنجة هذا الصيف إن شاء الله.",
    "Vemo-nos em Tânger este verão incha'Allah."
  ],
  "comment7": [
    "Le vocal, c'est tellement plus simple que d'écrire.",
    "Voice messages are so much easier than writing.",
    "Spraakberichten zijn zoveel eenvoudiger dan schrijven.",
    "El mensaje de voz es mucho más fácil que escribir.",
    "Il vocale è molto più semplice che scrivere.",
    "Sprachnachrichten sind so viel einfacher als Schreiben.",
    "الرسالة الصوتية أسهل بكثير من الكتابة.",
    "A mensagem de voz é muito mais fácil do que escrever."
  ],
  "liveComment1Html": [
    "<b>Exemple · Sara (Bruxelles)</b> — Assalam Aleykoum tout le monde !",
    "<b>Example · Sara (Brussels)</b> — Assalam Aleykoum everyone!",
    "<b>Voorbeeld · Sara (Brussel)</b> — Assalam Aleykoum iedereen!",
    "<b>Ejemplo · Sara (Bruselas)</b> — ¡Assalam Aleykoum a todos!",
    "<b>Esempio · Sara (Bruxelles)</b> — Assalam Aleykoum a tutti!",
    "<b>Beispiel · Sara (Brüssel)</b> — Assalam Aleykoum alle zusammen!",
    "<b>مثال · سارة (بروكسل)</b> — السلام عليكم جميعاً!",
    "<b>Exemplo · Sara (Bruxelas)</b> — Assalam Aleykoum a todos!"
  ],
  "liveComment2Html": [
    "<b>Exemple · Mehdi (Lyon)</b> — Je rentre cet été incha'Allah, je prends des notes.",
    "<b>Example · Mehdi (Lyon)</b> — I'm going back this summer incha'Allah, I'm taking notes.",
    "<b>Voorbeeld · Mehdi (Lyon)</b> — Ik ga deze zomer terug incha'Allah, ik maak aantekeningen.",
    "<b>Ejemplo · Mehdi (Lyon)</b> — Vuelvo este verano incha'Allah, estoy tomando notas.",
    "<b>Esempio · Mehdi (Lyon)</b> — Torno quest'estate incha'Allah, prendo appunti.",
    "<b>Beispiel · Mehdi (Lyon)</b> — Ich fahre diesen Sommer zurück incha'Allah, ich mache mir Notizen.",
    "<b>مثال · مهدي (ليون)</b> — سأعود هذا الصيف إن شاء الله، أدوّن الملاحظات.",
    "<b>Exemplo · Mehdi (Lyon)</b> — Volto este verão incha'Allah, estou a tirar notas."
  ],
  "liveComment3Html": [
    "<b>Exemple · Khadija (Montréal)</b> — Merci pour les conseils démarches !",
    "<b>Example · Khadija (Montreal)</b> — Thanks for the paperwork advice!",
    "<b>Voorbeeld · Khadija (Montreal)</b> — Bedankt voor de administratietips!",
    "<b>Ejemplo · Khadija (Montreal)</b> — ¡Gracias por los consejos de trámites!",
    "<b>Esempio · Khadija (Montréal)</b> — Grazie per i consigli sulle pratiche!",
    "<b>Beispiel · Khadija (Montreal)</b> — Danke für die Tipps zu den Papieren!",
    "<b>مثال · خديجة (مونتريال)</b> — شكراً على نصائح الإجراءات!",
    "<b>Exemplo · Khadija (Montreal)</b> — Obrigado pelos conselhos sobre trâmites!"
  ],
  "liveStatusTpl": [
    "Live de démonstration : micro {mic}, caméra {cam}{guest}",
    "Demo live stream: microphone {mic}, camera {cam}{guest}",
    "Demo-live: microfoon {mic}, camera {cam}{guest}",
    "Directo de demostración: micrófono {mic}, cámara {cam}{guest}",
    "Live di dimostrazione: microfono {mic}, fotocamera {cam}{guest}",
    "Demo-Live: Mikrofon {mic}, Kamera {cam}{guest}",
    "بث توضيحي: الميكروفون {mic}، الكاميرا {cam}{guest}",
    "Direto de demonstração: microfone {mic}, câmara {cam}{guest}"
  ],
  "stateOn": [
    "activé",
    "on",
    "aan",
    "activado",
    "attivo",
    "an",
    "مفعّل",
    "ligado"
  ],
  "stateOffM": [
    "coupé",
    "off",
    "uit",
    "desactivado",
    "disattivato",
    "aus",
    "متوقف",
    "desligado"
  ],
  "stateOnF": [
    "activée",
    "on",
    "aan",
    "encendida",
    "accesa",
    "an",
    "مفعّلة",
    "ligada"
  ],
  "stateOffF": [
    "coupée",
    "off",
    "uit",
    "apagada",
    "spenta",
    "aus",
    "متوقفة",
    "desligada"
  ],
  "guestOnTxt": [
    ", un invité est monté.",
    ", a guest is on stage.",
    ", een gast staat op het podium.",
    ", un invitado está en escena.",
    ", un ospite è sul palco.",
    ", ein Gast ist auf der Bühne.",
    "، وضيف على المنصة.",
    ", um convidado está em palco."
  ],
  "guestOffTxt": [
    ", aucun invité monté pour l'instant.",
    ", no guest on stage yet.",
    ", nog geen gast op het podium.",
    ", ningún invitado en escena por ahora.",
    ", nessun ospite sul palco per ora.",
    ", noch kein Gast auf der Bühne.",
    "، ولا ضيف على المنصة بعد.",
    ", nenhum convidado em palco por agora."
  ],
  "atlasLabel": [
    "Atlas, ton guide",
    "Atlas, your guide",
    "Atlas, je gids",
    "Atlas, tu guía",
    "Atlas, la tua guida",
    "Atlas, dein Guide",
    "أطلس، دليلك",
    "Atlas, o teu guia"
  ],
  "atlasTitleHtml": [
    "Atlas te montre<br><em>le chemin.</em>",
    "Atlas shows you<br><em>the way.</em>",
    "Atlas wijst je<br><em>de weg.</em>",
    "Atlas te muestra<br><em>el camino.</em>",
    "Atlas ti mostra<br><em>la strada.</em>",
    "Atlas zeigt dir<br><em>den Weg.</em>",
    "أطلس يريك<br><em>الطريق.</em>",
    "O Atlas mostra-te<br><em>o caminho.</em>"
  ],
  "atlasIntro": [
    "Atlas est le guide de Bledna en cours de développement. Découvre ici son aperçu interactif : il bouge et réagit à ta souris ou à ton doigt. Son objectif : t’orienter à partir des guides et sources de Bledna.",
    "Atlas is Bledna’s guide, currently in development. Explore this interactive preview: he moves and responds to your mouse or touch. Its goal is to guide you using Bledna’s guides and sources.",
    "Atlas is de gids van Bledna in ontwikkeling. Ontdek dit interactieve voorbeeld: hij beweegt en reageert op je muis of aanraking. Zijn doel is je te helpen met gidsen en bronnen van Bledna.",
    "Atlas es la guía de Bledna en desarrollo. Explora esta vista interactiva: se mueve y responde al ratón o al dedo. Su objetivo es orientarte con las guías y fuentes de Bledna.",
    "Atlas è la guida di Bledna in sviluppo. Scopri questa anteprima interattiva: si muove e reagisce al mouse o al tocco. Il suo obiettivo è orientarti attraverso guide e fonti di Bledna.",
    "Atlas ist Blednas Guide in Entwicklung. Entdecke diese interaktive Vorschau: Er bewegt sich und reagiert auf Maus oder Berührung. Sein Ziel ist die Orientierung anhand der Bledna-Guides und Quellen.",
    "أطلس دليل Bledna قيد التطوير. اكتشف هذه المعاينة التفاعلية: يتحرك ويستجيب للمؤشر أو اللمس. هدفه إرشادك من خلال أدلة ومصادر Bledna.",
    "O Atlas é o guia da Bledna em desenvolvimento. Explora esta pré-visualização interativa: move-se e reage ao rato ou ao toque. O objetivo é orientar-te com os guias e fontes da Bledna."
  ],
  "atlasGreeting": [
    "Assalam Aleykoum ! Je te présente Bledna : approche-toi de moi, je réagis.",
    "Assalam Aleykoum! Let me introduce Bledna: come closer, I react.",
    "Assalam Aleykoum! Ik stel Bledna aan je voor: kom dichterbij, ik reageer.",
    "¡Assalam Aleykoum! Te presento Bledna: acércate a mí, reacciono.",
    "Assalam Aleykoum! Ti presento Bledna: avvicinati a me, reagisco.",
    "Assalam Aleykoum! Ich stelle dir Bledna vor: Komm näher, ich reagiere.",
    "السلام عليكم! أعرّفك بـ Bledna: اقترب مني، أتفاعل معك.",
    "Assalam Aleykoum! Apresento-te a Bledna: aproxima-te de mim, eu reajo."
  ],
  "atlasBotAria": [
    "Atlas, le robot guide de Bledna — passe ta souris ou ton doigt sur lui, il réagit",
    "Atlas, Bledna's guide robot — move your mouse or finger over him, he reacts",
    "Atlas, de gidsrobot van Bledna — beweeg je muis of vinger over hem, hij reageert",
    "Atlas, el robot guía de Bledna: pasa el ratón o el dedo sobre él, reacciona",
    "Atlas, il robot guida di Bledna — passa il mouse o il dito su di lui, reagisce",
    "Atlas, Blednas Guide-Roboter — fahr mit Maus oder Finger über ihn, er reagiert",
    "أطلس، روبوت Bledna المرشد — مرّر الفأرة أو إصبعك فوقه، يتفاعل",
    "Atlas, o robô guia da Bledna — passa o rato ou o dedo sobre ele, ele reage"
  ],
  "atlasMuteAria": [
    "Couper les sons d'Atlas",
    "Mute Atlas's sounds",
    "Geluiden van Atlas dempen",
    "Silenciar los sonidos de Atlas",
    "Disattiva i suoni di Atlas",
    "Atlas-Töne stummschalten",
    "كتم أصوات أطلس",
    "Silenciar os sons do Atlas"
  ],
  "atlasEnableAria": [
    "Activer les sons d'Atlas",
    "Enable Atlas's sounds",
    "Geluiden van Atlas inschakelen",
    "Activar los sonidos de Atlas",
    "Attiva i suoni di Atlas",
    "Atlas-Töne einschalten",
    "تفعيل أصوات أطلس",
    "Ativar os sons do Atlas"
  ],
  "statusIdle": [
    "Atlas bouge tout seul — approche-toi de lui",
    "Atlas moves on his own — come closer to him",
    "Atlas beweegt vanzelf — kom dichterbij",
    "Atlas se mueve solo: acércate a él",
    "Atlas si muove da solo — avvicinati a lui",
    "Atlas bewegt sich von selbst — komm näher",
    "أطلس يتحرك وحده — اقترب منه",
    "O Atlas mexe-se sozinho — aproxima-te dele"
  ],
  "statusWave": [
    "Atlas te salue",
    "Atlas is waving at you",
    "Atlas zwaait naar je",
    "Atlas te saluda",
    "Atlas ti saluta",
    "Atlas winkt dir",
    "أطلس يحيّيك",
    "O Atlas acena-te"
  ],
  "statusListening": [
    "Atlas t'écoute…",
    "Atlas is listening…",
    "Atlas luistert naar je…",
    "Atlas te escucha…",
    "Atlas ti ascolta…",
    "Atlas hört dir zu…",
    "أطلس يستمع إليك…",
    "O Atlas está a ouvir-te…"
  ],
  "statusThinking": [
    "Atlas réfléchit…",
    "Atlas is thinking…",
    "Atlas denkt na…",
    "Atlas está pensando…",
    "Atlas sta pensando…",
    "Atlas denkt nach…",
    "أطلس يفكّر…",
    "O Atlas está a pensar…"
  ],
  "statusSpeaking": [
    "Atlas te présente Bledna",
    "Atlas is introducing Bledna",
    "Atlas stelt Bledna aan je voor",
    "Atlas te presenta Bledna",
    "Atlas ti presenta Bledna",
    "Atlas stellt dir Bledna vor",
    "أطلس يعرّفك بـ Bledna",
    "O Atlas apresenta-te a Bledna"
  ],
  "statusShrug": [
    "Atlas ne sait pas — il est honnête",
    "Atlas doesn't know — he's honest",
    "Atlas weet het niet — hij is eerlijk",
    "Atlas no lo sabe: es honesto",
    "Atlas non lo sa — è onesto",
    "Atlas weiß es nicht — er ist ehrlich",
    "أطلس لا يعرف — إنه صادق",
    "O Atlas não sabe — é honesto"
  ],
  "statusHappy": [
    "Atlas est content !",
    "Atlas is happy!",
    "Atlas is blij!",
    "¡Atlas está contento!",
    "Atlas è contento!",
    "Atlas freut sich!",
    "أطلس سعيد!",
    "O Atlas está contente!"
  ],
  "statusSurprise": [
    "Oh ! Tu l'as surpris",
    "Oh! You surprised him",
    "Oh! Je hebt hem verrast",
    "¡Oh! Lo has sorprendido",
    "Oh! L'hai sorpreso",
    "Oh! Du hast ihn überrascht",
    "أوه! لقد فاجأته",
    "Oh! Surpreendeste-o"
  ],
  "statusStretch": [
    "Atlas prend une grande respiration",
    "Atlas is taking a deep breath",
    "Atlas haalt diep adem",
    "Atlas respira hondo",
    "Atlas fa un grande respiro",
    "Atlas atmet tief durch",
    "أطلس يأخذ نفساً عميقاً",
    "O Atlas respira fundo"
  ],
  "statusSleep": [
    "Atlas dort — approche-toi pour le réveiller",
    "Atlas is sleeping — come closer to wake him",
    "Atlas slaapt — kom dichterbij om hem wakker te maken",
    "Atlas duerme: acércate para despertarlo",
    "Atlas dorme — avvicinati per svegliarlo",
    "Atlas schläft — komm näher, um ihn zu wecken",
    "أطلس نائم — اقترب لإيقاظه",
    "O Atlas está a dormir — aproxima-te para o acordar"
  ],
  "statusWake": [
    "Atlas se réveille !",
    "Atlas is waking up!",
    "Atlas wordt wakker!",
    "¡Atlas se despierta!",
    "Atlas si sveglia!",
    "Atlas wacht auf!",
    "أطلس يستيقظ!",
    "O Atlas está a acordar!"
  ],
  "statusReduced": [
    "Atlas est là — approche-toi de lui",
    "Atlas is here — come closer to him",
    "Atlas is er — kom dichterbij",
    "Atlas está aquí: acércate a él",
    "Atlas è qui — avvicinati a lui",
    "Atlas ist da — komm näher",
    "أطلس هنا — اقترب منه",
    "O Atlas está aqui — aproxima-te dele"
  ],
  "heritageLabel": [
    "Patrimoine marocain",
    "Moroccan heritage",
    "Marokkaans erfgoed",
    "Patrimonio marroquí",
    "Patrimonio marocchino",
    "Marokkanisches Kulturerbe",
    "التراث المغربي",
    "Património marroquino"
  ],
  "heritageTitleHtml": [
    "Le bled que<br>tu <span class=\"g\">portes.</span>",
    "The bled you<br><span class=\"g\">carry.</span>",
    "De bled die je<br><span class=\"g\">meedraagt.</span>",
    "El bled que<br><span class=\"g\">llevas dentro.</span>",
    "Il bled che<br><span class=\"g\">porti dentro.</span>",
    "Das Bled, das du<br><span class=\"g\">in dir trägst.</span>",
    "البلاد التي<br><span class=\"g\">تحملها في قلبك.</span>",
    "O bled que<br><span class=\"g\">trazes contigo.</span>"
  ],
  "heritageIntro": [
    "Des médinas anciennes aux infrastructures nouvelles, le Maroc avance sans perdre son âme. C'est ce pays-là — celui de tes racines et de tes retours — que Bledna te garde tout près, où que tu vives.",
    "From ancient medinas to new infrastructure, Morocco moves forward without losing its soul. That country — of your roots and your returns — is what Bledna keeps close to you, wherever you live.",
    "Van oude medina's tot nieuwe infrastructuur: Marokko gaat vooruit zonder zijn ziel te verliezen. Dat land — van je wortels en je terugkeer — houdt Bledna dicht bij je, waar je ook woont.",
    "De las medinas antiguas a las nuevas infraestructuras, Marruecos avanza sin perder su alma. Ese país, el de tus raíces y tus regresos, es el que Bledna te mantiene cerca, vivas donde vivas.",
    "Dalle antiche medine alle nuove infrastrutture, il Marocco avanza senza perdere la sua anima. È quel paese — delle tue radici e dei tuoi ritorni — che Bledna ti tiene vicino, ovunque tu viva.",
    "Von alten Medinas zu neuer Infrastruktur: Marokko geht voran, ohne seine Seele zu verlieren. Dieses Land — deiner Wurzeln und deiner Rückkehr — hält Bledna dir nahe, wo immer du lebst.",
    "من المدن القديمة إلى البنى التحتية الجديدة، يتقدم المغرب دون أن يفقد روحه. هذا البلد — بلد جذورك وعوداتك — هو ما تُبقيه Bledna قريباً منك، أينما كنت تعيش.",
    "Das medinas antigas às novas infraestruturas, Marrocos avança sem perder a alma. É esse país — o das tuas raízes e dos teus regressos — que a Bledna mantém perto de ti, onde quer que vivas."
  ],
  "fes": [
    "Fès",
    "Fez",
    "Fez",
    "Fez",
    "Fès",
    "Fès",
    "فاس",
    "Fez"
  ],
  "fesDesc": [
    "Les toits verts et les minarets de la médina.",
    "The green roofs and minarets of the medina.",
    "De groene daken en minaretten van de medina.",
    "Los tejados verdes y los minaretes de la medina.",
    "I tetti verdi e i minareti della medina.",
    "Die grünen Dächer und Minarette der Medina.",
    "الأسطح الخضراء ومآذن المدينة القديمة.",
    "Os telhados verdes e os minaretes da medina."
  ],
  "fesAlt": [
    "Fès : les toits verts et les minarets de la médina sous un ciel bleu, vus depuis une terrasse fleurie",
    "Fez: the green roofs and minarets of the medina under a blue sky, seen from a flowered terrace",
    "Fez: de groene daken en minaretten van de medina onder een blauwe lucht, gezien vanaf een terras met bloemen",
    "Fez: los tejados verdes y los minaretes de la medina bajo un cielo azul, vistos desde una terraza con flores",
    "Fès: i tetti verdi e i minareti della medina sotto un cielo blu, visti da una terrazza fiorita",
    "Fès: die grünen Dächer und Minarette der Medina unter blauem Himmel, von einer blumigen Terrasse aus gesehen",
    "فاس: الأسطح الخضراء ومآذن المدينة القديمة تحت سماء زرقاء، من شرفة مزهرة",
    "Fez: os telhados verdes e os minaretes da medina sob um céu azul, vistos de um terraço florido"
  ],
  "meknes": [
    "Meknès",
    "Meknes",
    "Meknes",
    "Mequínez",
    "Meknès",
    "Meknès",
    "مكناس",
    "Meknès"
  ],
  "meknesDesc": [
    "La grande porte et les remparts.",
    "The great gate and the ramparts.",
    "De grote poort en de stadsmuren.",
    "La gran puerta y las murallas.",
    "La grande porta e le mura.",
    "Das große Tor und die Stadtmauern.",
    "الباب الكبير والأسوار.",
    "A grande porta e as muralhas."
  ],
  "meknesAlt": [
    "Meknès : la grande porte monumentale et les remparts dorés sous un ciel bleu",
    "Meknes: the monumental great gate and golden ramparts under a blue sky",
    "Meknes: de monumentale grote poort en gouden stadsmuren onder een blauwe lucht",
    "Mequínez: la gran puerta monumental y las murallas doradas bajo un cielo azul",
    "Meknès: la grande porta monumentale e le mura dorate sotto un cielo blu",
    "Meknès: das monumentale große Tor und die goldenen Stadtmauern unter blauem Himmel",
    "مكناس: الباب الكبير الضخم والأسوار الذهبية تحت سماء زرقاء",
    "Meknès: a grande porta monumental e as muralhas douradas sob um céu azul"
  ],
  "chef": [
    "Chefchaouen",
    "Chefchaouen",
    "Chefchaouen",
    "Chefchaouen",
    "Chefchaouen",
    "Chefchaouen",
    "شفشاون",
    "Chefchaouen"
  ],
  "chefDesc": [
    "Les ruelles bleues, au pied de la montagne.",
    "The blue alleys, at the foot of the mountain.",
    "De blauwe steegjes, aan de voet van de berg.",
    "Los callejones azules, al pie de la montaña.",
    "I vicoli blu, ai piedi della montagna.",
    "Die blauen Gassen, am Fuß des Berges.",
    "الأزقة الزرقاء، عند سفح الجبل.",
    "As ruelas azuis, ao pé da montanha."
  ],
  "chefAlt": [
    "Chefchaouen : une ruelle bleue fleurie, portes et murs peints en bleu, la montagne en arrière-plan",
    "Chefchaouen: a flowered blue alley, doors and walls painted blue, the mountain in the background",
    "Chefchaouen: een blauw steegje met bloemen, blauw geschilderde deuren en muren, de berg op de achtergrond",
    "Chefchaouen: un callejón azul con flores, puertas y muros pintados de azul, la montaña al fondo",
    "Chefchaouen: un vicolo blu fiorito, porte e muri dipinti di blu, la montagna sullo sfondo",
    "Chefchaouen: eine blaue Gasse mit Blumen, blau gestrichene Türen und Mauern, der Berg im Hintergrund",
    "شفشاون: زقاق أزرق مزهر، أبواب وجدران مطلية بالأزرق، والجبل في الخلفية",
    "Chefchaouen: uma ruela azul florida, portas e paredes pintadas de azul, a montanha ao fundo"
  ],
  "movement": [
    "Maroc en mouvement",
    "Morocco on the move",
    "Marokko in beweging",
    "Marruecos en movimiento",
    "Marocco in movimento",
    "Marokko in Bewegung",
    "المغرب يتحرك",
    "Marrocos em movimento"
  ],
  "movementDesc": [
    "Train à grande vitesse, ponts et tours nouvelles : le pays que tu retrouveras à ton retour.",
    "High-speed train, bridges and new towers: the country you'll find when you return.",
    "Hogesnelheidstrein, bruggen en nieuwe torens: het land dat je bij je terugkeer zult vinden.",
    "Tren de alta velocidad, puentes y torres nuevas: el país que encontrarás a tu vuelta.",
    "Treno ad alta velocità, ponti e torri nuove: il paese che ritroverai al tuo ritorno.",
    "Hochgeschwindigkeitszug, Brücken und neue Türme: das Land, das du bei deiner Rückkehr vorfinden wirst.",
    "قطار فائق السرعة وجسور وأبراج جديدة: البلد الذي ستجده عند عودتك.",
    "Comboio de alta velocidade, pontes e torres novas: o país que vais encontrar no teu regresso."
  ],
  "movementAlt": [
    "Le Maroc en mouvement : un train à grande vitesse, un pont moderne, une tour nouvelle et le drapeau marocain au bord du fleuve",
    "Morocco on the move: a high-speed train, a modern bridge, a new tower and the Moroccan flag by the river",
    "Marokko in beweging: een hogesnelheidstrein, een moderne brug, een nieuwe toren en de Marokkaanse vlag aan de rivier",
    "Marruecos en movimiento: un tren de alta velocidad, un puente moderno, una torre nueva y la bandera marroquí junto al río",
    "Il Marocco in movimento: un treno ad alta velocità, un ponte moderno, una torre nuova e la bandiera marocchina sul fiume",
    "Marokko in Bewegung: ein Hochgeschwindigkeitszug, eine moderne Brücke, ein neuer Turm und die marokkanische Flagge am Fluss",
    "المغرب يتحرك: قطار فائق السرعة وجسر حديث وبرج جديد وعلم المغرب على ضفة النهر",
    "Marrocos em movimento: um comboio de alta velocidade, uma ponte moderna, uma torre nova e a bandeira marroquina junto ao rio"
  ],
  "heritageNoteHtml": [
    "<b>Ancien et nouveau, même bled.</b> Bledna relie les deux : tes racines, ta famille, et le Maroc qui se construit.",
    "<b>Old and new, same bled.</b> Bledna connects both: your roots, your family, and the Morocco being built.",
    "<b>Oud en nieuw, dezelfde bled.</b> Bledna verbindt beide: je wortels, je familie en het Marokko dat wordt gebouwd.",
    "<b>Antiguo y nuevo, el mismo bled.</b> Bledna une ambos: tus raíces, tu familia y el Marruecos que se está construyendo.",
    "<b>Antico e nuovo, stesso bled.</b> Bledna unisce entrambi: le tue radici, la tua famiglia e il Marocco che si sta costruendo.",
    "<b>Alt und neu, dasselbe Bled.</b> Bledna verbindet beides: deine Wurzeln, deine Familie und das Marokko, das gerade entsteht.",
    "<b>القديم والجديد، بلاد واحدة.</b> تربط Bledna بينهما: جذورك وعائلتك والمغرب الذي يُبنى.",
    "<b>Antigo e novo, o mesmo bled.</b> A Bledna liga os dois: as tuas raízes, a tua família e o Marrocos que se está a construir."
  ],
  "trustHtml": [
    "<span class=\"g\">Gratuite</span> pour les Marocains du monde. Aucun achat ouvert à ce jour, aucune vente de données personnelles<span class=\"r\">.</span>",
    "<span class=\"g\">Free</span> for Moroccans worldwide. No purchases open at present, no sale of personal data<span class=\"r\">.</span>",
    "<span class=\"g\">Gratis</span> voor Marokkanen wereldwijd. Momenteel geen aankopen, geen verkoop van persoonsgegevens<span class=\"r\">.</span>",
    "<span class=\"g\">Gratuita</span> para los marroquíes del mundo. Sin compras activas ni venta de datos personales<span class=\"r\">.</span>",
    "<span class=\"g\">Gratuita</span> per i marocchini nel mondo. Nessun acquisto attivo, nessuna vendita di dati personali<span class=\"r\">.</span>",
    "<span class=\"g\">Kostenlos</span> für Marokkaner weltweit. Derzeit keine Käufe, kein Verkauf personenbezogener Daten<span class=\"r\">.</span>",
    "<span class=\"g\">مجانية</span> لمغاربة العالم. لا مشتريات متاحة حالياً ولا بيع للبيانات الشخصية<span class=\"r\">.</span>",
    "<span class=\"g\">Gratuita</span> para os marroquinos do mundo. Sem compras ativas nem venda de dados pessoais<span class=\"r\">.</span>"
  ],
  "privacyLabel": [
    "Tes données, sans détour",
    "Your data, no detours",
    "Je gegevens, zonder omwegen",
    "Tus datos, sin rodeos",
    "I tuoi dati, senza giri di parole",
    "Deine Daten, ohne Umwege",
    "بياناتك، دون مواربة",
    "Os teus dados, sem rodeios"
  ],
  "privacyTitle": [
    "Confidentialité.",
    "Privacy.",
    "Privacy.",
    "Privacidad.",
    "Privacy.",
    "Datenschutz.",
    "الخصوصية.",
    "Privacidade."
  ],
  "privacyLead": [
    "Ce que Bledna collecte, pourquoi, et comment garder la main.",
    "What Bledna collects, why, and how you stay in control.",
    "Wat Bledna verzamelt, waarom, en hoe je de controle houdt.",
    "Qué recopila Bledna, por qué, y cómo mantener el control.",
    "Cosa raccoglie Bledna, perché, e come mantenere il controllo.",
    "Was Bledna sammelt, warum, und wie du die Kontrolle behältst.",
    "ما تجمعه Bledna، ولماذا، وكيف تبقى أنت المتحكم.",
    "O que a Bledna recolhe, porquê, e como manteres o controlo."
  ],
  "privacyUpdated": [
    "Dernière mise à jour : 28/12/2026.",
    "Last updated: 28/12/2026.",
    "Laatst bijgewerkt: 28/12/2026.",
    "Última actualización: 28/12/2026.",
    "Ultimo aggiornamento: 28/12/2026.",
    "Zuletzt aktualisiert: 28.12.2026.",
    "آخر تحديث: 28/12/2026.",
    "Última atualização: 28/12/2026."
  ],
  "privacyNotice": [
    "",
    "The legal reference version of this privacy policy is the French text below. It is shown in French so that nothing is lost or distorted in translation. For any question, write to support@elmariniapp.com.",
    "De juridische referentieversie van dit privacybeleid is de Franse tekst hieronder. Hij wordt in het Frans getoond, zodat er in vertaling niets verloren gaat of wordt verdraaid. Voor vragen: support@elmariniapp.com.",
    "La versión jurídica de referencia de esta política de privacidad es el texto en francés que sigue. Se muestra en francés para que nada se pierda ni se distorsione en la traducción. Para cualquier pregunta, escribe a support@elmariniapp.com.",
    "La versione giuridica di riferimento di questa informativa sulla privacy è il testo francese qui sotto. Viene mostrato in francese affinché nulla vada perso o distorto in traduzione. Per qualsiasi domanda, scrivi a support@elmariniapp.com.",
    "Die rechtlich maßgebliche Fassung dieser Datenschutzerklärung ist der französische Text unten. Er wird auf Französisch gezeigt, damit in der Übersetzung nichts verloren geht oder verfälscht wird. Bei Fragen: support@elmariniapp.com.",
    "النسخة القانونية المرجعية لسياسة الخصوصية هذه هي النص الفرنسي أدناه. يُعرض بالفرنسية حتى لا يضيع أو يتحرّف أي شيء في الترجمة. لأي سؤال، راسل support@elmariniapp.com.",
    "A versão jurídica de referência desta política de privacidade é o texto em francês abaixo. É apresentado em francês para que nada se perca ou se distorça na tradução. Para qualquer pergunta, escreve para support@elmariniapp.com."
  ],
  "tocAria": [
    "Sommaire de la confidentialité",
    "Privacy contents",
    "Inhoud privacy",
    "Índice de privacidad",
    "Indice della privacy",
    "Inhaltsverzeichnis Datenschutz",
    "فهرس الخصوصية",
    "Índice de privacidade"
  ],
  "footerNavAria": [
    "Liens de pied de page",
    "Footer links",
    "Voettekstlinks",
    "Enlaces del pie de página",
    "Link a piè di pagina",
    "Links in der Fußzeile",
    "روابط أسفل الصفحة",
    "Ligações do rodapé"
  ],
  "terms": [
    "Conditions d'utilisation",
    "Terms of use",
    "Gebruiksvoorwaarden",
    "Condiciones de uso",
    "Condizioni d'uso",
    "Nutzungsbedingungen",
    "شروط الاستخدام",
    "Condições de utilização"
  ],
  "deleteAccount": [
    "Supprimer mon compte",
    "Delete my account",
    "Mijn account verwijderen",
    "Eliminar mi cuenta",
    "Elimina il mio account",
    "Mein Konto löschen",
    "حذف حسابي",
    "Eliminar a minha conta"
  ],
  "footTagline": [
    "Le Maroc, où que tu vives.",
    "Morocco, wherever you live.",
    "Marokko, waar je ook woont.",
    "Marruecos, vivas donde vivas.",
    "Il Marocco, ovunque tu viva.",
    "Marokko, wo immer du lebst.",
    "المغرب، أينما كنت تعيش.",
    "Marrocos, onde quer que vivas."
  ],
  "topHtml": [
    "Haut de page ↑",
    "Back to top ↑",
    "Naar boven ↑",
    "Volver arriba ↑",
    "Torna su ↑",
    "Nach oben ↑",
    "العودة إلى الأعلى ↑",
    "Voltar ao topo ↑"
  ],
  "langStorageNote": [
    "Ton choix de langue est conservé sur cet appareil.",
    "Your language choice is saved on this device.",
    "Je taalkeuze wordt op dit apparaat bewaard.",
    "Tu elección de idioma se guarda en este dispositivo.",
    "La tua scelta di lingua viene salvata su questo dispositivo.",
    "Deine Sprachwahl wird auf diesem Gerät gespeichert.",
    "يُحفظ اختيارك للغة على هذا الجهاز.",
    "A tua escolha de idioma fica guardada neste dispositivo."
  ],
  "copiedAddr": [
    "Adresse copiée : {addr}",
    "Address copied: {addr}",
    "Adres gekopieerd: {addr}",
    "Dirección copiada: {addr}",
    "Indirizzo copiato: {addr}",
    "Adresse kopiert: {addr}",
    "تم نسخ العنوان: {addr}",
    "Endereço copiado: {addr}"
  ],
  "writeUsAddr": [
    "Écris-nous à {addr}",
    "Write to us at {addr}",
    "Schrijf ons op {addr}",
    "Escríbenos a {addr}",
    "Scrivici a {addr}",
    "Schreib uns an {addr}",
    "راسلنا على {addr}",
    "Escreve-nos para {addr}"
  ],
  "copyEmailDone": [
    "Adresse copiée ✓",
    "Address copied ✓",
    "Adres gekopieerd ✓",
    "Dirección copiada ✓",
    "Indirizzo copiato ✓",
    "Adresse kopiert ✓",
    "تم نسخ العنوان ✓",
    "Endereço copiado ✓"
  ],
  "copyNoteDone": [
    "{addr} est copiée : colle-la dans ta messagerie et dis-nous ton métier, ta ville et ton activité.",
    "{addr} is copied: paste it into your mailbox and tell us your trade, your city and your business.",
    "{addr} is gekopieerd: plak het in je mailbox en vertel ons je beroep, je stad en je activiteit.",
    "{addr} está copiada: pégala en tu correo y dinos tu oficio, tu ciudad y tu actividad.",
    "{addr} è copiato: incollalo nella tua casella e dicci il tuo mestiere, la tua città e la tua attività.",
    "{addr} ist kopiert: Füge sie in dein Postfach ein und nenne uns deinen Beruf, deine Stadt und deine Tätigkeit.",
    "تم نسخ {addr}: الصقه في بريدك وأخبرنا بمهنتك ومدينتك ونشاطك.",
    "{addr} está copiado: cola-o no teu correio e diz-nos a tua profissão, a tua cidade e a tua atividade."
  ],
  "copyNoteFail": [
    "Écris-nous à {addr} depuis ta messagerie habituelle.",
    "Write to us at {addr} from your usual mailbox.",
    "Schrijf ons op {addr} vanuit je gewone mailbox.",
    "Escríbenos a {addr} desde tu correo habitual.",
    "Scrivici a {addr} dalla tua casella abituale.",
    "Schreib uns an {addr} aus deinem üblichen Postfach.",
    "راسلنا على {addr} من بريدك المعتاد.",
    "Escreve-nos para {addr} a partir do teu correio habitual."
  ],
  "legalLabel": [
    "TRANSPARENCE ET CONFIANCE",
    "TRANSPARENCY AND TRUST",
    "TRANSPARANTIE EN VERTROUWEN",
    "TRANSPARENCIA Y CONFIANZA",
    "TRASPARENZA E FIDUCIA",
    "TRANSPARENZ UND VERTRAUEN",
    "الشفافية والثقة",
    "TRANSPARÊNCIA E CONFIANÇA"
  ],
  "legalTitle": [
    "Tout savoir.",
    "Know where you stand.",
    "Alles weten.",
    "Todo claro.",
    "Tutto chiaro.",
    "Alles auf einen Blick.",
    "كل شيء بوضوح.",
    "Tudo claro."
  ],
  "legalLead": [
    "Nos engagements, tes droits et les règles de Bledna. Tous les documents sont ici, sans quitter cette page.",
    "Our commitments, your rights and Bledna’s rules. All documents are here, without leaving this page.",
    "Onze beloften, je rechten en de regels van Bledna. Alle documenten staan hier.",
    "Nuestros compromisos, tus derechos y las reglas de Bledna. Todos los documentos están aquí.",
    "I nostri impegni, i tuoi diritti e le regole di Bledna. Tutti i documenti sono qui.",
    "Unsere Verpflichtungen, deine Rechte und die Regeln von Bledna. Alle Dokumente sind hier.",
    "التزاماتنا وحقوقك وقواعد Bledna. كل الوثائق هنا دون مغادرة الصفحة.",
    "Os nossos compromissos, os teus direitos e as regras da Bledna. Todos os documentos estão aqui."
  ],
  "mentions": [
    "Mentions légales",
    "Legal notice",
    "Wettelijke vermeldingen",
    "Aviso legal",
    "Informazioni legali",
    "Impressum",
    "البيانات القانونية",
    "Menções legais"
  ],
  "charter": [
    "Charte communautaire",
    "Community guidelines",
    "Communityregels",
    "Normas de la comunidad",
    "Regole della community",
    "Community-Regeln",
    "ميثاق المجتمع",
    "Regras da comunidade"
  ],
  "legalAccess": [
    "Documents légaux",
    "Legal documents",
    "Juridische documenten",
    "Documentos legales",
    "Documenti legali",
    "Rechtliche Dokumente",
    "الوثائق القانونية",
    "Documentos legais"
  ],
  "legalChapter": [
    "Politique de confidentialité",
    "Privacy policy",
    "Privacybeleid",
    "Política de privacidad",
    "Informativa sulla privacy",
    "Datenschutzerklärung",
    "سياسة الخصوصية",
    "Política de privacidade"
  ],
  "languageLocal": [
    "Le choix de langue est enregistré uniquement sur cet appareil.",
    "The language preference is stored only on this device.",
    "De taalkeuze wordt alleen op dit apparaat opgeslagen.",
    "La preferencia de idioma se guarda solo en este dispositivo.",
    "La preferenza di lingua è salvata solo su questo dispositivo.",
    "Die Sprachwahl wird nur auf diesem Gerät gespeichert.",
    "يُحفظ اختيار اللغة على هذا الجهاز فقط.",
    "A preferência de idioma é guardada apenas neste dispositivo."
  ],
  "atlasPreview": [
    "APERÇU INTERACTIF · EN DÉVELOPPEMENT",
    "INTERACTIVE PREVIEW · IN DEVELOPMENT",
    "INTERACTIEF VOORBEELD · IN ONTWIKKELING",
    "VISTA INTERACTIVA · EN DESARROLLO",
    "ANTEPRIMA INTERATTIVA · IN SVILUPPO",
    "INTERAKTIVE VORSCHAU · IN ENTWICKLUNG",
    "معاينة تفاعلية · قيد التطوير",
    "PRÉ-VISUALIZAÇÃO INTERATIVA · EM DESENVOLVIMENTO"
  ],
  "marhabaLabel": [
    "VOYAGE · RETOUR AU MAROC",
    "TRAVEL · RETURN TO MOROCCO",
    "REIZEN · TERUG NAAR MAROKKO",
    "VIAJES · REGRESO A MARRUECOS",
    "VIAGGIO · RITORNO IN MAROCCO",
    "REISE · RÜCKKEHR NACH MAROKKO",
    "السفر · العودة إلى المغرب",
    "VIAGEM · REGRESSO A MARROCOS"
  ],
  "marhabaHeading": [
    "Opération Marhaba.",
    "Operation Marhaba.",
    "Operatie Marhaba.",
    "Operación Marhaba.",
    "Operazione Marhaba.",
    "Operation Marhaba.",
    "عملية مرحبا.",
    "Operação Marhaba."
  ],
  "marhabaLead": [
    "Prépare ton voyage vers le Maroc : démarches, transport et assistance. Bledna est une application indépendante. Les dates officielles de la prochaine édition restent à confirmer.",
    "Prepare your journey to Morocco: formalities, transport and assistance. Bledna is an independent app. Official dates for the next edition are still to be confirmed.",
    "Bereid je reis naar Marokko voor: formaliteiten, vervoer en hulp. Bledna is een onafhankelijke app. De officiële data van de volgende editie moeten nog worden bevestigd.",
    "Prepara tu viaje a Marruecos: trámites, transporte y asistencia. Bledna es una aplicación independiente. Las fechas oficiales de la próxima edición aún deben confirmarse.",
    "Prepara il viaggio in Marocco: pratiche, trasporto e assistenza. Bledna è un’app indipendente. Le date ufficiali della prossima edizione sono da confermare.",
    "Bereite deine Reise nach Marokko vor: Formalitäten, Verkehr und Unterstützung. Bledna ist eine unabhängige App. Offizielle Termine der nächsten Ausgabe sind noch zu bestätigen.",
    "استعد لرحلتك إلى المغرب: الإجراءات والنقل والمساعدة. Bledna تطبيق مستقل. المواعيد الرسمية للدورة القادمة لم تُؤكد بعد.",
    "Prepara a tua viagem a Marrocos: formalidades, transporte e assistência. A Bledna é uma aplicação independente. As datas oficiais da próxima edição ainda estão por confirmar."
  ],
  "marhabaLink": [
    "Consulter la source officielle",
    "Visit the official source",
    "Bekijk de officiële bron",
    "Consultar la fuente oficial",
    "Consultare la fonte ufficiale",
    "Zur offiziellen Quelle",
    "اطّلع على المصدر الرسمي",
    "Consultar a fonte oficial"
  ],
  "illustration": [
    "Illustration de présentation",
    "Illustrative image",
    "Illustratie",
    "Imagen ilustrativa",
    "Immagine illustrativa",
    "Illustration",
    "صورة توضيحية",
    "Imagem ilustrativa"
  ],
  "previewLabel": [
    "L’APPLICATION EN IMAGES",
    "THE APP IN PICTURES",
    "DE APP IN BEELD",
    "LA APP EN IMÁGENES",
    "L’APP IN IMMAGINI",
    "DIE APP IN BILDERN",
    "التطبيق بالصور",
    "A APP EM IMAGENS"
  ],
  "previewTitleHtml": [
    "Ton bled,<br><em>dans ta poche.</em>",
    "Your bled,<br><em>in your pocket.</em>",
    "Je bled,<br><em>in je zak.</em>",
    "Tu bled,<br><em>en tu bolsillo.</em>",
    "Il tuo bled,<br><em>in tasca.</em>",
    "Dein Bled,<br><em>in deiner Tasche.</em>",
    "بلادك،<br><em>في جيبك.</em>",
    "O teu bled,<br><em>no teu bolso.</em>"
  ],
  "previewLead": [
    "Retrouve les services du quotidien et l’annuaire professionnel dans une interface pensée pour les Marocains du monde.",
    "Find everyday services and the professional directory in an interface designed for Moroccans worldwide.",
    "Vind dagelijkse diensten en de professionele gids in een interface voor Marokkanen wereldwijd.",
    "Encuentra los servicios cotidianos y el directorio profesional en una interfaz pensada para los marroquíes del mundo.",
    "Trova i servizi quotidiani e l’elenco professionale in un’interfaccia pensata per i marocchini nel mondo.",
    "Finde Alltagsdienste und das Berufsverzeichnis in einer Oberfläche für Marokkaner weltweit.",
    "اعثر على الخدمات اليومية ودليل المهنيين في واجهة صُممت لمغاربة العالم.",
    "Encontra serviços do dia a dia e o diretório de profissionais numa interface pensada para os marroquinos do mundo."
  ],
  "previewNote": [
    "Captures réelles de la version testée sur Android, décembre 2026. La météo et le taux de change sont ceux de la capture.",
    "Actual screenshots of the Android test version, December 2026. Weather and exchange rates are from the captured moment.",
    "Echte screenshots van de Android-testversie, december 2026. Weer en wisselkoers gelden voor het moment van de opname.",
    "Capturas reales de la versión de prueba de Android, diciembre de 2026. El tiempo y el tipo de cambio son los de la captura.",
    "Schermate reali della versione di prova Android, dicembre 2026. Meteo e cambio sono quelli della schermata.",
    "Echte Screenshots der Android-Testversion, Dezember 2026. Wetter und Wechselkurs entsprechen dem Aufnahmezeitpunkt.",
    "لقطات حقيقية لنسخة أندرويد التجريبية، ديسمبر 2026. الطقس وسعر الصرف كما ظهرا وقت الالتقاط.",
    "Capturas reais da versão de teste Android, dezembro de 2026. A meteorologia e a taxa de câmbio correspondem à captura."
  ],
  "previewHome": [
    "Accueil",
    "Home",
    "Home",
    "Inicio",
    "Home",
    "Startseite",
    "الرئيسية",
    "Início"
  ],
  "previewPros": [
    "Annuaire Pros",
    "Professional directory",
    "Professionele gids",
    "Directorio profesional",
    "Elenco professionale",
    "Berufsverzeichnis",
    "دليل المهنيين",
    "Diretório profissional"
  ],
  "previewZoom": [
    "Agrandir la capture",
    "Enlarge screenshot",
    "Vergroot de schermafbeelding",
    "Ampliar captura",
    "Ingrandisci schermata",
    "Screenshot vergrößern",
    "تكبير اللقطة",
    "Ampliar captura"
  ],
  "previewClose": [
    "Fermer",
    "Close",
    "Sluiten",
    "Cerrar",
    "Chiudi",
    "Schließen",
    "إغلاق",
    "Fechar"
  ],
  "marhabaAlt": [
    "Illustration Bledna : traversée en ferry, valise, voiture et porte marocaine.",
    "Bledna illustration: ferry crossing, suitcase, car and Moroccan doorway.",
    "Bledna-illustratie: overtocht per veerboot, koffer, auto en Marokkaanse deur.",
    "Ilustración Bledna: travesía en ferri, maleta, coche y puerta marroquí.",
    "Illustrazione Bledna: traversata in traghetto, valigia, auto e porta marocchina.",
    "Bledna-Illustration: Fährüberfahrt, Koffer, Auto und marokkanische Tür.",
    "رسم توضيحي من Bledna: عبور بالعبّارة وحقيبة وسيارة وباب مغربي.",
    "Ilustração Bledna: travessia de ferry, mala, carro e porta marroquina."
  ]
};

  function base(code) {
    if (!code) return null;
    var b = String(code).toLowerCase().split("-")[0];
    return LANGS.indexOf(b) >= 0 ? b : null;
  }
  function detect() {
    var explicit = document.documentElement.getAttribute("data-page-lang");
    if (explicit && explicit !== "fr" && LANGS.indexOf(explicit) >= 0) return explicit;
    try {
      var saved = base(window.localStorage.getItem(STORE_KEY));
      if (saved) return saved;
    } catch (e) { /* stockage indisponible : on détecte */ }
    var prefs = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language];
    for (var i = 0; i < prefs.length; i++) {
      var b = base(prefs[i]);
      if (b) return b;
    }
    return "fr";
  }

  var current = detect();

  function t(key, vars) {
    var row = I18N[key];
    var idx = LANGS.indexOf(current);
    var str = row ? (row[idx] != null && row[idx] !== "" ? row[idx] : row[0]) : key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.split("{" + k + "}").join(vars[k]);
      });
    }
    return str;
  }

  function apply(lang, save) {
    if (LANGS.indexOf(lang) < 0) lang = "fr";
    current = lang;
    var root = document.documentElement;
    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.title = t("metaTitle");
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("metaDesc"));
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });
    var legalDocs = window.BlednaLegal && window.BlednaLegal[lang];
    if (legalDocs) document.querySelectorAll("[data-legal-doc]").forEach(function(panel) {
      panel.innerHTML = legalDocs[panel.getAttribute("data-legal-doc")];
      panel.setAttribute("lang", lang);
      panel.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    });
    var write = document.getElementById("writeBledna");
    if (write) {
      write.setAttribute("href", "mailto:support@elmariniapp.com?subject=" +
        encodeURIComponent(t("mailSubject")) + "&body=" + encodeURIComponent(t("mailBody")));
    }
    ["langSelectHeader", "langSelectMenu"].forEach(function (id) {
      var sel = document.getElementById(id);
      if (sel) sel.value = lang;
    });
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
    if (save) {
      try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* choix gardé pour la session */ }
    }
    document.dispatchEvent(new CustomEvent("bledna:language", { detail: { lang: lang } }));
  }

  ["langSelectHeader", "langSelectMenu"].forEach(function (id) {
    var sel = document.getElementById(id);
    if (sel) sel.addEventListener("change", function () { apply(sel.value, true); });
  });
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () { apply(btn.getAttribute("data-lang"), true); });
  });

  window.BlednaI18n = {
    t: t,
    apply: apply,
    get lang() { return current; },
    langs: LANGS.slice()
  };

  apply(current, false);
})();

(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var I18N = window.BlednaI18n || null;
  function T(key, vars){ return I18N ? I18N.t(key, vars) : key; }
  var finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---- smooth scroll (Lenis) ---- */
  var lenis = null;
  if(!reduced && window.Lenis){
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    var raf = function(time){ lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  function goTo(target){
    var d = target.matches && target.matches("details.legal-card") ? target : target.closest("details.legal-card");
    if (d) d.open = true;
    if(lenis){ lenis.scrollTo(target, { offset: -76, duration: 1.4 }); }
    else{ target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }); }
  }

  /* ---- hero title letters ---- */
  var h1 = document.getElementById("heroTitle");
  if(h1 && !reduced){
    var nodes = Array.prototype.slice.call(h1.childNodes);
    h1.textContent = "";
    var idx = 0;
    nodes.forEach(function(node){
      var text = node.textContent;
      var cls = node.nodeType === 1 ? node.className : "";
      text.split("").forEach(function(ch){
        var mask = document.createElement("span"); mask.className = "mask";
        var ltr = document.createElement("span"); ltr.className = "ltr " + cls;
        ltr.textContent = ch; ltr.style.transitionDelay = (0.08 + idx * 0.07) + "s";
        mask.appendChild(ltr); h1.appendChild(mask); idx++;
      });
    });
    requestAnimationFrame(function(){ requestAnimationFrame(function(){
      h1.querySelectorAll(".ltr").forEach(function(l){ l.classList.add("in"); });
    });});
  }

  /* ---- reveals ---- */
  var revealIO = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add("in"); revealIO.unobserve(e.target); }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px 18% 0px" });
  document.querySelectorAll(".reveal, .reveal-img").forEach(function(el){
    if(reduced || !("IntersectionObserver" in window)){ el.classList.add("in"); } else { revealIO.observe(el); }
  });

  /* ---- progress + parallax (single rAF) ---- */
  var bar = document.getElementById("progressBar");
  var topBar = document.querySelector("body > header");
  var parallaxImgs = Array.prototype.slice.call(document.querySelectorAll(".parallax"));
  var ticking = false;
  function onScrollFrame(){
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || 0;
    if(topBar){ topBar.classList.toggle("is-scrolled", y > 8); }
    if(bar){ bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")"; }
    if(!reduced){
      parallaxImgs.forEach(function(img){
        var r = img.parentElement.getBoundingClientRect();
        if(r.bottom < 0 || r.top > window.innerHeight) return;
        var progress = (window.innerHeight - r.top) / (window.innerHeight + r.height);
        var shift = (progress - 0.5) * -9;
        img.style.transform = "translateY(" + shift.toFixed(2) + "%)";
      });
    }
  }
  function requestFrame(){ if(!ticking){ ticking = true; requestAnimationFrame(onScrollFrame); } }
  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame);
  onScrollFrame();

  /* ---- menu overlay ---- */
  var menu = document.getElementById("menu");
  var burger = document.getElementById("burger");
  var menuClose = document.getElementById("menuClose");
  function setMenu(open){
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", T(open ? "closeMenu" : "openMenu"));
    menu.querySelectorAll("nav a").forEach(function(a, i){
      a.style.transitionDelay = open ? (0.12 + i * 0.06) + "s" : "0s";
    });
    if(lenis){ open ? lenis.stop() : lenis.start(); }
    document.body.style.overflow = open ? "hidden" : "";
    if(open){ menuClose.focus(); } else { burger.focus(); }
  }
  burger.addEventListener("click", function(){ setMenu(true); });
  menuClose.addEventListener("click", function(){ setMenu(false); });
  document.addEventListener("keydown", function(e){
    if(e.key === "Escape" && menu.classList.contains("open")) setMenu(false);
  });
  document.addEventListener("bledna:language", function(){
    burger.setAttribute("aria-label", T(menu.classList.contains("open") ? "closeMenu" : "openMenu"));
  });

  /* ---- anchor navigation ---- */
  document.addEventListener("click", function(e){
      var a = e.target.closest && e.target.closest('a[href^="#"]');
      if(!a) return;
      var id = a.getAttribute("href");
      if(id.length < 2) return;
      var target = document.querySelector(id);
      if(!target) return;
      e.preventDefault();
      if(menu.classList.contains("open")){
        setMenu(false);
        setTimeout(function(){ goTo(target); }, reduced ? 0 : 420);
      } else { goTo(target); }
      if(a.className === "skip-link"){ target.focus({ preventScroll: true }); }
      history.replaceState(null, "", id);
  });

  /* ---- Échanges live : démonstration interactive (exemples) ---- */
  (function(){
    var thread = document.getElementById("threadMessages");
    if(!thread) return;
    var roomTitle = document.getElementById("roomTitle");
    var roomBtns = Array.prototype.slice.call(document.querySelectorAll(".room-btn"));
    var soundBtnE = document.getElementById("echangesSound");
    var soundOnE = false, ctxE = null;
    function toneE(freq, delay, dur, vol){
      if(!soundOnE || reduced) return;
      try{
        if(!ctxE){
          var AC = window.AudioContext || window.webkitAudioContext;
          if(!AC) return;
          ctxE = new AC();
        }
        if(ctxE.state === "suspended"){ var pr = ctxE.resume(); if(pr && pr.catch) pr.catch(function(){}); }
        var t0 = ctxE.currentTime + (delay || 0);
        var osc = ctxE.createOscillator(), gain = ctxE.createGain();
        osc.type = "sine"; osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0, t0);
        gain.gain.linearRampToValueAtTime(vol || 0.045, t0 + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.2));
        osc.connect(gain); gain.connect(ctxE.destination);
        osc.start(t0); osc.stop(t0 + (dur || 0.2) + 0.05);
      }catch(err){}
    }
    function popE(){ toneE(620, 0, .15); }
    function chimeE(){ toneE(880, 0, .26); toneE(1174, .09, .32); }

    var ROOMS = {
      casablanca: { cityKey: "cityCasablanca", topicKey: "topicReturn", messages: [
        { name:"Yasmine", city:"Lyon", init:"Y", cls:"a1", textKey:"msgCasa1" },
        { name:"Karim", cityKey:"cityBrussels", init:"K", cls:"a2", voice:14 },
        { name:"Salma", cityKey:"cityMontreal", init:"S", cls:"a3",
          text:"Labas, kidayr ? Ana jaya l'Maroc f'chhar jay, bghit nchouf dar l'famila.",
          transKey:"msgCasaTrans" }
      ]},
      rabat: { cityKey: "cityRabat", topicKey: "topicAdmin", messages: [
        { name:"Omar", city:"Paris", init:"O", cls:"a2", textKey:"msgRabat1" },
        { name:"Nadia", city:"Marseille", init:"N", cls:"a1", voice:11 },
        { name:"Youssef", city:"Toronto", init:"Y", cls:"a4",
          text:"Choukran bzzaf, l'warqa dyali wajda, ghadi nemchi gheda incha'Allah.",
          transKey:"msgRabatTrans" }
      ]},
      marrakech: { cityKey: "cityMarrakech", topicKey: "topicRealEstate", messages: [
        { name:"Sara", cityKey:"cityBrussels", init:"S", cls:"a3", textKey:"msgMarra1" },
        { name:"Mehdi", city:"Lyon", init:"M", cls:"a1", voice:16 },
        { name:"Khadija", city:"Amsterdam", init:"K", cls:"a2",
          text:"Ana bghit dar qriba l'medina, walakin khassni wahed thiqa ychoufha liya.",
          transKey:"msgMarraTrans" }
      ]},
      tanger: { cityKey: "cityTangier", topicKey: "topicTravel", messages: [
        { name:"Adam", cityKey:"cityGeneva", init:"A", cls:"a4", textKey:"msgTangier1" },
        { name:"Lina", city:"Lille", init:"L", cls:"a2", voice:9 },
        { name:"Rachid", city:"Madrid", init:"R", cls:"a1",
          text:"Safar saïd l'kolchi ! Ghadi nwaslou nhar l'jemaa, nchoufoukom temma.",
          transKey:"msgTangierTrans" }
      ]}
    };
    var currentRoom = "casablanca";
    var WAVE_H = [38,62,45,80,55,95,70,42,88,60,100,52,74,40,84,58,92,48,66,78,44,90,56,72,50,82,64,46];
    var playing = null; /* {timer, el, btn, timeEl, dur, elapsed} */
    function fmt(s){ s = Math.max(0, Math.ceil(s)); return "0:" + (s < 10 ? "0" : "") + s; }
    function stopVoice(reset){
      if(!playing) return;
      clearInterval(playing.timer);
      playing.el.classList.remove("playing");
      playing.btn.innerHTML = playIcon();
      playing.btn.setAttribute("aria-label", T("voicePlayAria", { name: playing.name || "" }));
      if(reset){
        playing.timeEl.textContent = fmt(playing.dur);
        playing.bars.forEach(function(b){ b.classList.remove("played"); });
      }
      playing = null;
    }
    function playIcon(){ return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>'; }
    function pauseIcon(){ return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6.5" y="5" width="4" height="14" rx="1.2"/><rect x="13.5" y="5" width="4" height="14" rx="1.2"/></svg>'; }
    function heartBtn(label){
      var b = document.createElement("button");
      b.type = "button"; b.className = "mini-btn"; b.setAttribute("aria-pressed", "false");
      b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20.5S4 15.5 4 9.6A4.4 4.4 0 0 1 12 6a4.4 4.4 0 0 1 8 3.6c0 5.9-8 10.9-8 10.9z"/></svg><span></span>';
      b.querySelector('span').textContent = label;
      b.addEventListener("click", function(){
        var on = b.getAttribute("aria-pressed") !== "true";
        b.setAttribute("aria-pressed", on ? "true" : "false");
        if(on) popE();
      });
      return b;
    }
    function renderRoom(key){
      stopVoice(true);
      var room = ROOMS[key];
      if(!room) return;
      currentRoom = key;
      roomTitle.textContent = T(room.cityKey) + " · " + T(room.topicKey);
      thread.innerHTML = "";
      room.messages.forEach(function(m){
        var wrap = document.createElement("div"); wrap.className = "msg";
        var av = document.createElement("span"); av.className = "avatar " + m.cls;
        av.textContent = m.init; av.setAttribute("aria-hidden", "true");
        var body = document.createElement("div"); body.className = "msg-body";
        var meta = document.createElement("div"); meta.className = "msg-meta";
        var nm = document.createElement("b"); nm.textContent = m.name;
        var ct = document.createElement("span"); ct.className = "city";
        ct.textContent = "· " + (m.cityKey ? T(m.cityKey) : m.city);
        var ex = document.createElement("span"); ex.className = "ex-badge"; ex.textContent = T("example");
        meta.appendChild(nm); meta.appendChild(ct); meta.appendChild(ex);
        body.appendChild(meta);
        if(m.voice){
          var v = document.createElement("div"); v.className = "voice";
          var btn = document.createElement("button");
          btn.type = "button"; btn.className = "voice-play"; btn.innerHTML = playIcon();
          btn.setAttribute("aria-label", T("voicePlayAria", { name: m.name }));
          var wave = document.createElement("span"); wave.className = "wave"; wave.setAttribute("aria-hidden", "true");
          var bars = WAVE_H.map(function(h, i){
            var bar = document.createElement("i");
            bar.style.setProperty("--h", h + "%");
            bar.style.setProperty("--i", i);
            wave.appendChild(bar);
            return bar;
          });
          var time = document.createElement("span"); time.className = "voice-time";
          time.textContent = fmt(m.voice);
          v.appendChild(btn); v.appendChild(wave); v.appendChild(time);
          body.appendChild(v);
          btn.addEventListener("click", function(){
            if(playing && playing.el === v){ stopVoice(false); return; }
            stopVoice(true);
            popE();
            v.classList.add("playing");
            btn.innerHTML = pauseIcon();
            btn.setAttribute("aria-label", T("voicePauseAria"));
            var elapsed = 0;
            var timer = setInterval(function(){
              elapsed += 0.1;
              var ratio = Math.min(1, elapsed / m.voice);
              bars.forEach(function(b, i){ b.classList.toggle("played", i / bars.length <= ratio); });
              time.textContent = fmt(m.voice - elapsed);
              if(elapsed >= m.voice){ stopVoice(true); chimeE(); }
            }, 100);
            playing = { timer: timer, el: v, btn: btn, timeEl: time, dur: m.voice, bars: bars, name: m.name };
          });
        } else {
          var p = document.createElement("p"); p.className = "msg-text";
          p.textContent = m.textKey ? T(m.textKey) : m.text;
          body.appendChild(p);
          if(m.transKey){
            var tr = document.createElement("div"); tr.className = "translation";
            var lab = document.createElement("small"); lab.textContent = T("translation");
            tr.appendChild(lab);
            tr.appendChild(document.createTextNode(T(m.transKey)));
            body.appendChild(tr);
            var actions0 = document.createElement("div"); actions0.className = "msg-actions";
            var tBtn = document.createElement("button");
            tBtn.type = "button"; tBtn.className = "mini-btn"; tBtn.setAttribute("aria-expanded", "false");
            tBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z"/></svg><span></span>';
            tBtn.querySelector('span').textContent = T("translate");
            tBtn.addEventListener("click", function(){
              var open = tr.classList.toggle("open");
              tBtn.setAttribute("aria-expanded", open ? "true" : "false");
              tBtn.querySelector('span').textContent = open ? T("hideTranslation") : T("translate");
              if(open) popE();
            });
            actions0.appendChild(tBtn);
            actions0.appendChild(heartBtn(T("like")));
            actions0.appendChild(heartBtn(T("thanks")));
            body.appendChild(actions0);
          }
        }
        if(!m.transKey){
          var actions = document.createElement("div"); actions.className = "msg-actions";
          actions.appendChild(heartBtn(T("like")));
          actions.appendChild(heartBtn(T("thanks")));
          body.appendChild(actions);
        }
        wrap.appendChild(av); wrap.appendChild(body);
        thread.appendChild(wrap);
      });
    }
    renderRoom("casablanca");
    roomBtns.forEach(function(b){
      b.addEventListener("click", function(){
        roomBtns.forEach(function(x){ x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        renderRoom(b.getAttribute("data-room"));
        popE();
      });
    });
    function updateSoundBtnE(){
      if(!soundBtnE) return;
      soundBtnE.setAttribute("aria-pressed", soundOnE ? "false" : "true");
      soundBtnE.setAttribute("aria-label", T(soundOnE ? "soundMuteAria" : "soundEnableAria"));
      soundBtnE.querySelector('span').textContent = T(soundOnE ? "soundOn" : "soundOff");
    }
    updateSoundBtnE();
    if(soundBtnE){
      soundBtnE.addEventListener("click", function(){
        soundOnE = !soundOnE;
        updateSoundBtnE();
        if(soundOnE) chimeE();
      });
    }

    /* live de démonstration */
    var screen = document.getElementById("liveScreen");
    var guestTile = document.getElementById("guestTile");
    var liveStatus = document.getElementById("liveStatus");
    var micBtn = document.getElementById("micBtn");
    var camBtn = document.getElementById("camBtn");
    var guestBtn = document.getElementById("guestBtn");
    var micMuted = false, camOff = false, guestOn = false;
    function liveText(){
      liveStatus.textContent = T("liveStatusTpl", {
        mic: T(micMuted ? "stateOffM" : "stateOn"),
        cam: T(camOff ? "stateOffF" : "stateOnF"),
        guest: T(guestOn ? "guestOnTxt" : "guestOffTxt")
      });
    }
    function updateLiveControls(){
      if(micBtn){
        micBtn.setAttribute("aria-pressed", micMuted ? "true" : "false");
        micBtn.querySelector('span').textContent = T(micMuted ? "micOff" : "micOn");
      }
      if(camBtn){
        camBtn.setAttribute("aria-pressed", camOff ? "true" : "false");
        camBtn.querySelector('span').textContent = T(camOff ? "camOff" : "camOn");
      }
      if(guestBtn){
        guestBtn.setAttribute("aria-pressed", guestOn ? "true" : "false");
        guestBtn.querySelector('span').textContent = T(guestOn ? "guestDown" : "guestUp");
      }
      liveText();
    }
    updateLiveControls();
    if(micBtn) micBtn.addEventListener("click", function(){
      micMuted = !micMuted;
      updateLiveControls(); popE();
    });
    if(camBtn) camBtn.addEventListener("click", function(){
      camOff = !camOff;
      screen.classList.toggle("cam-off", camOff);
      updateLiveControls(); popE();
    });
    if(guestBtn) guestBtn.addEventListener("click", function(){
      guestOn = !guestOn;
      guestTile.classList.toggle("on", guestOn);
      updateLiveControls();
      if(guestOn) chimeE(); else popE();
    });

    /* commentaires qui défilent (exemples), seulement quand le live est visible */
    var commentsBox = document.getElementById("liveComments");
    var POOL = [
      ["Sara", "cityBrussels", "comment1"],
      ["Mehdi", null, "comment2", "Lyon"],
      ["Khadija", "cityMontreal", "comment3"],
      ["Omar", null, "comment4", "Paris"],
      ["Lina", null, "comment5", "Lille"],
      ["Adam", "cityGeneva", "comment6"],
      ["Nadia", null, "comment7", "Marseille"]
    ];
    function commentEl(item){
      var p = document.createElement("p"); p.className = "live-comment";
      var b = document.createElement("b");
      b.textContent = T("example") + " · " + item[0] + " (" + (item[1] ? T(item[1]) : item[3]) + ")";
      p.appendChild(b);
      p.appendChild(document.createTextNode(" — " + T(item[2])));
      return p;
    }
    function renderInitialComments(){
      if(!commentsBox) return;
      commentsBox.innerHTML = "";
      POOL.slice(0, 3).forEach(function(item){ commentsBox.appendChild(commentEl(item)); });
      poolIdx = 3;
    }
    var poolIdx = 3, commentsVisible = false;
    renderInitialComments();
    if(commentsBox && "IntersectionObserver" in window){
      new IntersectionObserver(function(entries){
        entries.forEach(function(en){ commentsVisible = en.isIntersecting; });
      }, { threshold: 0.25 }).observe(screen);
    } else { commentsVisible = true; }
    if(!reduced){
      setInterval(function(){
        if(!commentsVisible || document.hidden || !commentsBox) return;
        var item = POOL[poolIdx % POOL.length]; poolIdx++;
        commentsBox.appendChild(commentEl(item));
        while(commentsBox.children.length > 3) commentsBox.removeChild(commentsBox.firstChild);
      }, 3800);
    }
    document.addEventListener("bledna:language", function(){
      renderRoom(currentRoom);
      updateSoundBtnE();
      updateLiveControls();
      renderInitialComments();
    });
  })();

  /* ---- Atlas : machine à états animée ---- */
  var stage = document.getElementById("atlasStage");
  var bot = document.getElementById("atlasBot");
  var say = document.getElementById("atlasSay");
  var statusEl = document.getElementById("atlasStatus");
  var soundBtn = document.getElementById("atlasSound");

  var STATUS = {
    idle: "statusIdle", wave: "statusWave", listening: "statusListening",
    thinking: "statusThinking", speaking: "statusSpeaking", shrug: "statusShrug",
    dance: "statusHappy", jump: "statusHappy", hop: "statusHappy", spin: "statusHappy",
    surprise: "statusSurprise",
    stretch: "statusStretch", sleep: "statusSleep", wake: "statusWake"
  };

  /* sons discrets, jamais avant une interaction */
  var audioCtx = null, soundOn = false, interacted = false;
  function ensureAudio(){
    if(!soundOn) return null;
    try{
      if(!audioCtx){
        var AC = window.AudioContext || window.webkitAudioContext;
        if(!AC) return null;
        audioCtx = new AC();
      }
      if(audioCtx.state === "suspended"){
        var pr = audioCtx.resume();
        if(pr && pr.catch) pr.catch(function(){});
      }
      return audioCtx;
    }catch(err){ return null; }
  }
  function tone(freq, delay, dur, type, vol){
    var ctx = null;
    try{ ctx = ensureAudio(); }catch(err){ return; }
    if(!ctx) return;
    var t0 = ctx.currentTime + (delay || 0);
    var osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = type || "sine"; osc.frequency.setValueAtTime(freq, t0);
    gain.gain.setValueAtTime(0, t0);
    gain.gain.linearRampToValueAtTime(vol || 0.055, t0 + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + (dur || 0.22));
    try{
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + (dur || 0.22) + 0.05);
    }catch(err){}
  }
  function sound(name){
    if(!interacted || !soundOn || reduced) return;
    if(name === "pop"){ tone(540, 0, .16); tone(810, .07, .2); }
    else if(name === "chime"){ tone(880, 0, .3); tone(1174, .1, .38); }
    else if(name === "think"){ tone(660, 0, .18); tone(660, .22, .18); }
    else if(name === "dance"){ [523,659,784,1046,784,1046].forEach(function(f,i){ tone(f, i*.16, .26, "triangle", .05); }); }
    else if(name === "spin"){ [440,587,880].forEach(function(f,i){ tone(f, i*.11, .24, "triangle", .045); }); }
    else if(name === "shrug"){ tone(440, 0, .22); tone(392, .16, .3); }
    else if(name === "sleep"){ tone(392, 0, .5, "sine", .035); tone(330, .35, .7, "sine", .03); }
    else if(name === "wake"){ tone(659, 0, .2); tone(988, .1, .34); }
    else if(name === "stretch"){ tone(392, 0, .6, "sine", .04); tone(587, .4, .5, "sine", .04); }
  }
  function updateAtlasSoundBtn(){
    if(!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", soundOn ? "false" : "true");
    soundBtn.setAttribute("aria-label", T(soundOn ? "atlasMuteAria" : "atlasEnableAria"));
  }
  updateAtlasSoundBtn();
  if(soundBtn){
    soundBtn.addEventListener("click", function(){
      interacted = true;
      soundOn = !soundOn;
      updateAtlasSoundBtn();
      if(soundOn) sound("chime");
      poke();
    });
  }

  function burst(){}

  /* poses */
  var IDLE = { armL: 0, armR: 0, headR: 0, headY: 0, bodyY: 0, bodyR: 0, eyeY: 1, eyeS: 1, spinY: 0 };
  var pose = Object.assign({}, IDLE);
  var target = Object.assign({}, IDLE);
  var state = "idle", stateUntil = 0, stateStart = 0;
  var gaze = { x: 0, y: 0 }, gazeTarget = { x: 0, y: 0 }, lastPointer = 0, nextWander = 0;
  var blinkAt = performance.now() + 1800, blinkPhase = -1;
  var lastInteract = performance.now(), wokeAt = 0, greeted = false, visible = false, rafId = null, lastFrame = 0;
  var idleSince = performance.now(), nextGestureAt = 0, lastHoverAt = 0, hoverAlt = false, surpriseTimer = null;
  var typeTimer = null, speakDoneTimer = null;

  function setState(name, durMs){
    state = name; stateStart = performance.now();
    if(name === "idle") idleSince = stateStart;
    stateUntil = durMs ? stateStart + durMs : 0;
    if(stage){
      stage.setAttribute("data-state", name);
      stage.classList.toggle("arm-front", name === "wave" || name === "dance" || name === "stretch" || name === "jump");
    }
    if(statusEl && STATUS[name]) statusEl.textContent = T(STATUS[name]);
  }
  function poke(){
    lastInteract = performance.now();
    if(state === "sleep") wake();
  }
  function wake(){
    wokeAt = performance.now();
    lastInteract = wokeAt;
    nextGestureAt = wokeAt + 6500;
    setState("wake", 900); sound("wake"); burst();
    target = Object.assign({}, IDLE, { eyeS: 1.28, armR: -120 });
    setTimeout(function(){ if(state === "wake") doWave(1500); }, 650);
  }
  function doWave(dur, silent){
    dur = dur || 2400;
    setState("wave", dur);
    if(interacted && !silent) sound("chime");
    nextGestureAt = performance.now() + dur + 5200 + Math.random() * 4200;
  }
  /* geste spontané ou provoqué ; auto = Atlas bouge tout seul, sans repousser le dodo */
  function action(name, opts){
    opts = opts || {};
    if(!opts.auto) poke();
    var dur = { dance: 3400, spin: 1150, jump: 950, hop: 720, stretch: 2300, wave: 2400, shrug: 1900 }[name] || 1500;
    if(reduced){ setState(name, 1200); setTimeout(function(){ setState("idle"); }, 1250); return; }
    if(name === "wave"){ doWave(dur, opts.silent); return; }
    setState(name, dur);
    if(!opts.silent){
      if(name === "dance"){ sound("dance"); burst(); setTimeout(burst, 1100); setTimeout(burst, 2200); }
      else if(name === "spin") sound("spin");
      else if(name === "jump" || name === "hop") sound("pop");
      else if(name === "stretch") sound("stretch");
      else if(name === "shrug") sound("shrug");
    }
    nextGestureAt = performance.now() + dur + 5200 + Math.random() * 4200;
  }

  function speak(text, thenState){
    if(!say) return;
    clearInterval(typeTimer); clearTimeout(speakDoneTimer);
    if(reduced){ say.textContent = text; setState(thenState || "idle"); return; }
    setState("speaking");
    say.innerHTML = '<span class="caret" aria-hidden="true"></span>';
    var i = 0;
    typeTimer = setInterval(function(){
      i += 2;
      say.innerHTML = "";
      say.appendChild(document.createTextNode(text.slice(0, i)));
      var caret = document.createElement("span");
      caret.className = "caret"; caret.setAttribute("aria-hidden", "true");
      say.appendChild(caret);
      if(i >= text.length){
        clearInterval(typeTimer);
        say.textContent = text;
        speakDoneTimer = setTimeout(function(){
          if(state === "speaking"){
            setState(thenState || "idle");
            if(thenState === "shrug") sound("shrug");
          }
        }, 900);
      }
    }, 22);
  }

  /* boucle d'animation */
  function frame(now){
    rafId = requestAnimationFrame(frame);
    var dt = Math.min(50, now - (lastFrame || now)); lastFrame = now;
    var t = now / 1000;

    if(stateUntil && now > stateUntil && state !== "sleep"){
      setState("idle"); target = Object.assign({}, IDLE);
    }
    /* dodo après inactivité, seulement si la section est visible */
    if(visible && state === "idle" && greeted && now - lastInteract > 22000){
      setState("sleep"); sound("sleep");
    }
    /* Atlas bouge tout seul : petit geste spontané, espacé, jamais en boucle */
    if(visible && greeted && state === "idle" && nextGestureAt && now > nextGestureAt
       && now - idleSince > 3800 && now - lastInteract < 19000){
      var roll = Math.random();
      var gesture = roll < .34 ? "wave" : roll < .60 ? "stretch" : roll < .88 ? "hop" : "spin";
      action(gesture, { silent: true, auto: true });
    }

    /* cibles selon l'état */
    var tg = Object.assign({}, IDLE);
    var prog = stateUntil ? Math.min(1, (now - stateStart) / Math.max(1, stateUntil - stateStart)) : 0;
    if(state === "wave"){
      tg.armR = -136 + Math.sin(t * 10) * 17; tg.armL = 14;
      tg.headR = -4; tg.eyeY = .6; tg.bodyY = -3;
    } else if(state === "thinking"){
      tg.armL = -110; tg.armR = 8; tg.headR = 7; tg.headY = 3; tg.eyeY = .82;
      gazeTarget = { x: -.75, y: -.8 };
    } else if(state === "speaking"){
      tg.armR = -84 + Math.sin(t * 5.2) * 7; tg.armL = 10;
      tg.headR = -3 + Math.sin(t * 2.6) * 1.6; tg.eyeY = .85;
      gazeTarget = { x: .85, y: .1 };
    } else if(state === "listening"){
      tg.headR = 6; tg.headY = 2; tg.eyeS = 1.16; tg.armL = 6; tg.armR = -6;
    } else if(state === "shrug"){
      var s = Math.sin(Math.min(1, prog * 1.15) * Math.PI);
      tg.armL = 44 * s; tg.armR = -44 * s; tg.headR = -6 * s; tg.bodyY = -5 * s; tg.eyeY = .78;
      gazeTarget = { x: -.6, y: -.25 };
    } else if(state === "dance"){
      tg.armL = 118 + Math.sin(t * 7.4) * 46;
      tg.armR = -118 + Math.sin(t * 7.4 + Math.PI) * 46;
      tg.bodyR = Math.sin(t * 7.4) * 4.6;
      tg.bodyY = -11 * Math.abs(Math.sin(t * 7.4));
      tg.headR = Math.sin(t * 3.7) * 6.5; tg.eyeY = .58;
    } else if(state === "surprise"){
      tg.eyeS = 1.38; tg.eyeY = 1; tg.headY = -4; tg.headR = -3;
      tg.bodyY = -7; tg.armL = 54; tg.armR = -54;
    } else if(state === "hop"){
      var h = Math.sin(prog * Math.PI);
      tg.bodyY = -30 * h; tg.armL = 88 * h; tg.armR = -88 * h;
      tg.headY = -3 * h; tg.eyeY = .6; tg.eyeS = 1.08;
    } else if(state === "jump"){
      var j = Math.sin(prog * Math.PI);
      tg.bodyY = -54 * j; tg.armL = 148 * j; tg.armR = -148 * j;
      tg.headY = -4 * j; tg.eyeY = .55; tg.eyeS = 1.1;
    } else if(state === "spin"){
      var e = 1 - Math.pow(1 - prog, 3);
      tg.spinY = e * 360; tg.armL = 62; tg.armR = -62;
      tg.bodyY = -16 * Math.sin(prog * Math.PI); tg.eyeY = .6;
    } else if(state === "stretch"){
      var st = Math.sin(Math.min(1, prog * 1.08) * Math.PI);
      tg.armL = 162 * st; tg.armR = -162 * st;
      tg.headY = -7 * st; tg.bodyY = -9 * st;
      tg.eyeY = prog > .25 && prog < .72 ? .08 : 1;
    } else if(state === "sleep"){
      tg.headR = 8.5; tg.headY = 11; tg.bodyY = 5;
      tg.armL = 9; tg.armR = -9; tg.eyeY = .06;
      gazeTarget = { x: 0, y: .5 };
    } else if(state === "wake"){
      tg.eyeS = 1.28; tg.armR = -118; tg.headR = -5; tg.bodyY = -8;
    }
    if(state === "idle" && now - lastPointer > 2600 && now > nextWander){
      nextWander = now + 2400 + Math.random() * 2200;
      gazeTarget = { x: (Math.random() * 2 - 1) * .8, y: (Math.random() * 2 - 1) * .55 };
    }

    /* lissage ressort */
    var k = Math.min(1, dt * 0.011);
    ["armL","armR","headR","headY","bodyY","bodyR","eyeY","eyeS"].forEach(function(key){
      pose[key] += (tg[key] - pose[key]) * k;
    });
    pose.spinY = tg.spinY;
    gaze.x += (gazeTarget.x - gaze.x) * Math.min(1, dt * 0.008);
    gaze.y += (gazeTarget.y - gaze.y) * Math.min(1, dt * 0.008);

    /* clignement naturel (parfois double) */
    var blinkMul = 1;
    if(state !== "sleep"){
      if(blinkPhase < 0 && now > blinkAt) blinkPhase = now;
      if(blinkPhase >= 0){
        var bp = (now - blinkPhase) / 190;
        if(bp >= 1){
          blinkPhase = -1;
          blinkAt = now + (Math.random() < .22 ? 330 : 2300 + Math.random() * 3200);
        } else blinkMul = 1 - Math.sin(bp * Math.PI) * .94;
      }
    }

    /* respiration + micro-mouvements */
    var sleepy = state === "sleep";
    var breath = Math.sin(t * (sleepy ? 1.05 : 1.65)) * (sleepy ? 4.4 : 3.1);
    var microR = state === "idle" ? Math.sin(t * .83) * 1.15 + Math.sin(t * .37) * .8 : 0;
    var headFollowR = (state === "idle" || state === "listening" || state === "wave" || state === "hop") ? gaze.x * 3.2 : 0;
    var headFollowX = (state === "idle" || state === "listening" || state === "wave" || state === "hop") ? gaze.x * 5 : 0;

    if(bot){
      var stl = bot.style;
      stl.setProperty("--arm-l", pose.armL.toFixed(2) + "deg");
      stl.setProperty("--arm-r", pose.armR.toFixed(2) + "deg");
      stl.setProperty("--head-r", (pose.headR + microR + headFollowR).toFixed(2) + "deg");
      stl.setProperty("--head-x", headFollowX.toFixed(2) + "px");
      stl.setProperty("--head-y", (pose.headY + breath * .45).toFixed(2) + "px");
      stl.setProperty("--body-y", (pose.bodyY + breath).toFixed(2) + "px");
      stl.setProperty("--body-r", pose.bodyR.toFixed(2) + "deg");
      stl.setProperty("--spin-y", pose.spinY.toFixed(1) + "deg");
      stl.setProperty("--gx", (gaze.x * 7.5).toFixed(2) + "px");
      stl.setProperty("--gy", (gaze.y * 5.5).toFixed(2) + "px");
      stl.setProperty("--eye-y", Math.max(.04, pose.eyeY * blinkMul).toFixed(3));
      stl.setProperty("--eye-s", pose.eyeS.toFixed(3));
      stl.setProperty("--star-o", (0.3 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.1))).toFixed(3));
    }
    if(stage){
      var lift = Math.max(0, -(pose.bodyY + breath));
      stage.style.setProperty("--shadow-s", (1 - Math.min(.34, lift * .006)).toFixed(3));
      stage.style.setProperty("--shadow-o", (0.92 - Math.min(.4, lift * .007)).toFixed(3));
    }
  }
  function startLoop(){
    if(reduced || rafId) return;
    lastFrame = 0;
    rafId = requestAnimationFrame(frame);
  }
  function stopLoop(){
    if(rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  /* regard : curseur et doigt ; sur Atlas, il regarde exactement le pointeur */
  function clamp1(v){ return Math.max(-1, Math.min(1, v)); }
  function trackPointer(e){
    if(!bot) return;
    var r = bot.getBoundingClientRect();
    if(r.bottom < 0 || r.top > window.innerHeight) return;
    var dx = e.clientX - (r.left + r.width / 2);
    var dy = e.clientY - (r.top + r.height * .35);
    var over = Math.abs(dx) < r.width * .62 && e.clientY > r.top - r.height * .08 && e.clientY < r.bottom + r.height * .08;
    if(state === "sleep"){
      if(over && e.pointerType !== "touch") wake();
      return;
    }
    if(over){
      gazeTarget = { x: clamp1(dx / (r.width / 2)), y: clamp1(dy / (r.height / 2)) };
      if(e.pointerType !== "touch") lastInteract = performance.now();
    } else {
      gazeTarget = {
        x: clamp1(dx / (window.innerWidth / 2) * 1.5),
        y: clamp1(dy / (window.innerHeight / 2) * 1.5)
      };
    }
    lastPointer = performance.now();
  }
  window.addEventListener("pointermove", trackPointer, { passive: true });
  window.addEventListener("pointerdown", function(e){
    interacted = true;
    trackPointer(e);
    if(visible) poke();
  }, { passive: true });

  if(bot){
    /* passage de la souris : regard vers le curseur, salutation ou petit rebond joyeux */
    bot.addEventListener("pointerenter", function(e){
      if(e.pointerType === "touch") return;
      trackPointer(e);
      lastInteract = performance.now();
      if(reduced) return;
      if(state === "sleep"){ wake(); return; }
      if(state !== "idle" && state !== "listening") return;
      var now = performance.now();
      if(now - lastHoverAt < 3800) return;
      lastHoverAt = now;
      hoverAlt = !hoverAlt;
      if(hoverAlt) action("hop", { silent: true });
      else doWave(1700, true);
    });
    bot.addEventListener("pointermove", trackPointer, { passive: true });
    /* clic ou toucher : surprise, puis geste */
    var clickCycle = ["wave", "hop", "spin", "stretch", "jump"], clickIdx = 0;
    bot.addEventListener("click", function(){
      interacted = true;
      if(state === "sleep"){ poke(); return; }
      if(performance.now() - wokeAt < 1600) return;
      lastInteract = performance.now();
      var gesture = clickCycle[clickIdx % clickCycle.length];
      clickIdx++;
      if(reduced){ action(gesture); return; }
      setState("surprise", 480);
      sound("pop");
      clearTimeout(surpriseTimer);
      surpriseTimer = setTimeout(function(){ action(gesture); }, 480);
    });
  }

  /* arrivée dans la section : salutation + boucle active seulement si visible */
  if(stage && "IntersectionObserver" in window){
    var atlasIO = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        visible = en.isIntersecting;
        if(visible){
          startLoop();
          if(!greeted){
            greeted = true;
            lastInteract = performance.now();
            nextGestureAt = lastInteract + 6200;
            if(!reduced) setTimeout(function(){ if(!interacted) doWave(2600); }, 420);
            setTimeout(function(){
              if(!interacted) speak(T("atlasGreeting"));
            }, reduced ? 0 : 1500);
          }
        } else stopLoop();
      });
    }, { threshold: 0.22 });
    atlasIO.observe(stage);
  } else {
    visible = true; startLoop();
  }
  document.addEventListener("visibilitychange", function(){
    if(document.hidden) stopLoop();
    else if(visible) startLoop();
  });
  if(reduced && statusEl) statusEl.textContent = T("statusReduced");
  document.addEventListener("bledna:language", function(){
    updateAtlasSoundBtn();
    if(statusEl) statusEl.textContent = reduced ? T("statusReduced") : T(STATUS[state] || "statusIdle");
    if(say && greeted){
      clearInterval(typeTimer); clearTimeout(speakDoneTimer);
      say.textContent = T("atlasGreeting");
    }
  });

  /* Open legal documents from deep links without leaving the showcase. */
  function openDeepLink(){
    var hash=location.hash;
    if(hash.length>1){
      var target=document.getElementById(hash.slice(1));
      if(target){
        var card=target.matches("details.legal-card")?target:target.closest("details.legal-card");
        if(card){card.open=true;requestAnimationFrame(function(){goTo(target);});}
      }
    }
  }
  window.addEventListener("hashchange",openDeepLink);
  document.addEventListener("bledna:language",openDeepLink);
  openDeepLink();
  /* Screenshot viewer, same-page and keyboard accessible. */
  var previewDialog = document.getElementById("previewDialog");
  if(previewDialog){
    var previewImg=previewDialog.querySelector("img");
    var previewTitle=previewDialog.querySelector(".preview-dialog-title");
    document.querySelectorAll("button[data-screen]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var img=btn.querySelector("img");
        previewImg.src=img.getAttribute("src");
        previewImg.alt=img.alt;
        previewTitle.textContent=T(btn.getAttribute("data-screen"));
        if(typeof previewDialog.showModal==="function") previewDialog.showModal();
        else previewDialog.setAttribute("open","");
      });
    });
    function closePreview(){
      if(typeof previewDialog.close==="function") previewDialog.close();
      else previewDialog.removeAttribute("open");
    }
    previewDialog.querySelector("button").addEventListener("click",closePreview);
    previewDialog.addEventListener("click",function(e){if(e.target===previewDialog)closePreview();});
  }

  /* ---- contact : aucun bouton e-mail mort ---- */
  var toastEl = document.createElement("div");
  toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
  document.body.appendChild(toastEl);
  var toastTimer = null;
  function showToast(msg){
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toastEl.classList.remove("show"); }, 3600);
  }
  function copyText(text, done){
    function fallback(){
      try{
        var ta = document.createElement("textarea");
        ta.value = text; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        document.body.removeChild(ta);
        done(!!ok);
      }catch(err){ done(false); }
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ done(true); }, fallback);
    } else fallback();
  }
  var CONTACT_EMAIL = "support@elmariniapp.com";
  /* chaque lien e-mail copie aussi l'adresse : si aucune application
     e-mail ne s'ouvre, le clic fait quand même quelque chose de visible */
  document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){
    a.addEventListener("click", function(){
      var addr = a.getAttribute("href").replace(/^mailto:/i, "").split("?")[0] || CONTACT_EMAIL;
      copyText(addr, function(ok){
        showToast(T(ok ? "copiedAddr" : "writeUsAddr", { addr: addr }));
      });
    });
  });
  var copyBtn = document.getElementById("copyEmail");
  var copyNote = document.getElementById("copyEmailNote");
  if(copyBtn){
    copyBtn.addEventListener("click", function(){
      copyText(CONTACT_EMAIL, function(ok){
        if(ok){
          copyBtn.textContent = T("copyEmailDone");
          if(copyNote) copyNote.textContent = T("copyNoteDone", { addr: CONTACT_EMAIL });
          showToast(T("copiedAddr", { addr: CONTACT_EMAIL }));
          setTimeout(function(){ copyBtn.textContent = T("copyEmail"); }, 2800);
        } else {
          if(copyNote) copyNote.textContent = T("copyNoteFail", { addr: CONTACT_EMAIL });
          showToast(T("writeUsAddr", { addr: CONTACT_EMAIL }));
        }
      });
    });
  }

  /* ---- magnetic buttons (desktop) ---- */
  if(finePointer && !reduced){
    document.querySelectorAll("[data-magnetic]").forEach(function(el){
      el.addEventListener("mousemove", function(e){
        var r = el.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        el.style.transform = "translate(" + x * 0.18 + "px," + y * 0.28 + "px)";
      });
      el.addEventListener("mouseleave", function(){ el.style.transform = ""; });
    });
  }
})();
