Notices choisies : 
- Jean Yoyotte https://atom.ifao.egnet.net/index.php/yoyotte-jean
- Paul Barguet https://atom.ifao.egnet.net/index.php/barguet-paul
- William Yewdale Adams https://atom.ifao.egnet.net/index.php/adams-william-yewdale

Les champs ISAAR-CPF sont remplies de cette manière :
1. Zone d’identification (entité, noms…)
2. Zone de description (dates d’existence, historique)
3. Zone des points d’accès (notices liées, ici souvent métier (occupations))
4. Zone du contrôle (idRef, règles employées, statut, niveau de détail, date de production, langues, écritures sources, notes de maintenance)

Pour les deux premières notices, correspondant à l’EAD relations, on a des liens vers archives en ISAD–G dont ils sont soit sujet, soit créateurs.

Correspondance entre balises et champs :

  <control>
    <recordId>Identifiant de notice d’autorité</recordId>
    <languageDeclaration>
      <language Langue(s)/language>
      <script Écriture(s)/script>
    </languageDeclaration>
    <conventionDeclaration>
      <abbreviation>conventionDeclaration</abbreviation>
      <citation>Règles et/ou conventions utilisées</citation>
    </conventionDeclaration>
    <localTypeDeclaration>
      <abbreviation>detailLevel</abbreviation>
      <citation>http://ica-atom.org/doc/RS-2#5.4</citation>
    </localTypeDeclaration>
    <localControl localType="detailLevel">
      <term>Niveau de détail</term>
    </localControl>
    <sources>
      <source>
        <sourceEntry>Sources</sourceEntry>
      </source>
    </sources>
  </control>
  <cpfDescription>
    <identity>
      <entityType>Type d'entité</entityType>
      <nameEntry>
        <part>Forme autorisée du nom</part>
        <authorizedForm>conventionDeclaration</authorizedForm>
      </nameEntry>
    </identity>
    <description>
      <existDates>
        <date>Dates d’existence</date>
      </existDates>
      <biogHist id="md5-82df78419e81a5ff5f1be10d3cc39e3c">
        <p>Historique</p>
      </biogHist>
      <occupations>
        <occupation>
          <term>Occupations</term>
        </occupation>
        <occupation>
          <term>Occupations</term>
        </occupation>
      </occupations>
    </description>
    <relations>
      <resourceRelation resourceRelationType="subjectOf" xlink:href="lien vers ressource : titre ressource">
        <relationEntry>Sujet sur</relationEntry>
      </resourceRelation>
      <resourceRelation resourceRelationType="creatorOf" xlink:href="lien vers ressource">
        <relationEntry>Producteur sur : titre ressource</relationEntry>
      </resourceRelation>
    </relations>
  </cpfDescription>
</eac-cpf>
