|**Information**|**Table**|**Colonne**|
|-|-|-|
|Yoyotte, Jean (Forme autorisé du nom)|actor\_i18n|authorized\_form\_of\_name|
|1927-08-04/2009-07-01 (Dates d’existence)|actor\_i18n|dates\_of\_existence|
|Égyptologue français. (Historique)|actor\_i18n|history|
|Égyptologue<br />Membre scientifique de l'Ifao (Occupations)|term\_i18n|name|
|Rapport d’activité 1954-1955 (Producteur sur)|information\_object\_i18n<br /><br />Lien dans event|title<br /><br />(actor\_id + object\_id)|





**Toutes les notices avec noms et dates :**

SELECT ai.authorized\_form\_of\_name, ai.dates\_of\_existence

FROM actor a

JOIN actor\_i18n ai ON ai.id = a.id AND ai.culture = 'fr';





**Le nombre de notices sans dates :**

SELECT COUNT(\*)

FROM actor a

JOIN actor\_i18n ai ON ai.id = a.id AND ai.culture = 'fr';

WHERE ai.dates\_of\_existence IS NULL



**Exercice explication requête**

SELECT history 

FROM actor\_i18n 

WHERE actor\_i18n.id='35715' AND actor\_i18n.culture='en';



FROM actor i18n,

On restreint WHERE à une fiche en particulier et sa version anglaise uniquement,

Et on SELECT la description historique de la fiche

