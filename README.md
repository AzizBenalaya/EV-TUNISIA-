# EV TUNISIA

## Description
EV TUNISIA est une application web qui permet de localiser, rechercher et consulter les bornes de recharge pour voitures électriques en Tunisie.

## Fonctionnalités
- Voir la carte des bornes de recharge en Tunisie
- Chercher une borne par nom, ville ou opérateur
- Filtrer par disponibilité, puissance et prix du kWh
- Consulter les détails de chaque borne (adresse, puissance, prix, connecteurs)
- Préparer un trajet et estimer l'énergie nécessaire avec le planificateur
- Voir les statistiques du réseau (tableau de bord)

## Technologies utilisées
- React
- Vite
- JavaScript / JSX
- CSS
- Leaflet et react-leaflet (cartes interactives)
- OpenStreetMap (fond de carte)
- Nominatim (géocodage des adresses)
- OSRM (calcul d'itinéraire routier)
- Node.js et Express (dossier serveur)

## Données
Les bornes, adresses, prix et disponibilités affichés sont des **données de démonstration (fictives)**. Elles ne sont pas actualisées en temps réel.

## Installation
```bash
# Cloner le dépôt
git clone <URL-du-depot>
cd ev-tunisia

# Installer les dépendances
npm install

# Lancer le projet en mode développement
npm run dev
