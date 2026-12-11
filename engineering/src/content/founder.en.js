// English copy for the founder page of the Engineering site. Mirrors founder.fr.js key for key. Merged into en.js.
// Since 11 Dec 2026 this is the only founder page: the former koyotec.digital/en/medalydridi page was merged in here.

const founderEn = {
  founderPage: {
    kicker: "The founder · Koyotec Engineering",
    name: "Med Ali Dridi",
    roles: ["Founder of KOYOTEC", "Cloud & DevOps Engineer", "AI/Cloud Business Strategist"],
    lead: "A double engineer in computer science and electromechanics, Mohamed Ali Dridi founded KOYOTEC in Tunis in 2022. He leads Koyotec Engineering, the team that designs cloud, DevOps and AI systems for companies worldwide.",
    portraitAlt: "Portrait of Mohamed Ali Dridi (Med Ali Dridi), founder of KOYOTEC",
    stageAlt: "Med Ali Dridi on stage, explaining a neural network",
    ctaWork: "Work with us",
    ctaStory: "His story",

    // what he works with: the knowsAbout of the Person schema
    topics: ["Linux", "Docker", "Kubernetes", "AWS", "Cloud", "DevOps", "CI/CD", "Terraform", "Kafka", "PostgreSQL", "Machine Learning", "AI", "Industry 4.0", "IIoT", "SCADA", "Go", "Rust", "WebAssembly", "TCP/IP", "OSI"],

    numbers: {
      header: ["In numbers", "Since 2022"],
      items: [
        { value: "50+", label: "projects delivered with KOYOTEC" },
        { value: "38", label: "startups supported with the Westerwelle Foundation" },
        { value: "37.7K", label: "followers of his tech content on Instagram" },
        { value: "4K+", label: "followers on LinkedIn" },
      ],
    },

    roles2: {
      header: ["Two jobs", "One point of contact"],
      title: "The engineer who builds, the strategist who decides with you.",
      engineering: {
        title: "Cloud & DevOps Engineer",
        copy: "He designs cloud architectures that hold under load, and writes them as code so they are reliable and reproducible.",
        items: ["AWS and multi-cloud architecture", "Kubernetes, Docker, Terraform", "Kafka, PostgreSQL, CI/CD", "Applied AI and machine learning"],
      },
      strategy: {
        title: "AI/Cloud Business Strategist",
        copy: "He bridges your business goals and the technology, without you needing hands-on coding or infrastructure administration.",
        items: ["Evaluate return on investment", "Build the business case for leadership", "Governance and responsible AI", "Move from pilot to production"],
      },
    },

    story: {
      header: ["The story", "From degree to cloud"],
      title: "From mechatronics to cloud, in four chapters.",
      chapters: [
        ["From mechatronics to code", "Mohamed Ali Dridi graduated as a mechatronics, robotics and automation engineer in 2020. That engineering foundation taught him rigour, but it was computing that pulled him in. After a year of full stack freelancing, he founded KOYOTEC in 2022."],
        ["KOYOTEC", "KOYOTEC is a digital agency delivering creative web solutions worldwide. With the team, he has delivered more than 50 projects for startups, and supported 38 startups end to end as the technical partner of the Westerwelle Foundation across Tunis, Kigali and Arusha. On the infrastructure side, he designs cloud architectures that hold under load: Kubernetes, Kafka, PostgreSQL, Terraform, CI/CD. Today that is the specialty of Koyotec Engineering: AWS cloud engineering, worldwide."],
        ["Back to school", "In 2024 he went back to engineering school, in computer engineering, to master machine learning. With one specific goal: building an AI model that can help detect scleroderma early. A project born from a personal story, which he presented as \"The Algorithm of Grief\"."],
        ["Teaching tech, in Tunisian", "Since 2025 he has shared weekly content on DevOps, cloud, software architecture and Linux, on Instagram, TikTok and YouTube, and live on Kick. He explains it in Tunisian dialect, to demystify these jobs and help other developers move into DevOps and cloud. He also founded Localhost Community, a support space for IT enthusiasts across the Arab world, now an O'Reilly Community Partner."],
      ],
    },

    timeline: {
      header: ["Path", "2015 to today"],
      title: "The milestones.",
      items: [
        { year: "2015–2020", text: "Engineering degree in mechatronics, robotics and automation." },
        { year: "2021", text: "Freelance full stack developer." },
        { year: "2022", text: "Founded KOYOTEC in Tunis." },
        { year: "2024", text: "Back to computer engineering, specialising in machine learning." },
        { year: "2025", text: "First tech videos. \"Docker 101\" instructor at Orbit 1.0 (IEEE INSAT). Talk at Fork it! on early scleroderma detection." },
        { year: "2025", text: "Founded Localhost Community, now an O'Reilly Community Partner. TN-Container, an open-source Docker alternative written in Go. LSSA, an open-source Git extension." },
        { year: "2025", text: "Speaker at Gigwave Forum (Bizerte) and PyFAC (Sfax): from freelancing to a digital agency." },
        { year: "2026", text: "AI Community Days Tunis: talk \"The Algorithm of Truth\" at the AI Innovation Summit by Leaders University (29 April, IACE Tunis)." },
        { year: "2026", text: "Finalist, JCI Ten Outstanding Young Persons of the World (TOYP) Tunisia 2026, Scientific and/or Technological Development category, nominated by JCI Ouardanine." },
      ],
    },

    photos: {
      header: ["In pictures", "On stage and in the field"],
      items: [
        { src: "talk-name", alt: "Mohamed Ali Dridi on stage, introduced as founder of KOYOTEC and content creator" },
        { src: "talk-network", alt: "Mohamed Ali Dridi explaining a neural network during his talk" },
        { src: "talk-llm", alt: "Mohamed Ali Dridi explaining how a large language model works" },
        { src: "field", alt: "Mohamed Ali Dridi in a field, in front of hills and wind turbines" },
      ],
    },

    gallery: [
      { src: "/images/founder/pyfac-speaker.webp", alt: "Med Ali Dridi introduced as a speaker at PyFAC (Pitch Yourself For A Career)", w: 1310, h: 790 },
      { src: "/images/founder/pyfac-stage.webp", alt: "Med Ali Dridi giving a talk on stage at PyFAC", w: 1439, h: 838 },
    ],
    galleryCredit: "Photo: PyFAC (Pitch Yourself For A Career)",
    talks: {
      header: ["On stage", "Talks and workshops"],
      title: "He talks about AI, cloud and DevOps the way he practises them: with real systems.",
      items: [
        { date: "29 April 2026", iso: "2026-04-29", href: "https://aicommunitydays.ai/events/AIiS-tunis-2026", event: "AI Community Days · AI Innovation Summit, IACE Tunis", title: "The Algorithm of Truth: How to Talk to Machines When Lives Are on the Line" },
        { date: "2025", iso: "2025", event: "Fork it!", title: "The Algorithm of Grief: a machine learning model for the early detection of scleroderma" },
        { date: "2025", iso: "2025", event: "Orbit 1.0 · IEEE INSAT", title: "Docker 101 workshop" },
        { date: "2025", iso: "2025", event: "Gigwave Forum (Bizerte) and PyFAC (Sfax)", title: "From freelancing to a digital agency" },
      ],
    },

    profiles: {
      header: ["Profiles", "Verifiable"],
      title: "His public profiles.",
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

export default founderEn;
