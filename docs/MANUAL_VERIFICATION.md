# Vérification Manuelle - Migration Architecture

Ce guide détaille les étapes pour vérifier manuellement que la migration vers la nouvelle architecture est un succès.

## 1. Démarrer l'Application

Assurez-vous que l'application démarre sans erreur :

```bash
npm run start:dev
```

Vous devriez voir les messages de log confirmant l'initialisation des modules (`CatalogModule`, `IdentityModule`, `OrdersModule`, `PartnersModule`, `PaymentsModule`) et le démarrage du serveur sur le port 3000.

## 2. Accéder à Swagger

Ouvrez votre navigateur à l'adresse : [http://localhost:3000/docs](http://localhost:3000/docs)
Mot de passe (si demandé) : `Sup3rS3cr3t!` (voir `.env`)

## 3. Tester les Endpoints Clés

### A. Module Catalog
1. **POST /categories**
   - Créer une catégorie de test.
   - Vérifier la réponse 201 Created.
2. **GET /categories**
   - Vérifier que la catégorie créée est listée.

### B. Module Payments (Nouveau)
1. **POST /payments/initiate**
   - Payload :
     ```json
     {
       "amount": 1000,
       "currency": "XOF",
       "provider": "STRIPE",
       "metadata": { "orderId": "123" }
     }
     ```
   - Vérifier la réponse (devrait retourner une erreur "Not implemented" pour l'instant, ce qui confirme que le controller est bien branché).

### C. Module Partners
1. **GET /enseignes**
   - Vérifier que la liste des enseignes est retournée (même vide).

## 4. Vérification Base de Données

Connectez-vous à votre base de données PostgreSQL et vérifiez que les tables sont toujours présentes et que la structure n'a pas été corrompue.

```sql
\dt
```

Vous devriez voir les tables :
- `categories`
- `collections`
- `countries`
- `enseignes`
- `orders`
- `partenaires`
- `users`

## 5. Résolution des Problèmes Courants

- **Erreur de port 5432** : Vérifiez que `TYPEORM_PORT` est bien à 5432 dans `.env`.
- **Erreur de mot de passe DB** : Vérifiez `TYPEORM_PASSWORD` dans `.env`.
- **Module introuvable** : Assurez-vous d'avoir bien relancé le serveur après la migration.
