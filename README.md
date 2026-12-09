# DS2 – API REST de réparation d'appareils (NestJS + MySQL)
omar farouk khemir
## Lancement
```bash
cp .env.example .env      # adapter les identifiants MySQL
# créer la base :  CREATE DATABASE repair_db;
npm install
npm run start:dev
```
Un premier ADMIN est créé automatiquement (variables `SEED_ADMIN_*` du `.env`).
Le scénario de validation complet est dans `requests.http`.

## Endpoints
| Méthode | Route | Accès |
|---|---|---|
| POST | /auth/register | public (TECH par défaut ; ADMIN seulement si l'appelant est admin) |
| POST | /auth/login | public → `access_token` (id + rôle) |
| GET | /users/profile | ADMIN |
| GET | /parts | connecté |
| POST / PATCH / DELETE | /parts, /parts/:id | ADMIN |
| POST / GET | /devices | connecté |
| DELETE | /devices/:id | ADMIN |
| POST | /interventions | TECH uniquement (transaction : stock → décrément → device REPAIRING) |
| GET | /interventions | connecté (endpoint ajouté) |

## Workflow Git
Le projet est construit par étapes (branches `feature/*` → `develop` → `main`), voir le dossier `git-steps/`.
