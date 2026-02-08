# Architecture du Projet SendGood

Ce projet suit une architecture modulaire et en couches (Layered Architecture) basée sur NestJS.

## Structure Globale

```
src/
├── common/             # Code partagé (Decorators, Filters, Guards, Pipes)
├── infrastructure/     # Services techniques (Database, etc.)
├── modules/            # Modules métier (Catalog, Identity, Orders, Partners, Payments)
├── gateways/           # Intégrations externes (Stripe, Pawapay, Zendit)
├── countries/          # Module de référence (Pays)
├── provider-routing/   # Module de routage
└── main.ts             # Point d'entrée
```

## Description des Modules (`src/modules/`)

### 📦 Catalog (`src/modules/catalog/`)
Gestion du catalogue de produits.
- **Categories** : Catégories de produits.
- **Collections** : Collections de produits.

### 👤 Identity (`src/modules/identity/`)
Gestion des utilisateurs et de l'authentification.
- **Users** : Gestion des comptes utilisateurs.

### 🛒 Orders (`src/modules/orders/`)
Gestion des commandes.
- **Orders** : Commandes clients.
- **Bons** : Bons d'achat.

### 🤝 Partners (`src/modules/partners/`)
Gestion des partenaires commerciaux.
- **Enseignes** : Enseignes partenaires.
- **Partenaires** : Données des partenaires.

### 💳 Payments (`src/modules/payments/`) [NOUVEAU]
Gestion centralisée des paiements.
- **Services** : `Stripe`, `Pawapay`, `Zendit`.
- **Controller** : Endpoints pour initier et suivre les paiements.

## Infrastructure (`src/infrastructure/`)

### 🗄️ Database (`src/infrastructure/database/`)
Configuration de la base de données (TypeORM).

## Common (`src/common/`)

- **Decorators** : `@Idempotent()`
- **Filters** : `AllExceptionsFilter` (Gestion globale des erreurs)
- **Interceptors** : `LoggingInterceptor`
- **Pipes** : `ValidationPipe`

## Flux de Développement

1. **Créer un nouveau module** dans `src/modules/`.
2. **Définir les DTOs** pour valider les entrées.
3. **Créer les Entities** TypeORM.
4. **Implémenter le Service** avec la logique métier.
5. **Exposer via le Controller**.
6. **Mettre à jour le Module parent**.

## Commandes Utiles

- `npm run start:dev` : Démarrer en mode développement.
- `npm run build` : Compiler le projet.
- `npm run test` : Lancer les tests unitaires.
