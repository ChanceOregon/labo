async function charger() {
  const reponse = await fetch("notices.csv");
  const texte = await reponse.text();
  const lignes = Papa.parse(texte.trim()).data;

  new DataTable("#notices", {
    data: lignes.slice(1),
    language: { url: "https://cdn.datatables.net/plug-ins/2.1.8/i18n/fr-FR.json" }
  });
}

charger();