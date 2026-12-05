# Instructions permanentes du dépôt

Consulter la charte générale avant toute intervention.


## RÈGLE OBLIGATOIRE AVANT TOUTE INTERVENTION

Avant toute lecture technique approfondie, modification, correction, ajout ou déploiement, lire intégralement `REGLE-GENERALE-MON-UNIVERS.md`. Cette charte est prioritaire et s'applique à toutes les applications et à tous les services externes présents ou futurs.

Mon Univers est le centre unique de connexion, d'autorisations, d'intégrations, de données, de fichiers, de paramètres et de gestion. Toute nouvelle application ou intégration (Facebook, WhatsApp, Drive, YouTube, messageries et autres) doit réutiliser les services centraux Mon Univers et les API/OAuth officiels des fournisseurs. Ne jamais créer de système de connexion, stockage, projet Supabase ou bucket autonome. Chaque application conserve sa propre interface et son espace logique cloisonné, mais travaille sur les données centrales autorisées.

Vérifier l'état réel des intégrations avant de les annoncer comme opérationnelles. Ne pas simuler les capacités d'un fournisseur. Secrets et jetons côté serveur. Préserver les données ; aucune suppression ou migration sans autorisation explicite. GitHub + Cloudflare uniquement ; aucun Vercel ni Netlify.
