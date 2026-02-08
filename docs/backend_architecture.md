# Architecture Backend & Guide d'Intégration Frontend

Ce document détaille l'architecture actuelle du backend `send-good`, la structure de la base de données, et fournit un guide pour la consommation des APIs par le frontend.

## 1. Architecture Backend

Le backend est construit avec **NestJS** (Node.js framework) et utilise une architecture modulaire.

*   **Framework** : NestJS
*   **Langage** : TypeScript
*   **Base de Données** : PostgreSQL
*   **ORM** : TypeORM
*   **Intégrations Externes** : Zendit (cartes cadeaux/recharges), Stripe (paiements via dépendance), Axios (requêtes HTTP).
*   **Documentation API** : Swagger est configuré (`@nestjs/swagger`), probablement accessible sur `/api` ou `/swagger` au lancement.

### Structure des Modules
L'application est divisée en domaines fonctionnels (Modules) :

*   **`countries`** : Gestion des pays supportés (actifs/inactifs).
*   **`categories`** : Catégories de services ou produits (ex: Alimentaire, Téléphonie).
*   **`enseignes`** : Magasins, Opérateurs ou Marques. C'est ici que se trouvent les produits/services vendus.
*   **`users`** : Gestion des utilisateurs (Table SQL existante, mais API d'authentification à implémenter).
*   **`orders`** : Gestion des commandes (Structure de BDD prête, mais Controller vide).
*   **`payments`** (via table `paiement`) : Traces des transactions financières (Logique à relier aux commandes).
*   **`gateways` / `provider-routing`** : Gestion technique des fournisseurs externes (ex: Zendit) pour l'exécution des services.

---

## 2. Base de Données (Schéma Actuel)

Le schéma de base de données (`init.sql`) révèle les entités clés suivantes :

*   **`users`** : Utilisateurs finaux (`email`, `password`, `phoneNumber`, `country_id`, `isActive`).
*   **`countries`** : Pays (`name`, `code`, `currency`, `status`).
*   **`categories`** : Types de services (`name`).
*   **`enseignes`** : Les "commerçant" ou services (`name`, `logo`, **`prices` (JSONB)** - c'est ici que sont stockés les produits/prix).
*   **`orders`** : Commandes (`amount`, `status`, `userId`, `enseigneId`, `bonId`).
*   **`paiement`** : Transactions (`amount`, `status`, `reference`, `channel`, `order_id`).
*   **`bons`** : Cartes cadeaux ou codes promo générés/utilisés.

---

## 3. Guide de Consommation API pour le Frontend

### Flux : Onboarding & Configuration
Le frontend doit d'abord déterminer la configuration locale (pays disponibles).

1.  **Récupérer les pays actifs :**
    *   **Endpoint** : `GET /countries/active`
    *   **Usage** : Afficher la liste des pays lors de l'inscription ou de la sélection de région.
    *   **Données** : `id`, `name`, `code`, `currency`.

### Flux : Navigation Catalogue
Pour afficher le "Shop" ou la "Marketplace" :

1.  **Récupérer les Catégories :**
    *   **Endpoint** : `GET /categories` (Supposé, à confirmer dans le code du module categories).
    *   **Usage** : Filtres en haut de page (Alimentaire, Mobile, etc.).

2.  **Récupérer les Enseignes (Services/Marques) :**
    *   **Endpoint** : `GET /enseignes`
    *   **Usage** : Liste des cartes cadeaux ou services disponibles.
    *   **Détail Enseigne** : `GET /enseignes/:id`
    *   **Produits** : Les produits spécifiques (ex: carte de 10€, 20€) sont stockés dans le champ `prices` (JSON) de l'objet Enseigne, ou via les catalogues dynamiques Zendit.

3.  **Catalogues Dynamiques (Fournisseurs) :**
    *   Pour des recharges mobiles ou produits e-sim en direct :
    *   `GET /enseignes/zendit/esim-catalog`
    *   `GET /enseignes/zendit/vouchers-catalog`

### Flux : Commande (À Implémenter côté Backend)
*⚠️ Ce flux n'est pas encore fonctionnel côté API Backend (Controllers vides ou manquants).*

**Flux Standard Attendu :**
1.  **Créer une commande** : `POST /orders` (Envoyer `enseigneId`, `amount`, `productId`/`sku` du JSON prices).
2.  **Paiement** : Le backend doit initier un paiement (Stripe/Mobile Money) et retourner une URL de paiement ou un statut.
3.  **Confirmation** : Après paiement, le statut de la commande passe à `COMPLETED`.

---

## 4. État des Lieux des APIs (Gap Analysis)

### ✅ APIs Disponibles (Opérationnelles)
| Domaine | Endpoint | Description |
| :--- | :--- | :--- |
| **Countries** | `GET /countries` | Liste tous les pays. |
| | `GET /countries/active` | Liste uniquement les pays activés (pour le frontend). |
| | `POST /countries` | Création (Admin). |
| | `PATCH /countries/enable/:id` | Activer un pays (Admin). |
| **Enseignes** | `GET /enseignes` | Liste des magasins/marques. |
| | `GET /enseignes/:id` | Détail d'une enseigne. |
| | `POST /enseignes` | Créer une enseigne. |
| **Zendit** | `GET /enseignes/zendit/vouchers-catalog` | Catalogue des vouchers externes. |
| | `GET /enseignes/zendit/esim-catalog` | Catalogue e-SIM. |

### ❌ APIs Manquantes ou Incomplètes (À Développer)
Ces APIs sont critiques pour le fonctionnement de l'application frontend décrite (Wallet, Panier, Commandes).

#### 1. Authentification (`Auth`)
*   **État** : Le module `users` existe mais **pas de contrôleur d'authentification**.
*   **Manquant** :
    *   `POST /auth/login` : Connexion (email/password).
    *   `POST /auth/register` : Inscription.
    *   `POST /auth/refresh` : Rafraîchir le token.
    *   `GET /users/me` : Récupérer le profil courant.
    *   Logic : Hachage mot de passe, génération JWT.

#### 2. Commandes (`Orders`)
*   **État** : Le module `orders` existe, la table SQL existe, mais le **Controller est vide**.
*   **Manquant** :
    *   `POST /orders` : Créer une nouvelle commande (Achat Carte Cadeau / Recharge).
    *   `GET /orders/my-orders` : Historique des commandes de l'utilisateur connecté.
    *   `GET /orders/:id` : Détail d'une commande (et récupérer le Code du bon acheté).

#### 3. Paiements & Portefeuille (`Wallet`)
*   **État** : Table `paiement` existe, mais aucune API exposée.
*   **Manquant** :
    *   Endpoints pour initier un paiement (Mobile Money, Carte).
    *   Endpoints webhooks pour recevoir la confirmation de paiement des partenaires.
    *   `GET /wallet/balance` : Solde de l'utilisateur (si applicable, ou via "Bons" disponibles).

#### 4. Intégrations Fournisseurs (`Gateways`)
*   **État** : `ZenditGateway` est implémenté pour la *lecture* (Catalogues, Balance).
*   **Manquant** : Aucune méthode pour *exécuter* une transaction (ex: commander un voucher ou envoyer un topup) n'est implémentée dans le gateway.
*   **Impact** : Même si le contrôleur `Orders` est créé, il ne pourra pas appeler Zendit pour livrer le produit sans cette mise à jour.

---

## Recommandations Immédiates

Pour permettre au frontend d'avancer, la priorité côté Backend doit être :
1.  **Implémenter l'Auth (Login/Register)** pour que le frontend puisse gérer des sessions utilisateurs.
2.  **Implémenter le `POST /orders`** basique : Permettre de créer une commande en base de données "EN ATTENTE".
3.  **Documenter le format du champ `prices` dans Enseignes** : Le frontend a besoin de savoir comment lire la liste des produits dans le JSON retourné par `GET /enseignes/:id`.
