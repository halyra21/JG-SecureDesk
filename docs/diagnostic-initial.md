# Risques, conséquences métiers et contrôles
| Risque | Conséquence métier | Contrôle |
| --- | --- | --- |
| Absence de tests | Régression, rupture de service, pannes | Tests automatisés (unitaires, intégration, non régression) |
| Version inconnue | Cyberattaque, Instabilité, Obsolescence | Génération d'un SBOM pour les versions de Node.js, Git, Docker |
| Dépendances non vérifiées | Compromission / cyberattaque | Analyse automatisée, verrouillage de versions, dépôts privés |
| Secret dans Git | Violation des données | Fichier gitignore, secret scanning natif de github/gitlab |
| Conteneur exécuté en root | Privilèges excessifs | Utilisateur non-root, réduction des privilèges, détection runtime |
