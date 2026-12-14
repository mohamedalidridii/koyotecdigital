// The graph at the top of the custom-software and mobile-app pages (components/MeshGraph, same shape as
// managedMesh.js). Every node names something the page already lists, so the drawing adds no claim.
const SCOPE_FR = "Le périmètre, en un coup d’œil";
const SCOPE_EN = "The scope at a glance";

const MESH = {
  software: {
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [0, 4], [3, 5], [2, 5]],
    fr: { title: SCOPE_FR, center: "Votre logiciel", nodes: ["Écrans", "Rôles", "Tableaux de bord", "API", "Reprise", "IA"] },
    en: { title: SCOPE_EN, center: "Your software", nodes: ["Screens", "Roles", "Dashboards", "API", "Takeover", "AI"] },
  },
  mobile: {
    edges: [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [1, 5], [2, 5]],
    fr: { title: SCOPE_FR, center: "Votre application", nodes: ["Maquettes", "iOS", "Android", "API", "Back-office", "Stores"] },
    en: { title: SCOPE_EN, center: "Your app", nodes: ["Mockups", "iOS", "Android", "API", "Back office", "Stores"] },
  },
};

export default MESH;
