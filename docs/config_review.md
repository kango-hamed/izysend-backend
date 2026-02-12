# Rapport de Vérification de la Configuration

J'ai analysé la configuration du projet et identifié plusieurs points nécessitant une attention particulière.

## 🚨 Points Critiques

### 1. Base de Données (TypeORM)
- **Problème Majeur** : Dans `app.module.ts`, `synchronize: true` est activé inconditionnellement.
  - **Risque** : Cela peut entraîner une **perte de données en production** car TypeORM tentera de synchroniser le schéma DB à chaque démarrage.
  - **Recommandation** : Utiliser une variable d'environnement (ex: `TYPEORM_SYNCHRONIZE`) et le désactiver en production.
- **Redondance** : Un fichier `src/infrastructure/database/database.module.ts` existe avec une meilleure configuration (sécurisée), mais il n'est **PAS utilisé** (non importé dans `AppModule`). La configuration active est celle, moins sécurisée, de `app.module.ts`.

### 2. Variables d'Environnement (.env)
- **Manquantes** :
  - `PORT` : Utilisé dans `main.ts` (défaut 3000), mais absent de `.env.example`.
- **Incohérences** :
  - `PAWAPAY_SANDBOX_URL` : Présent dans `.env.example` mais **ignoré** dans le code (`src/gateways/pawapay.gateway.ts`) qui utilise une URL hardcodée (`https://api.sandbox.pawapay.io/v2`).

## ⚠️ Points d'Attention

### 1. Gateways (Stripe, Zendit)
- **Instanciation Globale** : `StripeGateway` et `ZenditGateway` instancient leurs clients SDK au niveau global du fichier (`const stripe = ...`, `export const zenditAPI = ...`) et utilisent `dotenv.config()` manuellement.
  - **Conséquence** : Cela rend les tests unitaires difficiles (effets de bord) et contourne le `ConfigService` de NestJS.
- **Valeurs Hardcodées** :
  - `StripeGateway` contient des URLs de redirection hardcodées (`https://google.com`, `https://dribbble.com`).

### 2. Sécurité
- **CORS** : Configuré sur `origin: '*'` (très permissif). À restreindre pour la production si possible.
- **Swagger** : Utilise un mot de passe par défaut (`defaultPassword`) si `SWAGGER_PASSWORD` n'est pas défini.

## Recommandations

1.  **Unifier la Config DB** : Remplacer la config de `app.module.ts` par l'utilisation de `DatabaseModule` ou migrer la logique sécurisée vers `app.module.ts`.
2.  **Nettoyer les Gateways** : Refactoriser pour utiliser l'injection de dépendance et `ConfigService` au lieu de variables globales et `dotenv`.
3.  **Mettre à jour .env.example** : Ajouter `PORT` et supprimer les variables inutilisées ou utiliser celles définies.

Voulez-vous que je procède à la correction de l'un de ces points (ex: sécuriser TypeORM ou nettoyer les Gateways) ?
