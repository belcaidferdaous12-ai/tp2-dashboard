function couleur(nom) {
  return getComputedStyle(document.documentElement).getPropertyValue(nom).trim();
}

new Chart(document.querySelector("#graph-inscriptions"), {
  type: "line",
  data: {
    labels: ["Sept.", "Oct.", "Nov.", "Déc."],
    datasets: [{
      label: "Inscriptions",
      data: [32, 45, 28, 19],
      borderColor: couleur("--couleur-graph-1"),
      backgroundColor: couleur("--couleur-graph-2"),
      tension: 0.3
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});

new Chart(document.querySelector("#graph-filieres"), {
  type: "doughnut",
  data: {
    labels: ["Développement web", "UX/UI", "Multimédia", "Cybersécurité"],
    datasets: [{
      data: [40, 25, 20, 15],
      backgroundColor: [
        couleur("--couleur-graph-1"),
        couleur("--couleur-graph-2"),
        couleur("--couleur-graph-3"),
        couleur("--couleur-graph-4")
      ]
    }]
  },
  options: { responsive: true, maintainAspectRatio: false }
});