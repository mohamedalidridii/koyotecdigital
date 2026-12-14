// Managed services pages (hub + one page per service), added 13 Dec 2026. Same keys as managed.fr.js.
// Only commitments already published on the site: monthly support with a dedicated contact, a free
// read-only audit, reply within 24 business hours and proposal within 48, a review before taking over a website.
// No 24/7, no SLA, no price: add them only with the founder's own figures.
const enManaged = {
  managed: {
    common: {
      hubName: "Managed services",
      cta: "Request a free audit",
      ctaWeb: "Request a site review",
      whatsapp: "Message us on WhatsApp",
      whatsappText: "Hello KOYOTEC, I would like to talk about managed services.",
      reassure: "Reply within 24 business hours · free 30-minute call · proposal within 48 business hours",
      includedHeader: ["The scope", "Agreed with you"],
      whenHeader: ["The right time", "The signs"],
      relatedHeader: ["Our other services", "Managed services"],
      relatedTitle: "Something else to hand over?",
      processAudit: {
        processHeader: ["How it works", "Three steps"],
        processTitle: "Understand what exists first, then run it.",
        processCopy: "We audit before we take anything over: scope and priorities are written down before the first month.",
        process: [
          { title: "Free audit", copy: "Read-only access. You receive a written report: risks, quick wins, possible savings and a 90-day plan. It is yours." },
          { title: "Handover", copy: "We agree on the scope, access, tools and your contact, and we add the documentation that is needed." },
          { title: "Every month", copy: "Monitoring, maintenance, security updates and improvements, tracked in your tools: Slack or Teams, Jira, GitHub or GitLab." },
        ],
      },
      processWeb: {
        processHeader: ["How it works", "Three steps"],
        processTitle: "A site review first, then ongoing care.",
        processCopy: "We look at what exists before we touch it.",
        process: [
          { title: "Site review", copy: "Code, performance and SEO: what works, what needs fixing and what is urgent." },
          { title: "Priority fixes", copy: "We first fix what gets in your visitors’ way. If a rebuild is the better option, we tell you." },
          { title: "Every month", copy: "Updates, backups, security and changes, with a dedicated contact." },
        ],
      },
    },

    hub: {
      metaTitle: "Managed services for SMEs: cloud, apps, sites | Koyotec",
      metaDescription: "Managed services provider: monitoring, maintenance and security updates for your cloud, applications, websites and data, worldwide.",
      kicker: "Managed services provider · SMEs and startups",
      title: "Managed services",
      subtitle: "for cloud, applications, websites and data",
      lead: "We take care of monitoring, maintenance, security updates and improvements, with a dedicated contact. You keep control of your access and your code.",
      servicesHeader: ["Our services", "One page per need"],
      servicesTitle: "What would you like to hand over?",
      explain: {
        header: ["Managed services", "In plain words"],
        title: "We keep it running, you decide.",
        paras: [
          "Managed services means handing the day-to-day running of part of your IT to a provider: watching it, keeping it up to date, fixing it and improving it.",
          "The scope is written down before we start. What we build is written as code and documented, so your team can take it over.",
        ],
      },
      services: {
        header: ["Three ways", "To hand over your systems"],
        title: "Hand over a defined scope, strengthen your team or get one job done.",
        items: [
          { title: "Monthly managed service", copy: "We take on a written scope: monitoring, maintenance, security updates and improvements." },
          { title: "Dedicated DevOps engineer", copy: "An engineer inside your team, in your meetings and tools, when you prefer to stay in charge." },
          { title: "Fixed-price project", copy: "A migration, an upgrade or a hardening job with a written scope, then a documented handover." },
        ],
        tools: { label: "Tools", items: ["AWS", "Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "Ansible", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "Wazuh"] },
      },
      faq: {
        header: ["FAQ / Managed services", "Common questions"],
        title: "Your questions about managed services",
        items: [
          { question: "How is this different from application maintenance?", answer: ["Application maintenance covers applications only. Managed services can also cover your cloud, websites and data."] },
          { question: "How much do managed services cost?", answer: ["It depends on the scope: how many applications and environments, how often things change and how closely you want them watched.", "After a free 30-minute call, you receive a proposal within 48 business hours."] },
          { question: "Do you take over systems built by someone else?", answer: ["Yes, after a free read-only audit: it says what we can take over. For a website, it is a review of the code, performance and SEO."] },
          { question: "Does the audit commit us to anything afterwards?", answer: ["No. The audit is free and the report is yours. Then you decide whether we carry on together, as a project or as monthly support."] },
          { question: "Where do you work from, and for whom?", answer: ["We work from Tunis with companies in Europe, the Gulf, Asia and Africa; KOYOTEC clients include companies in France, Germany and Canada. Tunis is on Paris time in winter and one hour behind in summer."] },
        ],
      },
    },

    pages: {
      cloud: {
        metaTitle: "Managed cloud services: AWS, Azure, GCP | Koyotec",
        metaDescription: "Managed cloud services: monitoring, backups, security updates and cost tracking for your AWS, Azure or GCP infrastructure, month after month.",
        short: "AWS, Azure, GCP cloud",
        card: "Monitoring, backups, security and bill tracking.",
        kicker: "Managed cloud · multi-cloud",
        title: "Managed cloud services",
        subtitle: "for AWS, Azure and Google Cloud",
        lead: "We monitor, back up, update and optimise your cloud infrastructure while your team focuses on the product.",
        services: {
          title: "What we take care of on your cloud.",
          items: [
            { title: "Monitoring and alerts", copy: "Metrics, logs and alerts on your servers, databases and services, with your cloud’s own tools (Amazon CloudWatch, Azure Monitor or Google Cloud Monitoring), Prometheus or Grafana." },
            { title: "Backups", copy: "Backups of your data set up and checked, with a written restore procedure." },
            { title: "Security", copy: "Patches, access management, encryption and logs, in line with your GDPR requirements." },
            { title: "Cost tracking", copy: "Bill review, unused resources, instance sizes, commitment discounts and Spot instances where they fit." },
            { title: "Changes as code", copy: "New environments and changes written in Terraform, reviewed and documented." },
            { title: "A dedicated contact", copy: "An engineer who knows your platform and works in your tools: Slack or Teams, Jira, GitHub or GitLab." },
          ],
          tools: ["AWS", "Azure", "Google Cloud", "Terraform", "Ansible", "Prometheus", "Grafana"],
        },
        updated: "2026-12-14",
        extra: {
          header: ["Dedicated servers", "Linux"],
          title: "Server management for your dedicated Linux servers.",
          paras: [
            "A dedicated server at a hosting provider or a machine on your premises: we take on the administration of your Linux servers.",
            "Updates and security patches, backups with a restore procedure, monitoring and alerts, accounts and access, documented changes.",
            "The free read-only audit first tells you what we can take over.",
          ],
        },
        when: {
          title: "Your cloud runs, but nobody has time to look after it.",
          paras: [
            "The bill grows without anyone knowing why, updates wait, and one person knows how everything is wired.",
            "That is the time to hand over a written scope, reviewed every month. The free audit also covers your costs, whatever your cloud (details for AWS: [AWS cost audit](/cloud-costs/aws-cost-audit)); if you are not in the cloud yet, see [cloud migration](/cloud/migration-cloud-tunisie).",
          ],
        },
        faq: {
          header: ["FAQ / Managed cloud", "Common questions"],
          title: "Your questions about managed cloud",
          items: [
            { question: "What is a managed cloud service?", answer: ["A provider runs your cloud infrastructure for you: monitoring, backups, security updates, cost tracking and improvements."] },
            { question: "Do you manage infrastructure you did not build?", answer: ["Yes. We start with a free read-only audit of your servers, data, security and costs, then tell you what we can take over."] },
            { question: "Can we choose where our data is hosted?", answer: ["Yes. We set up the infrastructure in the Region you choose, for example in Paris on AWS (eu-west-3), Azure (France Central) or Google Cloud (europe-west9).", "We access it remotely from Tunis, with controlled, logged access. For personal data covered by the GDPR, that access counts as a transfer outside the EU and has to be framed by contract."] },
            { question: "Which clouds do you manage?", answer: ["AWS, Microsoft Azure and Google Cloud, as well as local hosting providers and on-premise servers."] },
          ],
        },
      },

      devops: {
        metaTitle: "Managed Kubernetes and DevOps services | Koyotec",
        metaDescription: "Managed Kubernetes and DevOps: version upgrades, CI/CD pipelines, Terraform, monitoring and patches, with a dedicated contact.",
        short: "Kubernetes and DevOps",
        card: "Version upgrades, CI/CD, Terraform and alerts.",
        kicker: "Managed Kubernetes · DevOps",
        title: "Managed Kubernetes",
        subtitle: "and DevOps services",
        lead: "Your clusters, pipelines and infrastructure code stay up to date and watched while your developers ship.",
        services: {
          title: "What we take care of on your platform.",
          items: [
            { title: "Kubernetes clusters", copy: "Version upgrades, node updates, capacity and scaling, on Amazon EKS, Azure AKS or Google GKE." },
            { title: "CI/CD pipelines", copy: "GitHub Actions or GitLab CI: reliable builds, repeatable deployments and planned rollbacks." },
            { title: "Infrastructure as code", copy: "Terraform and Ansible: every change is reviewed, versioned and documented." },
            { title: "Monitoring and alerts", copy: "Prometheus and Grafana, with alerts routed to the right people." },
            { title: "Patches and images", copy: "Container images and dependencies kept up to date." },
            { title: "Alternative: dedicated engineer", copy: "A DevOps engineer inside your team, if you would rather strengthen it than hand over." },
          ],
          tools: ["Kubernetes", "Amazon EKS", "Azure AKS", "Google GKE", "Docker", "Terraform", "Ansible", "GitHub Actions", "GitLab CI", "Prometheus", "Grafana", "Karpenter"],
        },
        when: {
          title: "The cluster was set up in a hurry, and every upgrade is scary.",
          paras: [
            "The Kubernetes project supports each version for only about fourteen months: you have to upgrade regularly, with dependencies checked and deployments kept working.",
            "We take over what exists, write our changes as code and keep up with the updates. See our [illustrative DevOps cases](/devops) for examples of architecture.",
          ],
        },
        faq: {
          header: ["FAQ / Managed Kubernetes", "Common questions"],
          title: "Your questions about managed Kubernetes",
          items: [
            { question: "Do you take over an existing cluster?", answer: ["Yes, after a free read-only audit: versions, configuration, security, costs and pipelines."] },
            { question: "Which clouds do you manage Kubernetes on?", answer: ["AWS (EKS), Azure (AKS) and Google Cloud (GKE), as well as your own servers. The audit says what we can take over."] },
            { question: "Can we keep our DevOps team?", answer: ["Yes. We can complete it with a dedicated engineer, or take on one specific area, such as the pipelines or the monitoring."] },
            { question: "What happens if we stop?", answer: ["What we build is written as code and documented: your team, or another provider, can take it over."] },
          ],
        },
      },

      applications: {
        metaTitle: "Application maintenance and support services | Koyotec",
        metaDescription: "Managed application services: bug fixing, dependency updates, security, monitoring and new features for your web applications and APIs.",
        short: "Applications and APIs",
        card: "Bugs, dependencies, new features and releases.",
        kicker: "Application maintenance and support",
        title: "Application maintenance",
        subtitle: "your applications fixed and kept up to date",
        lead: "Bugs, dependencies, security and new features: we maintain your business applications and APIs so they stay usable and useful.",
        services: {
          title: "What we take care of on your applications.",
          items: [
            { title: "Corrective maintenance", copy: "Bugs reproduced and fixed, each fix tested before release." },
            { title: "Enhancements", copy: "New features and adjustments, prioritised with you." },
            { title: "Dependencies and security", copy: "Library updates and security patches, checked by tests." },
            { title: "Releases", copy: "A CI/CD pipeline and a staging environment so releases bring no surprises." },
            { title: "Monitoring", copy: "Errors, performance and availability tracked, with alerts." },
            { title: "Documentation", copy: "The code, access and deployment procedure stay yours and are documented." },
          ],
          tools: ["Docker", "GitHub Actions", "GitLab CI", "PostgreSQL", "Prometheus", "Grafana"],
        },
        when: {
          title: "Your application works, but nobody dares to change it.",
          paras: [
            "Outdated dependencies, no documentation, the only developer who knew the code has left: the classic story of an application a few years old.",
            "We start by reading the code and getting it running, then agree with you on what is urgent.",
            "Starting from scratch? See [custom software development](/logiciel-sur-mesure) and [mobile app development](/application-mobile).",
          ],
        },
        faq: {
          header: ["FAQ / Application maintenance", "Common questions"],
          title: "Your questions about application maintenance",
          items: [
            { question: "What does application maintenance include?", answer: ["Fixing bugs, updating dependencies, applying security patches and adding the changes your users need."] },
            { question: "Do you take over an application built by others?", answer: ["Yes, after a free audit: code, dependencies and release process. If the technology is outside our skills, we tell you before starting."] },
            { question: "Who owns the code?", answer: ["You do. The code, domain name and access stay in your name."] },
            { question: "Can you also add features?", answer: ["Yes, within the monthly support, or as a fixed-price project when the job is large."] },
          ],
        },
      },

      website: {
        metaTitle: "Website maintenance and support services | Koyotec",
        metaDescription: "Monthly website maintenance: updates, backups, security, speed and small changes, including websites built by another provider.",
        short: "Websites",
        card: "Updates, backups, security and changes.",
        kicker: "Managed website · maintenance",
        title: "Website maintenance",
        subtitle: "and managed support",
        lead: "Updates, backups, security, speed and changes: we look after your site and watch its availability and indexing.",
        services: {
          title: "What we take care of on your website.",
          items: [
            { title: "Updates", copy: "For the site, its components, and the server where we administer it." },
            { title: "Backups", copy: "Copies of the site and its database, and a restore when something goes wrong." },
            { title: "Security", copy: "Patches, HTTPS certificate, admin accounts and access." },
            { title: "Speed and technical SEO", copy: "Loading time, mobile display and indexing errors reported by Search Console." },
            { title: "Changes", copy: "Text, images, new pages and design adjustments." },
            { title: "Monitoring", copy: "Site availability and form delivery checks." },
          ],
        },
        when: {
          title: "A website nobody maintains ages fast.",
          paras: [
            "Components stop being updated, a form stops sending without anyone noticing, and pages slow down.",
            "We start with a site review, then fix the site and look after it.",
          ],
        },
        faq: {
          header: ["FAQ / Website", "Common questions"],
          title: "Your questions about website maintenance",
          items: [
            { question: "Do you take over a site built by another provider?", answer: ["Yes. We first review it (code, performance, SEO), then propose to fix it, improve it or rebuild it."] },
            { question: "Can I still edit my site myself?", answer: ["Yes. If your site has an admin area, you keep using it; we take care of the technical side."] },
            { question: "Who owns the site and the domain name?", answer: ["You do. The code and the domain stay in your name."] },
            { question: "How much does website maintenance cost?", answer: ["It depends on the size of the site and how often it changes. After a free 30-minute call, you receive a proposal within 48 business hours."] },
          ],
        },
      },

      ecommerce: {
        metaTitle: "E-commerce maintenance and support services | Koyotec",
        metaDescription: "Managed e-commerce support: checkout and payment monitoring, backups, updates and new features for your online shop.",
        short: "Online shops",
        card: "Checkout, payment, backups and new features.",
        kicker: "Managed e-commerce · online shop",
        title: "E-commerce maintenance",
        subtitle: "your shop watched and kept up to date",
        lead: "An order that fails is a lost sale. We watch the checkout, keep your shop up to date and keep improving it.",
        services: {
          title: "What we take care of on your shop.",
          items: [
            { title: "Checkout and payment", copy: "Cart, payment and order e-mails watched and tested." },
            { title: "Updates and security", copy: "Components, patches and admin access." },
            { title: "Backups", copy: "Catalogue, orders and customers, with a restore when needed." },
            { title: "Speed on mobile", copy: "Many orders come from a phone: we track loading times." },
            { title: "Payment and delivery", copy: "Payment gateways, cash on delivery, shipping methods and connected tools." },
            { title: "New features", copy: "New functions, promotions, categories, languages and currencies." },
          ],
        },
        when: {
          title: "An online shop needs upkeep, like a physical one.",
          paras: [
            "Sales and order peaks make a failure costlier; updates make one likelier.",
            "We prepare for them with you: checks on the checkout and on backups.",
          ],
        },
        faq: {
          header: ["FAQ / E-commerce", "Common questions"],
          title: "Your questions about e-commerce maintenance",
          items: [
            { question: "Do you take over an existing shop?", answer: ["Yes, after a review of the shop: we then propose to fix it, improve it or rebuild it. The code and domain stay yours."] },
            { question: "Can I sell abroad?", answer: ["Yes. The shop can offer several languages, several currencies and international payment, depending on your business."] },
            { question: "How much does shop maintenance cost?", answer: ["It depends on the catalogue, the integrations and how often things change. After a free 30-minute call, you receive a proposal within 48 business hours."] },
          ],
        },
      },

      data: {
        metaTitle: "Managed data and BI services: ETL, Power BI | Koyotec",
        metaDescription: "Managed data and BI: ETL pipeline monitoring, failed load fixing, Power BI or Metabase dashboards and access management.",
        short: "Data and BI",
        card: "ETL pipelines, warehouse and dashboards.",
        kicker: "Managed data · ETL and BI",
        title: "Managed data and BI",
        subtitle: "dashboards that stay current and reliable",
        lead: "A load fails unnoticed and decisions get made on wrong figures. We watch your data flows and keep your dashboards up to date.",
        services: {
          title: "What we take care of on your data.",
          items: [
            { title: "ETL pipelines", copy: "Loads monitored, failed loads rerun and consistency checks." },
            { title: "Data warehouse", copy: "Backups, query performance and storage costs." },
            { title: "Dashboards", copy: "Power BI or Metabase: fixes, new views and metrics." },
            { title: "New sources", copy: "Files, APIs and databases added to the same flow." },
            { title: "Access and compliance", copy: "Who sees what, logs and GDPR requirements." },
            { title: "Written definitions", copy: "Each metric has its definition and source, shared with your teams." },
          ],
          tools: ["PostgreSQL", "Power BI", "Metabase", "Docker"],
        },
        when: {
          title: "A wrong report costs more than no report.",
          paras: [
            "When two dashboards give different figures, people stop opening either.",
            "We first sort out the flows and definitions, then watch them every month.",
          ],
        },
        faq: {
          header: ["FAQ / Data and BI", "Common questions"],
          title: "Your questions about managed data",
          items: [
            { question: "Do you take over an existing data warehouse?", answer: ["Yes, after a free audit of the sources, flows, dashboards and access, which says what we can take over."] },
            { question: "Do you work with Power BI and Metabase?", answer: ["Yes, we build and maintain dashboards with both."] },
            { question: "Does our data stay with us?", answer: ["We work remotely with controlled, logged access, without copying your data elsewhere.", "For personal data covered by the GDPR, that access from Tunis counts as a transfer outside the EU and has to be framed by contract."] },
          ],
        },
      },

      security: {
        metaTitle: "Managed security and SOC for servers and cloud | Koyotec",
        metaDescription: "Managed security: SOC and SIEM with Wazuh, patching, access reviews, penetration tests and NIS2 preparation for your servers and cloud.",
        updated: "2026-12-14",
        short: "Server and cloud security",
        card: "Patches, access, logs and penetration tests.",
        kicker: "Managed IT security",
        title: "Managed security services",
        subtitle: "for your servers and cloud",
        lead: "One audit does not settle security: it takes patching, watching and reviewing access over time. We do that for your servers and cloud.",
        services: {
          title: "What we take care of for your security.",
          items: [
            { title: "Hardening", copy: "Server and cloud configurations reduced to what is needed." },
            { title: "Patching", copy: "Security updates for systems and dependencies." },
            { title: "Identity and access", copy: "Review of accounts, rights and keys." },
            { title: "SOC and SIEM", copy: "Logs collected in a SIEM (Wazuh), alerts monitored by our SOC." },
            { title: "Testing, to a written scope", copy: "Audits and penetration tests, with ZAP scans of your web applications." },
            { title: "ISO 27001 preparation", copy: "Inventory, risk assessment, procedures and evidence to gather before the certification audit." },
          ],
          tools: ["Wazuh", "ZAP", "Terraform", "Ansible", "AWS", "Azure", "Google Cloud"],
        },
        extra: {
          header: ["NIS2", "Getting ready"],
          title: "NIS2 readiness: your systems and your evidence.",
          paras: [
            "The EU’s NIS2 directive extends cybersecurity duties to companies classed as “essential” or “important” by sector and size. As of 14 December 2026, the French law transposing it has not been promulgated (a joint parliamentary committee agreed its text on 10 December); implementing decrees will follow.",
            "It asks for risk analysis, incident handling, business continuity including backups, access control and supplier security, and for significant incidents to be reported: an early warning within 24 hours and a notification within 72 hours of becoming aware, then a final report within a month.",
            "We take on the technical side (hardening, patching, access, logs, testing) and prepare the inventory, risk assessment, procedures and evidence with you. Whether NIS2 applies to you is a question for your legal adviser.",
          ],
        },
        when: {
          title: "An audit report nobody acts on protects nobody.",
          paras: [
            "Between two audits come new patches, new accounts and newly exposed services.",
            "We turn the report into tracked tasks: who fixes what, and in which order.",
          ],
        },
        faq: {
          header: ["FAQ / Security", "Common questions"],
          title: "Your questions about managed security",
          items: [
            { question: "Do you offer a managed SOC?", answer: ["Yes, with a SIEM (Wazuh) for the logs of your servers and cloud. The hours covered and how you are alerted are written in the proposal."] },
            { question: "Do you run penetration tests?", answer: ["Yes, on a written scope and with your authorisation before we start."] },
            { question: "Do you help us get ISO 27001?", answer: ["We help you prepare: inventory, risk assessment, procedures and evidence. The certificate itself is issued by an accredited body."] },
            { question: "How do you access our systems?", answer: ["With controlled, logged access, and read-only during the audit."] },
          ],
        },
      },

      ai: {
        metaTitle: "Managed AI services: agents, RAG, MLOps | Koyotec",
        metaDescription: "Managed AI: answer quality checks, model and document updates, cost and monitoring for your AI agents and RAG assistants in production.",
        short: "AI in production (MLOps)",
        card: "Answer quality, models, costs and monitoring.",
        kicker: "Managed AI · MLOps",
        title: "Managed AI and MLOps",
        subtitle: "agents and assistants that stay reliable",
        lead: "An assistant that answered well at launch can degrade: outdated documents, a retired model, growing costs. We keep an eye on it.",
        services: {
          title: "What we take care of on your AI.",
          items: [
            { title: "Answer quality", copy: "An evaluation test set, rerun after every change." },
            { title: "Documents and data", copy: "Re-indexing, sources added or removed, access rights." },
            { title: "Models", copy: "Model updates or swaps, tested before they reach production." },
            { title: "Costs", copy: "Model calls and GPUs tracked, with possible savings identified." },
            { title: "Monitoring", copy: "Errors, response times and alerts." },
            { title: "Guardrails", copy: "Access, logs and checks on inputs and outputs." },
          ],
          tools: ["LangChain", "PyTorch", "PostgreSQL", "Docker", "Kubernetes", "Grafana"],
        },
        when: {
          title: "With AI, going live is only the beginning.",
          paras: [
            "Your documents change, providers retire older models, and nobody measures whether the answers are still right.",
            "See our [illustrative AI agent use cases](/ai) and, for the GPU bill, our [guide to GPU costs on Kubernetes](/cloud-costs/kubernetes-gpu).",
          ],
        },
        faq: {
          header: ["FAQ / AI", "Common questions"],
          title: "Your questions about managed AI",
          items: [
            { question: "Do you take over an AI agent built by others?", answer: ["Yes, after a free audit: data, models, evaluation, costs and security. It says what we can take over."] },
            { question: "How do you measure answer quality?", answer: ["With a set of questions and expected answers, built with your teams and rerun after every change."] },
            { question: "Do you work with models we host ourselves?", answer: ["Yes, with models hosted on your side or called through an API, depending on your data constraints."] },
          ],
        },
      },
    },
  },
};

export default enManaged;
