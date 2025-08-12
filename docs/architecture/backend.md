---
id: architecture-backend
title: Backend (Node/Express)
sidebar_position: 2
---

## Périmètre
- Authentification **JWT**
- Rôles & permissions (**citoyen, commerçant, agent/admin**)
- Ressources: annonces, messages, sondages, événements/réservations, commerces/avis, forum/blog, urgences, notifications

## Structure type
```
src/
  routes/
  controllers/
  services/
  middlewares/
  models/
  utils/
```

## Sécurité
- Hash **bcrypt** pour les mots de passe
- Validation d’entrée
- **CORS** minimal, **rate limiting**, **helmet**
- RBAC par middleware
- Logs d’audit (auth, modération, actions admin)

## API (exemples de routes)
- `POST /auth/login` — connexion
- `GET /announcements` — publiques
- `POST /announcements` — (role: agent/admin)
- `POST /surveys/:id/vote` — 1 vote / utilisateur
- `POST /events/:id/register` — inscription
- `POST /emergency` — signalement rapide
- `GET /businesses/:id/reviews` — avis