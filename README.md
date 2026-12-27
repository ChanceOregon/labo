# Notices d'autorité de l'Ifao : page tableur

## Ce que fait cette page
Adresse : https://chanceoregon.github.io/labo/
[!docs/capture.png]

Accès au tableur contenant une sélection de notices d’autorité avec filtres et tri.

## D'où viennent les données
Notices d'autorité du catalogue AtoM de l'Ifao, exportées en EAC-CPF
par le script extraire_notices.py, le 26/12/2026.

## Comment mettre à jour
1. Ajouter les adresses des notices dans extraire_notices.py, puis le lancer.
2. Copier le nouveau notices.csv dans docs/.
3. Branche, vérification avec Live Server, pull request, fusion.

## Outils
HTML, CSS, JavaScript (Papa Parse), Python, GitHub Pages.