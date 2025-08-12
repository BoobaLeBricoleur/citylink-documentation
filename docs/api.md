---
id: api
title: Référence API (extrait)
sidebar_position: 9
---
A mettre à jour en fonctions des routes ajoutées ! (Deniere modification Matheo R : 12:08/2025)
### Auth
- `POST /auth/register` — crée un compte
- `POST /auth/login` — récupère un JWT
- `GET /me` — profil courant (auth requis)

### Annonces
- `GET /announcements`
- `POST /announcements` (role: agent/admin)

### Sondages
- `GET /surveys/:id`
- `POST /surveys/:id/vote`

### Événements
- `GET /events`
- `POST /events/:id/register`

### Urgences
- `POST /emergency`