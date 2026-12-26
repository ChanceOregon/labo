async function charger() {
  const reponse = await fetch("notices.csv");
  const texte = await reponse.text();
  const lignes = Papa.parse(texte.trim()).data;   // ← CHANGÉ
  const tbody = document.querySelector("tbody");
  for (const ligne of lignes.slice(1)) {
    const tr = document.createElement("tr");
    for (const valeur of ligne) {                  // ← CHANGÉ
      const td = document.createElement("td");
      td.textContent = valeur;
      tr.append(td);
    }
    tbody.append(tr);
  }
}

charger();