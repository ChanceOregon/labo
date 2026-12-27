let notices = [];

async function charger() {
  const reponse = await fetch("notices.csv");
  const texte = await reponse.text();
  const lignes = Papa.parse(texte.trim()).data;
  notices = lignes.slice(1);
  afficher(notices);
}

function afficher(liste) {
  const tbody = document.querySelector("tbody");
  tbody.innerHTML = "";
  for (const ligne of liste) {
    const tr = document.createElement("tr");
    for (const valeur of ligne) {
      const td = document.createElement("td");
      td.textContent = valeur;
      tr.append(td);
    }
    tbody.append(tr);
  }
}

charger();

const recherche = document.querySelector("#recherche");
recherche.addEventListener("input", function () {
    const tape = recherche.value.toLowerCase();
  for (const tr of document.querySelectorAll("tbody tr")) {
    const contenu = tr.textContent.toLowerCase();
    tr.hidden = !contenu.includes(tape);
  }
});

let colonneTriee = null;
let sens = 1;

const entetes = document.querySelectorAll("thead th");
entetes.forEach(function (th, col) {
  th.addEventListener("click", function () {
    if (colonneTriee === col) {
      sens = -sens;
    } else {
      colonneTriee = col;
      sens = 1;
    }
    notices.sort(function (a, b) {
      return sens * a[col].localeCompare(b[col]);
    });
    afficher(notices);
  });
});