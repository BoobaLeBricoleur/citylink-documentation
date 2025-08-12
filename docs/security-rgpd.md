---
id: security-rgpd
title: Sécurité & RGPD
sidebar_position: 8
---

## Sécurité technique
- **HTTPS** partout (TLS)
- **JWT** signé, rotation possible, expiration courte, refresh si nécessaire
- **bcrypt** pour mots de passe
- **Validation** stricte des entrées, sanitization XSS/SQLi
- **RBAC** par middleware, principe du moindre privilège
- **Rate limiting**, **Helmet**, **CSP**

## RGPD
- Données: identité (nom, email), interactions (messages, votes, réservations), logs
- Finalités: authentification, communication, statistiques anonymisées, modération
- Droits: accès, rectification, effacement, portabilité, opposition, limitation
- Processus: export/suppression sur demande, consentements explicites pour options