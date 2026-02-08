# Analyse des Dépendances - Migration Architecture

## Vue d'Ensemble

Ce document analyse les dépendances entre modules pour faciliter la migration vers la nouvelle architecture.

---

## Graphe de Dépendances

```mermaid
graph TD
    A[app.module] --> B[countries]
    A --> C[categories]
    A --> D[collections]
    A --> E[enseignes]
    A --> F[orders]
    A --> G[bons]
    A --> H[users]
    A --> I[partenaires]
    A --> J[provider-routing]
    
    E --> C
    E --> B
    E --> K[zendit.gateway]
    
    D --> L[stripe.gateway]
    D --> M[pawapay.gateway]
    
    style B fill:#90EE90
    style C fill:#FFD700
    style D fill:#FFD700
    style E fill:#87CEEB
    style F fill:#FFA07A
    style G fill:#FFA07A
    style H fill:#DDA0DD
    style I fill:#87CEEB
    style J fill:#90EE90
    style K fill:#F0E68C
    style L fill:#F0E68C
    style M fill:#F0E68C
```

**Légende** :
- 🟢 Vert : Modules de référence (countries, provider-routing)
- 🟡 Jaune : Modules catalog (categories, collections)
- 🔵 Bleu : Modules partners (enseignes, partenaires)
- 🟠 Orange : Modules orders (orders, bons)
- 🟣 Violet : Module identity (users)
- 🟨 Jaune clair : Gateways

---

## Détail des Modules

### 1. Categories Module
**Fichier** : `src/categories/categories.module.ts`

**Imports** :
- `TypeOrmModule.forFeature([Category])` - Entity TypeORM

**Exports** :
- `CategoriesService` - Utilisé par d'autres modules

**Dépendances** : Aucune

**Utilisé par** :
- ✅ `enseignes` module

**Statut** : ✅ Indépendant, peut être migré en premier

---

### 2. Collections Module
**Fichier** : `src/collections/collections.module.ts`

**Imports** :
- `PawapayGateway` - Gateway de paiement
- `StripeGateway` - Gateway de paiement

**Exports** : Aucun

**Dépendances** :
- ⚠️ `gateways/pawapay.gateway`
- ⚠️ `gateways/stripe.gateway`

**Utilisé par** : Aucun

**Statut** : ⚠️ Dépend des gateways, migrer après création du module payments

---

### 3. Countries Module
**Fichier** : `src/countries/countries.module.ts`

**Imports** :
- `TypeOrmModule.forFeature([Country])` - Entity TypeORM

**Exports** :
- `CountriesService` - Utilisé par d'autres modules

**Dépendances** : Aucune

**Utilisé par** :
- ✅ `enseignes` module

**Statut** : ✅ Indépendant, reste à la racine (module de référence)

---

### 4. Enseignes Module
**Fichier** : `src/enseignes/enseignes.module.ts`

**Imports** :
- `TypeOrmModule.forFeature([Enseigne])` - Entity TypeORM
- `CategoriesModule` - Module categories
- `CountriesModule` - Module countries
- `ZenditGateway` - Gateway de paiement

**Exports** : Aucun

**Dépendances** :
- ⚠️ `categories` module
- ⚠️ `countries` module
- ⚠️ `gateways/zendit.gateway`

**Utilisé par** : Aucun

**Statut** : ⚠️ Dépend de categories et countries, migrer après eux

---

### 5. Orders Module
**Fichier** : `src/orders/orders.module.ts`

**Imports** : Aucun (module vide)

**Exports** : Aucun

**Dépendances** : Aucune

**Utilisé par** : Aucun

**Statut** : ✅ Indépendant, peut être migré facilement

---

### 6. Bons Module
**Fichier** : `src/bons/bons.module.ts`

**Imports** : Aucun (module vide)

**Exports** : Aucun

**Dépendances** : Aucune

**Utilisé par** : Aucun

**Statut** : ✅ Module vide, peut être migré facilement

---

### 7. Users Module
**Fichier** : `src/users/users.module.ts`

**Imports** : Aucun (module vide)

**Exports** : Aucun

**Dépendances** : Aucune

**Utilisé par** : Aucun

**Statut** : ✅ Module vide, peut être migré facilement

---

### 8. Partenaires Module
**Fichier** : `src/partenaires/partenaires.module.ts`

**Imports** :
- `TypeOrmModule.forFeature([Partenaire])` - Entity TypeORM

**Exports** :
- `PartenairesService` - Utilisé par d'autres modules

**Dépendances** : Aucune

**Utilisé par** : Aucun

**Statut** : ✅ Indépendant, peut être migré facilement

---

### 9. Provider Routing Module
**Fichier** : `src/provider-routing/provider-routing.module.ts`

**Imports** : Aucun (module vide)

**Exports** : Aucun

**Dépendances** : Aucune

**Utilisé par** : Aucun

**Statut** : ✅ Module utilitaire, reste à la racine

---

## Gateways

### Stripe Gateway
**Fichier** : `src/gateways/stripe.gateway.ts`

**Utilisé par** :
- `collections` module

**Statut** : Reste dans `gateways/`, sera utilisé par le nouveau module `payments`

---

### Pawapay Gateway
**Fichier** : `src/gateways/pawapay.gateway.ts`

**Utilisé par** :
- `collections` module

**Statut** : Reste dans `gateways/`, sera utilisé par le nouveau module `payments`

---

### Zendit Gateway
**Fichier** : `src/gateways/zendit.gateway.ts`

**Utilisé par** :
- `enseignes` module
- `app.module` (provider global)

**Statut** : Reste dans `gateways/`, sera utilisé par le nouveau module `payments`

---

## Ordre de Migration Recommandé

### Phase 1 : Modules Indépendants
1. ✅ **categories** - Aucune dépendance
2. ✅ **partenaires** - Aucune dépendance
3. ✅ **orders** - Module vide
4. ✅ **bons** - Module vide
5. ✅ **users** - Module vide

### Phase 2 : Modules avec Dépendances Simples
6. ⚠️ **enseignes** - Dépend de categories (déjà migré) et countries (reste à la racine)

### Phase 3 : Modules avec Gateways
7. ⚠️ **collections** - Dépend de stripe et pawapay gateways
8. 🆕 **payments** (nouveau) - Centralise l'utilisation des gateways

### Phase 4 : Modules de Référence
9. ✅ **countries** - Reste à la racine
10. ✅ **provider-routing** - Reste à la racine

---

## Regroupements pour la Nouvelle Architecture

### modules/catalog/
- `categories/` ← src/categories
- `collections/` ← src/collections

**Dépendances à gérer** :
- collections utilise stripe et pawapay gateways

---

### modules/identity/
- `users/` ← src/users

**Dépendances à gérer** : Aucune (module vide)

---

### modules/orders/
- `orders/` ← src/orders
- `bons/` ← src/bons

**Dépendances à gérer** : Aucune (modules vides)

---

### modules/partners/
- `enseignes/` ← src/enseignes
- `partenaires/` ← src/partenaires

**Dépendances à gérer** :
- enseignes utilise CategoriesModule (sera dans modules/catalog/)
- enseignes utilise CountriesModule (reste à la racine)
- enseignes utilise ZenditGateway (reste dans gateways/)

---

### modules/payments/ (NOUVEAU)
**Structure** :
```
modules/payments/
├── payments.module.ts
├── payments.controller.ts
├── payments.service.ts
├── services/
│   ├── stripe-payment.service.ts
│   ├── zendit-payment.service.ts
│   └── pawapay-payment.service.ts
└── interfaces/
    └── payment-provider.interface.ts
```

**Dépendances** :
- Utilise les gateways existants dans `gateways/`

---

## Imports à Mettre à Jour

### enseignes.module.ts
**Avant** :
```typescript
import { CategoriesModule } from 'src/categories/categories.module';
import { CountriesModule } from 'src/countries/countries.module';
```

**Après** :
```typescript
import { CategoriesModule } from '../catalog/categories/categories.module';
import { CountriesModule } from '../../countries/countries.module';
```

---

### collections.module.ts
**Avant** :
```typescript
import { PawapayGateway } from 'src/gateways/pawapay.gateway';
import { StripeGateway } from 'src/gateways/stripe.gateway';
```

**Après** :
```typescript
import { PawapayGateway } from '../../gateways/pawapay.gateway';
import { StripeGateway } from '../../gateways/stripe.gateway';
```

---

## Résumé

### Modules Totalement Indépendants
- ✅ categories
- ✅ partenaires
- ✅ orders (vide)
- ✅ bons (vide)
- ✅ users (vide)

### Modules avec Dépendances Internes
- ⚠️ enseignes → categories, countries

### Modules avec Dépendances Externes (Gateways)
- ⚠️ collections → stripe, pawapay
- ⚠️ enseignes → zendit

### Modules de Référence (Restent à la Racine)
- ✅ countries
- ✅ provider-routing

---

## Conclusion

La migration peut se faire **progressivement** en suivant l'ordre recommandé. Les modules vides (users, orders, bons) peuvent être migrés rapidement. Les modules avec dépendances (enseignes, collections) nécessitent une attention particulière lors de la mise à jour des imports.

**Risque principal** : Imports cassés lors du déplacement des modules.

**Solution** : Utiliser l'IDE (VSCode) pour refactorer automatiquement les imports.
