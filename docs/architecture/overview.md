---
id: architecture-overview
title: Architecture — Vue d’ensemble
sidebar_position: 1
---

Architecture **client–serveur** avec séparation stricte **Frontend** / **API** / **Base de données**.

```text
[Web (Vue/Nuxt)]  <—>  [API REST (Node/Express, JWT, RBAC)]  <—>  [MySQL]        
```

### Principes
- **API REST** unique, sécurisée (JWT, rôles).
- **Front** (Nuxt) responsive, accessibilité soignée.
- **MySQL** relationnel avec intégrité de clés étrangères.
- **Modération & Administration** dédiées.
- **Observabilité**: logs structurés, métriques, audits clés.