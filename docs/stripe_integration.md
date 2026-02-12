# Intégration Stripe

## Vue d'ensemble
L'intégration Stripe permet de générer des sessions de paiement (Stripe Checkout) pour recharger des fonds ou payer des commandes.

## Prequis
Les variables d'environnement suivantes doivent être définies dans `.env` :
- `STRIPE_KEY`: Clé secrète de l'API Stripe (sk_live_... ou sk_test_...)
- `STRIPE_SUCCESS_URL`: URL de redirection après succès (ex: `https://votre-app.com/success`)
- `STRIPE_CANCEL_URL`: URL de redirection après annulation (ex: `https://votre-app.com/cancel`)

## Utilisation

### Initier un Paiement
Pour initier un paiement, utilisez l'endpoint POST `/payments/initiate` (ou via `PaymentsService.initiatePayment`).

#### Payload (InitiatePaymentDto)
```json
{
  "amount": 1000,
  "currency": "EUR",
  "provider": "STRIPE",
  "metadata": {
    "productName": "Rechargement Compte",
    "quantity": 1
  }
}
```

#### Champs Metadata Spécifiques Stripe
- `productName` (optionnel) : Nom du produit affiché sur la page Stripe (défaut: "Top Up").
- `quantity` (optionnel) : Quantité (défaut: 1).

### Flux de Paiement
1.  **Frontend** : Envoie la requête d'initiation.
2.  **Backend** :
    *   `PaymentsService` délègue à `StripePaymentService`.
    *   `StripeGateway` crée une session Stripe Checkout.
3.  **Réponse** : Le backend retourne l'URL de la session Stripe (`https://checkout.stripe.com/...`).
4.  **Redirection** : Le frontend redirige l'utilisateur vers cette URL.
5.  **Finalisation** : L'utilisateur paie sur Stripe et est redirigé vers `STRIPE_SUCCESS_URL`.

## Tests
Vous pouvez tester l'intégration via Swagger (`/docs`) en utilisant le payload ci-dessus.
