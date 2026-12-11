// English copy for /cloud-costs/nat-instance (NAT Gateways vs NAT instances in non-prod accounts).
// Exact prices and the calculator math live in cloudPrices.js so this file stays pure copy.

const natInstanceEn = {
  natInstance: {
    header: ["Guide / NAT", "Non-production accounts"],
    title: "AWS NAT Gateway vs. NAT Instance (fck-nat): Non-Prod Cost & Trade-Offs",
    intro: [
      "Many landing zones deploy the same network in every account: three Availability Zones, three NAT Gateways, \"for parity with production\". In production that is the right call. In dev, QA and staging accounts that move a few hundred gigabytes a month, it is mostly a fixed fee.",
      "We priced the alternative—a single t4g.nano NAT instance running fck-nat—against zonal and Regional AWS NAT Gateways across five Regions, and wrote down when you should not make the switch.",
    ],
    byline: { by: "By", checked: "Prices checked {date}" },
    sections: {
      short: {
        title: "Short answer",
        paras: [
          "The difference between a NAT Gateway and a NAT instance is who runs it. A NAT Gateway is managed by AWS, scales up to 100 Gbps and is billed per hour and per GB processed; a NAT instance is an EC2 instance that you configure, patch and fail over yourself, billed like any instance.",
          "AWS recommends NAT Gateways, and we keep them in production. In non-production accounts with little traffic, one NAT instance does the same job for a fraction of the cost.",
        ],
      },
      glance: {
        title: "NAT Gateway vs. NAT instance at a glance",
        cols: ["", "NAT Gateway", "NAT instance"],
        rows: [
          ["Availability", "Highly available: redundant within its Availability Zone. AWS recommends one per zone.", "You manage failover between instances, for example with a script."],
          ["Bandwidth", "Scales up to 100 Gbps.", "Depends on the bandwidth of the instance type."],
          ["Maintenance", "Managed by AWS, nothing to maintain.", "Managed by you: software updates and operating system patches."],
          ["Performance", "Software optimized for NAT traffic.", "A generic AMI configured to perform NAT."],
          ["Cost", "Per gateway, per hour, and per GB sent through it.", "Per instance, per hour, by instance type and size."],
          ["Type and size", "One uniform offering, nothing to choose.", "You choose the instance type and size for your workload."],
          ["Security groups", "Cannot be attached to the gateway, only to the resources behind it.", "Attached to the instance and to the resources behind it."],
          ["Port forwarding", "Not supported.", "Possible, with a manual configuration."],
          ["Bastion server", "Not supported.", "Can be used as a bastion server."],
          ["Connection timeout", "Sends an RST packet to resources that try to continue the connection.", "Sends a FIN packet to close the connection."],
        ],
        source: "Source: AWS, Compare NAT gateways and NAT instances.",
      },
      today: {
        title: "NAT Gateway pricing: what one non-production account pays today",
        paras: [
          "A NAT Gateway is billed per hour and per gigabyte it processes. A public NAT Gateway also uses an Elastic IP, billed like any public IPv4 address. That is before a single gigabyte moves.",
        ],
        rates: "In {us}, a NAT Gateway costs {usHour} per hour and {usGb} per GB processed. In {paris}, it costs {parisHour} per hour and {parisGb} per GB.",
        cols: ["Region", "NAT Gateway / hour", "Per GB processed", "3 gateways + 3 public IPv4 / month"],
      },
      instance: {
        title: "The alternative: one t4g.nano NAT instance (fck-nat)",
        paras: [
          "There is no data processing fee on an instance. But if one instance serves three zones, traffic from the other two zones crosses an Availability Zone boundary, billed $0.01 per GB in each direction: about $0.0133 per GB on average, against $0.045 to $0.0528 per GB on a NAT Gateway. Internet egress costs the same in both setups.",
        ],
        cols: ["Region", "t4g.nano / hour", "Instance + 8 GB gp3 + 1 public IPv4 / month"],
      },
      example: {
        title: "NAT Gateway vs. NAT instance cost: {region}, {gb} GB a month",
        cols: ["", "NAT Gateways ({zones} zones)", "One NAT instance"],
        rows: { hours: "Hourly fees", ipv4: "Public IPv4", disk: "Disk", traffic: "Traffic", total: "Total per month" },
        na: "n/a",
        result: "That is {month} a month saved, or {year} a year, for one account.",
      },
      accounts: {
        title: "Savings across non-production AWS accounts",
        paras: ["Same assumptions: {zones} zones and {gb} GB a month per account, the cheaper NAT instance setup in each case."],
        colAccounts: "Non-production accounts",
        perYear: "per year",
        note: "In US East (N. Virginia), the cheapest of the five Regions, 10 accounts still save {us} a year.",
      },
      regional: {
        title: "Regional NAT Gateway vs. zonal NAT Gateway",
        paras: [
          "A public zonal NAT Gateway, the classic kind, lives in one Availability Zone and in a public subnet, and AWS recommends one per zone. A Regional NAT Gateway is a single gateway for the VPC that automatically expands across Availability Zones based on where your workloads run.",
        ],
        items: [
          "No public subnet: a Regional NAT Gateway has its own route table and does not need a public subnet in your VPC.",
          "Expansion: it expands to a zone when a network interface appears there, and contracts from zones with no active workloads. Expanding to a new zone can take up to 60 minutes; until then, that traffic is processed across zones.",
          "Two modes: in automatic mode, which AWS recommends, AWS manages the IP addresses and the expansion across zones. In manual mode, you manage the IP addresses for each zone and the expansion yourself.",
          "Addresses: up to 32 IP addresses per zone, against 8 for a zonal NAT Gateway.",
          "Limits: no private NAT (use zonal gateways for that), and no support in constrained Availability Zones.",
          "Pricing: billed for each hour it is configured in each zone, plus per GB processed, at the same rates as a zonal NAT Gateway. It has its own usage types, RegionalNatGateway-Hours and RegionalNatGateway-Bytes.",
          "From AWS's description, a gateway whose workloads run in only two zones should expand to, and be billed for, those two zones.",
        ],
        cost: "In {region}, configured in {zones} zones: {zones} × {rate} × {h} h = {hours} a month in hourly fees, plus {gb} per GB processed and its public IPv4 addresses. That is the same as {zones} zonal gateways. One NAT instance costs {box} a month, its public IPv4 address included, before cross-zone traffic.",
        note: "So the regional mode makes the network simpler, but it does not change the comparison with a NAT instance.",
      },
      fckNat: {
        title: "fck-nat vs. NAT Gateway",
        paras: [
          "fck-nat is an open-source NAT instance image under the MIT license, maintained by its author and contributors, not by AWS. It publishes arm64 and x86_64 AMIs built on Amazon Linux 2023, so it runs on t4g instances.",
        ],
        items: [
          "High availability: in an Auto Scaling group, it attaches a fixed network interface at start-up (eni_id) and can attach a fixed Elastic IP (eip_id), so routes and the public address survive a replacement.",
          "Failover: fck-nat documents about 5 minutes of downtime while the Auto Scaling group brings up a new instance. Open connections are cut.",
          "Image updates: the latest minor version (v1.4.0, released in February 2026) is re-published every six months, so a lookup by AMI name keeps finding a recent image.",
          "Regions: public AMIs are published in Paris, Frankfurt, the UAE and N. Virginia. fck-nat removed Bahrain (me-south-1) from its public AMI Regions in May 2026, so no new or refreshed AMIs are published there.",
          "Bandwidth: fck-nat's own docs put its ceiling at 5 Gbps of burst bandwidth and point to the managed NAT Gateway if you need more.",
          "Cost: the NAT instance column above. fck-nat itself is free; you pay for the instance, its disk and its public IPv4 address.",
        ],
      },
      fit: {
        title: "When to choose a NAT instance vs. NAT Gateway",
        questions: [
          "Do you run more than three non-production AWS accounts with their own NAT Gateways?",
          "Does each one process less than about 1 TB a month through NAT?",
          "Can those accounts tolerate a few minutes of interrupted egress while an instance restarts?",
          "Do you already manage your networks with Terraform, CDK or CloudFormation?",
        ],
      },
      setup: {
        title: "How to deploy fck-nat in Terraform or CDK",
        items: [
          "Use a maintained NAT image (the open-source fck-nat project builds ARM images for t4g), or Amazon Linux 2023 with IP forwarding and an iptables or nftables masquerade rule.",
          "In Bahrain (me-south-1), fck-nat has not published public AMIs since May 2026. There, build the image with fck-nat's Packer template, or use Amazon Linux 2023 with IP forwarding and a masquerade rule.",
          "Disable the source/destination check on the instance.",
          "Run it in an Auto Scaling group of one, with a fixed network interface and Elastic IP that the instance attaches at boot, so the private route tables (0.0.0.0/0 to that interface) stay valid after a replacement.",
          "Keep it in the same Terraform or CDK module as the NAT Gateway version, which stays the production variant.",
          "After the switch, check in Cost Explorer that the usage types ending in NatGateway-Hours and NatGateway-Bytes (and RegionalNatGateway-Hours and RegionalNatGateway-Bytes, if you tried the regional mode) drop to zero in those accounts. Outside US East (N. Virginia) they start with a Region prefix, for example EUW3-NatGateway-Hours and EUW3-RegionalNatGateway-Hours in Paris; in N. Virginia, look for NatGateway-Hours with no prefix, and RegionalNatGateway-Hours with or without the USE1- prefix.",
        ],
      },
      gotchas: {
        title: "NAT instance limits and gotchas",
        items: [
          "Bandwidth: a t4g.nano has 0.032 Gbps of baseline network bandwidth and can burst to 5 Gbps. 500 GB a month averages about 1.5 Mbps, so dev traffic fits, but large image pulls or data loads use burst credits and slow down when they run out. A t4g.micro doubles the baseline for about $3 more a month.",
          "Memory: 0.5 GiB is enough for NAT, not for anything else on the same box.",
          "Failover: when the instance is replaced, open connections drop and egress stops for a few minutes. Fine for dev, not for production.",
          "Patching: it is a server you own. Patch it, monitor it, alarm on it.",
          "Cross-AZ traffic: above about 1.2 TB a month per account, one instance per zone becomes cheaper than paying cross-AZ fees. The calculator below picks the cheaper setup.",
          "S3 and DynamoDB: add gateway endpoints anyway, that traffic should not go through any NAT.",
          "Regional NAT Gateway: the newer regional mode is still billed for each hour it is configured in each zone, so it does not change this comparison.",
          "Production: keep managed NAT Gateways there.",
        ],
      },
    },
    calcTitle: "NAT Gateway vs. NAT instance cost calculator",
    backLabel: "All AWS cost scenarios",
    articleDescription:
      "Compare AWS NAT Gateway, Regional NAT Gateway, and t4g.nano fck-nat instance pricing across five Regions. Interactive calculator and Terraform setup guide.",
  },

  natFaq: {
    header: ["FAQ / 04", "NAT instances"],
    title: "NAT Gateway vs. NAT instance FAQ",
    items: [
      {
        question: "Is a NAT instance safe for production?",
        answer: [
          "We do not use it in production. A single instance fails over in minutes instead of seconds, has a lower bandwidth ceiling and relies on OS patching you own. Keep managed NAT Gateways in production and use NAT instances in dev, QA and staging.",
        ],
      },
      {
        question: "How does Regional NAT Gateway compare to a NAT instance?",
        answer: [
          "It simplifies the design (one gateway that spans zones, no public subnet), but AWS still bills it for each hour it is configured in each zone, plus per GB processed, at the same rates as a zonal gateway. Configured in three zones, its hourly and per-GB fees are the same as three zonal gateways.",
        ],
      },
      {
        question: "Why count the public IPv4 address in NAT pricing?",
        answer: [
          "Since February 2024 AWS bills public IPv4 addresses $0.005 per hour, in use or idle, including the Elastic IPs used by public NAT Gateways. Three gateways means three addresses, about $11 a month.",
        ],
      },
      {
        question: "Can we avoid NAT Gateways and NAT instances completely?",
        answer: [
          "Sometimes. Gateway endpoints remove S3 and DynamoDB traffic, interface endpoints cover other AWS services, and IPv6-only subnets with an egress-only internet gateway work for destinations that support IPv6. Many public services are still IPv4-only, so most accounts keep some form of NAT.",
        ],
      },
      {
        question: "Can you implement fck-nat in our AWS accounts?",
        answer: [
          "Yes. It is one of the checks in our two-week AWS cost audit: we measure the NAT traffic of each account first, then deliver the Terraform change you can review.",
        ],
      },
    ],
  },
};

export default natInstanceEn;