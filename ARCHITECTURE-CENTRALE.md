# Architecture centrale — Guérisseur de l'Âme

Guérisseur de l'Âme est l'un des sept outils fonctionnels de Mon Univers. Son slug central est `guerisseur-de-lame`. Il conserve son identité spirituelle, son interface et son domaine, mais Mon Univers reste l'unique centre de comptes, d'autorisations, de données, de fichiers, de paramètres et de sauvegardes.

- Projet Supabase unique : `lsvfgknxxbhpsgptfxwt`.
- Registre central : `managed_apps` et `app_access`.
- Stockage unique : bucket privé `mon-univers`, préfixe `<user_id>/guerisseur-de-lame/...`.
- Données et paramètres : services centraux `app-records` et `app-preferences`.
- Connexion : session centrale émise par Mon Univers ; aucune inscription ou connexion autonome.
- Services externes : API/OAuth officiels et secrets côté serveur.
- Pas de stockage métier durable dans localStorage ou IndexedDB.

## État à vérifier

Le dépôt comporte un ancien fichier `app.js` contenant des références à un ancien projet Supabase et une logique d'inscription. Sa présence ne prouve pas qu'il est chargé par les pages actuelles. Vérifier toutes les références et le graphe des scripts avant de le retirer. Ne pas supprimer les contenus, médias ou pages éditoriales utiles.

## Performance et publication

Conserver une vitrine statique légère, charger les scripts uniquement lorsqu'ils sont nécessaires et retirer les doublons ou dépendances mortes uniquement après vérification. GitHub + Cloudflare uniquement ; aucun Vercel ni Netlify.
