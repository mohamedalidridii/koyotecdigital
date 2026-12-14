// "Custom software development" and "Mobile app development" pages, added 14 Dec 2026. Same keys as software.fr.js,
// which holds the notes on where each claim comes from and what must not be added without the founder's figures.
const enSoftware = {
  software: {
    common: {
      cta: "Describe your project",
      whatsapp: "Message us on WhatsApp",
      reassure: "Reply within 24 business hours · free 30-minute call · proposal within 48 business hours",
      relatedHeader: ["Our other services", "Koyotec Engineering"],
      relatedTitle: "Around your project",
      related: [
        { route: "/ai", kicker: "AI cases", title: "AI inside your software", sub: "Assistants on your documents, agents, extraction." },
      ],
    },

    pages: {
      software: {
        metaTitle: "Custom software development company | Koyotec",
        metaDescription: "Custom software development and business apps for companies worldwide: written scope, fixed price, approved mockups, and you receive the source code.",
        serviceType: "Custom software development",
        short: "Custom software",
        card: "Business applications, portals and integrations.",
        whatsappText: "Hello KOYOTEC, I would like to talk about custom software.",
        kicker: "Custom software development · business apps",
        title: "Custom software development",
        subtitle: "for the way your business works",
        lead: "When spreadsheets and off-the-shelf tools stop matching how your team works, we build the application that does, for companies anywhere in the world.",
        services: {
          header: ["What we build", "Examples"],
          title: "Business software that follows your rules.",
          items: [
            { title: "Business applications", copy: "Orders, field jobs, stock or case files: screens and permissions shaped around each role in your team." },
            { title: "Client and partner portals", copy: "Your clients and partners follow their requests and documents online." },
            { title: "Dashboards", copy: "Your data in one place, with indicators we define with you." },
            { title: "Integrations and APIs", copy: "The software exchanges data with your website, your existing tools or your equipment." },
            { title: "Takeover and modernisation", copy: "An ageing application to take over, modernise or replace step by step." },
            { title: "AI features", copy: "Search across your documents, data extraction or an assistant, where it saves time." },
          ],
        },
        when: {
          header: ["The right time", "The signs"],
          title: "Your team has to work around its tools.",
          paras: [
            "The same information typed in several places, one master spreadsheet only one person understands, manual exports every week, subscriptions that don’t talk to each other.",
            "That is the moment to write down what your software should do for you. If an existing tool is enough, we’ll tell you.",
          ],
        },
        compare: {
          header: ["Choosing", "Off the shelf or custom"],
          title: "Do you really need custom software?",
          intro: "Not always. For a common need, an existing product starts faster and often costs less.",
          caption: "Off-the-shelf software and custom software, point by point",
          criterion: "Criterion",
          columns: ["Off-the-shelf software", "Custom software"],
          rows: [
            { label: "How you work", cells: ["You adapt to the tool.", "The tool follows your rules."] },
            { label: "Getting started", cells: ["Fast: it already exists.", "After design and development."] },
            { label: "Cost", cells: ["A subscription or licence, often per user.", "A fixed-price project, then hosting and maintenance."] },
            { label: "Source code", cells: ["Usually stays with the vendor.", "Handed over to you."] },
            { label: "Choose it when", cells: ["Your need is the same as everyone’s: accounting, payroll, email.", "Your need is specific, or no tool covers it properly."] },
          ],
          note: "The two can be combined: an existing product can be connected to what we build.",
        },
        process: {
          processHeader: ["How it works", "Three steps"],
          processTitle: "A written scope before the first line of code.",
          processCopy: "You know what you get, and for how much, before you commit.",
          process: [
            { title: "First call", copy: "30 minutes, free, to understand your business and the problem to solve. Reply within 24 business hours." },
            { title: "Scope and fixed price", copy: "We write down the features of the first version, the timeline and the deliverables. Proposal within 48 business hours." },
            { title: "Build and handover", copy: "You approve the mockups, then follow progress on a staging environment. Code, access and documentation are handed over." },
          ],
        },
        faq: {
          header: ["FAQ", "Common questions"],
          title: "Your questions about custom software development",
          items: [
            { question: "How much does custom software cost?", answer: ["It depends on the features, the number of roles and the systems to connect. After a free 30-minute call, you receive a written scope and a fixed price.", "To limit the risk, you can start with a smaller first version."] },
            { question: "How long does it take?", answer: ["It depends on the scope. The proposal sets the timeline and the deliverables before we start."] },
            { question: "Do we get the source code?", answer: ["Yes. The source code, access and documentation are handed over to you."] },
            { question: "Can you take over software built by someone else?", answer: ["Yes, after a free audit with read-only access: code, dependencies and deployment. If the technology is outside our skills, we’ll tell you before we start."] },
            { question: "Can our data be hosted in Europe?", answer: ["Yes, if you want: in a European region of AWS, Azure or Google Cloud, for example in Paris.", "We access it remotely from Tunis, with controlled, logged access. For personal data, the GDPR treats that access as a transfer outside the EU, to be covered by contract."] },
            { question: "Do you work with companies abroad?", answer: ["Yes. We work from Tunis with companies in Europe, the Gulf, Asia and Africa. KOYOTEC’s clients include companies in France, Germany and Canada. Tunis is on Paris time in winter and one hour behind in summer."] },
          ],
        },
      },

      mobile: {
        metaTitle: "Mobile app development company: iOS and Android | Koyotec",
        metaDescription: "Custom iOS and Android app development: approved mockups, fixed price, publication on the App Store and Google Play, and monthly maintenance.",
        serviceType: "Mobile app development",
        short: "Mobile apps",
        card: "iOS and Android apps, from mockup to the stores.",
        whatsappText: "Hello KOYOTEC, I would like to talk about a mobile app.",
        kicker: "Mobile app development · iOS and Android",
        title: "Mobile app development",
        subtitle: "for iOS and Android",
        lead: "We design and build the app your customers or teams open on their phones, with the API, database and back office behind it, for companies anywhere in the world.",
        services: {
          header: ["What is included", "From mockup to store"],
          title: "What your app development covers.",
          items: [
            { title: "Flows and mockups", copy: "Screens and user flows, approved by you before any code." },
            { title: "iOS and Android", copy: "An app for iPhone and for Android phones." },
            { title: "API and data", copy: "User accounts, the database and integrations with your systems." },
            { title: "Back office", copy: "A web interface to manage content, users and requests." },
            { title: "Store publication", copy: "App Store and Google Play listings, developer accounts in your name, submission for review." },
            { title: "Maintenance", copy: "Fixes, updates for new iOS and Android versions and improvements, as monthly support if you want." },
          ],
        },
        when: {
          header: ["The right time", "App or website"],
          title: "When an app beats a website.",
          paras: [
            "Your customers come back often, your teams work in the field, you need the camera, location or an offline mode, or you need to reach people at the right moment.",
            "Otherwise a fast, mobile-friendly website is often enough, and costs less. We’ll tell you on the first call.",
          ],
        },
        compare: {
          header: ["Choosing", "Website or app"],
          title: "Website or mobile app?",
          intro: "Both open on a phone, but they don’t do the same job.",
          caption: "Mobile-friendly website and mobile app, point by point",
          criterion: "Criterion",
          columns: ["Mobile-friendly website", "Mobile app"],
          rows: [
            { label: "Installation", cells: ["None: a link is enough.", "From the App Store or Google Play."] },
            { label: "Being found", cells: ["On Google, page by page.", "Through its store listing and your marketing."] },
            { label: "Notifications", cells: ["Possible; on iPhone the site must first be added to the Home Screen.", "Native, with the user’s permission."] },
            { label: "Offline and phone features", cells: ["Possible, but limited.", "Offline mode, camera, location, Bluetooth."] },
            { label: "Choose it when", cells: ["You need to present, sell or take requests.", "Use is frequent, in the field, or depends on the phone."] },
          ],
          note: "Both can share the same database and back office.",
        },
        process: {
          processHeader: ["How it works", "Three steps"],
          processTitle: "Screens approved before the code.",
          processCopy: "You know what the app will do, and for how much, before you commit.",
          process: [
            { title: "First call", copy: "30 minutes, free, to understand who will use the app and why. Reply within 24 business hours." },
            { title: "Scope and fixed price", copy: "We write down the screens and features of the first version, the timeline and the deliverables. Proposal within 48 business hours." },
            { title: "Mockups, testing and release", copy: "You approve the mockups and try test builds on your own phone, then we prepare the store release." },
          ],
        },
        faq: {
          header: ["FAQ", "Common questions"],
          title: "Your questions about mobile app development",
          items: [
            { question: "How much does it cost to build a mobile app?", answer: ["It depends on the screens, the features (payment, maps, offline mode) and the server to build. After a free 30-minute call, you receive a written scope and a fixed price."] },
            { question: "Should we build for iOS, Android or both?", answer: ["Both in most cases, because your users don’t all carry the same phone. If yours all use the same system, one version may be enough: we settle that on the first call."] },
            { question: "Which technology do you use?", answer: ["We choose it to fit the app and explain it in the proposal, with what that choice means for maintenance."] },
            { question: "Do we need Apple and Google developer accounts?", answer: ["Yes, to publish: the Apple Developer Program costs USD 99 a year and a Google Play account USD 25, once.", "For an account in your company’s name, both ask for a D-U-N-S number, free in most countries. Getting one can take a few weeks, so request it early."] },
            { question: "Can you turn our website into an app?", answer: ["Rarely as it is: Apple asks for apps that go beyond a repackaged website (App Review Guideline 4.2). If your need fits in a website, a good mobile site is enough."] },
            { question: "Do we get the source code?", answer: ["Yes. The source code, access and documentation are handed over to you."] },
            { question: "What happens after the release?", answer: ["iOS and Android change every year, so an app has to be kept up to date. We can maintain it with monthly support."] },
          ],
        },
      },
    },
  },
};

export default enSoftware;
