---
id: data-model
title: Modèle de données (MySQL)
sidebar_position: 4
---

Tables majeures :

- **users** (id, firstname, lastname, email [unique], password_hash, role_id, created_at)
- **roles** (id, name: citizen|merchant|agent|admin)
- **announcements** (id, title, content, category_id, author_id, created_at)
- **subscriptions** (user_id, category_id)
- **messages** (id, sender_id, recipient_id, content, is_read, created_at)
- **surveys**, **survey_options**, **survey_responses (unique user_id+survey_id)**
- **events**, **event_registrations**
- **businesses**, **categories**, **reviews**
- **forums**, **forum_messages**
- **emergencies** (description, type, report_date, user_id)
- **notifications** (user_id, payload, is_read)

Contraintes : clés étrangères, uniques (ex: email, (user_id, survey_id)), `created_at` partout.

Sécurité : aucun mot de passe en clair ; export/suppression à la demande (RGPD).