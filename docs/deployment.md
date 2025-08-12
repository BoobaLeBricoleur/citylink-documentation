---
id: deployment
title: Déploiement
sidebar_position: 5
---

## Environnements
- **Local**: dev rapide (hot-reload)
- **Préproduction**: validations
- **Production**: Render (API, Front) + MySQL managé (ou Filess selon contexte)

## Variables d’environnement
- Backend: `DB_HOST`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`, `PORT`
- Frontend: `API_BASE_URL`, `PUBLIC_BASE_URL`

## Pipelines (exemple)
- Branche `main` → **build & test** → **deploy** sur Render
- Migrations DB taguées par version

## Docusaurus (la doc)
```bash
npm run build   # build statique
npm run serve   # prévisualiser le build
```