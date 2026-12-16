# QUIZZEO - Projet de fin d'unité UE1

## Architecture
`server` -> Backend du projet, réalisé en PHP
`web` -> Frontend du projet, en React TS, TailwindCSS, framer-motion

## Lancer en local
1. Créer la base PostgreSQL `quizzeo`, puis y exécuter `server/config/schema.sql`.
2. Générer une clé pour le captcha : `php -r "echo bin2hex(random_bytes(32));"`
3. Backend, depuis la racine, dans le même terminal PowerShell :
   ```powershell
   $env:CAPTCHA_SEED = "ta_cle"
   php -S 127.0.0.1:8000 -t server
   ```
4. Frontend, depuis `web` : `bun install` puis `bun run dev`
5. Créer l'admin : s'inscrire sur le site, puis exécuter dans la base
   `UPDATE users SET role = 'admin' WHERE mail = 'adresse@exemple.fr';`
