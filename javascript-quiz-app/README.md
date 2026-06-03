# Sports Quiz App - Multijoueur

Ce projet contient un quiz de sport avec un mode solo et un mode multijoueur via Node.js et Socket.IO.

## Installation

1. Installe Node.js sur ta machine.
2. Ouvre un terminal dans `javascript-quiz-app`.
3. Lance :

```bash
npm install
```

## Demarrage

Dans le dossier `javascript-quiz-app`, lance :

```bash
npm start
```

Puis ouvre `http://localhost:3000` dans ton navigateur.

## QR code vers le jeu en ligne

Pour que le QR code envoie les joueurs vers une vraie page en ligne, deploie l'application sur un service qui lance `npm start`, puis renseigne l'adresse publique avec la variable `PUBLIC_URL`.

Exemple PowerShell :

```powershell
$env:PUBLIC_URL="https://ton-site.com"
npm start
```

Sur un hebergeur comme Render, Railway ou Fly.io, ajoute `PUBLIC_URL` dans les variables d'environnement avec l'URL publique de ton application.

## Jouer en multijoueur

- Clique sur **Jeu multijoueur**.
- Cree une salle ou rejoins une salle avec le code.
- La partie multijoueur en temps reel demarre pour tous les joueurs dans la meme salle.
