# EV TUNISIA — Présentation de soutenance (10 slides)

> **Projet :** application web de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie.
> **Contexte :** projet de Programmation Visuelle — 2ᵉ année BTS IMSET Tunis.
> **Format :** 10 diapositives, français, fil conducteur en 4 chapitres.
> **Important :** les captures d'écran de la slide 9 sont des **emplacements réservés**. Elles seront remplacées par les captures réelles fournies par l'étudiant. Aucune capture n'est inventée.

---

## Conseils de mise en page

- **Format :** 16:9 (13,33 × 7,5 pouces).
- **Palette reprise de l'application :** papier `#FAF6ED`, encre `#1B2A24`, vert profond `#2C6E62` / `#1B4A43`, terre cuite `#B85E3A`, safran `#E2AE4E`.
- **Police :** Segoe UI (titres en gras, corps en regular).
- **Règle d'or :** 1 idée par slide, 5 à 7 puces maximum sur la slide ; le détail va dans les **notes de l'orateur**.
- **Numérotation :** chaque titre rappelle le chapitre concerné.
- **Mention obligatoire :** « Données de démonstration » sur toutes les slides qui montrent des bornes.

---

# Slide 1 — Page de titre

**Titre :** EV TUNISIA
**Sous-titre :** Application web de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie
**Accroche :** Localisez · Trouvez · Rechargez
**Mention :** Projet de Programmation Visuelle — 2ᵉ année BTS IMSET Tunis · Données de démonstration

**Visuel :** carte stylisée de la Tunisie avec un tracé Tunis → Sousse → Sfax, marqueurs de recharge et badge « RÉSEAU · DÉMO ».

### Notes de l'orateur

> Bonjour à toutes et à tous. Je vais vous présenter **EV Tunisia**, une application web qui aide un conducteur de voiture électrique à localiser les bornes de recharge en Tunisie, à comparer leurs caractéristiques et à préparer son trajet.
>
> Le projet est une **Single Page Application** développée avec React et Vite. Elle contient 16 bornes de démonstration réparties dans 13 villes, et elle est organisée autour de quatre chapitres : l'étude préalable, la spécification des besoins, la conception UML, puis la réalisation et les technologies.

---

# Slide 2 — Chapitre 1 · Étude préalable

**Titre :** Chapitre 1 — Étude préalable : contexte, problématique et objectifs

**4 blocs :**

### 1. Contexte
- Développement de la mobilité électrique en Tunisie.
- Information sur les bornes dispersée entre opérateurs, sites et réseaux sociaux.
- Besoin d'un point d'entrée unique, simple et gratuit.

### 2. Problématique
- Où se trouvent les bornes ? Sont-elles disponibles ?
- Quelle puissance, quels connecteurs, quel tarif en TND/kWh ?
- Comment savoir si la batterie suffira pour atteindre la destination ?
- **Question centrale :** « Comment aider un conducteur à trouver et à planifier sa recharge en Tunisie ? »

### 3. Objectifs
- **Centraliser** les bornes dans une base unique.
- **Cartographier** le réseau sur une carte interactive.
- **Rechercher et filtrer** selon les besoins du conducteur.
- **Détailler** les caractéristiques techniques de chaque borne.
- **Calculer** des statistiques sur le réseau.
- **Estimer l'autonomie** et proposer des bornes sur le trajet.

### 4. État de l'art et approche retenue
- Solutions existantes : Google Maps, PlugShare, ChargeMap.
- Limite : couverture locale tunisienne faible ou données non adaptées.
- Choix : **SPA légère, gratuite et open source**, basée sur OpenStreetMap.
- Périmètre assumé : **pas de temps réel, pas de paiement, pas de compte utilisateur** ; données de démonstration clairement signalées.

### Notes de l'orateur

> L'étude préalable part d'un constat simple : la mobilité électrique progresse, mais l'information sur les bornes reste éparse. Un conducteur doit jongler entre plusieurs opérateurs pour connaître une puissance, un connecteur ou un tarif.
>
> La problématique tient donc en une question : comment centraliser cette information et aider le conducteur à planifier sa recharge ? Les objectifs couvrent toute la chaîne : cartographier, rechercher, filtrer, détailler, statistiquer et estimer l'autonomie.
>
> Les solutions internationales existent, mais leurs données locales sont insuffisantes. Nous avons donc choisi une application web légère fondée sur OpenStreetMap, avec un périmètre volontairement limité : pas de temps réel ni de paiement. Les données sont fictives et l'application l'indique partout.

---

# Slide 3 — Chapitre 2 · Spécifications des besoins fonctionnels

**Titre :** Chapitre 2 — Besoins fonctionnels : 7 services pour l'utilisateur

**Bandeau :** Acteur principal : **Utilisateur (conducteur)** · Système : **Application web EV Tunisia** · Périmètre : explorer, rechercher, filtrer, consulter, statistiquer, planifier.

| N° | Besoin fonctionnel | Mise en œuvre dans EV Tunisia |
|----|--------------------|-------------------------------|
| **BF1** | Visualiser les bornes sur une carte interactive de la Tunisie | Carte Leaflet/OpenStreetMap, marqueurs colorés par statut (vert/rouge/gris), popups, zoom, recentrage automatique |
| **BF2** | Consulter la liste des bornes disponibles | Liste de cartes avec statut, opérateur, adresse, puissance, tarif et connecteurs ; compteur de résultats |
| **BF3** | Rechercher une borne par nom, opérateur ou ville | Recherche plein texte sur nom, opérateur, ville, gouvernorat et adresse ; insensible aux accents et à la casse |
| **BF4** | Filtrer les bornes selon leurs caractéristiques | 6 filtres : ville, gouvernorat, disponibilité, opérateur, puissance (22/50/60+ kW), prix (≤ 0,800 / > 0,800 TND) + réinitialisation |
| **BF5** | Consulter les caractéristiques techniques d'une borne | Fiche détaillée : statut, opérateur, adresse, puissance, prix TND/kWh, connecteurs, bouton « Voir sur la carte » |
| **BF6** | Afficher les statistiques du réseau | 5 indicateurs calculés sur les données filtrées : bornes affichées, disponibles, indisponibles, puissance installée, prix moyen |
| **BF7** | Préparer un trajet et estimer l'autonomie | Départ/destination ou position actuelle, batterie, consommation, réserve ; verdict et bornes suggérées à moins de 25 km du tracé |

**Encadré :** Les filtres s'appliquent **simultanément** à la liste, à la carte et aux statistiques.

### Notes de l'orateur

> Les besoins fonctionnels décrivent ce que le système doit faire. L'acteur est unique : le conducteur, appelé « Utilisateur ».
>
> BF1 à BF6 constituent le cœur « annuaire » de l'application : une carte, une liste, une recherche, des filtres, une fiche détaillée et un tableau de bord. BF7 est la valeur ajoutée : le planificateur de trajet.
>
> Un point important pour le jury : les filtres ne s'appliquent pas seulement à la liste. Ils sont combinés dans un `useMemo` et alimentent en même temps la carte et les statistiques. L'utilisateur voit donc toujours un ensemble cohérent.

---

# Slide 4 — Chapitre 2 · Besoins non fonctionnels

**Titre :** Chapitre 2 — Besoins non fonctionnels : qualité, fiabilité et transparence

**8 cartes :**

1. **Ergonomie & responsive** — interface claire, hiérarchie visuelle, adaptation desktop/mobile, sections identifiables.
2. **Performance** — filtrage immédiat côté client, aucun rechargement de page, `useMemo` pour éviter les recalculs.
3. **Fiabilité** — validation des saisies, messages d'erreur explicites, délai maximal de 12 s sur les appels externes.
4. **Résilience** — si Nominatim ou OSRM échoue, repli sur une **distance manuelle** ; l'utilisateur garde une estimation.
5. **Compatibilité** — navigateurs modernes, JavaScript ES modules, Node.js 18 ou supérieur.
6. **Accessibilité** — HTML sémantique, libellés et rôles ARIA, navigation au clavier, boutons explicites.
7. **Confidentialité** — géolocalisation uniquement après action de l'utilisateur ; aucune donnée stockée ; lieux transmis à OSM/OSRM.
8. **Maintenabilité & transparence** — composants React modulaires, données séparées, mention « données de démonstration » visible.

### Notes de l'orateur

> Les besoins non fonctionnels ne se voient pas, mais ils conditionnent la qualité. J'en retiens trois pour la soutenance.
>
> D'abord la **performance** : tout le filtrage se fait côté client, sans requête serveur, donc l'interface reste fluide.
>
> Ensuite la **fiabilité** : chaque appel externe a un timeout de 12 secondes, et si le service de géocodage ou de routage tombe, l'utilisateur peut saisir une distance manuelle. L'application ne reste jamais bloquée.
>
> Enfin la **transparence** : les données sont fictives, les statuts ne sont pas en temps réel, et c'est écrit sur la page d'accueil, dans la carte, dans les fiches et dans le planificateur.

---

# Slide 5 — Chapitre 3 · Conception — Cas d'utilisation

**Titre :** Chapitre 3 — Conception : diagramme de cas d'utilisation

**À insérer :** `Diagrammes/Cas d'utilisation.png`

**Acteur :** Utilisateur (conducteur)
**Système :** Application web EV Tunisia

**Cas d'utilisation représentés :**
1. Visualiser les bornes sur une carte interactive de la Tunisie.
2. Consulter la liste des bornes disponibles.
3. Rechercher une borne par son nom ou sa ville.
4. Filtrer les bornes selon leur disponibilité.
5. Consulter les caractéristiques techniques d'une borne.
6. Calculer automatiquement des indicateurs à partir des données disponibles.
7. Afficher des statistiques concernant le réseau de recharge.

**Relations UML :**
- `<<include>>` de « Visualiser », « Consulter la liste », « Rechercher » et « Filtrer » vers **« Consulter les bornes »**.
- `<<extend>>` de **« Consulter les caractéristiques techniques »** vers « Consulter les bornes ».
- `<<include>>` de **« Calculer automatiquement les indicateurs »** vers « Afficher des statistiques ».

**Complément :** le **planificateur de trajet** (BF7) a été ajouté après la première version du diagramme ; il constitue un cas d'utilisation supplémentaire.

### Notes de l'orateur

> Ce diagramme montre le périmètre fonctionnel. L'acteur unique est l'Utilisateur. Le système est représenté par une frontière qui contient les cas d'utilisation.
>
> Les relations `include` traduisent une dépendance obligatoire : impossible de visualiser, lister, rechercher ou filtrer sans passer par la consultation des bornes. La relation `extend` est optionnelle : l'utilisateur peut, s'il le souhaite, ouvrir la fiche technique d'une borne.
>
> Le calcul des indicateurs est inclus dans l'affichage des statistiques : les statistiques ne sont jamais affichées sans avoir été calculées. Enfin, le planificateur de trajet, ajouté ensuite, complète ce diagramme.

---

# Slide 6 — Chapitre 3 · Conception — Diagramme de séquence

**Titre :** Chapitre 3 — Conception : diagramme de séquence

**À insérer :** `Diagrammes/Séquence.png`

**Trois lignes de vie :**
- **Utilisateur**
- **Application web EV Tunisia**
- **Données des bornes**

**Scénarios du diagramme :**
1. **Ouverture** — l'utilisateur ouvre l'application ; l'application demande les données ; les données sont retournées ; la carte interactive s'affiche.
2. **Bloc `alt` — Visualiser les bornes sur la carte** — consultation → obtention des bornes → affichage.
3. **Bloc `alt` — Consulter la liste** — demande → liste des bornes disponibles → affichage.
4. **Bloc `alt` — Rechercher par nom ou ville** — saisie → recherche → résultats → affichage.
5. **Bloc `alt` — Filtrer selon la disponibilité** — filtre → bornes correspondantes → affichage.
6. **Bloc `opt` — Consulter les caractéristiques techniques** — sélection → caractéristiques → affichage.
7. **Bloc `opt` — Afficher les statistiques** — demande → données disponibles → calcul automatique des indicateurs → affichage.

**Extension — Planifier un trajet :** départ + destination → géocodage Nominatim → itinéraire OSRM → calcul de l'énergie et de la réserve → verdict → bornes proches du tracé.

### Notes de l'orateur

> Le diagramme de séquence décrit le déroulement temporel. Trois lignes de vie suffisent : l'utilisateur, l'application et les données.
>
> À l'ouverture, l'application charge les bornes puis affiche la carte. Ensuite, les blocs `alt` représentent des scénarios alternatifs : visualiser, lister, rechercher ou filtrer. Les blocs `opt` représentent des actions facultatives : consulter une fiche ou afficher les statistiques.
>
> Le planificateur de trajet n'apparaît pas dans le diagramme initial ; je le présente comme une extension : géocodage du départ et de la destination avec Nominatim, calcul de l'itinéraire avec OSRM, puis comparaison entre l'énergie nécessaire et l'énergie disponible après réserve.

---

# Slide 7 — Chapitre 3 · Conception — Diagramme de classes

**Titre :** Chapitre 3 — Conception : diagramme de classes

**À insérer :** `Diagrammes/Classe.png`

**Classe `Application`**
- `afficherCarteInteractive() : void`
- `consulterBornesDisponibles() : List<BorneRecharge>`
- `rechercherBorne(nom, ville : String) : List<BorneRecharge>`
- `filtrerBornesParDisponibilite(disponibilite : String) : List<BorneRecharge>`
- `consulterCaracteristiques(borne : BorneRecharge) : String`
- `afficherStatistiques() : void`
- `calculerIndicateurs() : void`

**Classe `BorneRecharge`**
- `nom : String`
- `ville : String`
- `disponibilite : String`
- `caracteristiquesTechniques : String`

**Classe `StatistiquesReseau`**
- `indicateurs : List<String>`
- `calculer(donnees : List<BorneRecharge>) : void`
- `afficher() : void`

**Associations :**
- `Application` **affiche** `StatistiquesReseau` : `1 → 0..1`.
- `Application` **consulte** `BorneRecharge` : `1 → 0..*`.
- `StatistiquesReseau` **utilise** les données de `BorneRecharge` : dépendance en pointillés.

**Correspondance avec le code :** `Application` → `App.jsx` ; `BorneRecharge` → `src/data/chargers.js` ; `StatistiquesReseau` → `Dashboard.jsx`.

### Notes de l'orateur

> Le diagramme de classes modélise les objets métier. La classe `Application` joue le rôle de contrôleur : elle affiche la carte, consulte les bornes, recherche, filtre, affiche les caractéristiques et calcule les indicateurs.
>
> `BorneRecharge` porte les données essentielles : nom, ville, disponibilité et caractéristiques techniques. `StatistiquesReseau` dépend des bornes pour calculer ses indicateurs.
>
> Dans le code, cette conception se retrouve directement : `App.jsx` pour l'orchestration, `chargers.js` pour les données, `Dashboard.jsx` pour les statistiques. C'est un des points forts du projet : la conception UML et l'implémentation se répondent.

---

# Slide 8 — Chapitre 4 · Réalisation — Technologies utilisées

**Titre :** Chapitre 4 — Réalisation : stack technique et architecture

**Colonne gauche — Technologies :**

| Technologie | Rôle dans le projet |
|-------------|---------------------|
| **React 18.3.1** | Composants, état local, rendu de l'interface |
| **Vite 6.0.5** | Serveur de développement et build de production |
| **JavaScript ES modules** | Logique applicative, imports/exports |
| **React-Leaflet 4.2.1** | Intégration de la carte dans React |
| **Leaflet 1.9.4** | Carte interactive, marqueurs, popups, tracés |
| **Lucide React 0.468** | Icônes vectorielles cohérentes |
| **CSS3 / HTML5** | Mise en page responsive, thème visuel |
| **OpenStreetMap** | Fond de carte et tuiles |
| **Nominatim** | Géocodage des lieux en Tunisie |
| **OSRM** | Calcul de l'itinéraire routier |
| **Node.js 18+** | Environnement d'exécution |
| **Express 5.3 + CORS + Nodemon** | Dossier `server/` prêt pour une future API |

**Colonne droite — Architecture en 3 couches :**

```
┌─────────────────────────────────────────────┐
│ 1. INTERFACE — React                        │
│    App, Dashboard, Filters, ChargerList,    │
│    ChargerMap, ChargerDetails, TripPlanner  │
└──────────────────────┬──────────────────────┘
                       │ actions / état
┌──────────────────────▼──────────────────────┐
│ 2. LOGIQUE APPLICATIVE                      │
│    filtrage, normalisation des accents,     │
│    statistiques, calcul d'autonomie,        │
│    haversine, distance au segment           │
└──────────────────────┬──────────────────────┘
                       │ données
┌──────────────────────▼──────────────────────┐
│ 3. SOURCES DE DONNÉES                       │
│    chargers.js (16 bornes) + Nominatim +    │
│    OSRM + tuiles OpenStreetMap              │
└─────────────────────────────────────────────┘
```

**Structure du projet :**
```
src/
├── App.jsx                  → composant racine
├── components/
│   ├── Dashboard.jsx        → 5 indicateurs
│   ├── Filters.jsx          → 6 filtres + reset
│   ├── ChargerList.jsx      → liste des bornes
│   ├── ChargerMap.jsx       → carte interactive
│   ├── ChargerDetails.jsx   → fiche détaillée
│   └── TripPlanner.jsx      → planificateur
└── data/
    ├── chargers.js          → 16 bornes fictives
    └── chargerUtils.js      → statut + coordonnées
```

**Points techniques clés :**
- Normalisation `toLocaleLowerCase('fr')` + `NFD` pour ignorer accents et casse.
- Filtrage combiné dans un `useMemo` unique.
- Marqueurs personnalisés `L.divIcon` colorés selon le statut.
- `fitBounds` sur le tracé et `flyTo` sur la borne sélectionnée.
- Calcul d'autonomie : `énergie = distance × consommation / 100`, réserve déduite.
- Bornes du trajet : distance de Haversine + distance point-segment, corridor de 25 km.
- Timeout de 12 s, limitation du géocodage à 1,1 s entre deux appels.

### Notes de l'orateur

> La réalisation repose sur une stack moderne et volontairement légère. React structure l'interface en composants ; Vite accélère le développement et produit un build optimisé ; React-Leaflet apporte la carte OpenStreetMap sans clé API.
>
> L'architecture est organisée en trois couches : l'interface, la logique applicative et les sources de données. Cette séparation explique pourquoi le projet est maintenable : les données sont dans `chargers.js`, les calculs dans `App.jsx` et `TripPlanner.jsx`, et chaque écran est un composant autonome.
>
> Deux points techniques à souligner : la normalisation des accents pour la recherche, et le calcul des bornes proches du trajet avec la distance de Haversine et la distance point-segment, limité à un corridor de 25 km.

---

# Slide 9 — Chapitre 4 · Réalisation — Captures d'écran de l'application

**Titre :** Chapitre 4 — Réalisation : captures d'écran de l'application

> **Emplacements réservés.** Les six captures seront insérées par l'étudiant avant la soutenance. Aucune capture n'est inventée dans ce document.

**6 emplacements :**

| N° | Capture attendue | Contenu à montrer | Fichier suggéré |
|----|------------------|-------------------|-----------------|
| **01** | Page d'accueil | Hero « Rechargez votre voiture partout en Tunisie », 3 cartes de services, badge « données de démonstration » | `captures/01-accueil.png` |
| **02** | Carte interactive | Marqueurs colorés, popup d'une borne, barre de recherche, légende | `captures/02-carte.png` |
| **03** | Recherche & filtres + liste | Filtres renseignés (ville, disponibilité, puissance), compteur de résultats, cartes de bornes | `captures/03-filtres-liste.png` |
| **04** | Fiche de détail | Statut, opérateur, adresse, puissance, prix TND/kWh, connecteurs, bouton « Voir sur la carte » | `captures/04-details.png` |
| **05** | Tableau de bord | 5 indicateurs : bornes affichées, disponibles, indisponibles, puissance installée, prix moyen | `captures/05-statistiques.png` |
| **06** | Planificateur de trajet | Formulaire rempli, verdict d'autonomie, bornes suggérées près du tracé | `captures/06-planificateur.png` |

**Sous chaque capture :** « Mode démonstration — données fictives non actualisées en temps réel. »

**Conseils de capture :**
- Résolution 1440 × 900 ou 1920 × 1080, navigateur en plein écran.
- Masquer les données personnelles (position réelle, adresse, favoris).
- Garder la même taille de fenêtre et le même thème pour les six captures.
- Ajouter une flèche ou un encadré pour guider l'œil du jury sur l'élément important.

### Notes de l'orateur

> Cette slide est volontairement laissée avec des emplacements réservés : je ne veux pas présenter des captures qui ne correspondraient pas à l'application réelle.
>
> Les six captures couvrent le parcours complet : accueil, carte, filtres et liste, fiche détail, statistiques, puis planificateur. Elles suivent l'ordre d'utilisation et permettent de montrer chaque besoin fonctionnel en une image.
>
> Je les insérerai avant la soutenance, en gardant la même résolution et en ajoutant un encadré sur l'élément à observer. La mention « données de démonstration » restera visible.

---

# Slide 10 — Conclusion et perspectives

**Titre :** Conclusion — bilan, limites et perspectives

### Bilan
- Application **fonctionnelle et modulaire** couvrant les 7 besoins fonctionnels.
- **16 bornes** de démonstration, **13 villes**, **3 opérateurs**, **3 types de connecteurs**.
- Carte, recherche, filtres, fiche détaillée, statistiques et planificateur opérationnels.
- Conception UML cohérente avec l'implémentation React.
- Interface responsive, accessible et transparente sur la nature des données.

### Limites
- Données **fictives**, non actualisées en temps réel.
- Pas de compte utilisateur, de réservation ni de paiement.
- Estimation d'autonomie **indicative** : véhicule, trafic, météo, relief et climatisation non pris en compte.
- Dépendance aux services externes Nominatim et OSRM.
- Le dossier `server/` (Express) est préparé mais n'expose pas encore d'API métier.

### Perspectives
- Connexion à une **API réelle** de bornes et à un back-office opérateur.
- **Statut de disponibilité en temps réel** et réservation.
- **Comptes utilisateurs**, favoris et historique de trajets.
- **Paiement** et facturation en TND.
- **Application mobile** (React Native) et mode hors ligne.
- Internationalisation **arabe / français / anglais**.

**Phrase de clôture :** « EV Tunisia montre qu'avec une stack web légère et des données ouvertes, on peut déjà offrir un service utile, lisible et extensible aux conducteurs de voitures électriques en Tunisie. »

### Notes de l'orateur

> Pour conclure : EV Tunisia est une application complète à l'échelle de la démonstration. Elle couvre la chaîne d'usage, de la recherche d'une borne jusqu'à l'estimation d'autonomie, avec une architecture modulaire et une conception UML qui se retrouve dans le code.
>
> Ses limites sont assumées : données fictives, absence de temps réel et estimation indicative. Ce sont aussi les perspectives : une API réelle, un statut en temps réel, des comptes, la réservation et le paiement.
>
> Je termine par une phrase simple : avec une stack légère et des données ouvertes, on peut déjà rendre service aux conducteurs de voitures électriques en Tunisie. Merci de votre attention ; je suis disponible pour vos questions.

---

# Préparation de la soutenance (hors slides)

## Questions probables du jury

**1. Pourquoi React plutôt qu'un framework PHP ou du JavaScript vanilla ?**
> React impose une séparation naturelle en composants, ce qui correspond exactement aux écrans du projet (carte, liste, filtres, détails, statistiques, planificateur). L'état partagé — filtres et borne sélectionnée — est centralisé dans `App.jsx`, ce qui évite les duplications. Vite apporte en plus un build rapide et optimisé.

**2. Comment fonctionne la recherche sans accent ?**
> La chaîne est passée en minuscules avec `toLocaleLowerCase('fr')`, puis normalisée en `NFD` et débarrassée des diacritiques avec une expression régulière. « Sfax », « sfax » et « SFAX » donnent donc le même résultat, et « Gabès » est trouvé même si l'utilisateur tape « gabes ».

**3. Comment sont calculées les bornes proches du trajet ?**
> OSRM renvoie la géométrie complète de l'itinéraire. Pour chaque borne, on calcule la distance minimale à chaque segment du tracé avec une projection point-segment, puis on convertit cette distance en kilomètres avec la formule de Haversine. On garde les bornes à moins de 25 km, triées par progression sur le trajet.

**4. Que se passe-t-il si Nominatim ou OSRM tombe ?**
> Chaque appel a un timeout de 12 secondes. En cas d'échec, un message explicite s'affiche et l'utilisateur peut saisir une distance manuelle. L'estimation d'énergie est alors calculée, mais aucune borne n'est suggérée puisqu'il n'y a pas de tracé routier.

**5. Les données sont-elles réelles ?**
> Non, et c'est assumé. Les 16 bornes sont fictives, les prix et disponibilités ne sont pas actualisés. La mention « données de démonstration » est présente sur la page d'accueil, la carte, les fiches, les statistiques et le planificateur.

**6. Pourquoi un dossier `server/` avec Express s'il n'est pas utilisé ?**
> Il prépare la suite : une API REST pour remplacer le module local `chargers.js` par une base de données, avec CORS pour autoriser le front. C'est une perspective d'évolution, pas une fonctionnalité présentée comme terminée.

**7. Comment l'application est-elle accessible ?**
> HTML sémantique (`header`, `main`, `section`, `aside`, `footer`), `aria-label` sur les zones et boutons, `aria-live` sur les résultats du planificateur, `aria-pressed` sur les cartes sélectionnées, navigation clavier et focus visibles.

## Checklist avant la soutenance

- [ ] Remplacer les 6 emplacements de la slide 9 par les captures réelles.
- [ ] Vérifier que la mention « données de démonstration » est lisible sur chaque capture.
- [ ] Relire les notes de l'orateur à voix haute (environ 1 min 30 par slide).
- [ ] Vérifier la cohérence des chiffres : 16 bornes, 13 villes, 3 opérateurs, 6 filtres, 5 indicateurs.
- [ ] Tester le parcours de démonstration en direct : accueil → carte → filtres → fiche → statistiques → planificateur.
- [ ] Préparer une sauvegarde des captures et du build (`npm run build`) en cas de problème réseau.
- [ ] Vérifier que les diagrammes UML sont lisibles depuis la salle (taille des polices).
- [ ] Préparer une réponse courte sur les limites (données fictives, pas de temps réel).
