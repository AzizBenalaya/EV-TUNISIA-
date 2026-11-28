# EV Tunisia — Bornes de recharge en Tunisie

Application React + Vite de localisation et de gestion des bornes de recharge pour voitures électriques en Tunisie. EV Tunisia permet de visualiser les bornes sur une carte, de rechercher et filtrer les stations, de consulter leurs caractéristiques et d'afficher des statistiques du réseau. L'application propose également un planificateur de trajet. Les bornes fournies dans `src/data/chargers.js` sont des **données fictives de démonstration** : elles ne représentent pas des emplacements, tarifs ou disponibilités réels ni actualisés. Remplacez ce module par votre API pour publier des données vérifiées.

## Installation

1. Installez Node.js (version 18 ou ultérieure).
2. À la racine du projet, installez les dépendances :

   ```bash
   npm install
   ```

3. Lancez le serveur de développement :

   ```bash
   npm run dev
   ```

   Pour produire et prévisualiser une version de production : `npm run build`, puis `npm run preview`.

La carte utilise Leaflet et les tuiles OpenStreetMap ; aucune clé de carte n'est nécessaire. Une connexion Internet est requise pour charger les tuiles.

## Données

Le format de chaque borne est défini dans `src/data/chargers.js` : identifiant, nom, opérateur, adresse, ville, gouvernorat, coordonnées, puissance, prix éventuel en TND/kWh, disponibilité et connecteurs. Les disponibilités et prix ne sont pas actualisés en temps réel.

## Planificateur de trajet

Le calculateur géocode les lieux en Tunisie avec OpenStreetMap et estime la distance routière avec OSRM. Si ces services sont indisponibles, l'utilisateur peut fournir une distance manuelle ; dans ce cas, aucune borne n'est rapprochée d'un tracé inexistant. Le calcul compare l'énergie nécessaire, estimée à partir de la consommation saisie, à l'énergie de la batterie restante après la réserve de sécurité configurée. Les valeurs initiales (80 % de charge, 60 kWh et 18 kWh/100 km) sont des exemples modifiables.

En cas d'autonomie insuffisante, seules les bornes du jeu de données situées à moins de 25 km de l'itinéraire routier sont proposées et affichées sur la carte. Leur disponibilité et leurs tarifs sont des données de démonstration, pas des informations en temps réel. Les lieux saisis sont transmis à OpenStreetMap et OSRM pour la recherche et le calcul du trajet. L'estimation ne tient pas compte précisément du véhicule, du trafic, de la vitesse, du relief, de la météo, de la charge ni du chauffage ou de la climatisation.
