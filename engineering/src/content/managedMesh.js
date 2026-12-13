// The mesh graph at the top of each infogérance page: the subject in the middle, its parts around it, and the
// pairs that depend on each other (indexes into `nodes`). Every node names something the page already lists, so
// the drawing adds no claim. Hub nodes follow the order of MANAGED_PAGES (lib/managedPages.js): they link there.
const SCOPE_FR = "Le périmètre, en un coup d’œil";
const SCOPE_EN = "The scope at a glance";

const MESH = {
  hub: {
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 3], [2, 5], [5, 7], [0, 6], [2, 6], [0, 7]],
    fr: { title: "Choisissez un domaine", center: "Infogérance", nodes: ["Cloud", "Kubernetes", "Applications", "Site web", "E-commerce", "Data & BI", "Sécurité", "IA"] },
    en: { title: "Pick an area", center: "Managed services", nodes: ["Cloud", "Kubernetes", "Applications", "Website", "E-commerce", "Data & BI", "Security", "AI"] },
  },
  cloud: {
    edges: [[0, 2], [1, 2], [1, 4], [3, 4], [0, 3], [0, 5]],
    fr: { title: SCOPE_FR, center: "Votre cloud", nodes: ["Supervision", "Sauvegardes", "Sécurité", "Coûts", "Terraform", "Interlocuteur dédié"] },
    en: { title: SCOPE_EN, center: "Your cloud", nodes: ["Monitoring", "Backups", "Security", "Costs", "Terraform", "Dedicated contact"] },
  },
  devops: {
    edges: [[0, 1], [1, 4], [4, 5], [2, 5], [0, 2], [3, 5], [0, 3]],
    fr: { title: SCOPE_FR, center: "Kubernetes", nodes: ["CI/CD", "Images", "Infra as code", "Supervision", "Correctifs", "Montées de version"] },
    en: { title: SCOPE_EN, center: "Kubernetes", nodes: ["CI/CD", "Images", "Infra as code", "Monitoring", "Patching", "Version upgrades"] },
  },
  applications: {
    edges: [[0, 3], [1, 3], [2, 3], [3, 4], [0, 4], [1, 5]],
    fr: { title: SCOPE_FR, center: "Votre application", nodes: ["Corrections", "Évolutions", "Dépendances", "Mises en production", "Supervision", "Documentation"] },
    en: { title: SCOPE_EN, center: "Your application", nodes: ["Bug fixes", "Enhancements", "Dependencies", "Releases", "Monitoring", "Documentation"] },
  },
  website: {
    edges: [[0, 1], [0, 2], [2, 5], [3, 4], [3, 5], [1, 4]],
    fr: { title: SCOPE_FR, center: "Votre site", nodes: ["Mises à jour", "Sauvegardes", "Sécurité", "Vitesse & SEO", "Modifications", "Suivi"] },
    en: { title: SCOPE_EN, center: "Your website", nodes: ["Updates", "Backups", "Security", "Speed & SEO", "Changes", "Monitoring"] },
  },
  ecommerce: {
    edges: [[0, 1], [0, 2], [1, 3], [3, 4], [0, 5], [5, 6], [4, 6]],
    fr: { title: SCOPE_FR, center: "Votre boutique", nodes: ["Commande", "Paiement", "Livraison", "Sécurité", "Sauvegardes", "Mobile", "Évolutions"] },
    en: { title: SCOPE_EN, center: "Your shop", nodes: ["Checkout", "Payment", "Delivery", "Security", "Backups", "Mobile", "New features"] },
  },
  data: {
    edges: [[0, 1], [1, 2], [2, 3], [2, 4], [3, 4], [3, 5], [2, 5]],
    fr: { title: SCOPE_FR, center: "Vos données", nodes: ["Sources", "Pipelines ETL", "Entrepôt", "Tableaux de bord", "Accès", "Définitions"] },
    en: { title: SCOPE_EN, center: "Your data", nodes: ["Sources", "ETL pipelines", "Warehouse", "Dashboards", "Access", "Definitions"] },
  },
  security: {
    edges: [[0, 1], [0, 2], [2, 3], [3, 4], [0, 4], [2, 5], [3, 5], [1, 5]],
    fr: { title: SCOPE_FR, center: "Serveurs et cloud", nodes: ["Durcissement", "Correctifs", "Identités et accès", "Journaux et alertes", "Tests d’intrusion", "ISO 27001"] },
    en: { title: SCOPE_EN, center: "Servers and cloud", nodes: ["Hardening", "Patching", "Identity and access", "Logs and alerts", "Penetration tests", "ISO 27001"] },
  },
  ai: {
    edges: [[0, 1], [1, 2], [2, 3], [1, 5], [1, 4], [3, 4], [3, 5]],
    fr: { title: SCOPE_FR, center: "Votre IA", nodes: ["Documents", "Modèles", "Qualité", "Supervision", "Garde-fous", "Coûts"] },
    en: { title: SCOPE_EN, center: "Your AI", nodes: ["Documents", "Models", "Quality", "Monitoring", "Guardrails", "Costs"] },
  },
};

export default MESH;
