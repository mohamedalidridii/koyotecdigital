// Pages infogérance (hub + une page par service), ajoutées le 13 déc. 2026. managed.en.js reprend les mêmes clés.
// Seuls les engagements déjà publiés sur le site sont repris ici : suivi au mois avec un interlocuteur dédié, audit
// gratuit en lecture seule, réponse sous 24 h et proposition sous 48 h ouvrées, état des lieux
// avant de reprendre un site. Ni 24 h/24, ni SLA, ni prix : à ajouter seulement avec les chiffres du fondateur.
const frManaged = {
  managed: {
    common: {
      hubName: "Infogérance",
      cta: "Demander un audit gratuit",
      ctaWeb: "Demander un état des lieux",
      whatsapp: "Écrire sur WhatsApp",
      whatsappText: "Bonjour KOYOTEC, je voudrais parler d’infogérance.",
      reassure: "Réponse sous 24 h ouvrées · appel gratuit de 30 minutes · proposition sous 48 h ouvrées",
      includedHeader: ["Le périmètre", "À définir avec vous"],
      whenHeader: ["Le bon moment", "Les signes"],
      relatedHeader: ["Nos autres offres", "Infogérance"],
      relatedTitle: "Autre chose à nous confier ?",
      processAudit: {
        processHeader: ["Comment ça se passe", "Trois étapes"],
        processTitle: "D’abord comprendre l’existant, ensuite le faire tourner.",
        processCopy: "Nous commençons par un audit avant de reprendre quoi que ce soit : le périmètre et les priorités sont écrits avant le premier mois.",
        process: [
          { title: "Audit gratuit", copy: "En accès lecture seule. Vous recevez un rapport écrit : risques, gains rapides, économies possibles et plan sur 90 jours. Il vous appartient." },
          { title: "Reprise", copy: "Nous convenons du périmètre, des accès, des outils et de votre interlocuteur, et nous complétons la documentation utile." },
          { title: "Au mois", copy: "Supervision, maintenance, mises à jour de sécurité et évolutions, suivies dans vos outils : Slack ou Teams, Jira, GitHub ou GitLab." },
        ],
      },
      processWeb: {
        processHeader: ["Comment ça se passe", "Trois étapes"],
        processTitle: "D’abord un état des lieux, ensuite le suivi.",
        processCopy: "Nous regardons l’existant avant d’y toucher.",
        process: [
          { title: "État des lieux", copy: "Code, performance et référencement : ce qui fonctionne, ce qui est à corriger et ce qui est urgent." },
          { title: "Corrections prioritaires", copy: "Nous corrigeons d’abord ce qui gêne vos visiteurs. Si une refonte vaut mieux, nous vous le disons." },
          { title: "Au mois", copy: "Mises à jour, sauvegardes, sécurité et modifications, avec un interlocuteur dédié." },
        ],
      },
    },

    hub: {
      metaTitle: "Infogérance informatique PME : cloud, apps, sites | Koyotec",
      metaDescription: "Prestataire informatique et d’infogérance : supervision, maintenance et mises à jour de sécurité de votre cloud, de vos applications et de vos sites.",
      updated: "2026-12-14",
      kicker: "Prestataire d’infogérance · PME et startups",
      title: "Infogérance",
      subtitle: "cloud, applications, sites et données",
      lead: "Nous prenons en charge la supervision, la maintenance, les mises à jour de sécurité et les évolutions, avec un interlocuteur dédié. Vous gardez la main sur vos accès et votre code.",
      servicesHeader: ["Nos offres", "Une page par besoin"],
      servicesTitle: "Que souhaitez-vous nous confier ?",
      explain: {
        header: ["L’infogérance", "En clair"],
        title: "Nous faisons tourner vos systèmes, vous décidez.",
        paras: [
          "L’infogérance informatique consiste à confier à un prestataire l’exploitation d’une partie de vos systèmes : la surveiller, la tenir à jour, la réparer et la faire évoluer.",
          "Nous écrivons le périmètre avant de commencer. Ce que nous construisons est écrit en code et documenté : votre équipe peut le reprendre.",
        ],
      },
      services: {
        header: ["Trois façons", "De nous confier vos systèmes"],
        title: "Déléguer un périmètre, renforcer votre équipe ou traiter un chantier.",
        items: [
          { title: "Infogérance au mois", copy: "Nous prenons en charge un périmètre écrit : supervision, maintenance, mises à jour de sécurité et évolutions." },
          { title: "Ingénieur DevOps dédié", copy: "Un ingénieur intégré à votre équipe, présent dans vos rituels et vos outils, quand vous préférez garder le pilotage." },
          { title: "Chantier à prix fixe", copy: "Une migration, une mise à niveau ou une sécurisation au périmètre écrit, puis une passation documentée." },
        ],
        tools: { label: "Outils", items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "Ansible", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "Wazuh"] },
      },
      faq: {
        header: ["FAQ / Infogérance", "Questions fréquentes"],
        title: "Vos questions sur l’infogérance",
        items: [
          { question: "Quelle différence entre infogérance et TMA ?", answer: ["La TMA (tierce maintenance applicative) porte sur les applications. L’infogérance peut aussi couvrir le cloud, les sites web et les données."] },
          { question: "Êtes-vous un prestataire informatique pour les PME ?", answer: ["Oui, pour vos serveurs Linux, votre cloud, vos applications, vos sites et vos données, à distance depuis Tunis. Le périmètre est écrit avant de commencer."] },
          { question: "Combien coûte l’infogérance ?", answer: ["Cela dépend du périmètre : nombre d’applications et d’environnements, rythme des évolutions, niveau de suivi attendu.", "Après un premier appel gratuit de 30 minutes, vous recevez une proposition sous 48 heures ouvrées."] },
          { question: "Reprenez-vous un système construit par d’autres ?", answer: ["Oui, après un audit gratuit en accès lecture seule : il dit ce que nous pouvons reprendre. Pour un site web, c’est un état des lieux du code, de la performance et du référencement."] },
          { question: "L’audit nous engage-t-il pour la suite ?", answer: ["Non. L’audit est gratuit et le rapport vous appartient. Ensuite, vous décidez si nous continuons ensemble, en projet ou en accompagnement mensuel."] },
          { question: "Travaillez-vous avec des entreprises en France ?", answer: ["Oui. Nous travaillons depuis Tunis avec des entreprises en Europe, dans le Golfe, en Asie et en Afrique ; les clients de KOYOTEC sont notamment en France, en Allemagne et au Canada. Tunis est à la même heure que Paris en hiver, avec une heure de moins en été."] },
        ],
      },
    },

    pages: {
      cloud: {
        metaTitle: "Infogérance cloud AWS, Azure et GCP | Koyotec",
        metaDescription: "Infogérance cloud : supervision, sauvegardes, mises à jour de sécurité et suivi des coûts de votre infrastructure AWS, Azure ou GCP, au mois.",
        short: "Cloud AWS, Azure, GCP",
        card: "Supervision, sauvegardes, sécurité et suivi de la facture.",
        kicker: "Infogérance cloud · multi-cloud",
        title: "Infogérance cloud",
        subtitle: "AWS, Azure et Google Cloud",
        lead: "Nous surveillons, sauvegardons, mettons à jour et optimisons votre infrastructure cloud, pendant que votre équipe se concentre sur le produit.",
        services: {
          title: "Ce que nous prenons en charge sur votre cloud.",
          items: [
            { title: "Supervision et alertes", copy: "Métriques, journaux et alertes sur vos serveurs, vos bases et vos services, avec les outils de votre cloud (Amazon CloudWatch, Azure Monitor ou Google Cloud Monitoring), Prometheus ou Grafana." },
            { title: "Sauvegardes", copy: "Mise en place et contrôle des sauvegardes de vos données, avec la procédure écrite pour les restaurer." },
            { title: "Sécurité", copy: "Correctifs, gestion des accès, chiffrement et journaux, alignés sur vos exigences RGPD." },
            { title: "Suivi des coûts", copy: "Revue de la facture, ressources inutilisées, tailles d’instances, remises sur engagement et instances Spot quand elles conviennent." },
            { title: "Évolutions en code", copy: "Nouveaux environnements et changements écrits en Terraform, relus et documentés." },
            { title: "Interlocuteur dédié", copy: "Un ingénieur qui connaît votre plateforme et travaille dans vos outils : Slack ou Teams, Jira, GitHub ou GitLab." },
          ],
          tools: ["AWS", "Azure", "Google Cloud", "Terraform", "Ansible", "Prometheus", "Grafana"],
        },
        updated: "2026-12-14",
        // serveurs Linux confirmés par le fondateur le 14 déc. ; rien sur Windows
        extra: {
          header: ["Serveurs dédiés", "Linux"],
          title: "Infogérance serveur dédié : vos serveurs Linux administrés.",
          paras: [
            "Serveur dédié chez un hébergeur ou machine dans vos locaux : nous prenons en charge l’administration de vos serveurs Linux.",
            "Mises à jour et correctifs de sécurité, sauvegardes avec la procédure de restauration, supervision et alertes, comptes et accès, changements documentés.",
            "L’audit gratuit, en lecture seule, dit d’abord ce que nous pouvons reprendre.",
          ],
        },
        when: {
          title: "Votre cloud tourne, mais personne n’a le temps de s’en occuper.",
          paras: [
            "La facture monte sans que l’on sache pourquoi, les mises à jour attendent, et une seule personne sait comment tout est branché.",
            "C’est le moment de confier un périmètre écrit, suivi chaque mois. L’audit gratuit couvre aussi vos coûts, quel que soit votre cloud (le détail pour AWS : [audit des coûts AWS](/cloud-costs/aws-cost-audit)) ; si vous n’êtes pas encore dans le cloud, voyez la [migration cloud](/cloud/migration-cloud-tunisie).",
          ],
        },
        faq: {
          header: ["FAQ / Infogérance cloud", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance cloud",
          items: [
            { question: "Qu’est-ce que l’infogérance cloud ?", answer: ["C’est confier à un prestataire l’exploitation de votre infrastructure cloud : supervision, sauvegardes, mises à jour de sécurité, suivi des coûts et évolutions."] },
            { question: "Gérez-vous une infrastructure que vous n’avez pas construite ?", answer: ["Oui. Nous commençons par un audit gratuit, en lecture seule, des serveurs, des données, de la sécurité et des coûts, puis nous vous disons ce que nous pouvons reprendre."] },
            { question: "Nos données peuvent-elles être hébergées en France ?", answer: ["Oui, si vous le souhaitez : nous installons l’infrastructure dans une région de Paris : AWS (eu-west-3), Azure (France Central) ou Google Cloud (europe-west9).", "Nous y accédons à distance depuis Tunis, avec des accès contrôlés et tracés. Pour des données personnelles, le RGPD considère cet accès comme un transfert hors de l’Union européenne, à encadrer par contrat."] },
            { question: "Quels clouds prenez-vous en charge ?", answer: ["AWS, Microsoft Azure et Google Cloud, ainsi que les hébergeurs locaux et les serveurs on-premise."] },
          ],
        },
      },

      devops: {
        metaTitle: "Infogérance Kubernetes et DevOps | Koyotec",
        metaDescription: "Infogérance Kubernetes et DevOps : montées de version, pipelines CI/CD, Terraform, supervision et correctifs, avec un interlocuteur dédié.",
        short: "Kubernetes et DevOps",
        card: "Montées de version, CI/CD, Terraform et alertes.",
        kicker: "Infogérance Kubernetes · DevOps",
        title: "Infogérance Kubernetes",
        subtitle: "et DevOps",
        lead: "Vos clusters, vos pipelines et votre infrastructure en code restent à jour et surveillés, pendant que vos développeurs livrent.",
        services: {
          title: "Ce que nous prenons en charge sur votre plateforme.",
          items: [
            { title: "Clusters Kubernetes", copy: "Montées de version, mises à jour des nœuds, capacité et mise à l’échelle, sur Amazon EKS, Azure AKS ou Google GKE." },
            { title: "Pipelines CI/CD", copy: "GitHub Actions ou GitLab CI : builds fiables, déploiements répétables et retours en arrière prévus." },
            { title: "Infrastructure as code", copy: "Terraform et Ansible : chaque changement est relu, versionné et documenté." },
            { title: "Supervision et alertes", copy: "Prometheus et Grafana, avec des alertes envoyées aux bonnes personnes." },
            { title: "Correctifs et images", copy: "Images de conteneurs et dépendances tenues à jour." },
            { title: "Autre formule : ingénieur dédié", copy: "Un ingénieur DevOps intégré à votre équipe, si vous préférez la renforcer plutôt que déléguer." },
          ],
          tools: ["Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE", "Docker", "Terraform", "Ansible", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "Karpenter"],
        },
        when: {
          title: "Le cluster a été monté vite, et chaque mise à jour fait peur.",
          paras: [
            "Le projet Kubernetes ne maintient chaque version qu’environ quatorze mois : il faut monter de version régulièrement, vérifier les dépendances et ne pas casser les déploiements.",
            "Nous reprenons l’existant, écrivons nos changements en code et suivons les mises à jour. Voyez nos [cas DevOps illustratifs](/devops) pour des exemples d’architecture.",
          ],
        },
        faq: {
          header: ["FAQ / Infogérance Kubernetes", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance Kubernetes",
          items: [
            { question: "Reprenez-vous un cluster existant ?", answer: ["Oui, après un audit gratuit en lecture seule : versions, configuration, sécurité, coûts et pipelines."] },
            { question: "Sur quels clouds gérez-vous Kubernetes ?", answer: ["AWS (EKS), Azure (AKS) et Google Cloud (GKE), ainsi que sur vos propres serveurs. L’audit dit ce que nous pouvons reprendre."] },
            { question: "Pouvons-nous garder notre équipe DevOps ?", answer: ["Oui. Nous pouvons la compléter avec un ingénieur dédié, ou prendre en charge une partie précise, comme les pipelines ou la supervision."] },
            { question: "Et la réversibilité, si nous arrêtons ?", answer: ["Ce que nous construisons est écrit en code et documenté : votre équipe, ou un autre prestataire, peut le reprendre."] },
          ],
        },
      },

      applications: {
        metaTitle: "Infogérance applicative (TMA) web et API | Koyotec",
        metaDescription: "Infogérance applicative (TMA) : correction des anomalies, mises à jour, sécurité, supervision et évolutions de vos applications web et API.",
        short: "Applications et API (TMA)",
        card: "Anomalies, dépendances et évolutions.",
        kicker: "Infogérance applicative · TMA",
        title: "Infogérance applicative",
        subtitle: "vos applications corrigées et tenues à jour",
        lead: "Anomalies, dépendances, sécurité et évolutions : nous maintenons vos applications métier et vos API pour qu’elles restent utilisables et utiles.",
        services: {
          title: "Ce que nous prenons en charge sur vos applications.",
          items: [
            { title: "Maintenance corrective", copy: "Anomalies reproduites, corrigées et testées avant la mise en production." },
            { title: "Maintenance évolutive", copy: "Nouvelles fonctionnalités et ajustements, classés par priorité avec vous." },
            { title: "Dépendances et sécurité", copy: "Mises à jour des bibliothèques et correctifs de sécurité, vérifiés par des tests." },
            { title: "Mises en production", copy: "Pipeline CI/CD et environnement de préproduction pour livrer sans surprise." },
            { title: "Supervision", copy: "Erreurs, performances et disponibilité suivies, avec des alertes." },
            { title: "Documentation", copy: "Le code, les accès et la procédure de déploiement restent à vous et sont documentés." },
          ],
          tools: ["Docker", "GitHub Actions", "GitLab CI", "PostgreSQL", "Prometheus", "Grafana"],
        },
        when: {
          title: "Votre application fonctionne, mais plus personne n’ose la modifier.",
          paras: [
            "Dépendances dépassées, documentation absente, un seul développeur qui connaissait le code et qui est parti : c’est le cas classique d’une application de quelques années.",
            "Nous commençons par lire le code et faire tourner l’application, puis nous fixons avec vous ce qui est urgent.",
            "Vous partez d’une page blanche ? Voyez nos pages [logiciel sur mesure](/logiciel-sur-mesure) et [application mobile](/application-mobile).",
          ],
        },
        faq: {
          header: ["FAQ / TMA", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance applicative",
          items: [
            { question: "Qu’est-ce que la TMA ?", answer: ["La tierce maintenance applicative consiste à confier à un prestataire extérieur la maintenance corrective et évolutive d’une application."] },
            { question: "Reprenez-vous une application développée par d’autres ?", answer: ["Oui, après un audit gratuit : code, dépendances, mise en production. Si la technologie n’est pas dans nos compétences, nous vous le disons avant de commencer."] },
            { question: "Qui possède le code ?", answer: ["Vous. Le code, le nom de domaine et les accès restent à votre nom."] },
            { question: "Pouvez-vous aussi ajouter des fonctionnalités ?", answer: ["Oui, dans le même suivi mensuel ou en projet à prix fixe quand le chantier est important."] },
          ],
        },
      },

      website: {
        metaTitle: "Infogérance et maintenance de site web | Koyotec",
        metaDescription: "Maintenance de site web au mois : mises à jour, sauvegardes, sécurité, vitesse et petites évolutions, avec reprise possible d’un site existant.",
        short: "Site web",
        card: "Mises à jour, sauvegardes, sécurité et modifications.",
        kicker: "Infogérance de site web · maintenance",
        title: "Maintenance et infogérance",
        subtitle: "de votre site web",
        lead: "Mises à jour, sauvegardes, sécurité, vitesse et modifications : nous entretenons votre site et surveillons sa disponibilité et son indexation.",
        services: {
          title: "Ce que nous prenons en charge sur votre site.",
          items: [
            { title: "Mises à jour", copy: "Du site, de ses composants, et du serveur quand nous l’administrons." },
            { title: "Sauvegardes", copy: "Des copies du site et de sa base, et la restauration en cas de problème." },
            { title: "Sécurité", copy: "Correctifs, certificat HTTPS, comptes et accès à l’administration." },
            { title: "Vitesse et référencement technique", copy: "Temps de chargement, affichage sur mobile et erreurs d’indexation signalées par la Search Console." },
            { title: "Modifications", copy: "Textes, images, nouvelles pages et ajustements de design." },
            { title: "Suivi", copy: "Disponibilité du site et contrôle de l’envoi des formulaires." },
          ],
        },
        when: {
          title: "Un site qu’on ne maintient pas vieillit vite.",
          paras: [
            "Les composants ne sont plus mis à jour, un formulaire n’envoie plus les messages sans que personne le voie, et les pages ralentissent.",
            "Nous faisons d’abord un état des lieux, puis nous corrigeons le site et nous le suivons.",
          ],
        },
        faq: {
          header: ["FAQ / Site web", "Questions fréquentes"],
          title: "Vos questions sur la maintenance de site",
          items: [
            { question: "Reprenez-vous un site créé par un autre prestataire ?", answer: ["Oui. Nous faisons d’abord un état des lieux (code, performance, référencement), puis nous proposons de le corriger, de le faire évoluer ou de le refaire."] },
            { question: "Pourrai-je encore modifier mon site moi-même ?", answer: ["Oui. Si votre site a une interface d’administration, vous continuez à l’utiliser ; nous prenons en charge la partie technique."] },
            { question: "À qui appartiennent le site et le nom de domaine ?", answer: ["À vous. Le code et le domaine restent à votre nom."] },
            { question: "Combien coûte la maintenance d’un site web ?", answer: ["Cela dépend de la taille du site et du rythme des modifications. Après un premier appel gratuit de 30 minutes, vous recevez une proposition sous 48 heures ouvrées."] },
          ],
        },
      },

      ecommerce: {
        metaTitle: "Infogérance e-commerce et maintenance boutique | Koyotec",
        metaDescription: "Infogérance e-commerce : surveillance du tunnel de commande et du paiement, sauvegardes, mises à jour et évolutions de votre boutique en ligne.",
        short: "Boutique e-commerce",
        card: "Commande, paiement, sauvegardes et évolutions.",
        kicker: "Infogérance e-commerce · boutique en ligne",
        title: "Infogérance e-commerce",
        subtitle: "une boutique suivie et tenue à jour",
        lead: "Une commande qui ne passe pas est une vente perdue. Nous surveillons le tunnel d’achat, tenons la boutique à jour et la faisons évoluer.",
        services: {
          title: "Ce que nous prenons en charge sur votre boutique.",
          items: [
            { title: "Commande et paiement", copy: "Surveillance et tests du panier, du paiement et des e-mails de commande." },
            { title: "Mises à jour et sécurité", copy: "Composants, correctifs et accès à l’administration." },
            { title: "Sauvegardes", copy: "Catalogue, commandes et clients, avec restauration possible." },
            { title: "Vitesse sur mobile", copy: "Beaucoup de commandes partent d’un téléphone : nous suivons les temps de chargement." },
            { title: "Paiement et livraison", copy: "Passerelles de paiement, paiement à la livraison, modes d’expédition et outils connectés." },
            { title: "Évolutions", copy: "Nouvelles fonctionnalités, promotions, catégories, langues et devises." },
          ],
        },
        when: {
          title: "Une boutique en ligne s’entretient comme un magasin.",
          paras: [
            "Les soldes et les pics de commandes rendent une panne plus coûteuse ; les mises à jour la rendent plus probable.",
            "Nous préparons ces moments avec vous : vérification du tunnel de commande et des sauvegardes.",
          ],
        },
        faq: {
          header: ["FAQ / E-commerce", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance e-commerce",
          items: [
            { question: "Reprenez-vous une boutique existante ?", answer: ["Oui, après un état des lieux de la boutique : nous proposons ensuite de la corriger, de la faire évoluer ou de la refaire. Le code et le domaine restent à vous."] },
            { question: "Comment fonctionne le paiement par carte en Tunisie ?", answer: ["Il passe par une passerelle de paiement en ligne, généralement liée à votre banque. Nous vous aidons à choisir la solution adaptée et nous l’intégrons à votre boutique."] },
            { question: "Puis-je vendre à l’étranger ?", answer: ["Oui. La boutique peut proposer plusieurs langues, plusieurs devises et un paiement international, selon votre activité."] },
            { question: "Combien coûte la maintenance d’une boutique en ligne ?", answer: ["Cela dépend du catalogue, des intégrations et du rythme des évolutions. Après un premier appel gratuit de 30 minutes, vous recevez une proposition sous 48 heures ouvrées."] },
          ],
        },
      },

      data: {
        metaTitle: "Infogérance data et BI : ETL, Power BI | Koyotec",
        metaDescription: "Infogérance data et BI : surveillance des pipelines ETL, correction des chargements, tableaux de bord Power BI ou Metabase et gestion des accès.",
        short: "Data et BI",
        card: "Pipelines ETL, entrepôt et tableaux de bord.",
        kicker: "Infogérance data · ETL et BI",
        title: "Infogérance data et BI",
        subtitle: "des tableaux de bord à jour et fiables",
        lead: "Un chargement échoue sans que personne le voie, et les décisions se prennent sur de mauvais chiffres. Nous surveillons vos flux et tenons vos tableaux de bord à jour.",
        services: {
          title: "Ce que nous prenons en charge sur vos données.",
          items: [
            { title: "Pipelines ETL", copy: "Surveillance des chargements, relance des chargements en échec et contrôles de cohérence." },
            { title: "Entrepôt de données", copy: "Sauvegardes, performance des requêtes et coûts de stockage." },
            { title: "Tableaux de bord", copy: "Power BI ou Metabase : corrections, nouvelles vues et indicateurs." },
            { title: "Nouvelles sources", copy: "Ajout de fichiers, d’API et de bases au même circuit." },
            { title: "Accès et conformité", copy: "Qui voit quoi, journaux et exigences RGPD." },
            { title: "Définitions écrites", copy: "Chaque indicateur a sa définition et sa source, partagées avec vos équipes." },
          ],
          tools: ["PostgreSQL", "Power BI", "Metabase", "Docker"],
        },
        when: {
          title: "Un rapport faux coûte plus cher qu’un rapport absent.",
          paras: [
            "Quand deux tableaux de bord ne donnent pas le même chiffre, plus personne ne les ouvre.",
            "Nous remettons d’abord les flux et les définitions à plat, puis nous les surveillons chaque mois.",
          ],
        },
        faq: {
          header: ["FAQ / Data et BI", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance data",
          items: [
            { question: "Reprenez-vous un entrepôt de données existant ?", answer: ["Oui, après un audit gratuit des sources, des flux, des tableaux de bord et des accès, qui dit ce que nous pouvons reprendre."] },
            { question: "Travaillez-vous avec Power BI et Metabase ?", answer: ["Oui, nous construisons et maintenons des tableaux de bord avec ces deux outils."] },
            { question: "Nos données restent-elles chez nous ?", answer: ["Nous travaillons à distance avec des accès contrôlés et tracés, sans copier vos données ailleurs.", "Pour des données personnelles, le RGPD considère cet accès depuis Tunis comme un transfert hors de l’Union européenne, à encadrer par contrat."] },
          ],
        },
      },

      security: {
        metaTitle: "Infogérance sécurité et SOC : serveurs et cloud | Koyotec",
        metaDescription: "Infogérance sécurité : SOC et SIEM avec Wazuh, correctifs, accès, tests d’intrusion et préparation NIS2 pour vos serveurs et votre cloud.",
        updated: "2026-12-14",
        short: "Sécurité serveurs et cloud",
        card: "Correctifs, accès, journaux et tests d’intrusion.",
        kicker: "Infogérance sécurité informatique",
        title: "Infogérance sécurité",
        subtitle: "de vos serveurs et de votre cloud",
        lead: "La sécurité ne se règle pas avec un seul audit : il faut corriger, surveiller et revoir les accès dans la durée. Nous le faisons pour vos serveurs et votre cloud.",
        services: {
          title: "Ce que nous prenons en charge pour votre sécurité.",
          items: [
            { title: "Durcissement", copy: "Des configurations de serveurs et de cloud réduites au nécessaire." },
            { title: "Correctifs", copy: "Mises à jour de sécurité des systèmes et des dépendances." },
            { title: "Identités et accès", copy: "Revue des comptes, des droits et des clés." },
            { title: "SOC et SIEM", copy: "Journaux collectés dans un SIEM (Wazuh), alertes suivies par notre SOC." },
            { title: "Tests, sur périmètre écrit", copy: "Audits et tests d’intrusion, avec des analyses ZAP sur vos applications web." },
            { title: "Préparation ISO 27001", copy: "Inventaire, analyse des risques, procédures et preuves à réunir avant l’audit de certification." },
          ],
          tools: ["Wazuh", "ZAP", "Terraform", "Ansible", "AWS", "Azure", "Google Cloud"],
        },
        // NIS2 : SOC, SIEM et accompagnement confirmés le 14 déc. Aucune heure de couverture donnée : ne rien dire du 24 h/24.
        // La phrase sur la loi française est datée : à relire dès sa promulgation.
        extra: {
          header: ["NIS2", "Se préparer"],
          title: "Accompagnement NIS2 : préparer vos systèmes et vos preuves.",
          paras: [
            "La directive européenne NIS2 étend les obligations de cybersécurité à des entreprises classées « essentielles » ou « importantes » selon leur secteur et leur taille. Au 14 décembre 2026, la loi française qui la transpose n’est pas encore promulguée (texte arrêté en commission mixte paritaire le 10 décembre) ; des décrets d’application suivront.",
            "Elle demande notamment d’analyser les risques, de traiter les incidents, d’assurer la continuité et les sauvegardes, de maîtriser les accès et la sécurité des fournisseurs, et de signaler les incidents importants : première alerte sous 24 heures et notification sous 72 heures après en avoir eu connaissance, puis un rapport final dans le mois qui suit.",
            "Nous prenons en charge la partie technique (durcissement, correctifs, accès, journaux, tests) et préparons avec vous l’inventaire, l’analyse des risques, les procédures et les preuves. Votre conseil juridique pourra confirmer si NIS2 s’applique à vous.",
          ],
        },
        when: {
          title: "Un rapport d’audit sans suite ne protège personne.",
          paras: [
            "Entre deux audits arrivent de nouveaux correctifs, de nouveaux comptes et de nouveaux services exposés.",
            "Nous transformons le rapport en tâches suivies : qui corrige quoi, et dans quel ordre.",
          ],
        },
        faq: {
          header: ["FAQ / Sécurité", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance sécurité",
          items: [
            { question: "Proposez-vous un SOC managé ?", answer: ["Oui, avec un SIEM (Wazuh) pour les journaux de vos serveurs et de votre cloud. Les heures couvertes et la façon de vous prévenir sont écrites dans la proposition."] },
            { question: "Faites-vous des tests d’intrusion ?", answer: ["Oui, sur un périmètre écrit et avec votre autorisation avant de commencer."] },
            { question: "Nous aidez-vous à obtenir l’ISO 27001 ?", answer: ["Nous vous aidons à la préparer : inventaire, analyse des risques, procédures et preuves. La certification elle-même est délivrée par un organisme accrédité."] },
            { question: "Comment accédez-vous à nos systèmes ?", answer: ["Avec des accès contrôlés et tracés, et en lecture seule pendant l’audit."] },
          ],
        },
      },

      ai: {
        metaTitle: "Infogérance IA : agents, RAG et MLOps | Koyotec",
        metaDescription: "Infogérance IA : suivi de la qualité des réponses, mises à jour des modèles et des documents, coûts et supervision de vos agents IA et assistants RAG.",
        short: "IA en production (MLOps)",
        card: "Qualité des réponses, modèles, coûts et supervision.",
        kicker: "Infogérance IA · MLOps",
        title: "Infogérance IA et MLOps",
        subtitle: "des agents et assistants fiables dans la durée",
        lead: "Un assistant qui répondait bien au lancement peut se dégrader : documents périmés, modèle remplacé, coûts qui montent. Nous le suivons.",
        services: {
          title: "Ce que nous prenons en charge sur votre IA.",
          items: [
            { title: "Qualité des réponses", copy: "Un jeu de tests d’évaluation, rejoué à chaque changement." },
            { title: "Documents et données", copy: "Réindexation, sources ajoutées ou retirées, droits d’accès." },
            { title: "Modèles", copy: "Mise à jour ou changement de modèle, testé avant la mise en production." },
            { title: "Coûts", copy: "Appels aux modèles et GPU suivis, avec les pistes de réduction." },
            { title: "Supervision", copy: "Erreurs, temps de réponse et alertes." },
            { title: "Garde-fous", copy: "Accès, journaux et contrôles sur les entrées et les sorties." },
          ],
          tools: ["LangChain", "PyTorch", "PostgreSQL", "Docker", "Kubernetes", "Grafana"],
        },
        when: {
          title: "En IA, la mise en ligne n’est que le début.",
          paras: [
            "Vos documents changent, les fournisseurs retirent d’anciens modèles, et personne ne mesure si les réponses restent justes.",
            "Voyez nos [cas d’usage illustratifs d’agents IA](/ai) et, pour la facture GPU, notre [guide des coûts GPU sur Kubernetes](/cloud-costs/kubernetes-gpu).",
          ],
        },
        faq: {
          header: ["FAQ / IA", "Questions fréquentes"],
          title: "Vos questions sur l’infogérance IA",
          items: [
            { question: "Reprenez-vous un agent IA construit par d’autres ?", answer: ["Oui, après un audit gratuit : données, modèles, évaluation, coûts et sécurité. Il dit ce que nous pouvons reprendre."] },
            { question: "Comment mesurez-vous la qualité des réponses ?", answer: ["Avec un jeu de questions et de réponses attendues, construit avec vos équipes puis rejoué après chaque changement."] },
            { question: "Travaillez-vous avec des modèles hébergés chez nous ?", answer: ["Oui, avec des modèles hébergés chez vous ou appelés par API, selon vos contraintes de données."] },
          ],
        },
      },
    },
  },
};

export default frManaged;
