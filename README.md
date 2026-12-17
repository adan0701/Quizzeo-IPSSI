<p align="center">
  <img src="web/src/assets/logo.png" alt="Quizzeo" width="460">
</p>

<p align="center">
  <b>Crée un quiz, partage son lien, découvre les résultats.</b><br>
  Projet Web UE1, IPSSI
</p>

<p align="center">
  <a href="https://github.com/adan0701/Quizzeo-IPSSI/actions/workflows/deploy.yml"><img src="https://github.com/adan0701/Quizzeo-IPSSI/actions/workflows/deploy.yml/badge.svg?branch=master" alt="État du déploiement"></a>
</p>

Quizzeo est une plateforme de quiz en ligne. Les **écoles** créent des questionnaires notés, les **entreprises** des questionnaires de satisfaction, et les **utilisateurs** y répondent avec un simple lien.

## Sommaire

- [Qui peut faire quoi](#qui-peut-faire-quoi)
- [Technologies](#technologies)
- [Installation](#installation)
- [Utilisation](#utilisation)
- [Organisation du code](#organisation-du-code)
- [API](#api)
- [Choix de PostgreSQL](#choix-de-postgresql)
- [Diagrammes UML](#diagrammes-uml)
- [Tests et déploiement](#tests-et-déploiement)

## Qui peut faire quoi

| Rôle | Actions |
|---|---|
| **Utilisateur** | Répondre à un quiz avec son lien, revoir ses quiz et ses notes |
| **École** | Créer des QCM avec des points et une bonne réponse, voir la note de chaque élève |
| **Entreprise** | Créer des QCM ou des questions libres, voir les pourcentages et les réponses |
| **Administrateur** | Voir les comptes et les quiz, les activer ou les désactiver |

Les utilisateurs, les écoles et les entreprises peuvent aussi modifier leur profil.

## Technologies

| Partie | Outils |
|---|---|
| Front | React 19, TypeScript, Tailwind CSS 4, Vite 8 |
| Back | PHP, sans framework |
| Base de données | PostgreSQL 16 |
| Intégration et déploiement | GitHub Actions |

## Installation

### Prérequis

- PHP 8.3 ou plus, avec les extensions `pdo_pgsql` et `mbstring`
- PostgreSQL 16
- [Bun](https://bun.sh)

Les commandes sont écrites pour PowerShell et se lancent depuis la racine du projet.

### 1. Récupérer le projet

```powershell
git clone https://github.com/adan0701/Quizzeo-IPSSI.git
cd Quizzeo-IPSSI
```

### 2. Créer la base de données

```powershell
createdb -U postgres quizzeo
psql -U postgres -d quizzeo -f server/config/schema.sql
```

Si ces commandes sont introuvables, ajoute le dossier `bin` de PostgreSQL au `PATH`, par exemple `C:\Program Files\PostgreSQL\16\bin`.

Après une mise à jour du projet, relance la deuxième commande : elle ajoute ce qui manque sans effacer les données.

### 3. Lancer le back

Dans un premier terminal :

```powershell
$env:DB_PASSWORD = "ton_mot_de_passe_postgres"
$env:CAPTCHA_SEED = php -r "echo bin2hex(random_bytes(32));"
php -S 127.0.0.1:8000 -t server
```

| Variable | Rôle | Valeur par défaut |
|---|---|---|
| `CAPTCHA_SEED` | Clé secrète du captcha | Aucune, **obligatoire** |
| `DB_PASSWORD` | Mot de passe PostgreSQL | `admin` |
| `DB_USER` | Utilisateur PostgreSQL | `postgres` |
| `DB_NAME` | Nom de la base | `quizzeo` |
| `DB_HOST` | Adresse de la base | `localhost` |
| `DB_PORT` | Port de la base | `5432` |

### 4. Lancer le front

Dans un deuxième terminal :

```powershell
cd web
bun install
bun run dev
```

Ouvre ensuite l'adresse affichée, en général <http://localhost:5173>.

### 5. Créer le compte administrateur

Il n'y a qu'un seul administrateur, et ce rôle ne peut pas être choisi à l'inscription. Inscris-toi sur le site, puis exécute cette requête dans la base :

```sql
UPDATE users SET role = 'admin' WHERE mail = 'adresse@exemple.fr';
```

## Utilisation

1. **Inscris-toi** en choisissant ton rôle : utilisateur, école ou entreprise.
2. **Crée un quiz** avec un compte école ou entreprise et ajoute ses questions. Il reste en brouillon tant que tu ne l'as pas lancé.
3. **Lance-le**, puis partage son lien avec les participants.
4. **Réponds** à toutes les questions avec un compte utilisateur. La note d'un quiz d'école s'affiche dès l'envoi.
5. **Termine le quiz** depuis « Mes quiz » pour débloquer ses résultats.

Il faut être connecté pour voir le site : un visiteur arrive sur la page de connexion.

Un quiz passe par trois statuts, sans retour en arrière :

| Statut | Ajouter des questions | Répondre | Voir les résultats |
|---|:---:|:---:|:---:|
| En cours d'écriture (`draft`) | ✅ | ❌ | ❌ |
| Lancé (`launched`) | ❌ | ✅ | ❌ |
| Terminé (`finished`) | ❌ | ❌ | ✅ |

Chaque utilisateur répond une seule fois à un même quiz.

## Organisation du code

```text
Quizzeo-IPSSI
├── server              API en PHP
│   ├── config          Base de données, sessions, rôles, vérifications
│   ├── quizzes         Création, questions, réponses, résultats
│   └── users           Inscription, connexion, profil, administration
├── web                 Site en React
│   └── src
│       ├── components  Éléments réutilisables
│       ├── pages       Pages du site
│       └── utils       Appels à l'API et fonctions communes
├── docs/uml            Diagrammes
└── .github             Tests automatiques et déploiement
```

## API

Les données sont envoyées en formulaire (`POST`) et les réponses sont en JSON. En local, le front appelle l'API par `/api`, que Vite redirige vers le port 8000.

### Comptes

| Méthode | Route | Accès | Action |
|---|---|---|---|
| `GET` | `/users/register/captcha.php` | Public | Obtenir un calcul à résoudre |
| `POST` | `/users/register/register.php` | Public | Créer un compte |
| `POST` | `/users/login/login.php` | Public | Se connecter |
| `POST` | `/users/logout/logout.php` | Public | Se déconnecter |
| `GET` | `/users/profile/profile.php` | Connecté | Voir son profil |
| `POST` | `/users/profile/profile.php` | Utilisateur, école, entreprise | Modifier son profil |
| `GET` | `/users/admin/admin-manager.php` | Administrateur | Lister les comptes et les quiz |
| `POST` | `/users/admin/admin-manager.php` | Administrateur | Activer ou désactiver un compte ou un quiz |

### Quiz

| Méthode | Route | Accès | Action |
|---|---|---|---|
| `POST` | `/quizzes/create.php` | École, entreprise | Créer un quiz |
| `GET` | `/quizzes/list.php` | École, entreprise | Lister ses quiz |
| `GET` | `/quizzes/questions.php` | Propriétaire | Voir un quiz et ses questions |
| `POST` | `/quizzes/questions.php` | Propriétaire | Ajouter une question |
| `POST` | `/quizzes/status.php` | Propriétaire | Lancer ou terminer un quiz |
| `GET` | `/quizzes/results.php` | Propriétaire | Voir les résultats |
| `GET` | `/quizzes/play.php` | Utilisateur | Ouvrir un quiz avec son lien |
| `POST` | `/quizzes/play.php` | Utilisateur | Envoyer ses réponses |
| `GET` | `/quizzes/history.php` | Utilisateur | Lister les quiz déjà faits |

### Erreurs

Une erreur a toujours la même forme :

```json
{"error": "Connexion requise."}
```

| Code | Signification |
|---|---|
| `400` | Données invalides |
| `401` | Connexion requise, identifiants invalides ou session fermée |
| `403` | Accès refusé, compte désactivé à la connexion ou quiz indisponible |
| `404` | Élément introuvable |
| `405` | Méthode non autorisée |
| `409` | Adresse mail déjà utilisée ou quiz déjà fait |
| `429` | Trop de tentatives de connexion |
| `500` | Erreur du serveur |

## Choix de PostgreSQL

Le cahier des charges demande de ranger les données dans des fichiers. Nous avons volontairement choisi une base de données, pour trois raisons :

- **Plusieurs élèves peuvent répondre en même temps** sans que leurs réponses s'écrasent.
- **La base garantit les règles importantes :** une adresse mail par compte, une participation par personne et par quiz, un seul administrateur.
- **Une participation est enregistrée en entier ou pas du tout**, grâce aux transactions.

En contrepartie, il faut installer PostgreSQL. Toute la structure tient dans un seul fichier, [`schema.sql`](server/config/schema.sql).

## Diagrammes UML

- [Cas d'utilisation](docs/uml/cas-utilisation.png) : qui peut faire quoi
- [Classes](docs/uml/classes.png) : les données et leurs liens
- [Séquence](docs/uml/sequence.png) : ce qui se passe quand on répond à un quiz

Les fichiers `.drawio` du même dossier se modifient avec [draw.io](https://app.diagrams.net).

## Tests et déploiement

À chaque pull request, GitHub Actions vérifie le code du front, la syntaxe PHP et la base de données, puis joue un parcours complet : inscription, création d'un quiz, réponse et résultats.

À chaque fusion dans `master`, si ces tests passent, la base est mise à jour avec `schema.sql`, puis le site est mis en ligne automatiquement.
