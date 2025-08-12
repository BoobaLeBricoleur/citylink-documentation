---
id: getting-started
title: Démarrage rapide
sidebar_position: 2
---

## Prérequis
- **Node.js** ≥ 18 et **npm** ≥ 9 (ou **yarn** / **pnpm**)
- Accès au dépôt **frontend (Vue/Nuxt)**, **backend (Node/Express)** et **base MySQL**
- (Optionnel) **Docker** & **Docker Compose**

## Cloner et installer la doc (Docusaurus)
```bash
git clone https://github.com/BoobaLeBricoleur/CityLink-Documentation.git
cd CityLink-Documentation
npm install
npm run start
# Ouvre http://localhost:3000 ou autre si le port est déjà prit.
```

## Lancer l'application Citylink en local (exemple)
> Adaptez selon votre monorepo/projets séparés.

### Backend (API Express)
```bash
cd backend
cp .env.example .env
# Renseigner DB_HOST, DB_USER, DB_PASSWORD, DB_NAME, JWT_SECRET...
npm install
npm run dev
```

### Frontend (Vue/Nuxt)
```bash
cd frontend
cp .env.example .env
# Renseigner API_BASE_URL, etc.
npm install
npm run dev
```

### Base de données (MySQL)
- Créez la base et exécutez le script d'initialisation fourni (tables: users, roles, announcements, events, surveys, businesses, reviews, messages, notifications, ...).
- Vérifiez les droits et un utilisateur **admin** initial pour le cas d'un usage Local.

```
Lancez :
```bash
docker compose up --build
```