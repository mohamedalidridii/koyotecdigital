// Copy for /cloud-costs/nat-instance (NAT Gateways vs instances NAT dans les comptes hors production).
// Les chiffres ne sont pas écrits ici : le composant de l'article les calcule depuis content/cloudPrices.js.
// Mirrors natInstance.en.js key for key. Merged into fr.js.

const natInstanceFr = {
  natInstance: {
    header: ["Guide / NAT", "Comptes hors production"],
    title: "Trois NAT Gateways par compte de dev : une parité dont personne n’a besoin.",
    intro: [
      "Beaucoup de landing zones déploient le même réseau dans chaque compte : trois zones de disponibilité, trois NAT Gateways, « par parité avec la production ». En production, c’est le bon choix. Dans des comptes de dev, de recette ou de staging qui font passer quelques centaines de gigaoctets par mois, c’est surtout un coût fixe.",
      "Nous avons chiffré l’alternative, une petite instance NAT par compte, avec les prix publics AWS pour l’Europe, le Moyen-Orient et l’est des États-Unis, et noté les cas où il ne faut pas faire le changement.",
    ],
    byline: { by: "Par", checked: "Prix vérifiés le {date}" },
    sections: {
      short: {
        title: "La réponse courte",
        paras: [
          "La différence entre une NAT Gateway et une instance NAT, c’est qui la gère. Une NAT Gateway est managée par AWS, monte jusqu’à 100 Gbit/s et se facture à l’heure et au Go traité ; une instance NAT est une instance EC2 que vous configurez, mettez à jour et remplacez vous-même en cas de panne, facturée comme toute instance.",
          "AWS recommande les NAT Gateways, et nous les gardons en production. Dans les comptes hors production avec peu de trafic, une seule instance NAT fait le même travail pour une fraction du coût.",
        ],
      },
      glance: {
        title: "NAT Gateway ou instance NAT : la comparaison en un coup d’œil",
        cols: ["", "NAT Gateway", "Instance NAT"],
        rows: [
          ["Disponibilité", "Hautement disponible : redondante dans sa zone de disponibilité. AWS en recommande une par zone.", "Vous gérez la bascule entre instances, par exemple avec un script."],
          ["Bande passante", "Monte jusqu’à 100 Gbit/s.", "Dépend de la bande passante du type d’instance."],
          ["Maintenance", "Gérée par AWS, rien à maintenir.", "Gérée par vous : mises à jour logicielles et correctifs du système."],
          ["Performance", "Logiciel optimisé pour le trafic NAT.", "Une AMI générique configurée pour faire de la NAT."],
          ["Coût", "Par gateway, à l’heure, et par Go qui la traverse.", "Par instance, à l’heure, selon le type et la taille d’instance."],
          ["Type et taille", "Une offre unique, rien à choisir.", "Vous choisissez le type et la taille d’instance selon la charge."],
          ["Groupes de sécurité", "Impossible de les associer à la gateway, seulement aux ressources derrière elle.", "Associés à l’instance et aux ressources derrière elle."],
          ["Redirection de ports", "Non prise en charge.", "Possible, avec une configuration manuelle."],
          ["Serveur bastion", "Non pris en charge.", "Peut servir de serveur bastion."],
          ["Expiration de connexion", "Envoie un paquet RST aux ressources qui tentent de poursuivre la connexion.", "Envoie un paquet FIN pour fermer la connexion."],
        ],
        source: "Source : AWS, Compare NAT gateways and NAT instances.",
      },
      today: {
        title: "Prix d’une NAT Gateway : ce que paie un compte",
        paras: [
          "Une NAT Gateway est facturée à l’heure et au gigaoctet traité. Une NAT Gateway publique utilise aussi une Elastic IP, facturée comme toute adresse IPv4 publique. Et cela avant le moindre gigaoctet de trafic.",
        ],
        rates: "Dans la Région {us}, une NAT Gateway coûte {usHour} de l’heure et {usGb} par Go traité. Dans la Région {paris}, elle coûte {parisHour} de l’heure et {parisGb} par Go.",
        cols: ["Région", "NAT Gateway / heure", "Par Go traité", "3 gateways + 3 IPv4 publiques / mois"],
      },
      instance: {
        title: "L’alternative : une instance NAT t4g.nano",
        paras: [
          "Une instance ne paie aucun frais de traitement. Mais si une seule instance sert trois zones, le trafic des deux autres zones traverse une frontière de zone, facturée 0,01 $ par Go dans chaque sens : environ 0,0133 $ par Go en moyenne, contre 0,045 $ à 0,0528 $ par Go sur une NAT Gateway. La sortie vers Internet coûte la même chose dans les deux cas.",
        ],
        cols: ["Région", "t4g.nano / heure", "Instance + 8 Go gp3 + 1 IPv4 publique / mois"],
      },
      example: {
        title: "Un exemple chiffré : {region}, {gb} Go par mois",
        cols: ["", "NAT Gateways ({zones} zones)", "Une instance NAT"],
        rows: { hours: "Frais horaires", ipv4: "IPv4 publique", disk: "Disque", traffic: "Trafic", total: "Total par mois" },
        na: "n/a",
        result: "Soit {month} d’économie par mois, ou {year} par an, pour un seul compte.",
      },
      accounts: {
        title: "Sur plusieurs comptes",
        paras: ["Mêmes hypothèses : {zones} zones et {gb} Go par mois et par compte, avec à chaque fois la configuration d’instance NAT la moins chère."],
        colAccounts: "Comptes hors production",
        perYear: "par an",
        note: "Dans la Région US East (Virginie du Nord), la moins chère des cinq Régions, 10 comptes économisent encore {us} par an.",
      },
      regional: {
        title: "NAT Gateway régionale ou NAT Gateway zonale",
        paras: [
          "Une NAT Gateway zonale publique, le modèle classique, vit dans une seule zone de disponibilité et dans un sous-réseau public, et AWS en recommande une par zone. Une NAT Gateway régionale est une seule gateway pour le VPC, qui s’étend automatiquement sur les zones de disponibilité selon l’endroit où tournent vos workloads.",
        ],
        items: [
          "Pas de sous-réseau public : une NAT Gateway régionale a sa propre table de routage et n’a pas besoin d’un sous-réseau public dans votre VPC.",
          "Extension : elle s’étend à une zone quand une interface réseau y apparaît, et se retire des zones sans workload actif. L’extension à une nouvelle zone peut prendre jusqu’à 60 minutes ; en attendant, ce trafic est traité d’une zone à l’autre.",
          "Deux modes : en mode automatique, celui qu’AWS recommande, AWS gère les adresses IP et l’extension sur les zones. En mode manuel, vous gérez vous-même les adresses IP de chaque zone et l’extension.",
          "Adresses : jusqu’à 32 adresses IP par zone, contre 8 pour une NAT Gateway zonale.",
          "Limites : pas de NAT privée (utilisez des gateways zonales pour cela), et pas de prise en charge dans les zones de disponibilité contraintes.",
          "Prix : facturée pour chaque heure où elle est configurée dans chaque zone, plus le Go traité, aux mêmes tarifs qu’une NAT Gateway zonale. Elle a ses propres types d’usage, RegionalNatGateway-Hours et RegionalNatGateway-Bytes.",
          "D’après la description d’AWS, une gateway dont les workloads ne tournent que dans deux zones devrait s’étendre à ces deux zones, et être facturée pour ces deux zones.",
        ],
        cost: "Dans la Région {region}, configurée dans {zones} zones : {zones} × {rate} × {h} h = {hours} par mois de frais horaires, plus {gb} par Go traité et ses adresses IPv4 publiques. C’est la même chose que {zones} gateways zonales. Une instance NAT coûte {box} par mois, adresse IPv4 publique comprise, hors trafic inter-zones.",
        note: "Le mode régional simplifie donc le réseau, mais il ne change pas la comparaison avec une instance NAT.",
      },
      fckNat: {
        title: "fck-nat ou NAT Gateway",
        paras: [
          "fck-nat est une image d’instance NAT open source sous licence MIT, maintenue par son auteur et ses contributeurs, pas par AWS. Le projet publie des AMI arm64 et x86_64 construites sur Amazon Linux 2023, qui tournent donc sur des instances t4g.",
        ],
        items: [
          "Haute disponibilité : dans un groupe Auto Scaling, l’instance rattache au démarrage une interface réseau fixe (eni_id) et peut rattacher une Elastic IP fixe (eip_id), pour que les routes et l’adresse publique survivent à un remplacement.",
          "Bascule : fck-nat documente environ 5 minutes d’interruption, le temps que le groupe Auto Scaling lance une nouvelle instance. Les connexions ouvertes sont coupées.",
          "Mises à jour de l’image : la dernière version mineure (v1.4.0, sortie en février 2026) est republiée tous les six mois, donc une recherche d’AMI par nom trouve toujours une image récente.",
          "Régions : les AMI publiques sont publiées à Paris, Francfort, aux Émirats arabes unis et en Virginie du Nord. fck-nat a retiré Bahreïn (me-south-1) de ses Régions d’AMI publiques en mai 2026 : aucune AMI nouvelle ou rafraîchie n’y est publiée.",
          "Bande passante : la documentation de fck-nat fixe son plafond à 5 Gbit/s en rafale et renvoie vers la NAT Gateway managée au-delà.",
          "Coût : la colonne instance NAT ci-dessus. fck-nat est gratuit ; vous payez l’instance, son disque et son adresse IPv4 publique.",
        ],
      },
      fit: {
        title: "Est-ce pour vous ?",
        questions: [
          "Avez-vous plus de trois comptes AWS hors production avec leurs propres NAT Gateways ?",
          "Chacun fait-il passer moins d’environ 1 To par mois par la NAT ?",
          "Quelqu’un dans l’équipe peut-il prendre en charge un petit module Terraform et ses mises à jour ?",
        ],
        paras: [
          "Trois oui : l’économie est réelle. Avec un ou deux comptes, c’est environ 1 500 $ par an chacun, ce qui justifie rarement de gérer votre propre équipement réseau.",
        ],
      },
      setup: {
        title: "Comment le mettre en place",
        items: [
          "Utiliser une image NAT maintenue (le projet open source fck-nat publie des images ARM pour t4g), ou Amazon Linux 2023 avec le forwarding IP et une règle de masquerading iptables ou nftables.",
          "À Bahreïn (me-south-1), fck-nat ne publie plus d’AMI publiques depuis mai 2026. Là-bas, construisez l’image avec le template Packer de fck-nat, ou utilisez Amazon Linux 2023 avec le forwarding IP et une règle de masquerading.",
          "Désactiver le contrôle source/destination de l’instance.",
          "La faire tourner dans un groupe Auto Scaling d’une instance, avec une interface réseau et une Elastic IP fixes que l’instance rattache au démarrage, pour que les tables de routage privées (0.0.0.0/0 vers cette interface) restent valides après un remplacement.",
          "La garder dans le même module Terraform ou CDK que la version NAT Gateway, qui reste la variante de production.",
          "Après le changement, vérifier dans Cost Explorer que les types d’usage qui finissent par NatGateway-Hours et NatGateway-Bytes (et RegionalNatGateway-Hours et RegionalNatGateway-Bytes, si vous avez essayé le mode régional) tombent à zéro dans ces comptes. Hors US East (Virginie du Nord), ils commencent par un préfixe de Région, par exemple EUW3-NatGateway-Hours et EUW3-RegionalNatGateway-Hours à Paris ; en Virginie du Nord, cherchez NatGateway-Hours sans préfixe, et RegionalNatGateway-Hours avec ou sans le préfixe USE1-.",
        ],
      },
      gotchas: {
        title: "Les pièges",
        items: [
          "Bande passante : une t4g.nano a 0,032 Gbit/s de bande passante réseau de base et monte à 5 Gbit/s en rafale. 500 Go par mois, c’est environ 1,5 Mbit/s en moyenne : le trafic de dev passe, mais les gros téléchargements d’images ou de données consomment les crédits de rafale et ralentissent quand ils sont épuisés. Une t4g.micro double la bande passante de base pour environ 3 $ de plus par mois.",
          "Mémoire : 0,5 Gio suffit pour la NAT, pas pour autre chose sur la même machine.",
          "Bascule : quand l’instance est remplacée, les connexions ouvertes tombent et la sortie s’arrête quelques minutes. Acceptable en dev, pas en production.",
          "Mises à jour : c’est un serveur à vous. À patcher, surveiller et alerter.",
          "Trafic inter-zones : au-delà d’environ 1,2 To par mois et par compte, une instance par zone revient moins cher que les frais inter-zones. Le calculateur ci-dessous retient la configuration la moins chère.",
          "S3 et DynamoDB : ajoutez quand même des gateway endpoints, ce trafic ne doit passer par aucune NAT.",
          "NAT Gateway régionale : le nouveau mode régional reste facturé pour chaque heure où il est configuré dans chaque zone, il ne change donc pas cette comparaison.",
          "Production : gardez-y les NAT Gateways managées.",
        ],
      },
    },
    calcTitle: "Testez avec vos chiffres",
    backLabel: "Tous les scénarios de coûts AWS",
    articleDescription:
      "Ce que coûtent trois NAT Gateways dans chaque compte AWS hors production, ce que coûte une instance NAT t4g.nano à la place, et quand ne pas changer, pour cinq Régions.",
  },

  natFaq: {
    header: ["FAQ / 04", "Instances NAT"],
    title: "Les questions avant de changer",
    items: [
      {
        question: "Une instance NAT, c’est sûr en production ?",
        answer: [
          "Nous ne le recommandons pas. Une NAT Gateway managée monte en charge seule, est redondante dans sa zone et ne demande aucune mise à jour. L’économie vaut la peine dans les comptes hors production, où quelques minutes d’interruption pendant un remplacement sont acceptables.",
        ],
      },
      {
        question: "Et la nouvelle NAT Gateway régionale ?",
        answer: [
          "Elle simplifie l’architecture (une seule gateway sur plusieurs zones, sans sous-réseau public), mais AWS la facture toujours pour chaque heure où elle est configurée dans chaque zone, plus le Go traité, aux mêmes tarifs qu’une gateway zonale. Configurée dans trois zones, ses frais horaires et au Go sont les mêmes que ceux de trois gateways zonales.",
        ],
      },
      {
        question: "Pourquoi compter l’adresse IPv4 publique ?",
        answer: [
          "Depuis février 2024, AWS facture les adresses IPv4 publiques 0,005 $ de l’heure, utilisées ou non, y compris les Elastic IP des NAT Gateways publiques. Trois gateways, c’est trois adresses, environ 11 $ par mois.",
        ],
      },
      {
        question: "Peut-on se passer complètement de NAT ?",
        answer: [
          "Parfois. Les gateway endpoints retirent le trafic S3 et DynamoDB, les interface endpoints couvrent d’autres services AWS, et des sous-réseaux IPv6 seulement avec un egress-only internet gateway fonctionnent pour les destinations compatibles IPv6. Beaucoup de services publics sont encore IPv4 seulement, donc la plupart des comptes gardent une forme de NAT.",
        ],
      },
      {
        question: "Pouvez-vous le faire dans nos comptes ?",
        answer: [
          "Oui. C’est l’un des contrôles de notre audit de coûts AWS en deux semaines : nous mesurons d’abord le trafic NAT de chaque compte, puis livrons le changement Terraform que vous pouvez relire.",
        ],
      },
    ],
  },
};

export default natInstanceFr;
