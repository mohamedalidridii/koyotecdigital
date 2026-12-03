// English copy for the AWS cost optimization audit page (/en/cloud-costs/aws-cost-audit), written as the KOYOTEC
// team ("we"). Mirrors costAudit.fr.js key for key; merged into en.js.
// Facts only: the cloud cost FAQ (cloudCostsFaq), the access and pricing answers already on the site (nearshoreFaq,
// faq), and AWS's own documentation for its tools, checked on 2 Dec 2026 (compare.sources). No prices, no results.

const costAuditEn = {
  costAudit: {
    kicker: "Cloud costs · For teams on AWS",
    secondary: "Worked examples: five AWS cost scenarios",
    facts: {
      title: "The audit at a glance",
      items: [
        ["Length", "2 weeks"],
        ["Starting point", "Your Cost and Usage Report"],
        ["Access", "Read-only, named accounts with MFA"],
        ["You receive", "Savings ranked by effort, risk and monthly amount"],
        ["Price", "Fixed, proposed after a free first call"],
      ],
    },
    header: ["01", "The audit"],
    title: "What we review, what you receive, how access works.",
    blocks: [
      {
        title: "What we review",
        paras: [
          "Your AWS account, over two weeks: network (NAT, endpoints, cross-zone traffic), compute (sizing, Spot, Savings Plans), storage and databases.",
          "We start from your Cost and Usage Report, so the figures are yours, not estimates.",
        ],
      },
      {
        title: "What you receive",
        paras: [
          "A prioritised list of savings, with the effort, the risk and the expected monthly amount for each.",
          "Run it with your own team, or with us as a project or monthly support, with every change reviewable in code (Terraform).",
        ],
      },
      {
        title: "How access works",
        paras: [
          "Read-only access, on named accounts with multi-factor authentication, removed at the end of the audit. Your data stays in your cloud Region.",
          "We sign an NDA before any access, and a data processing agreement with the Standard Contractual Clauses if personal data is involved.",
        ],
      },
      {
        title: "What we do not promise",
        paras: [
          "An amount of savings before we have seen your account: no honest engineer can. We commit to a measured baseline, changes you can review in code (Terraform), and a before/after comparison on your bill.",
        ],
      },
    ],
    compare: {
      header: ["02", "Tools, scan or audit"],
      title: "AWS’s own tools, an automated scan or our 2-week audit",
      intro: "Three ways to look for savings on an AWS bill. They answer different questions, and they can be combined.",
      corner: "Criterion",
      cols: ["", "AWS’s own tools", "An automated scan", "Our 2-week audit"],
      colNotes: ["", "Cost Explorer, Compute Optimizer, Cost Optimization Hub", "Software that runs a fixed set of rules", "Engineers, from your Cost and Usage Report"],
      rows: [
        [
          "What it looks at",
          "Your costs and usage for up to the last 13 months, with a forecast (Cost Explorer); the configuration and utilization metrics of supported resources (Compute Optimizer).",
          "What its rules cover.",
          "Network (NAT, endpoints, cross-zone traffic), compute (sizing, Spot, Savings Plans), storage and databases.",
        ],
        [
          "What it suggests",
          "Rightsizing, idle resources, Savings Plans and Reserved Instances, with estimated savings (Cost Optimization Hub).",
          "A list of findings.",
          "A prioritised list of savings, with the effort, the risk and the expected monthly amount for each.",
        ],
        [
          "Who decides and makes the changes",
          "Your team.",
          "Depends on the tool.",
          "Your team with the report, or us with you as a project, with every change reviewable in code.",
        ],
        [
          "Access",
          "Inside your own account. Compute Optimizer and Cost Optimization Hub need an opt-in first.",
          "Depends on the tool: check what it reads and where your data goes.",
          "Read-only, on named accounts with multi-factor authentication. An NDA before any access.",
        ],
        [
          "Cost",
          "The Cost Explorer interface is free of charge. Compute Optimizer’s default recommendations come at no additional cost.",
          "Depends on the tool.",
          "A fixed price, proposed after a free first call.",
        ],
      ],
      note: "Never opened Cost Explorer? Start there: its interface is free of charge. Call us when you want engineers to go further.",
      sourcesTitle: "AWS documentation, checked on 2 Dec 2026",
      sources: [
        ["AWS Cost Explorer", "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html"],
        ["AWS Compute Optimizer", "https://docs.aws.amazon.com/compute-optimizer/latest/ug/what-is-compute-optimizer.html"],
        ["Cost Optimization Hub", "https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html"],
        ["Getting started with Cost Optimization Hub (opt-in)", "https://docs.aws.amazon.com/cost-management/latest/userguide/coh-getting-started.html"],
      ],
    },
    examples: {
      header: ["03", "Worked examples"],
      title: "What an audit looks for, in worked examples",
      intro: "Five AWS defaults that inflate a bill, each priced with AWS public list prices and a calculator, and a guide to Kubernetes GPU costs. Illustrative scenarios, not client systems.",
    },
  },

  costAuditFaq: {
    header: ["FAQ / 05", "AWS cost audit"],
    title: "The AWS cost audit, your questions",
    items: [
      {
        question: "What does the AWS cost audit cover?",
        answer: [
          "A review of your AWS account over two weeks: network (NAT, endpoints, cross-zone traffic), compute (sizing, Spot, Savings Plans), storage and databases.",
          "We work from your Cost and Usage Report, so the figures are yours, not estimates.",
        ],
      },
      {
        question: "What do we receive?",
        answer: ["A prioritised list of savings, with the effort, the risk and the expected monthly amount for each."],
      },
      {
        question: "How much does the audit cost?",
        answer: ["A fixed price: after a free first call, we propose the scope and the price before any work starts. We reply within 24 business hours."],
      },
      {
        question: "What access do you need?",
        answer: [
          "Read-only access, on named accounts with multi-factor authentication, removed at the end of the audit.",
          "We sign an NDA before any access, and a data processing agreement with the Standard Contractual Clauses if personal data is involved.",
        ],
      },
      {
        question: "Can you guarantee the savings?",
        answer: [
          "No honest engineer can guarantee an amount before seeing the account. What we commit to is a measured baseline, changes you can review in code (Terraform), and a before/after comparison on your bill.",
        ],
      },
      {
        question: "Do you also work on Azure and Google Cloud?",
        answer: [
          "Yes. The same kinds of defaults exist there (NAT, egress, zone traffic, idle capacity); this page uses AWS because most of our clients run on it.",
        ],
      },
    ],
  },
};

export default costAuditEn;
