# 📋 Plan de Travail - Intégration APIs Générateurs de Bons & Paiement

**Objectif Principal** : Générer automatiquement des bons après un paiement réussi (Stripe ou Pawapay) et déplacer toute la logique du frontend vers le backend.

**Date de création** : 3 février 2026  
**Durée estimée** : 4-6 semaines (dépend du volume de code existant)

---

## 📊 Vue d'ensemble de l'architecture

```
Frontend (Next.js - IzySend)
    ↓ (Appels API)
Backend (NestJS - send-good)
    ├── Modules métier
    ├── Gateways de paiement (Stripe, Pawapay)
    ├── Gateways générateurs de bons (ifeelsgood, Zendit, Reloadly)
    └── Service d'orchestration (Command/Order Processing)
    ↓
Base de Données (PostgreSQL)
    ├── orders
    ├── payments
    ├── bons
    └── audit logs
```

---

## 🎯 Phase 1 : Mise en Place de l'Infrastructure (Semaine 1)

### 1.1 Créer les modules Gateway pour les générateurs de bons

#### **1.1.1 - Module Reloadly Gateway**
- [ ] Créer `src/gateways/reloadly.gateway.ts`
  - Authentification API Reloadly
  - Méthode `getOperators()` - récupérer les opérateurs (pays, devises)
  - Méthode `getProducts()` - récupérer les produits/recharges disponibles
  - Méthode `sendTopup()` - envoyer une recharge
  - Méthode `getTransactionStatus()` - vérifier le statut d'une transaction

#### **1.1.2 - Module ifeelsgood Gateway**
- [ ] Créer `src/gateways/ifeelsgood.gateway.ts`
  - Authentification API ifeelsgood
  - Méthode `searchGiftCards()` - chercher les cartes cadeaux
  - Méthode `getBalance()` - vérifier le solde du compte
  - Méthode `createVoucher()` - créer un voucher/bon
  - Méthode `getVoucherDetails()` - récupérer les détails d'un bon

#### **1.1.3 - Améliorer Zendit Gateway (existant)**
- [ ] Mettre à jour `src/gateways/zendit.gateway.ts` avec les méthodes manquantes
  - Méthode `getProducts()` - récupérer tous les produits
  - Méthode `validateBeneficiary()` - valider le bénéficiaire
  - Méthode `sendVoucher()` - envoyer un voucher à un bénéficiaire

### 1.2 Améliorer les gateways de paiement existants

#### **1.2.1 - Améliorer Stripe Gateway**
- [ ] Mettre à jour `src/gateways/stripe.gateway.ts`
  - Ajouter `handleWebhook()` - gérer les webhooks de confirmation
  - Ajouter `retrieveSession()` - récupérer les détails d'une session
  - Ajouter `refundPayment()` - traiter les remboursements
  - Ajouter `createPaymentIntentForVoucher()` - intent spécifique pour bons

#### **1.2.2 - Améliorer Pawapay Gateway**
- [ ] Mettre à jour `src/gateways/pawapay.gateway.ts`
  - Ajouter `handlePaymentCallback()` - gérer les callbacks/webhooks
  - Ajouter `getTransactionDetails()` - récupérer les détails d'une transaction
  - Ajouter `validatePhoneNumber()` - valider le numéro de téléphone

### 1.3 Créer les DTOs (Data Transfer Objects)

- [ ] Créer `src/gateways/dto/reloadly.dto.ts`
  - `ReloadlyOperatorDto`
  - `ReloadlyProductDto`
  - `ReloadlyTopupDto`
  - `ReloadlyTransactionStatusDto`

- [ ] Créer `src/gateways/dto/ifeelsgood.dto.ts`
  - `IfeelsgoodVoucherDto`
  - `IfeelsgoodCreateVoucherDto`
  - `IfeelsgoodResponseDto`

- [ ] Mettre à jour `src/gateways/dto/stripe.dto.ts`
  - Ajouter les DTOs pour les webhooks

- [ ] Mettre à jour `src/gateways/dto/pawapay.dto.ts`
  - Ajouter les DTOs pour les callbacks

---

## 🎯 Phase 2 : Créer les Services Métier (Semaine 1-2)

### 2.1 Créer le module Orders (orchestration)

#### **2.1.1 - Entité et Service Orders**
- [ ] Créer/améliorer `src/modules/orders/entities/order.entity.ts`
  - Ajouter relations avec `payments` et `bons`
  - Ajouter statuts (PENDING, PAYMENT_INITIATED, PAYMENT_COMPLETED, BON_GENERATED, DELIVERED, CANCELLED)
  - Ajouter métadonnées (provider utilisé, product_id, etc.)

- [ ] Créer `src/modules/orders/services/order.service.ts`
  - `createOrder()` - créer une commande
  - `updateOrderStatus()` - mettre à jour le statut
  - `getOrderByUserId()` - récupérer les commandes d'un utilisateur
  - `validateOrder()` - valider une commande avant paiement

### 2.2 Créer le module de gestion des Bons

- [ ] Créer `src/modules/vouchers/` (nouveau module)
  - Entité `voucher.entity.ts` (code, bon, provider, statut, etc.)
  - Service `voucher.service.ts`
    - `createVoucher()` - créer un bon
    - `sendVoucherToUser()` - envoyer le bon à l'utilisateur (email/SMS)
    - `updateVoucherStatus()` - mettre à jour le statut
    - `trackVoucherDelivery()` - tracer la livraison

### 2.3 Créer le service d'orchestration (Order Processing)

- [ ] Créer `src/modules/orders/services/order-processing.service.ts`
  - `processOrderPayment()` - orchestrer le paiement
    - Valider la commande
    - Initier le paiement (Stripe ou Pawapay)
    - Attendre la confirmation de paiement
  - `generateVoucherAfterPayment()` - générer le bon après paiement
    - Appeler le provider approprié (ifeelsgood, Zendit, Reloadly)
    - Gérer les erreurs et les retries
    - Stocker le voucher en base de données
  - `sendVoucherDelivery()` - envoyer le bon au bénéficiaire
    - Email avec le bon
    - SMS si disponible
  - `handlePaymentCallback()` - gérer les webhooks de paiement
    - Mettre à jour le statut du paiement
    - Déclencher la génération du bon
    - Gérer les échecs

### 2.4 Créer le service d'envoi d'emails

- [ ] Créer `src/modules/notifications/services/email.service.ts`
  - Intégration NodeMailer ou SendGrid
  - `sendVoucherEmail()` - envoyer un bon par email
  - `sendOrderConfirmation()` - confirmation de commande
  - `sendPaymentReceipt()` - reçu de paiement
  - `sendErrorNotification()` - notification d'erreur

- [ ] Créer `src/modules/notifications/services/sms.service.ts` (optionnel)
  - Intégration Twilio ou similaire
  - `sendVoucherSMS()` - envoyer un bon par SMS

---

## 🎯 Phase 3 : Implémenter les Contrôleurs API (Semaine 2-3)

### 3.1 Contrôleur Orders

- [ ] Créer/améliorer `src/modules/orders/controllers/order.controller.ts`
  - `POST /orders` - créer une commande
  - `GET /orders/:id` - récupérer une commande
  - `GET /orders/user/:userId` - récupérer les commandes d'un utilisateur
  - `POST /orders/:id/initiate-payment` - initier le paiement
  - `POST /orders/:id/cancel` - annuler une commande

### 3.2 Contrôleur Payments

- [ ] Créer `src/modules/payments/controllers/payment.controller.ts`
  - `POST /payments/stripe/webhook` - webhook Stripe
  - `POST /payments/pawapay/callback` - callback Pawapay
  - `GET /payments/:id` - récupérer les détails d'un paiement
  - `POST /payments/:id/refund` - demander un remboursement

### 3.3 Contrôleur Vouchers

- [ ] Créer `src/modules/vouchers/controllers/voucher.controller.ts`
  - `GET /vouchers` - récupérer les vouchers de l'utilisateur
  - `GET /vouchers/:id` - détails d'un voucher
  - `POST /vouchers/:id/resend` - renvoyer un voucher

### 3.4 Contrôleur Providers (catalogue)

- [ ] Créer `src/modules/providers/controllers/provider.controller.ts`
  - `GET /providers/reloadly/operators` - opérateurs Reloadly
  - `GET /providers/reloadly/products/:operatorId` - produits Reloadly
  - `GET /providers/ifeelsgood/vouchers` - vouchers ifeelsgood
  - `GET /providers/zendit/products` - produits Zendit
  - `GET /providers/status` - statut des providers

---

## 🎯 Phase 4 : Intégration et Flux Complets (Semaine 3-4)

### 4.1 Flux de Paiement Stripe

1. **Frontend** → `POST /orders` avec détails de la commande
2. **Backend** → Valide et crée une commande (statut: PENDING)
3. **Frontend** → Récupère l'ID de la commande
4. **Frontend** → Affiche Stripe Checkout ou redirige vers Stripe
5. **Stripe** → Utilisateur paie
6. **Stripe** → Envoie un webhook au backend `/payments/stripe/webhook`
7. **Backend** → Reçoit le webhook, valide la signature
8. **Backend** → Met à jour le paiement (statut: COMPLETED)
9. **Backend** → Appelle `generateVoucherAfterPayment()`
10. **Backend** → Appelle le provider (ifeelsgood/Zendit/Reloadly)
11. **Backend** → Crée le voucher en base de données
12. **Backend** → Envoie un email avec le voucher
13. **Frontend** → Affiche la page de confirmation avec le voucher

### 4.2 Flux de Paiement Pawapay

1. **Frontend** → `POST /orders` avec détails de la commande
2. **Backend** → Valide et crée une commande (statut: PENDING)
3. **Backend** → Appelle `PawapayGateway.processPayin()`
4. **Pawapay** → Envoie une demande de paiement à l'utilisateur (Mobile Money)
5. **Utilisateur** → Confirme le paiement sur son téléphone
6. **Pawapay** → Envoie un callback au backend `/payments/pawapay/callback`
7. **Backend** → Reçoit le callback, valide la signature
8. **Backend** → Met à jour le paiement (statut: COMPLETED)
9. **Backend** → Appelle `generateVoucherAfterPayment()`
10. **Backend** → Appelle le provider (ifeelsgood/Zendit/Reloadly)
11. **Backend** → Crée le voucher en base de données
12. **Backend** → Envoie un email/SMS avec le voucher
13. **Frontend** → Affiche la page de confirmation avec le voucher

### 4.3 Gestion des Bons Prizy (manuel)

- [ ] Créer `src/modules/admin/controllers/prizy.controller.ts`
  - `POST /admin/prizy/vouchers` - créer un voucher Prizy manuellement
  - `GET /admin/prizy/vouchers` - liste des vouchers Prizy
  - `POST /admin/prizy/vouchers/:id/assign` - assigner un voucher à une commande
  - `POST /admin/prizy/vouchers/:id/send` - envoyer un voucher

---

## 🎯 Phase 5 : Tests et Validation (Semaine 4-5)

### 5.1 Tests Unitaires

- [ ] Tester les gateways de paiement
  - Mock des réponses des APIs
  - Tester les erreurs et les edge cases

- [ ] Tester les gateways de bons
  - Tester la validation des données
  - Tester les appels API

- [ ] Tester les services métier
  - Tester la logique d'orchestration
  - Tester la validation des commandes

### 5.2 Tests d'Intégration

- [ ] Tester les workflows complets
  - Flux Stripe complet
  - Flux Pawapay complet
  - Flux de récupération d'erreurs

- [ ] Tester les webhooks
  - Valider les signatures
  - Traiter les retries

### 5.3 Tests Manuels

- [ ] Créer un scénario de test complet
  - Créer une commande
  - Payer avec Stripe
  - Vérifier la génération du bon
  - Vérifier l'email reçu

- [ ] Tester Pawapay en sandbox

---

## 🎯 Phase 6 : Amélioration du Frontend (Semaine 5-6)

### 6.1 Mettre à jour les pages de checkout

- [ ] Page `src/app/checkout/` 
  - Afficher les providers disponibles
  - Appeler `POST /orders` pour créer la commande
  - Rediriger vers Stripe Checkout ou afficher le formulaire Pawapay

### 6.2 Mettre à jour la page de confirmation

- [ ] Page `src/app/confirmation/`
  - Afficher le bon reçu
  - Afficher les détails du voucher (code, validité, instructions)
  - Option de télécharger/partager le bon

### 6.3 Mettre à jour le dashboard utilisateur

- [ ] Page `src/app/dashboard/`
  - Afficher l'historique des commandes
  - Afficher les bons reçus
  - Option de renvoyer un bon par email
  - Afficher le statut des paiements

### 6.4 Améliorer le service API frontend

- [ ] `src/services/api.ts`
  - Ajouter les appels pour les commandes
  - Ajouter les appels pour les vouchers
  - Ajouter la gestion des erreurs

---

## 📦 Livrables

### Backend
- [ ] Gateways pour tous les providers de bons (ifeelsgood, Zendit, Reloadly)
- [ ] Gateways améliorés pour les paiements (Stripe, Pawapay)
- [ ] Modules métier : Orders, Vouchers, Notifications
- [ ] API REST complète et documentée (Swagger)
- [ ] Tests unitaires et d'intégration
- [ ] Webhooks et callbacks fonctionnels
- [ ] Gestion des erreurs et des retries

### Frontend
- [ ] Pages de checkout complètes
- [ ] Intégration Stripe Checkout
- [ ] Formulaire Pawapay
- [ ] Page de confirmation améliorée
- [ ] Dashboard utilisateur fonctionnel

### Documentation
- [ ] Guide d'intégration API pour le frontend
- [ ] Documentation des gateways
- [ ] Guide de déploiement
- [ ] Guide de test

---

## 🔧 Dépendances à Ajouter

### Backend (`package.json`)
```json
{
  "@nestjs/mailer": "^1.11.1",
  "@nestjs/bull": "^10.0.1",
  "bull": "^4.11.4",
  "nodemailer": "^6.9.7",
  "axios": "^1.13.2",
  "class-validator": "^0.14.3",
  "class-transformer": "^0.5.1"
}
```

### Configuration d'Environnement

Ajouter au `.env` :
```env
# Stripe
STRIPE_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Pawapay
PAWAPAY_TOKEN=...
PAWAPAY_WEBHOOK_SECRET=...

# Reloadly
RELOADLY_API_KEY=...
RELOADLY_API_SECRET=...

# ifeelsgood
IFEELSGOOD_API_KEY=...
IFEELSGOOD_API_SECRET=...

# Zendit (existant)
ZENDIT_API_KEY=...

# Email
SMTP_HOST=...
SMTP_PORT=...
SMTP_USER=...
SMTP_PASS=...
SMTP_FROM=...
```

---

## 📅 Chronologie Estimée

| Phase | Tâche | Durée | Dépendances |
|-------|-------|-------|-------------|
| 1 | Infrastructure (Gateways) | 5-7 jours | Aucune |
| 2 | Services Métier | 5-7 jours | Phase 1 |
| 3 | Contrôleurs API | 3-5 jours | Phase 2 |
| 4 | Intégration Complète | 5-7 jours | Phase 3 |
| 5 | Tests | 5-7 jours | Phase 4 |
| 6 | Frontend | 5-7 jours | Phase 5 |
| **Total** | | **4-6 semaines** | |

---

## ⚠️ Points d'Attention

1. **Gestion des Secrets** : Utiliser un service de gestion des secrets (AWS Secrets Manager, Azure Key Vault, etc.)
2. **Sécurité des Webhooks** : Valider les signatures de tous les webhooks
3. **Retry Logic** : Implémenter une logique de retry avec exponential backoff
4. **Idempotence** : S'assurer que les opérations sont idempotentes (en cas de webhook reçu plusieurs fois)
5. **Logging et Monitoring** : Logger tous les appels aux providers et les erreurs
6. **Rate Limiting** : Implémenter un rate limiting pour les APIs
7. **Transactions de Base de Données** : Utiliser les transactions pour assurer la cohérence des données
8. **Documentation API** : Maintenir la documentation Swagger à jour

---

## 🚀 Commandes Utiles

### Démarrer le développement
```bash
cd send-good
npm install
npm run start:dev
```

### Tester
```bash
npm run test
npm run test:cov
npm run test:e2e
```

### Linter
```bash
npm run lint
```

### Générer les types TypeORM
```bash
npm run typeorm -- migration:generate src/migrations/YourMigrationName
npm run typeorm -- migration:run
```

---

## 📞 Contacts et Ressources

- **Stripe Docs** : https://stripe.com/docs
- **Pawapay Docs** : https://www.pawapay.io/documentation
- **Reloadly Docs** : https://www.reloadly.com/docs
- **ifeelsgood Docs** : https://www.ifeelsgood.com/api
- **Zendit Docs** : https://zendit.io/developers

---

**Créé par** : GitHub Copilot  
**Dernière mise à jour** : 3 février 2026
