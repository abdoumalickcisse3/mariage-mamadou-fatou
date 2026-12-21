# Mariage de Mamadou & Fatou

Site d'invitation digitale : Henné Time le vendredi 1er janvier 2027 et mariage le samedi 2 janvier 2027 à Keur Massar.

Site statique (HTML, CSS et JavaScript, sans étape de build), prêt pour Vercel.

## À compléter

En haut du script dans `index.html` :

- `WHATSAPP` : numéro des mariés pour les confirmations, au format international sans `+` (ex. `221771234567`).
- `YANGO` : lien Yango vers le lieu.

Les horaires se modifient dans la section « Le Programme » (`Horaires communiqués très bientôt`).

## Déployer sur Vercel

1. Sur https://vercel.com/new, importer ce dépôt.
2. Framework preset : **Other**. Pas de commande de build, dossier de sortie : `./`.
3. Deploy.

## Contenu

- `index.html` : toute la page.
- `img/` : photos du shooting, vidéos animées (Higgsfield), musique, ornements.
- `fonts/` : polices (Great Vibes, Cormorant Garamond, Jost, Cinzel, Amiri).

## Compter les invités (Google Sheet)

Chaque réponse du formulaire peut s'enregistrer dans une Google Sheet, qui calcule le total des personnes confirmées (cellule G2).
Suivre les 3 étapes en tête de `google-apps-script.gs`, puis coller l'URL obtenue dans `SHEETS_URL` en haut du script de `index.html`.
Le message WhatsApp reste proposé en plus si `WHATSAPP` est rempli.
