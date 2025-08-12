# Problèmes Courants et Solutions

| Problème | Cause possible | Solution |
|----------|----------------|----------|
| API ne répond pas | Variables `.env` manquantes | Vérifier configuration et relancer serveur |
| Erreur base de données | MySQL non lancé ou mauvais identifiants | Vérifier service MySQL et `.env` |
| CSS non chargé | Build frontend incomplet | Relancer `npm run build` |

## Astuces
- Utiliser `docker compose logs` pour déboguer
- Vérifier les ports utilisés