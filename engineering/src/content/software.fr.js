// Pages « logiciel sur mesure » et « application mobile », ajoutées le 14 déc. 2026. software.en.js reprend les mêmes clés.
// Le fondateur a confirmé le 14 déc. : KOYOTEC développe des logiciels métier et des applications mobiles (iOS et
// Android), publie sur les stores avec des comptes au nom du client ; le client valide les maquettes avant le code,
// suit l'avancement en préproduction, essaie les versions de test et reçoit le code ; nous disons quand un outil
// existant ou un site web suffit.
// Code : ne promettre que la remise (code source, accès, documentation), jamais la propriété : la cession des droits
// demande un écrit au contrat (CPI L131-3), décision du fondateur le 14 déc.
// Repris de ce qui est déjà publié sur le site : premier appel gratuit, périmètre et prix fixe, réponse sous 24 h et
// proposition sous 48 h ouvrées, maintenance au mois.
// À ne pas ajouter sans le fondateur : prix, délais chiffrés, nombre d’applications, exemples clients, technologies.
// Faits sur les stores (vérifiés le 14 déc. 2026 sur developer.apple.com et support.google.com) : Apple Developer
// Program 99 USD par an, compte Google Play 25 USD une fois, D-U-N-S exigé pour un compte d’entreprise chez les deux,
// règle 4.2 d’Apple (une application doit dépasser le site web réemballé).
const frSoftware = {
  software: {
    common: {
      cta: "Décrire votre projet",
      whatsapp: "Écrire sur WhatsApp",
      reassure: "Réponse sous 24 h ouvrées · appel gratuit de 30 minutes · proposition sous 48 h ouvrées",
      relatedHeader: ["Nos autres offres", "Koyotec Engineering"],
      relatedTitle: "Autour de votre projet",
      related: [
        { route: "/ai", kicker: "Cas IA", title: "L’IA dans vos applications", sub: "Assistants sur vos documents, agents, extraction." },
      ],
    },

    pages: {
      software: {
        metaTitle: "Logiciel sur mesure et applications métier | Koyotec",
        metaDescription: "Développement de logiciels sur mesure et d’applications métier, partout dans le monde : périmètre écrit, prix fixe, maquettes validées, code source remis.",
        serviceType: "Développement de logiciel sur mesure",
        short: "Logiciel sur mesure",
        card: "Applications métier, portails et intégrations.",
        whatsappText: "Bonjour KOYOTEC, je voudrais parler d’un logiciel sur mesure.",
        kicker: "Développement logiciel sur mesure · logiciel métier",
        title: "Logiciel sur mesure",
        subtitle: "et applications métier",
        lead: "Quand les tableurs et les outils prêts à l’emploi ne correspondent plus à votre façon de travailler, nous développons une application sur mesure qui s’y adapte, pour des entreprises partout dans le monde.",
        services: {
          header: ["Ce que nous développons", "Exemples"],
          title: "Un logiciel métier qui suit vos règles.",
          items: [
            { title: "Applications métier", copy: "Commandes, interventions, stocks ou dossiers : des écrans et des droits adaptés à chaque rôle de votre équipe." },
            { title: "Portails clients et partenaires", copy: "Vos clients et partenaires suivent leurs demandes et leurs documents en ligne." },
            { title: "Tableaux de bord", copy: "Vos données réunies au même endroit, avec des indicateurs définis avec vous." },
            { title: "Intégrations et API", copy: "Le logiciel échange avec votre site, vos outils existants ou vos équipements." },
            { title: "Reprise et modernisation", copy: "Une application vieillissante à reprendre, à moderniser ou à remplacer par étapes." },
            { title: "Fonctions d’IA", copy: "Recherche dans vos documents, extraction de données ou assistant, là où cela fait gagner du temps." },
          ],
        },
        when: {
          header: ["Le bon moment", "Les signes"],
          title: "Vos équipes doivent contourner vos outils.",
          paras: [
            "Une même information saisie plusieurs fois, un tableur central qu’une seule personne comprend, des exports faits à la main chaque semaine, des abonnements qui ne communiquent pas entre eux : voilà les signes.",
            "C’est le moment d’écrire ce qu’un logiciel devrait faire pour vous. Si un outil existant suffit, nous vous le disons.",
          ],
        },
        compare: {
          header: ["Choisir", "Prêt à l’emploi ou sur mesure"],
          title: "Faut-il vraiment du sur mesure ?",
          intro: "Pas toujours. Pour un besoin courant, un logiciel existant démarre plus vite et coûte souvent moins cher.",
          caption: "Logiciel prêt à l’emploi et logiciel sur mesure, point par point",
          criterion: "Critère",
          columns: ["Logiciel prêt à l’emploi", "Logiciel sur mesure"],
          rows: [
            { label: "Votre façon de travailler", cells: ["Vous vous adaptez à l’outil.", "L’outil suit vos règles."] },
            { label: "Démarrage", cells: ["Rapide : il existe déjà.", "Après la conception et le développement."] },
            { label: "Coût", cells: ["Un abonnement ou une licence, souvent par utilisateur.", "Un projet à prix fixe, puis l’hébergement et la maintenance."] },
            { label: "Code source", cells: ["Il reste en général à l’éditeur.", "Il vous est remis."] },
            { label: "À choisir quand", cells: ["Le besoin est le même que partout : comptabilité, paie, messagerie.", "Le besoin vous est propre, ou aucun outil ne le couvre correctement."] },
          ],
          note: "Les deux se combinent : un logiciel du marché peut être relié à ce que nous développons.",
        },
        process: {
          processHeader: ["Comment ça se passe", "Trois étapes"],
          processTitle: "Un périmètre écrit avant la première ligne de code.",
          processCopy: "Vous savez ce que vous aurez, et à quel prix, avant de vous engager.",
          process: [
            { title: "Premier échange", copy: "30 minutes gratuites pour comprendre votre métier et le problème à résoudre. Réponse sous 24 h ouvrées." },
            { title: "Périmètre et prix fixe", copy: "Nous décrivons par écrit les fonctionnalités de la première version, le calendrier et les livrables. Proposition sous 48 h ouvrées." },
            { title: "Développement et livraison", copy: "Vous validez les maquettes, puis suivez l’avancement en préproduction. Le code, les accès et la documentation vous sont remis." },
          ],
        },
        faq: {
          header: ["FAQ", "Questions fréquentes"],
          title: "Vos questions sur le développement sur mesure",
          items: [
            { question: "Combien coûte un logiciel sur mesure ?", answer: ["Cela dépend des fonctions, du nombre de rôles et des systèmes à relier. Après un premier appel gratuit de 30 minutes, vous recevez un périmètre écrit et un prix fixe.", "Pour limiter le risque, vous pouvez commencer par une première version réduite."] },
            { question: "Combien de temps faut-il ?", answer: ["Cela dépend du périmètre. La proposition fixe le calendrier et les livrables avant le début."] },
            { question: "Recevons-nous le code source ?", answer: ["Oui. Le code source, les accès et la documentation vous sont remis."] },
            { question: "Reprenez-vous un logiciel développé par d’autres ?", answer: ["Oui, après un audit gratuit en accès lecture seule : code, dépendances et mise en production. Si la technologie n’est pas dans nos compétences, nous vous le disons avant de commencer."] },
            { question: "Nos données peuvent-elles être hébergées en Europe ?", answer: ["Oui, si vous le souhaitez : dans une région européenne d’AWS, d’Azure ou de Google Cloud, par exemple à Paris.", "Nous y accédons à distance depuis Tunis, avec des accès contrôlés et tracés. Pour des données personnelles, le RGPD considère cet accès comme un transfert hors de l’Union européenne, à encadrer par contrat."] },
            { question: "Travaillez-vous avec des entreprises en France ?", answer: ["Oui. Nous travaillons depuis Tunis avec des entreprises en Europe, dans le Golfe, en Asie et en Afrique ; les clients de KOYOTEC sont notamment en France, en Allemagne et au Canada. Tunis est à la même heure que Paris en hiver, avec une heure de moins en été."] },
          ],
        },
      },

      mobile: {
        metaTitle: "Agence application mobile iOS et Android | Koyotec",
        metaDescription: "Développement d’applications mobiles iOS et Android sur mesure : maquettes validées, prix fixe, publication sur les stores et maintenance.",
        serviceType: "Développement d’application mobile",
        short: "Application mobile",
        card: "Applications iOS et Android, de la maquette aux stores.",
        whatsappText: "Bonjour KOYOTEC, je voudrais parler d’une application mobile.",
        kicker: "Agence de développement mobile · iOS et Android",
        title: "Application mobile",
        subtitle: "iOS et Android, sur mesure",
        lead: "Nous concevons et développons l’application que vos clients ou vos équipes ouvrent sur leur téléphone, avec l’API, la base de données et le back-office qui vont avec, pour des entreprises partout dans le monde.",
        services: {
          header: ["Le contenu", "De la maquette aux stores"],
          title: "Ce que comprend le développement de votre application.",
          items: [
            { title: "Parcours et maquettes", copy: "Les écrans et les parcours, validés avec vous avant le code." },
            { title: "iOS et Android", copy: "Une application pour les iPhone et pour les téléphones Android." },
            { title: "API et données", copy: "Les comptes utilisateurs, la base de données et les échanges avec vos systèmes." },
            { title: "Back-office", copy: "Une interface web pour gérer le contenu, les utilisateurs et les demandes." },
            { title: "Publication sur les stores", copy: "Fiches App Store et Google Play, comptes développeur à votre nom, envoi en validation." },
            { title: "Maintenance", copy: "Correctifs, adaptation aux nouvelles versions d’iOS et d’Android et évolutions, au mois si vous le souhaitez." },
          ],
        },
        when: {
          header: ["Le bon moment", "Application ou site"],
          title: "Quand une application vaut mieux qu’un site.",
          paras: [
            "Vos clients reviennent souvent, vos équipes travaillent sur le terrain, vous avez besoin de l’appareil photo, de la position ou d’un mode hors ligne, ou de prévenir vos utilisateurs au bon moment.",
            "Sinon, un site rapide et adapté au mobile suffit souvent, et coûte moins cher. Nous vous le disons au premier échange.",
          ],
        },
        compare: {
          header: ["Choisir", "Site web ou application"],
          title: "Site web ou application mobile ?",
          intro: "Les deux s’ouvrent sur un téléphone, mais ne rendent pas les mêmes services.",
          caption: "Site web adapté au mobile et application mobile, point par point",
          criterion: "Critère",
          columns: ["Site web adapté au mobile", "Application mobile"],
          rows: [
            { label: "Installation", cells: ["Aucune : un lien suffit.", "Depuis l’App Store ou Google Play."] },
            { label: "Être trouvé", cells: ["Sur Google, page par page.", "Par sa fiche dans les stores et par votre communication."] },
            { label: "Notifications", cells: ["Possibles ; sur iPhone, le site doit d’abord être ajouté à l’écran d’accueil.", "Natives, avec l’accord de l’utilisateur."] },
            { label: "Hors ligne et fonctions du téléphone", cells: ["Possible, mais limité.", "Mode hors ligne, appareil photo, position, Bluetooth."] },
            { label: "À choisir quand", cells: ["Il s’agit de présenter, de vendre ou de recevoir des demandes.", "L’usage est fréquent, sur le terrain, ou dépend du téléphone."] },
          ],
          note: "Les deux peuvent partager la même base de données et le même back-office.",
        },
        process: {
          processHeader: ["Comment ça se passe", "Trois étapes"],
          processTitle: "Des écrans validés avant le code.",
          processCopy: "Vous savez ce que l’application fera, et à quel prix, avant de vous engager.",
          process: [
            { title: "Premier échange", copy: "30 minutes gratuites pour comprendre qui utilisera l’application, et pourquoi. Réponse sous 24 h ouvrées." },
            { title: "Périmètre et prix fixe", copy: "Nous décrivons par écrit les écrans et les fonctionnalités de la première version, le calendrier et les livrables. Proposition sous 48 h ouvrées." },
            { title: "Maquettes, tests et publication", copy: "Vous validez les maquettes et essayez les versions de test sur votre téléphone, puis nous préparons la publication sur les stores." },
          ],
        },
        faq: {
          header: ["FAQ", "Questions fréquentes"],
          title: "Vos questions sur la création d’application mobile",
          items: [
            { question: "Combien coûte la création d’une application mobile ?", answer: ["Cela dépend des écrans, des fonctions (paiement, carte, mode hors ligne) et du serveur à construire. Après un premier appel gratuit de 30 minutes, vous recevez un périmètre écrit et un prix fixe."] },
            { question: "Faut-il développer pour iOS, Android ou les deux ?", answer: ["Les deux dans la plupart des cas, car vos utilisateurs n’ont pas tous le même téléphone. Si les vôtres utilisent tous le même système, une seule version peut suffire : nous en parlons au premier échange."] },
            { question: "Avec quelle technologie ?", answer: ["Nous la choisissons selon l’application et nous l’expliquons dans la proposition, avec ce que ce choix implique pour la maintenance."] },
            { question: "Faut-il des comptes développeur Apple et Google ?", answer: ["Oui, pour publier : l’Apple Developer Program coûte 99 USD par an et le compte Google Play 25 USD, une seule fois.", "Pour un compte au nom de votre entreprise, les deux demandent un numéro D-U-N-S, gratuit dans la plupart des pays. Son obtention peut prendre quelques semaines : il faut le demander tôt."] },
            { question: "Peut-on publier notre site web sous forme d’application ?", answer: ["Rarement tel quel : Apple demande qu’une application apporte plus qu’un site web réemballé (règle 4.2 de ses directives). Si votre besoin tient dans un site, un bon site mobile suffit."] },
            { question: "Recevons-nous le code source ?", answer: ["Oui. Le code source, les accès et la documentation vous sont remis."] },
            { question: "Que se passe-t-il après la publication ?", answer: ["iOS et Android changent chaque année : une application doit être tenue à jour. Nous pouvons en assurer la maintenance au mois."] },
          ],
        },
      },
    },
  },
};

export default frSoftware;
