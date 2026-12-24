# AIDesignerBB

Espace de création web de Baaboura Brahim. Interface responsive avec éditeur HTML, aperçu en direct, projets enregistrés localement, export HTML et génération/modification assistée par IA via une clé personnelle compatible OpenAI Chat Completions.

## Démarrage
Ouvrir `index.html` dans un navigateur moderne ou publier le dépôt avec GitHub Pages / Netlify / Vercel.

## IA
Dans Paramètres, saisir un endpoint compatible OpenAI, un identifiant de modèle et une clé API personnelle. La clé est stockée dans le stockage local du navigateur : ne pas utiliser de clé partagée ou sensible. Pour un produit public multi-utilisateur, remplacer ce mode par un backend sécurisé avec secrets serveur, authentification, quotas côté serveur et journalisation.

## Limites de cette première livraison
- Les projets sont sauvegardés dans le navigateur de l'utilisateur, pas dans une base de données distante.
- Les crédits sont un compteur local de démonstration, pas un système anti-fraude côté serveur.
- L'export HTML fonctionne ; le déploiement public automatique n'est pas encore connecté.
- L'import/clonage direct d'une URL tierce requiert un backend/proxy autorisé et un contrôle des droits ; il n'est pas activé dans cette version.
- Ce dépôt est une première version fonctionnelle du studio, pas une reproduction pixel-par-pixel certifiée du produit AIDesigner ni une plateforme SaaS complète.

Founder – Lead Architect : Baaboura Brahim
