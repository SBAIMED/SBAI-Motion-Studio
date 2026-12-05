# SBAI Motion Studio Skill

Skill spécialisé pour la conception de leçons vidéo scientifiques avec Remotion et des connecteurs de génération vidéo.

## Contenu
- `SKILL.md` : instructions principales du Skill.
- `references/` : procédures de production, validation scientifique, implémentation Remotion et connecteurs.
- `templates/` : storyboard et manifeste de scènes.
- `productions/` : projets Remotion des leçons (ex. `productions/dipole-rc/episode-02-charge`).

## Utilisation
1. Importer le dossier du Skill dans l'environnement qui prend en charge les Skills au format `SKILL.md`.
2. Vérifier que le runtime dispose d'un environnement Node.js/Remotion pour produire et rendre les vidéos.
3. Connecter Runway et/ou Higgsfield si l'on souhaite générer des plans vidéo via ces services.
4. Demander par exemple : « Crée une Motion Lesson complète sur la décroissance radioactive pour 2ème Bac Sciences Physiques, en français, 16:9, avec démonstration de la loi, graphe N(t), narration et projet Remotion. »

## Important
Le Skill ne connecte pas automatiquement Remotion à ChatGPT. Remotion est un framework de développement/rendu vidéo. Il faut un environnement d'exécution de code pour installer les dépendances et rendre le MP4. Les connecteurs vidéo sont optionnels et doivent être connectés séparément.

Les packages Remotion doivent être alignés sur la version utilisée par le projet. Vérifier les docs officielles avant installation ou mise à niveau.
