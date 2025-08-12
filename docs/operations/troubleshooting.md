---
id: troubleshooting
title: Problèmes courants & solutions
sidebar_position: 7
---

### Base de données
- **ER_ACCESS_DENIED_ERROR** → Vérifier `DB_USER/DB_PASSWORD`, droits, IP autorisée.
- **Migrations en échec** → Valider l’ordre, transactions, sauvegarde avant retry.

### API / Auth
- **401/403** → Token expiré/absent, rôle insuffisant, CORS restrictif.
- **CORS** → Prévoir `OPTIONS` + origin whitelist.

### Frontend
- **API_BASE_URL incorrect** → 404/NetworkError : corriger `.env` front.
- **Hydratation SSR** → Isoler code client-only, vérifier clés de liste.

### Docker
- **Port déjà utilisé** → changer mappage `ports`.

### Déploiement
- **Variables manquantes** → vérifier dashboard Render/host.