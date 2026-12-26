import csv, time
import requests
import xml.etree.ElementTree as ET

NS = {"e": "urn:isbn:1-931666-33-4"}
# Copie l'adresse de 5 notices depuis ton navigateur (sans rien après le slug)
URLS = [
    "https://atom.ifao.eg/index.php/yoyotte-jean",
    "https://atom.ifao.eg/index.php/librairie-lehnert-landrock",
    "https://atom.ifao.eg/index.php/golvin-jean-claude",
    "https://atom.ifao.eg/index.php/boudhors-anne",
    "https://atom.ifao.eg/index.php/bernand-andre",
]

lignes = []
for url in URLS:
    r = requests.get(url + ";eac?sf_format=xml", timeout=30)
    r.raise_for_status()    # s'arrête avec un message clair si la page n'existe pas
    root = ET.fromstring(r.content)
    nom = root.findtext(".//e:nameEntry/e:part", namespaces=NS)
    dates = root.findtext(".//e:existDates/e:date", namespaces=NS)
    occupations = [o.text for o in root.findall(".//e:occupation/e:term", NS)]
    identifiant = root.findtext(".//e:recordId", namespaces=NS)
    
    lignes.append({
        "nom": nom,
        "dates": dates,
        "occupations": "; ".join(occupations),
        "identifiant": identifiant,
        "url": url
    })
    time.sleep(1)  # pour ne pas surcharger le serveur

with open("notices.csv", "w", newline="", encoding="utf-8-sig") as f:
    w = csv.DictWriter(f, fieldnames=["nom", "dates", "occupations", "identifiant", "url"])
    w.writeheader()
    w.writerows(lignes)