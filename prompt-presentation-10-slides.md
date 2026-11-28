# Prompt — Présentation soutenance EV Tunisia (10 diapositives)

> **Mode d'emploi :** copie-colle **tout** le bloc ci-dessous dans ton outil de génération de présentation (Gamma, Copilot, ChatGPT + module slides, Canva, Beautiful.ai…).
> **Captures :** 4 captures réelles ont été fournies (accueil, services, réseau/filtres/carte, planificateur) et sont décrites précisément à la diapo 9 ; les 2 manquantes restent des emplacements réservés. L'outil ne doit **rien inventer**.
> **Diagrammes :** les 3 diagrammes UML réels ont été fournis (`Diagrammes/Cas d'utilisation.png`, `Diagrammes/Séquence.png`, `Diagrammes/Classe.png`) et sont décrits exactement aux diapos 5, 6 et 7 ; reproduis-les fidèlement plutôt que d'en inventer d'autres.

---

## PROMPT À COPIER

Tu es un concepteur de supports de soutenance. Génère une présentation **professionnelle en français** de **exactement 10 diapositives** (ni plus, ni moins) pour le projet **EV Tunisia**. Elle doit être **bien détaillée et fidèle au projet réel** décrit ci-dessous.

### 1. Consignes générales de forme

- **Format** 16:9. **Une seule idée par diapositive**, 3 à 7 puces courtes maximum ; le détail va dans les **notes de l'orateur** (à générer sous chaque diapo).
- **Numrote** chaque diapo (1 → 10) et fais toujours apparaître **l'intitulé du chapitre** dans le titre : « Chapitre 1 · Étude préalable », « Chapitre 2 · Spécifications des besoins », « Chapitre 3 · Conception », « Chapitre 4 · Réalisation ».
- **Style** moderne, épuré, professionnel, de type rapport de soutenance BTS. Palette : papier `#FAF6ED`, encre `#1B2A24`, vert profond `#2C6E62` / `#1B4A43`, terre cuite `#B85E3A`, safran `#E2AE4E`. Police : Segoe UI. Icônes, schémas et encadrés plutôt que longs paragraphes.
- **Mention obligatoire** « Données de démonstration » sur **toutes les diapos qui présentent des bornes**.
- Pour les diapos 5, 6 et 7 : reproduis les **3 diagrammes UML fournis** en `Diagrammes/` (`Cas d'utilisation.png`, `Séquence.png`, `Classe.png`), décrits exactement ci-dessous : acteur bâtonnet, ellipses, frontière du système, flèches en pointillés `<<include>>` / `<<extend>>`, lifelines en pointillés, blocs `alt` / `opt`, classes avec attributs et méthodes. Si l'outil sait importer des images, insère les PNG réels ; sinon recrée-les en schémas **identiques**.

### 2. Contexte du projet (à respecter scrupuleusement)

**EV Tunisia** est une **Single Page Application** web de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie (projet de Programmation Visuelle, 2ᵉ année BTS IMSET Tunis).

- **Données :** 16 bornes **entièrement fictives** de démonstration, réparties dans **13 villes**, **3 opérateurs** (Voltalia Tunisie, Charge&Go, E-Mobility TN), **3 connecteurs** (CCS, Type 2, CHAdeMO), puissances 22 / 50 / 60 / 120 kW, prix en TND/kWh (parfois non renseigné), disponibilité `true`/`false`. Tableau de bord réel : **16 bornes affichées, 10 disponibles, 6 indisponibles, 774 kW de puissance installée, prix moyen 0,805 TND/kWh**.
- Champs d'une borne : `id`, `name`, `operator`, `address`, `city`, `governorate`, `lat`, `lng`, `powerKw`, `priceTnd`, `available`, `connectors`.
- **Fonctionnalités :** carte interactive (Leaflet + tuiles OpenStreetMap, marqueurs colorés par statut, popups, zoom, recentrage), liste de bornes, recherche plein texte insensible aux accents et à la casse, 6 filtres combinés, fiche détaillée, tableau de bord de 5 indicateurs, planificateur de trajet avec estimation d'autonomie.
- **Planificateur :** géocodage avec **Nominatim** (OpenStreetMap), itinéraire routier avec **OSRM**, énergie nécessaire = distance × consommation / 100, comparaison à l'énergie de la batterie après réserve de sécurité (valeurs par défaut modifiables : 80 % de charge, 60 kWh, 18 kWh/100 km, réserve 10 %). Si recharge nécessaire, seules les bornes à **moins de 25 km du tracé** sont proposées (Haversine + distance point-segment). Repli possible sur une **distance manuelle** si les services externes échouent. Timeout 12 s, géocodage limité à 1 appel / 1,1 s.
- **Transparence :** données et statuts **non actualisés en temps réel**, l'application l'indique partout.
- **Stack :** React 18.3.1, Vite 6.0.5, JavaScript ES modules, React-Leaflet 4.2.1, Leaflet 1.9.4, Lucide React 0.468, CSS3/HTML5, OpenStreetMap, Nominatim, OSRM, Node.js 18+, dossier `server/` (Express 5.3 + CORS + Nodemon) prêt pour une future API.
- **Architecture en 3 couches :** Interface React (`App.jsx`, `Dashboard.jsx`, `Filters.jsx`, `ChargerList.jsx`, `ChargerMap.jsx`, `ChargerDetails.jsx`, `TripPlanner.jsx`) → Logique applicative (filtrage `useMemo`, normalisation NFD, statistiques, calcul d'autonomie, Haversine) → Sources de données (`src/data/chargers.js`, `chargerUtils.js`, Nominatim, OSRM, tuiles OSM).

### 3. Contenu des 10 diapositives (ordre et titres à respecter)

**Diapo 1 — Titre : EV TUNISIA**
Sous-titre : « Application web de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie ». Accroche : « Localisez · Trouvez · Rechargez ». Mention : « Projet de Programmation Visuelle — 2ᵉ année BTS IMSET Tunis · Données de démonstration ». Visuel : carte stylisée de la Tunisie avec tracé Tunis → Sousse → Sfax, marqueurs de recharge, badge « RÉSEAU · DÉMO » (reprendre le hero de l'application).

**Diapo 2 — Chapitre 1 · Étude préalable : contexte, problématique et objectifs**
Quatre blocs :
1. **Contexte** — essor de la mobilité électrique en Tunisie ; information dispersée entre opérateurs, sites et réseaux sociaux ; besoin d'un point d'entrée unique, simple et gratuit.
2. **Problématique** — où sont les bornes, sont-elles disponibles, quelle puissance / quels connecteurs / quel tarif en TND/kWh, la batterie suffira-t-elle ? Question centrale : « Comment aider un conducteur à trouver et à planifier sa recharge en Tunisie ? »
3. **Objectifs** — centraliser les bornes, cartographier sur une carte interactive, rechercher et filtrer, détailler les caractéristiques, calculer des statistiques, estimer l'autonomie.
4. **État de l'art et approche retenue** — solutions existantes (Google Maps, PlugShare, ChargeMap) mais couverture locale faible ; choix d'une SPA légère, gratuite, open source, basée sur OpenStreetMap ; périmètre assumé : pas de temps réel, pas de paiement, pas de compte, données fictives signalées.

**Diapo 3 — Chapitre 2 · Spécifications des besoins — besoins fonctionnels**
Bandeau : acteur principal = **Utilisateur (conducteur)** ; système = **Application web EV Tunisia**. Tableau des **7 besoins fonctionnels** avec leur réalisation :
- BF1 Visualiser les bornes sur une carte interactive de Tunisie — Leaflet/OSM, marqueurs vert/rouge/gris, popups, zoom, `fitBounds`.
- BF2 Consulter la liste des bornes disponibles — cartes avec statut, opérateur, adresse, puissance, tarif, connecteurs, compteur de résultats.
- BF3 Rechercher par nom, opérateur ou ville — plein texte insensible aux accents et à la casse.
- BF4 Filtrer les bornes — 6 filtres : ville, gouvernorat, disponibilité, opérateur, puissance (22 / 50 / 60+ kW), prix (renseigné / non renseigné / ≤ 0,800 / > 0,800 TND) + réinitialisation.
- BF5 Consulter les caractéristiques techniques — fiche détaillée + bouton « Voir sur la carte ».
- BF6 Afficher les statistiques du réseau — 5 indicateurs calculés sur les données filtrées.
- BF7 Préparer un trajet et estimer l'autonomie — départ/destination ou position actuelle, batterie, consommation, réserve, verdict et bornes à moins de 25 km du tracé.
Encadré : les filtres s'appliquent **simultanément** à la liste, à la carte et aux statistiques.

**Diapo 4 — Chapitre 2 · Spécifications des besoins — besoins non fonctionnels**
Huit cartes : (1) Ergonomie & responsive ; (2) Performance — filtrage immédiat côté client, `useMemo`, aucun rechargement ; (3) Fiabilité — validation, erreurs explicites, timeout 12 s ; (4) Résilience — repli sur distance manuelle si Nominatim/OSRM échoue ; (5) Compatibilité — navigateurs modernes, Node.js 18+ ; (6) Accessibilité — HTML sémantique, ARIA, clavier ; (7) Confidentialité — géolocalisation après action, aucune donnée stockée, lieux transmis à OSM/OSRM ; (8) Maintenabilité & transparence — composants modulaires, mention « données de démonstration ».

**Diapo 5 — Chapitre 3 · Conception — cas d'utilisation** (reproduire `Diagrammes/Cas d'utilisation.png`)
Rectangle-frontière intitulé **« Application web EV Tunisia »** ; acteur bâtonnet **« Utilisateur »** à gauche. Ellipses à l'intérieur, de haut en bas :
1. « Visualiser les bornes sur une carte interactive de la Tunisie »
2. « Consulter la liste des bornes disponibles »
3. « Rechercher une borne par son nom ou sa ville »
4. « Filtrer les bornes selon leur disponibilité »
5. « Consulter les caractéristiques techniques d'une borne »
6. « Calculer automatiquement des indicateurs à partir des données disponibles »
7. « Afficher des statistiques concernant le réseau de recharge »
À droite, ellipse cible « **Consulter les bornes** ». Relations en pointillés fléchées : `<<include>>` de 1, 2, 3 et 4 vers « Consulter les bornes » ; `<<extend>>` de 5 vers « Consulter les bornes » ; `<<include>>` de 6 vers 7. L'acteur est relié par des traits pleins à 1, 2, 3, 4, 5 et 7 (longue courbe vers 7). Complément à l'oral : le **planificateur de trajet** n'est pas dans ce diagramme, il a été ajouté après la première version.

**Diapo 6 — Chapitre 3 · Conception — diagramme de séquence** (reproduire `Diagrammes/Séquence.png`)
Trois lifelines en pointillés : **Utilisateur | Application web EV Tunisia | Données des bornes**. Messages, de haut en bas :
- Ouverture : « Ouvrir l'application » (Utilisateur → App) ; « Demander les données disponibles » (App → Données) ; « Données des bornes disponibles » (retour) ; « Afficher la carte interactive de la Tunisie » (auto-appel sur App).
- Bloc `alt` **[Visualiser les bornes sur la carte]** : « Consulter les bornes sur la carte » → « Obtenir les bornes » → « Bornes disponibles » → « Afficher les bornes sur la carte ».
- Bloc `alt` **[Consulter la liste des bornes disponibles]** : « Consulter la liste » → « Obtenir les bornes disponibles » → « Liste des bornes disponibles » → « Afficher la liste ».
- Bloc `alt` **[Rechercher une borne par son nom ou sa ville]** : « Saisir un nom ou une ville » → « Rechercher une borne par nom ou ville » → « Résultats de recherche » → « Afficher les résultats ».
- Bloc `alt` **[Filtrer les bornes selon leur disponibilité]** : « Demander le filtre par disponibilité » → « Obtenir les bornes correspondant au filtre » → « Bornes correspondantes » → « Afficher les bornes filtrées ».
- Bloc `opt` **[Consulter les caractéristiques techniques d'une borne]** : « Sélectionner une borne » → « Obtenir ses caractéristiques techniques » → « Caractéristiques techniques » → « Afficher les caractéristiques techniques ».
- Bloc `opt` **[Afficher les statistiques du réseau]** : « Demander les statistiques » → « Obtenir les données disponibles » → « Données disponibles » → « Calculer automatiquement les indicateurs » (auto-appel) → « Afficher les statistiques ».
Extension à l'oral : **« Préparer un trajet »** : géocodage Nominatim → itinéraire OSRM → calcul énergie/réserve → verdict → bornes proches du tracé.

**Diapo 7 — Chapitre 3 · Conception — diagramme de classes** (reproduire `Diagrammes/Classe.png`)
Trois rectangles de classes avec stéréotype « C » (cercle vert) :
- **Application** (en haut) — méthodes publiques (pastille verte) : `afficherCarteInteractive() : void`, `consulterBornesDisponibles() : List<BorneRecharge>`, `rechercherBorne(nom, ville : String) : List<BorneRecharge>`, `filtrerBornesParDisponibilite(disponibilite : String) : List<BorneRecharge>`, `consulterCaracteristiques(borne : BorneRecharge) : String`, `afficherStatistiques() : void`, `calculerIndicateurs() : void`.
- **StatistiquesReseau** (à droite) — attribut privé (carré rose) `indicateurs : List<String>` ; méthodes `calculer(donnees : List<BorneRecharge>) : void`, `afficher() : void`.
- **BorneRecharge** (en bas à gauche) — attributs privés : `nom : String`, `ville : String`, `disponibilite : String`, `caracteristiquesTechniques : String`.
Associations : **Application** → **StatistiquesReseau** étiquetée « affiche », multiplicité `1` côté Application et `0..1` côté StatistiquesReseau ; **Application** → **BorneRecharge** étiquetée « consulte », multiplicité `1` et `0..*` ; flèche en pointillés de **StatistiquesReseau** vers **BorneRecharge** étiquetée « utilise les données disponibles ». Correspondance code : `Application` → `App.jsx`, `BorneRecharge` → `chargers.js`, `StatistiquesReseau` → `Dashboard.jsx`.

**Diapo 8 — Chapitre 4 · Réalisation — technologies utilisées**
Deux colonnes : **Technologies** (tableau technologie / rôle : React 18.3.1, Vite 6.0.5, JS ES modules, React-Leaflet 4.2.1, Leaflet 1.9.4, Lucide React 0.468, CSS3/HTML5, OpenStreetMap, Nominatim, OSRM, Node.js 18+, Express 5.3 + CORS + Nodemon) et **Architecture + structure** (schéma des 3 couches ; arborescence `src/` avec App.jsx, components/ et data/). Points techniques clés : normalisation `toLocaleLowerCase('fr')` + `NFD`, filtrage combiné `useMemo`, marqueurs `L.divIcon`, `flyTo`, Haversine + distance au segment, corridor 25 km, timeout 12 s.

**Diapo 9 — Chapitre 4 · Réalisation — captures d'écran de l'application**
**TRÈS IMPORTANT : n'invente aucun visuel et ne génère aucune capture.** L'étudiant a fourni **4 captures réelles** : insère-les **telles quelles**, et laisse **2 emplacements réservés** pour les captures manquantes. N'ajoute aucun élément absent des captures.

**Captures fournies, à insérer dans cet ordre :**
1. **`captures/01-accueil.png` — Page d'accueil (hero).** En-tête « EV TUNISIA · LOCALISEZ · TROUVEZ · RECHARGEZ », navigation « Planifier | Les bornes | Préparer un trajet » ; kicker « BORNES DE RECHARGE EN TUNISIE » ; titre « Rechargez votre voiture partout en Tunisie. » ; paragraphe « EV Tunisia vous aide à localiser les bornes, vérifier leur disponibilité et consulter leurs caractéristiques. » ; boutons « Planifier un trajet » et « Voir les bornes » ; mentions « Recherche par ville · Prix en TND · Données de démonstration ». À droite, carte stylisée « EV TUNISIA / RÉSEAU · TUNISIE · DÉMO » avec tracé Tunis → Sousse → Sfax, marqueurs, callout « Des routes à imaginer / Une carte pensée pour les trajets d'ici. », pied « 16 points dans l'aperçu » et badge « DONNÉES DE DÉMO ».
2. **`captures/02-services.png` — Les services (section d'accueil).** Kicker « LES SERVICES EV TUNISIA », titre « Le réseau de recharge, en un coup d'œil. », texte d'introduction, puis 3 cartes « DISPONIBLE » : « Explorer les bornes » (recherche par nom/ville, filtres disponibilité/puissance/tarif), « Préparer son trajet » (distances, arrêts possibles, coût énergétique estimé), « Suivre les statistiques » (indicateurs calculés à partir des bornes et des filtres).
3. **`captures/03-reseau-filtres-carte.png` — Explorez le réseau : statistiques, filtres et carte.** Kicker « À VOUS DE JOUER », titre « Explorez le réseau. », badge « MODE DÉMONSTRATION ». 5 indicateurs : « BORNES AFFICHÉES 16 », « DISPONIBLES 10 », « INDISPONIBLES 6 », « PUISSANCE INSTALLÉE 774 kW », « PRIX MOYEN / KWH 0,805 TND ». Bandeau « Mode démonstration : les bornes, adresses, coordonnées, prix et disponibilités affichés sont fictifs et ne sont pas actualisés en temps réel. » Panneau « Recherche & filtres » avec « Tout effacer », champ « Borne, opérateur, ville, adresse... » et les 6 filtres (Ville, Gouvernorat, Disponibilité, Opérateur, Puissance, Prix du kWh) ; note « Les filtres s'appliquent à la liste, à la carte et aux statistiques. » À droite, « Carte de Tunisie », « 16 bornes avec coordonnées précises », recherche, bouton « Centrer », légende « Disponible / Indisponible / Statut non renseigné » et marqueurs colorés.
4. **`captures/04-planificateur.png` — Planificateur de trajet (formulaire initial).** Kicker « ÉNERGIE & AUTONOMIE », titre « Votre batterie peut-elle vous y mener ? », badge « Estimation · sans garantie d'autonomie ». Formulaire « Votre trajet et votre véhicule (01) » : Départ, bouton « Utiliser ma position », Destination, « Charge actuelle 80 % », « Capacité de batterie 60 kWh », « Consommation moyenne 18 kWh/100 km », « Réserve de sécurité 10 % batterie », « Distance manuelle (facultatif) », bouton « Calculer mon autonomie ». À droite, état vide « Votre estimation apparaîtra ici » et « Un calcul indicatif, pas une promesse d'autonomie ».

**Emplacements encore réservés (captures non fournies) :**
5. `captures/05-fiche-detail.png` — fiche détaillée d'une borne (statut, opérateur, adresse, puissance, prix TND/kWh, connecteurs, bouton « Voir sur la carte ») → marquer **« CAPTURE À INSÉRER PAR L'ÉTUDIANT »**.
6. `captures/06-planificateur-resultat.png` — planificateur rempli avec verdict d'autonomie et bornes suggérées → marquer **« CAPTURE À INSÉRER PAR L'ÉTUDIANT »**.

Sous chaque capture : « Mode démonstration — données fictives non actualisées en temps réel. »

**Diapo 10 — Conclusion et perspectives**
Bilan : application fonctionnelle et modulaire couvrant les 7 besoins, 16 bornes / 13 villes / 3 opérateurs, conception UML cohérente avec le code, interface responsive et transparente. Limites : données fictives, pas de temps réel ni de paiement, estimation d'autonomie indicative, dépendance à Nominatim/OSRM, serveur Express non encore exposé. Perspectives : API réelle, disponibilité temps réel + réservation, comptes et favoris, paiement en TND, application mobile, internationalisation arabe/français/anglais. Phrase de clôture : « EV Tunisia montre qu'avec une stack web légère et des données ouvertes, on peut déjà offrir un service utile, lisible et extensible aux conducteurs de voitures électriques en Tunisie. »

### 4. Règles finales à respecter absolument

- Exactement **10 diapositives**, dans l'ordre indiqué, avec les titres et les chapitres ci-dessus.
- Génère des **notes de l'orateur** sous chaque diapo ( environ 1 min 30 de parole par diapo ).
- Garde la mention « Données de démonstration » sur les diapos qui montrent des bornes.
- **Diapo 9 : aucun visuel inventé** — insérer uniquement les 4 captures fournies et garder 2 emplacements réservés et légendés pour les captures manquantes.
- **Diapos 5-7 : reproduire les diagrammes fournis** tels quels (`Diagrammes/`), sans inventer de nouveaux cas, messages ou classes.
- Style visuel cohérent du début à la fin.
