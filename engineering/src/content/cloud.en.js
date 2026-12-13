// English copy for the four cloud pages, written as the KOYOTEC team ("we"). Mirrors cloud.fr.js key for key.
// Merged into en.js.

const cloudEn = {
  cloud: {
    callout: {
      kicker: "Specialty · Worldwide",
      title: "Cloud is our specialty.",
      copy: "AWS, Azure, Google Cloud, migration and nearshore: four pages explaining what we do, in plain words.",
      cta: "Explore our cloud services",
    },
    common: {
      ctaAudit: "Request a free audit",
      ctaWhatsapp: "Message us on WhatsApp",
      whatsappText: "Hello KOYOTEC, I would like to talk about my cloud project.",
      // reply promise under the hero buttons (the 24 h and 48 h already promised in the audit offer and FAQ)
      heroReply: "Reply within 24 business hours · free 30-minute call · proposal within 48 business hours",
      scroll: "Scroll",
      sceneLabel: "Decorative animation",
      relatedTitle: "More cloud pages",
      relatedHeader: ["Cloud", "Read next"],
      processHeader: ["Method", "How we start"],
      processTitle: "We start with a free audit.",
      processCopy:
        "Before touching anything, we look at what you have. You leave with a clear report that you keep, even if you never work with us afterwards.",
      process: [
        {
          title: "First · Where you stand",
          copy: "With read-only access, we review your servers, data, security, costs and the way you ship your applications. A few short conversations with your team.",
        },
        {
          title: "Then · Action plan",
          copy: "A report written in plain language: risks, quick wins, possible savings and a 90-day plan, with the effort each action takes.",
        },
        {
          title: "Finally · You decide",
          copy: "You run the plan with your own team, or we do it together, as a project or a monthly engagement. No lock-in.",
        },
      ],
      proofHeader: ["References", "What we have delivered"],
      proofTitle: "KOYOTEC in a few numbers.",
      proofStats: [
        { value: "50+", label: "projects delivered since 2022" },
        { value: "38", label: "startups supported with the Westerwelle Foundation" },
        { value: "0–1 h", label: "time difference with Paris" },
        { value: "3", label: "working languages: English, French, Arabic" },
      ],
      proofLinksTitle: "See our work in detail",
      proofLinks: [
        { route: "/cloud-costs", label: "AWS cost calculator", copy: "Five defaults that inflate an AWS bill, priced with real Region prices." },
        { route: "/architecture", label: "A cloud platform in 3D", copy: "Explore, layer by layer, infrastructure like the one we build." },
        { route: "/cloud-costs/nat-instance", label: "NAT Gateway vs NAT instance", copy: "We compare NAT Gateway and NAT instance costs by Region." },
        { route: "/devops", label: "Illustrative DevOps cases", copy: "Autoscaling, CI/CD and on-call, with context and architecture." },
      ],
      partner: "KOYOTEC works with AWS, Azure and Google Cloud, and is a registered AWS Partner.",
      founder: {
        header: ["The founder", "Med Ali Dridi"],
        name: "Med Ali Dridi",
        role: "Founder of KOYOTEC · AI/Cloud Business Strategist",
        bio: "A double engineer in computer science and electromechanics, Med Ali founded KOYOTEC in Tunis in 2022. As an AI/cloud business strategist, he bridges your business goals and the technology: he evaluates return on investment, builds the business case for leadership, sets up governance and responsible AI, and moves projects from pilot to production, without you needing hands-on coding or infrastructure administration. He also explains tech every week to a community of more than 37,000 people.",
        facts: [
          "Double engineer: computer science and electromechanical",
          "Speaker at AI Community Days Tunis 2026",
          "Finalist, JCI Ten Outstanding Young Persons of the World, Tunisia 2026",
          "Localhost Community, O'Reilly Community Partner",
        ],
        link: "Read his story",
        portraitAlt: "Portrait of Med Ali Dridi, founder of KOYOTEC",
      },
    },

    diagrams: {
      onprem: {
        title: "Servers in your office, or in the cloud",
        desc: "A simple comparison: a server bought and kept in the office, versus servers rented on demand from a cloud provider.",
        leftTitle: "In the office",
        left: ["You buy the machine", "You pay even when it sleeps", "One failure stops everything"],
        rightTitle: "In the cloud",
        right: ["You rent by the hour", "Capacity follows your business", "Copies in several buildings"],
        arrow: "migration",
      },
      data: {
        title: "Where your data lives",
        desc: "Simplified map: our engineers in Tunis work on your data in the cloud Region you choose, in Europe, the Gulf, Asia or North America.",
        you: "Our engineers, in Tunis",
        local: "Local hosting",
        localNote: "if the law keeps data in your country",
        regions: [
          { name: "Paris" },
          { name: "Frankfurt" },
          { name: "Bahrain" },
          { name: "UAE" },
          { name: "N. Virginia" },
          { name: "Singapore" },
        ],
      },
      steps: {
        title: "A migration in six steps",
        desc: "The six steps of a cloud migration, from inventory to optimisation.",
        items: [
          { title: "Inventory", copy: "We list everything that runs." },
          { title: "Plan", copy: "What moves, in what order." },
          { title: "Foundations", copy: "Accounts, network, security." },
          { title: "Waves", copy: "We move small batches." },
          { title: "Cutover", copy: "D-day, with no downtime." },
          { title: "Optimise", copy: "We cut the bill." },
        ],
      },
      nearshore: {
        title: "A shared working day",
        desc: "Office hours in Paris and Tunis almost fully overlap: no time difference in winter, one hour in summer.",
        paris: "Your team in Paris",
        tunis: "Our team in Tunis",
        overlap: "same working hours",
        winter: "Winter: 0 h difference",
        summer: "Summer: 1 h difference",
      },
      layers: {
        title: "What an AWS consultant does",
        desc: "The five layers of an AWS infrastructure a consultant looks after: network, servers, data, security and costs.",
        items: [
          { title: "Network", copy: "The roads between your services and the internet." },
          { title: "Servers", copy: "The machines that run your applications." },
          { title: "Data", copy: "Databases, files, backups." },
          { title: "Security", copy: "Who is allowed to do what." },
          { title: "Costs", copy: "Pay for what you use, nothing more." },
        ],
      },
    },

    pages: {
      hub: {
        scene: "globe",
        kicker: "Cloud Tunisia · France · Worldwide",
        title: "Cloud engineering",
        subtitle: "AWS, Azure and Google Cloud, for clients all over the world",
        lead: "Koyotec Engineering is a team of cloud engineers based in Tunis. We help companies in Tunisia, France and all over the world set up, move and secure their applications in the cloud, and pay a fair price for it.",
        explain: {
          header: ["01", "Cloud, plainly"],
          title: "The cloud means renting computers instead of buying them.",
          paras: [
            "Think of electricity. You don't own a power plant: you plug in and pay for what you use. The cloud is the same idea, for computers.",
            "Instead of buying servers and keeping them in a cupboard, you rent the computing power you need from a provider such as AWS (Amazon Web Services), Microsoft Azure or Google Cloud. When your business grows, capacity follows. When it slows down, so does the bill.",
          ],
          diagram: "onprem",
        },
        services: {
          header: ["02", "What we do"],
          title: "From the first sketch to production.",
          items: [
            { title: "Cloud architecture", copy: "We design the infrastructure your business needs, not the one in fashion this year." },
            { title: "Cloud migration", copy: "We move your applications and data without stopping your business." },
            { title: "Kubernetes and containers", copy: "Your applications run the same way everywhere and restart on their own when something breaks." },
            { title: "Automated releases", copy: "Every new version is tested and published without manual steps (CI/CD)." },
            { title: "Cost reduction", copy: "We find what costs money for nothing and fix it, with numbers to prove it." },
            { title: "Security and backups", copy: "Limited access, encrypted data, tested backups. The baseline everyone should have." },
          ],
        },
        market: {
          header: ["03", "Worldwide"],
          title: "Your data stays where your customers are.",
          paras: [
            "AWS, Azure and Google Cloud run data centres in Regions all over the world. We put your data in the Region that fits your customers and your regulator: Paris or Frankfurt for Europe, a Gulf Region for the Middle East, Singapore for Asia, N. Virginia for North America.",
            "Our engineers work from Tunis with controlled, logged access. Your data does not move to Tunisia. If the law requires data to stay in a country where those providers have no Region, Tunisia included, we use a local host or a hybrid setup. Our job is to tell you honestly where to put it, then build it.",
            "Day to day, we work with you as a [nearshore DevOps](/nearshore) team: 0 to 1 hour from Europe, 2 to 3 hours from the Gulf, close to your working hours.",
          ],
          diagram: "data",
        },
        faqKey: "cloudFaqHub",
      },

      consultantTn: {
        scene: "terminal",
        kicker: "AWS consultant in Tunisia · Worldwide",
        title: "AWS consultant",
        subtitle: "cloud engineers, not another agency",
        lead: "Looking for an AWS consultant in Tunisia? At KOYOTEC you talk directly to the engineers who design your infrastructure. No salespeople, no middlemen. On Azure or Google Cloud? We work with those too.",
        terminal: [
          "$ terraform plan",
          "+ aws_vpc.main",
          "+ aws_eks_cluster.prod",
          "+ aws_db_instance.postgres (multi-az)",
          "~ aws_nat_gateway: 3 -> 1",
          "Plan: 12 to add, 1 to change, 0 to destroy.",
          "$ terraform apply",
        ],
        terminalNote: "Illustrative example",
        explain: {
          header: ["01", "The job, plainly"],
          title: "An AWS cloud engineer is the architect and site manager of your servers.",
          paras: [
            "An architect draws the house, a site manager makes sure it's built properly. On AWS we do both: we decide how your applications should be set up, then we set them up, secure them and monitor them.",
            "AWS offers more than 200 services. Without a guide, you often pay for options you don't need and miss the essentials. Our job is to pick only what you need and write it as code (Terraform), so everything can be reviewed and rebuilt.",
          ],
          diagram: "layers",
        },
        services: {
          header: ["02", "What we do"],
          title: "AWS consultant, cloud engineer or IT services firm: what you get.",
          items: [
            { title: "AWS account audit", copy: "Security, costs, reliability: what works, what doesn't, and where to start." },
            { title: "Infrastructure as code", copy: "Everything is written in Terraform: nothing is clicked by hand, everything can be reviewed and rebuilt." },
            { title: "Kubernetes on AWS (EKS)", copy: "For teams running several applications who want to ship them without stress." },
            { title: "CI/CD", copy: "GitHub Actions or GitLab CI: every change is tested and shipped automatically." },
            { title: "Cost optimisation", copy: "Right-sized servers, Spot instances, Savings Plans, network traffic: the bill goes down." },
            { title: "Monthly support", copy: "We stay with you to evolve and watch the infrastructure, at your team's pace." },
          ],
        },
        market: {
          header: ["03", "Why not an IT services firm?"],
          title: "IT services firm or a dedicated engineering team: the difference.",
          paras: [
            "An IT services firm often sells time: a profile, a number of days. You don't always know who actually works on your project.",
            "At KOYOTEC, the engineers who run the audit are the ones who design and deliver. You always know who works on your infrastructure, and you keep everything: the code, the documentation, the access.",
          ],
          diagram: null,
        },
        faqKey: "cloudFaqConsultantTn",
      },

      migrationTn: {
        scene: "migration",
        scrollHint: "Scroll: the server moves to the cloud, wave by wave.",
        kicker: "Cloud migration in Tunisia · Worldwide",
        title: "Cloud migration",
        subtitle: "without stopping your business",
        lead: "Are your servers ageing, failing or costing too much? We move your applications and data to the cloud (AWS, Azure or Google Cloud) step by step, while your company keeps running.",
        explain: {
          header: ["01", "Migration, plainly"],
          title: "Moving to the cloud is like moving house. Better organised.",
          paras: [
            "A good move means an inventory, labelled boxes, a booked van and a new home ready before you leave. A cloud migration is the same, with your software and your data.",
            "We don't move everything at once. We start with what is simple and low-risk, check that it all works, then continue. On cutover day, your customers notice nothing.",
          ],
          diagram: "steps",
        },
        services: {
          header: ["02", "What we migrate"],
          title: "What we can move to the cloud for you.",
          items: [
            { title: "Websites and web apps", copy: "Your website, platform or business application, with a clean domain and certificate." },
            { title: "Databases", copy: "PostgreSQL, MySQL and others, copied continuously and switched over in minutes." },
            { title: "Files and backups", copy: "Your documents and archives on safe storage, with copies in several buildings." },
            { title: "ERP and internal tools", copy: "Your management software, running on reliable servers with secure access." },
            { title: "Ageing servers", copy: "The machines in the cupboard replaced by rented servers of the right size." },
            { title: "After the migration", copy: "Monitoring, backups and cost reduction, so the cloud stays worth it." },
          ],
        },
        market: {
          header: ["03", "Where to migrate"],
          title: "Public cloud or a local host: where to migrate?",
          paras: [
            "For most companies, a Paris or Frankfurt Region on AWS, Azure or Google Cloud offers a good balance of reliability, tooling and speed from Tunis. For data that must stay in Tunisia, a local hosting provider can be the right answer, or a mix of both.",
            "We don't sell hosting. So we have no reason to push you towards one provider rather than another: we recommend what suits you, and we run the migration.",
          ],
          diagram: "data",
        },
        faqKey: "cloudFaqMigrationTn",
      },

      consultantFr: {
        scene: "bridge",
        kicker: "AWS cloud consultant for France · Worldwide",
        title: "Nearshore AWS cloud consultant",
        subtitle: "from Tunis, on your hours",
        // the first sentence answers the search ("what is an AWS cloud consultant?"), the rest keeps the promise of proximity
        lead: "An AWS cloud consultant designs, migrates and secures your infrastructure on Amazon Web Services, and keeps its cost under control. We work with companies in France and worldwide like an in-house team: close working hours, your language, the same tools. The difference shows on the invoice, not in the quality. On Azure or Google Cloud? We work with those too.",
        clocks: { paris: "Paris", tunis: "Tunis", note: "Live time" },
        // first screen: the reply time under the buttons, then the proof row (LIFT urgency and anxiety)
        heroTrust: true,
        // 9 Dec 2026: comparison, price, questions to ask and a mid-page audit band (LIFT: value, anxiety, clarity), date for the schema
        // 10 Dec 2026: title and description rewritten (hook: clear offer + price benchmark), see lift-consultant-aws-france, section 10
        updated: "2026-12-10",
        auditBand: true,
        explain: {
          header: ["01", "Nearshore, plainly"],
          title: "Nearshore means a team close by, not a team far away.",
          paras: [
            "Offshore means working with a team on the other side of the world: time differences, 6 a.m. calls, misunderstandings. Nearshore means working with a team close by, in your time zone and your language.",
            "Tunis is about two hours' flight from Paris, with no time difference in winter and one hour in summer. We work the same hours as you, in French or English, with the same tools as your team.",
            "Our [nearshore DevOps](/nearshore) offer starts with a free audit, so you can judge on evidence.",
          ],
          diagram: "nearshore",
        },
        services: {
          header: ["02", "What we do for you"],
          title: "Nearshore AWS migration, wherever your customers are.",
          items: [
            { title: "Migration to AWS Paris", copy: "Your applications moved to the AWS Paris Region, your data stays in France." },
            { title: "Extra hands for your team", copy: "We join your rituals (Slack, Jira, code reviews) like team members." },
            { title: "Kubernetes platform", copy: "One shared foundation to deploy all your applications the same way." },
            { title: "A smaller AWS bill", copy: "An audit priced from your real bill, then the fixes written in code.", link: { route: "/cloud-costs/aws-cost-audit", label: "How the AWS cost audit works" } },
            { title: "Security and compliance", copy: "Access, encryption, logs and backups, aligned with your GDPR requirements." },
            { title: "Documentation and handover", copy: "Everything is documented so your team stays autonomous. You never depend on us." },
          ],
          // the services and tools already described in our guides and cost scenarios
          tools: {
            label: "Services and tools we use",
            items: ["Amazon EKS", "Terraform", "Amazon EC2 and Spot", "Amazon S3", "Amazon DynamoDB", "AWS Lambda", "Amazon CloudWatch", "NAT Gateway", "Karpenter", "AWS Cost Explorer", "Savings Plans"],
          },
        },
        market: {
          header: ["03", "Why Tunis"],
          title: "Your teams wherever you are, our engineers in Tunis.",
          paras: [
            "Your data can stay in the AWS Paris Region (eu-west-3): only the engineers are in Tunis, not your data. It's the simplest setup for GDPR.",
            "Tunis is 0 to 1 hour from Europe and 2 to 3 hours from the Gulf. Tunisia trains many engineers who work in English, French and Arabic. For you, that means experienced engineers for less than equivalent profiles in Paris, Dubai or Singapore.",
          ],
          diagram: "data",
        },
        // after the audit: how to choose (value: why us rather than another option), then the price, then the questions to ask (anxiety)
        compare: {
          header: ["Compare", "Freelancer, IT firm or nearshore"],
          title: "Freelance consultant, IT firm or nearshore team: which to choose?",
          intro: "No option is best for everyone. An IT firm here means a large IT services company or consultancy. Here is how the three options compare on the points that really matter for an AWS project.",
          caption: "Comparison of a freelance AWS consultant, an IT services firm and a nearshore team",
          criterion: "Criterion",
          columns: ["Freelance consultant", "IT firm or large consultancy", "KOYOTEC nearshore team"],
          rows: [
            { label: "Cost", cells: ["Often lower than a company's.", "Often the highest: structure and margin are added.", "Lower than Paris, for the same level of engineering."] },
            { label: "If the person is away", cells: ["The engagement stops (illness, another client).", "A replacement is possible, not always at the same level.", "Another engineer takes over: everything is written as code and documented."] },
            { label: "Expertise", cells: ["One person, strong in their specialities.", "Broad, but the person who sells is not always the one who delivers.", "A team of cloud and DevOps engineers who design and deliver themselves."] },
            { label: "Hours and language", cells: ["Depends on their location and availability.", "Usually yours.", "0 to 1 hour from Paris, in French or English."] },
            { label: "Commitment", cells: ["By the day, fixed price or a long assignment.", "Often a framework contract and a minimum term.", "A free audit, with no commitment."] },
            { label: "What you keep", cells: ["Ask from the start.", "Ask from the start.", "The infrastructure written as code, the documentation and the audit report."] },
          ],
          note: "A freelancer suits a short, well-scoped job. A team protects a critical or long-running project better, because the knowledge doesn't rest on one person.",
        },
        // the price of our audit stays announced after a first call (founder's decision): we explain how it is set.
        // `market` is a public, sourced reference and is optional: delete the `market` key to remove it from the page.
        pricing: {
          header: ["Price", "What an AWS consultant costs"],
          title: "How much does an AWS consultant cost in 2026?",
          paras: [
            "An AWS consultant's price depends mostly on experience and on the risk you hand over. To get your bearings, here are the average day rates recorded in Paris for a cloud architect working as a contractor.",
            "The day rate is not the cost of the project: a cheaper day on a slow job, or one where nothing is documented, costs more in the end. That is why we prefer a fixed price.",
            "Our audit is free: it starts after a 30-minute first call, free too.",
          ],
          market: {
            title: "Average day rate in Paris, excl. VAT",
            subtitle: "Cloud architect working as a contractor",
            caption: "Average day rate excluding VAT of a cloud architect working as a contractor in Paris, by experience",
            rows: [
              { label: "0 to 3 years of experience", value: "€580" },
              { label: "3 to 5 years", value: "€620" },
              { label: "5 to 8 years", value: "€700" },
              { label: "Over 8 years", value: "€780" },
            ],
            source: "Source: Hays France 2026 salary study, as reported by",
            sourceLabel: "Blog du Modérateur (in French)",
            url: "https://www.blogdumoderateur.com/freelance-tech-taux-journaliers-moyens-metier-2026/",
            date: "Figures collected in December 2026.",
          },
          modelsTitle: "How we bill",
          models: [
            { title: "Free audit", copy: "To see where you stand. The report is yours." },
            { title: "Project", copy: "A written scope and a fixed price: you know what you pay before you start." },
            { title: "Ongoing support", copy: "A monthly engagement, or a dedicated DevOps engineer embedded in your team." },
          ],
        },
        checklist: {
          header: ["Choose", "Before you sign"],
          title: "Six questions to ask before you choose an AWS consultant.",
          usLabel: "With us:",
          items: [
            { question: "Who will actually do the work?", good: "Ask for the name and profile of the engineer who will work on your project, not only of the person selling the engagement.", us: "Our engineers design and deliver your infrastructure themselves." },
            { question: "How can I judge their level?", good: "Beyond certifications, ask for a sample deliverable: an audit report, an architecture diagram.", us: "We publish our methods: an AWS cost calculator, sample cases and the detail of the audit, so you can judge on evidence." },
            { question: "What will they see of my systems, and where will my data be?", good: "Insist on access limited to what is needed, logged, and on an AWS Region you choose.", us: "Read-only access, on named accounts with multi-factor authentication, removed at the end of the audit. Your data stays in the Region of your choice, Paris (eu-west-3) for example. We sign an NDA before any access." },
            { question: "What do I get at the end?", good: "Insist on infrastructure described as code, documentation and a report, all yours.", us: "Everything is written as code and documented, and the report is yours: you never depend on us." },
            { question: "What commitment will I be asked for?", good: "Be wary of a long contract from the start. Begin with a short engagement, to form your own view.", us: "The audit is free and commits you to nothing. Then you decide whether we continue." },
            { question: "How is the price set?", good: "Prefer a price announced before you start, with a written scope.", us: "Nothing to pay for the audit. After that, work is priced as a fixed project or a monthly engagement." },
          ],
        },
        faqKey: "cloudFaqConsultantFr",
      },
    },
  },

  cloudFaqHub: {
    header: ["FAQ / Cloud", "Common questions"],
    title: "The cloud, your questions",
    items: [
      {
        question: "What is the cloud, in one sentence?",
        answer: [
          "Using computers in specialised data centres, rented on demand, instead of buying and keeping your own servers.",
        ],
      },
      {
        question: "How much does a cloud server cost?",
        answer: [
          "It depends on its size and how long it runs. For example, an AWS m5.2xlarge compute server (8 vCPUs, 32 GB of memory) costs $0.448 per hour at the public price in the Paris Region, about $327 per month if it runs non-stop. A small server for a website costs far less.",
          "That's exactly what the audit is for: picking the right size. Most bills we see can go down.",
        ],
      },
      {
        question: "Is there a French cloud?",
        answer: [
          "There are French providers, such as OVHcloud. AWS, Microsoft Azure and Google Cloud are American, but each has a Region in Paris, where your data is hosted in France. We help you choose based on your obligations.",
        ],
      },
      {
        question: "Which clouds do you work with?",
        answer: [
          "AWS, Microsoft Azure and Google Cloud, as well as local hosting providers. The principles are the same: we pick the tool for your need.",
        ],
      },
      {
        question: "I'm not technical. Is this for me?",
        answer: [
          "Yes. We explain every decision in plain words, and the audit report is written for a business owner, not only for an engineer.",
        ],
      },
    ],
  },

  cloudFaqConsultantTn: {
    header: ["FAQ / AWS", "AWS consultant"],
    title: "Working with an AWS consultant",
    items: [
      {
        question: "What does an AWS consultant do?",
        answer: [
          "They design, set up and improve your infrastructure on AWS: network, servers, databases, security and costs. They also help you avoid expensive mistakes.",
        ],
      },
      {
        question: "How much does an AWS consultant in Tunisia cost?",
        answer: [
          "We always start with a free audit. After that, the project is priced as a fixed fee or a monthly engagement, whichever you prefer.",
        ],
      },
      {
        question: "What's the difference between an IT services firm and KOYOTEC?",
        answer: [
          "An IT services firm often sells days of work from various profiles. At KOYOTEC, the engineers who run the audit are the ones who design and deliver, and you keep all the code and documentation.",
        ],
      },
      {
        question: "Do you work with startups?",
        answer: [
          "Yes. We supported 38 startups as technical partner of the Westerwelle Foundation, across Tunis, Kigali and Arusha. A small team needs simple, reliable, low-cost infrastructure: that's exactly what we build.",
        ],
      },
      {
        question: "Can you work on an existing AWS account?",
        answer: [
          "Yes, that's the most common case. We start with read-only access, change nothing without your approval, and every change goes through reviewed code.",
        ],
      },
    ],
  },

  cloudFaqMigrationTn: {
    header: ["FAQ / Migration", "Cloud migration"],
    title: "Moving to the cloud: your questions",
    items: [
      {
        question: "What is a cloud migration?",
        answer: [
          "Moving your applications, data and servers from your own machines to servers rented in the cloud, such as AWS, Azure or Google Cloud.",
        ],
      },
      {
        question: "How long does a migration take?",
        answer: [
          "For a simple website or application, a few days to a few weeks. For a complete IT system, a few months, in successive waves. The audit gives you a realistic timeline before we start.",
        ],
      },
      {
        question: "Will my business stop during the migration?",
        answer: [
          "No, that's the whole point. Data is copied continuously to the cloud, then we switch over in minutes, at your quietest hour, with a rollback plan ready.",
        ],
      },
      {
        question: "How much does a cloud migration cost?",
        answer: [
          "It depends on the number of applications and how complex they are. After the free audit, you get a fixed-fee quote and a month-by-month estimate of your future cloud bill.",
        ],
      },
      {
        question: "Can my data stay in Tunisia?",
        answer: [
          "AWS, Azure and Google Cloud have no data centre in Tunisia. If your data must stay in the country, we point you to a local hosting provider or a hybrid setup, and we handle the migration.",
        ],
      },
    ],
  },

  cloudFaqConsultantFr: {
    header: ["FAQ / France", "Nearshore AWS consulting"],
    title: "Your questions about the AWS consultant",
    items: [
      {
        question: "What is an AWS cloud consultant?",
        answer: [
          "An engineer, or a team, who helps a company design, move, secure and tune its infrastructure on Amazon Web Services (AWS), then hands it over to its own teams. They work on a specific project or as ongoing support.",
        ],
      },
      {
        question: "How much does an AWS consultant cost?",
        answer: [
          "In Paris, a cloud architect working as a contractor bills on average €580 to €780 excluding VAT per day depending on experience (Hays France 2026 salary study). At KOYOTEC, the audit is free; it starts after a 30-minute first call.",
        ],
      },
      {
        question: "Freelance AWS consultant or a company: which to choose?",
        answer: [
          "A freelancer suits a short, well-scoped job. A team protects a critical or long-running project better: the knowledge doesn't rest on one person and several skills can step in. The comparison table on this page sets out the differences.",
        ],
      },
      {
        question: "Does my data leave France?",
        answer: [
          "No, if you don't want it to. We set up your infrastructure in the AWS Paris Region (eu-west-3). We work remotely with controlled, logged access, without copying your data elsewhere.",
        ],
      },
      {
        question: "How does remote work look day to day?",
        answer: [
          "We join your tools (Slack or Teams, Jira, GitHub or GitLab) and your meetings, at the same hours as your team. Tunis is 0 hours from Paris in winter and 1 hour in summer.",
        ],
      },
      {
        question: "What if an engineer is unavailable?",
        answer: [
          "Everything we build is written as code and documented. Another KOYOTEC engineer can take over, and so can your own team: you're never stuck.",
        ],
      },
      {
        question: "Why an AWS consultant in Tunisia rather than in France?",
        answer: [
          "For the same level of engineering, the cost is lower than an equivalent consultant in Paris, with the same language and hours. You start with a free audit to judge on evidence.",
        ],
      },
      {
        question: "Do I have to commit long term?",
        answer: [
          "No. The audit is free and the report is yours. Then you decide whether we continue together, as a project or a monthly engagement.",
        ],
      },
      {
        question: "What happens after the free audit?",
        answer: [
          "You receive a written report in plain language, with the risks, the quick wins, the possible savings and a 90-day plan. You apply it with your team, or we do it together, as a project or a monthly engagement.",
        ],
      },
      {
        question: "Do you work with companies outside France?",
        answer: [
          "Yes. We work from Tunis with companies in Europe, the Gulf, Asia and Africa. KOYOTEC's clients include companies in France, Germany and Canada.",
        ],
      },
    ],
  },
};

export default cloudEn;
