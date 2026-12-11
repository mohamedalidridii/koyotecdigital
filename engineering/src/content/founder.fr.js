// Copy for the founder page of the Engineering site (/medalydridi). Written in the third person, with the
// engineering and strategy angle. Since 11 Dec 2026 this is the only founder page: the former koyotec.digital/medalydridi
// pages (story, full timeline, photos, social profiles) were merged in here and now 301 to it.
// founder.en.js mirrors these keys exactly. Merged into fr.js. Facts only, as published on the former main founder page.

const founderFr = {
  founderPage: {
    kicker: "Le fondateur · Koyotec Engineering",
    name: "Med Ali Dridi",
    roles: ["Fondateur de KOYOTEC", "Ingénieur cloud & DevOps", "Stratège business IA & cloud"],
    lead: "Double ingénieur en informatique et en électromécanique, Mohamed Ali Dridi a fondé KOYOTEC à Tunis en 2022. Il dirige Koyotec Engineering, l'équipe qui conçoit des systèmes cloud, DevOps et IA pour des entreprises partout dans le monde.",
    portraitAlt: "Portrait de Mohamed Ali Dridi (Med Ali Dridi), fondateur de KOYOTEC",
    stageAlt: "Med Ali Dridi en conférence, expliquant un réseau de neurones",
    ctaWork: "Travailler avec nous",
    ctaStory: "Son histoire",

    // what he works with: the knowsAbout of the Person schema
    topics: ["Linux", "Docker", "Kubernetes", "AWS", "Cloud", "DevOps", "CI/CD", "Terraform", "Kafka", "PostgreSQL", "Machine Learning", "IA", "Industrie 4.0", "IIoT", "SCADA", "Go", "Rust", "WebAssembly", "TCP/IP", "OSI"],

    numbers: {
      header: ["En chiffres", "Depuis 2022"],
      items: [
        { value: "50+", label: "projets livrés avec KOYOTEC" },
        { value: "38", label: "startups accompagnées avec la Westerwelle Foundation" },
        { value: "37,7K", label: "abonnés à ses contenus tech sur Instagram" },
        { value: "4K+", label: "abonnés sur LinkedIn" },
      ],
    },

    roles2: {
      header: ["Deux métiers", "Un seul interlocuteur"],
      title: "L'ingénieur qui construit, le stratège qui décide avec vous.",
      engineering: {
        title: "Ingénieur cloud & DevOps",
        copy: "Il conçoit des architectures cloud qui tiennent la charge, et les écrit sous forme de code pour qu'elles soient fiables et reproductibles.",
        items: ["Architecture AWS et multi-cloud", "Kubernetes, Docker, Terraform", "Kafka, PostgreSQL, CI/CD", "IA appliquée et machine learning"],
      },
      strategy: {
        title: "Stratège business IA & cloud",
        copy: "Il fait le lien entre vos objectifs business et la technologie, sans que vous ayez besoin de coder ou d'administrer une infrastructure.",
        items: ["Évaluer le retour sur investissement", "Construire le dossier pour la direction", "Gouvernance et IA responsable", "Passer du pilote au déploiement"],
      },
    },

    story: {
      header: ["L'histoire", "Du diplôme au cloud"],
      title: "De la mécatronique au cloud, en quatre chapitres.",
      chapters: [
        ["De la mécatronique au code", "Mohamed Ali Dridi est diplômé ingénieur en mécatronique, robotique et automatisation en 2020. Ces bases d'ingénierie lui ont appris la rigueur ; c'est pourtant l'informatique qui l'a happé. Après une année de freelance en développement full stack, il a fondé KOYOTEC en 2022."],
        ["KOYOTEC", "KOYOTEC est une agence digitale qui livre des solutions web créatives dans le monde entier. Avec l'équipe, il a livré plus de 50 projets pour des startups, et accompagné 38 startups de bout en bout comme partenaire technique de la Westerwelle Foundation, entre Tunis, Kigali et Arusha. Côté infrastructure, il conçoit des architectures cloud qui tiennent la charge : Kubernetes, Kafka, PostgreSQL, Terraform, CI/CD. C'est aujourd'hui la spécialité de Koyotec Engineering : l'ingénierie cloud AWS, partout dans le monde."],
        ["Revenir aux bancs de l'école", "En 2024, il est retourné en école d'ingénieurs, en génie informatique, pour maîtriser le machine learning. Avec un objectif précis : construire un modèle d'IA capable d'aider à détecter tôt la sclérodermie. Un projet né d'une histoire personnelle, qu'il a présenté sous le titre « The Algorithm of Grief »."],
        ["Enseigner la tech, en tunisien", "Depuis 2025, il partage chaque semaine du contenu sur le DevOps, le cloud, l'architecture logicielle et Linux, sur Instagram, TikTok et YouTube, et en live sur Kick. Il l'explique en dialecte tunisien, pour démystifier ces métiers et aider d'autres développeurs à passer au DevOps et au cloud. Il a aussi fondé Localhost Community, un espace d'entraide pour les passionnés d'IT du monde arabe, devenu O'Reilly Community Partner."],
      ],
    },

    timeline: {
      header: ["Parcours", "2015 à aujourd'hui"],
      title: "Les grandes étapes.",
      items: [
        { year: "2015–2020", text: "Diplôme d'ingénieur en mécatronique, robotique et automatisation." },
        { year: "2021", text: "Développeur full stack freelance." },
        { year: "2022", text: "Fondation de KOYOTEC à Tunis." },
        { year: "2024", text: "Retour en génie informatique, spécialisation machine learning." },
        { year: "2025", text: "Premières vidéos tech. Instructeur « Docker 101 » à Orbit 1.0 (IEEE INSAT). Conférence à Fork it! sur la détection précoce de la sclérodermie." },
        { year: "2025", text: "Fondation de Localhost Community, devenue O'Reilly Community Partner. TN-Container, une alternative open source à Docker écrite en Go. LSSA, une extension Git open source." },
        { year: "2025", text: "Speaker au Gigwave Forum (Bizerte) et à PyFAC (Sfax) : du freelance à l'agence digitale." },
        { year: "2026", text: "AI Community Days Tunis : conférence « The Algorithm of Truth » à l'AI Innovation Summit de Leaders University (29 avril, IACE Tunis)." },
        { year: "2026", text: "Finaliste JCI Ten Outstanding Young Persons of the World (TOYP) Tunisie 2026, catégorie Développement scientifique et/ou technologique, sur proposition de la JCI Ouardanine." },
      ],
    },

    photos: {
      header: ["En images", "Sur scène et sur le terrain"],
      items: [
        { src: "talk-name", alt: "Mohamed Ali Dridi sur scène, présenté comme fondateur de KOYOTEC et créateur de contenu" },
        { src: "talk-network", alt: "Mohamed Ali Dridi expliquant un réseau de neurones pendant sa conférence" },
        { src: "talk-llm", alt: "Mohamed Ali Dridi expliquant le fonctionnement d'un grand modèle de langage" },
        { src: "field", alt: "Mohamed Ali Dridi dans un champ, devant des collines et des éoliennes" },
      ],
    },

    gallery: [
      { src: "/images/founder/pyfac-speaker.webp", alt: "Med Ali Dridi présenté comme speaker à PyFAC (Pitch Yourself For A Career)", w: 1310, h: 790 },
      { src: "/images/founder/pyfac-stage.webp", alt: "Med Ali Dridi en conférence sur scène à PyFAC", w: 1439, h: 838 },
    ],
    galleryCredit: "Photo : PyFAC (Pitch Yourself For A Career)",
    talks: {
      header: ["Sur scène", "Conférences et ateliers"],
      title: "Il parle d'IA, de cloud et de DevOps comme il les pratique : avec des systèmes réels.",
      items: [
        { date: "29 avril 2026", iso: "2026-04-29", href: "https://aicommunitydays.ai/events/AIiS-tunis-2026", event: "AI Community Days · AI Innovation Summit, IACE Tunis", title: "The Algorithm of Truth: How to Talk to Machines When Lives Are on the Line" },
        { date: "2025", iso: "2025", event: "Fork it!", title: "The Algorithm of Grief : un modèle de machine learning pour la détection précoce de la sclérodermie" },
        { date: "2025", iso: "2025", event: "Orbit 1.0 · IEEE INSAT", title: "Atelier Docker 101" },
        { date: "2025", iso: "2025", event: "Gigwave Forum (Bizerte) et PyFAC (Sfax)", title: "Du freelance à l'agence digitale" },
      ],
    },

    profiles: {
      header: ["Profils", "Vérifiables"],
      title: "Ses profils publics.",
      items: [
        { label: "LinkedIn", handle: "med-ali-dridi", href: "https://www.linkedin.com/in/med-ali-dridi/" },
        { label: "GitHub", handle: "mohamedalidridii", href: "https://github.com/mohamedalidridii" },
        { label: "YouTube", handle: "@medaly.dridiy", href: "https://www.youtube.com/@medaly.dridiy" },
        { label: "Instagram", handle: "@medaly.dridi", href: "https://www.instagram.com/medaly.dridi/" },
        { label: "Sessionize", handle: "mohamed-ali-dridi", href: "https://sessionize.com/mohamed-ali-dridi/" },
        { label: "AI Community Days", handle: "speaker", href: "https://aicommunitydays.ai/speakers/mohamed-ali-dridi" },
        { label: "dev.to", handle: "medalydridi", href: "https://dev.to/medalydridi" },
        { label: "Community Days", handle: "speaker", href: "https://www.communitydays.org/profile/spk/07e3ca0a-9cf0-41e7-92b2-72d9d04dc030" },
        { label: "TikTok", handle: "@medaly.dridi", href: "https://www.tiktok.com/@medaly.dridi" },
        { label: "Kick", handle: "medaly-dridi", href: "https://kick.com/medaly-dridi" },
      ],
    },
  },
};

export default founderFr;
