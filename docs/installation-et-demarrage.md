# Installation et Démarrage

## Prérequis
- Node.js >= 16
- npm ou yarn
- MySQL
- Docker (optionnel)

## Étapes
1. Cloner le dépôt :
```bash
git clone <url-du-repo>
cd CityLink-Documentation
```
2. Installer les dépendances :
```bash
npm install
```
3. Configurer `.env` avec les variables nécessaires.
4. Lancer en mode développement :
```bash
npm run start
```
5. Accéder à `http://localhost:3000`.

## Avec Docker
```bash
docker compose up --build
```