// Copy for the AWS cost audit page (/cloud-costs/aws-cost-audit), written as the KOYOTEC team ("nous").
// costAudit.en.js mirrors these keys exactly; merged into fr.js.
// Facts only: the cloud cost FAQ (cloudCostsFaq), the access and pricing answers already on the site (nearshoreFaq,
// faq), and AWS's own documentation for its tools, checked on 2 Dec 2026 (compare.sources). No prices, no results.

const costAuditFr = {
  costAudit: {
    kicker: "Coûts cloud · Pour les équipes sur AWS",
    secondary: "Exemples chiffrés : cinq scénarios de coûts AWS",
    facts: {
      title: "L’audit en bref",
      items: [
        ["Durée", "2 semaines"],
        ["Point de départ", "Votre Cost and Usage Report"],
        ["Accès", "Lecture seule, comptes nominatifs avec MFA"],
        ["Vous recevez", "Des économies classées par effort, risque et montant mensuel"],
        ["Prix", "Fixe, proposé après un premier échange gratuit"],
      ],
    },
    header: ["01", "L’audit"],
    title: "Ce que nous passons en revue, ce que vous recevez, comment se passent les accès.",
    blocks: [
      {
        title: "Ce que nous passons en revue",
        paras: [
          "Votre compte AWS, en deux semaines : réseau (NAT, endpoints, trafic inter-zones), calcul (dimensionnement, Spot, Savings Plans), stockage et bases de données.",
          "Nous partons de votre Cost and Usage Report : les chiffres sont les vôtres, pas des estimations.",
        ],
      },
      {
        title: "Ce que vous recevez",
        paras: [
          "Une liste priorisée d’économies, avec pour chacune l’effort, le risque et le montant mensuel attendu.",
          "Vous l’exécutez avec votre équipe, ou avec nous, en projet ou en accompagnement mensuel, avec chaque changement relisible dans le code (Terraform).",
        ],
      },
      {
        title: "Comment se passent les accès",
        paras: [
          "Des accès en lecture seule, sur des comptes nominatifs avec authentification multifacteur, retirés à la fin de l’audit. Vos données restent dans votre Région cloud.",
          "Nous signons un accord de confidentialité avant tout accès, et un accord de traitement des données avec les clauses contractuelles types si des données personnelles sont concernées.",
        ],
      },
      {
        title: "Ce que nous ne promettons pas",
        paras: [
          "Un montant d’économies avant d’avoir vu votre compte : aucun ingénieur honnête ne le peut. Nous nous engageons sur une mesure de départ, des changements relisibles dans le code (Terraform) et une comparaison avant/après sur votre facture.",
        ],
      },
    ],
    compare: {
      header: ["02", "Outils, scan ou audit"],
      title: "Les outils d’AWS, un scan automatique ou notre audit de 2 semaines",
      intro: "Trois façons de chercher des économies sur une facture AWS. Elles ne répondent pas aux mêmes questions, et elles se combinent.",
      corner: "Critère",
      cols: ["", "Les outils d’AWS", "Un scan automatique", "Notre audit de 2 semaines"],
      colNotes: ["", "Cost Explorer, Compute Optimizer, Cost Optimization Hub", "Un logiciel qui applique une liste fixe de règles", "Des ingénieurs, à partir de votre Cost and Usage Report"],
      rows: [
        [
          "Ce qu’il examine",
          "Vos coûts et votre usage, jusqu’à 13 mois en arrière, avec une prévision (Cost Explorer) ; la configuration et les métriques d’utilisation des ressources prises en charge (Compute Optimizer).",
          "Ce que couvrent ses règles.",
          "Réseau (NAT, endpoints, trafic inter-zones), calcul (dimensionnement, Spot, Savings Plans), stockage et bases de données.",
        ],
        [
          "Ce qu’il propose",
          "Redimensionnement, ressources inactives, Savings Plans et instances réservées, avec des économies estimées (Cost Optimization Hub).",
          "Une liste de constats.",
          "Une liste priorisée d’économies, avec pour chacune l’effort, le risque et le montant mensuel attendu.",
        ],
        [
          "Qui décide et fait les changements",
          "Votre équipe.",
          "Selon l’outil.",
          "Votre équipe avec le rapport, ou nous avec vous en projet, avec chaque changement relisible dans le code.",
        ],
        [
          "Accès",
          "Dans votre propre compte. Compute Optimizer et Cost Optimization Hub demandent d’abord une activation (opt-in).",
          "Selon l’outil : vérifiez ce qu’il lit et où vont vos données.",
          "Lecture seule, sur des comptes nominatifs avec authentification multifacteur. Un accord de confidentialité avant tout accès.",
        ],
        [
          "Coût",
          "L’interface de Cost Explorer est gratuite. Les recommandations par défaut de Compute Optimizer sont sans coût supplémentaire.",
          "Selon l’outil.",
          "Un prix fixe, proposé après un premier échange gratuit.",
        ],
      ],
      note: "Vous n’avez jamais ouvert Cost Explorer ? Commencez par là : son interface est gratuite. Appelez-nous quand vous voulez que des ingénieurs aillent plus loin.",
      sourcesTitle: "Documentation AWS, vérifiée le 2 déc. 2026",
      sources: [
        ["AWS Cost Explorer", "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"],
        ["AWS Compute Optimizer", "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"],
        ["Cost Optimization Hub", "https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html"],
        ["Premiers pas avec Cost Optimization Hub (activation)", "https://docs.aws.amazon.com/cost-management/latest/userguide/coh-getting-started.html"],
      ],
    },
    examples: {
      header: ["03", "Exemples chiffrés"],
      title: "Ce qu’un audit recherche, en exemples chiffrés",
      intro: "Cinq réglages AWS par défaut qui gonflent la facture, chacun chiffré avec les prix publics d’AWS et un calculateur, et un guide des coûts GPU sur Kubernetes. Scénarios illustratifs, pas le système d’un client.",
    },
  },

  costAuditFaq: {
    header: ["FAQ / 05", "Audit des coûts AWS"],
    title: "L’audit des coûts AWS, vos questions",
    items: [
      {
        question: "Que couvre l’audit des coûts AWS ?",
        answer: [
          "Une revue de votre compte AWS en deux semaines : réseau (NAT, endpoints, trafic inter-zones), calcul (dimensionnement, Spot, Savings Plans), stockage et bases de données.",
          "Nous travaillons à partir de votre Cost and Usage Report : les chiffres sont les vôtres, pas des estimations.",
        ],
      },
      {
        question: "Que recevons-nous ?",
        answer: ["Une liste priorisée d’économies, avec pour chacune l’effort, le risque et le montant mensuel attendu."],
      },
      {
        question: "Combien coûte l’audit ?",
        answer: ["Un prix fixe : après un premier échange gratuit, nous proposons le périmètre et le prix avant tout travail. Réponse sous 24 h ouvrées."],
      },
      {
        question: "De quels accès avez-vous besoin ?",
        answer: [
          "Des accès en lecture seule, sur des comptes nominatifs avec authentification multifacteur, retirés à la fin de l’audit.",
          "Nous signons un accord de confidentialité avant tout accès, et un accord de traitement des données avec les clauses contractuelles types si des données personnelles sont concernées.",
        ],
      },
      {
        question: "Pouvez-vous garantir les économies ?",
        answer: [
          "Aucun ingénieur honnête ne peut garantir un montant avant d’avoir vu le compte. Nous nous engageons sur une mesure de départ, des changements relisibles dans le code (Terraform) et une comparaison avant/après sur votre facture.",
        ],
      },
      {
        question: "Travaillez-vous aussi sur Azure et Google Cloud ?",
        answer: [
          "Oui. Les mêmes réglages par défaut existent (NAT, sortie de données, trafic entre zones, capacité inutilisée) ; cette page utilise AWS car la plupart de nos clients y sont.",
        ],
      },
    ],
  },
};

export default costAuditFr;
