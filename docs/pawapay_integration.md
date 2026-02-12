# Intégration Pawapay (Mobile Money)

## Vue d'ensemble
L'intégration Pawapay permet d'initier des paiements Mobile Money (Pay-ins).

## Prérequis
Les variables d'environnement suivantes doivent être définies dans `.env` :
- `PAWAPAY_TOKEN`: Token d'authentification API.
- `PAWAPAY_SANDBOX_URL`: URL de l'API (ex: `https://api.sandbox.pawapay.io/v2` ou production).

## Utilisation

### Initier un Paiement
Pour initier un paiement, utilisez l'endpoint POST `/payments/initiate` (ou via `PaymentsService.initiatePayment`).

#### Payload (InitiatePaymentDto)
```json
{
  "amount": 500,
  "currency": "XOF",
  "provider": "PAWAPAY",
  "metadata": {
    "phoneNumber": "2250707070707",
    "provider": "ORANGE",
    "customerMessage": "Paiement Commande #123",
    "email": "client@example.com"
  }
}
```

#### Champs Metadata Requis
- `phoneNumber` : Numéro de téléphone du payeur (format international sans +).
- `provider` : Code du fournisseur Mobile Money (ex: `ORANGE`, `MTN`, `WAVE`). Note: Le pré-check `predictProvider` est géré en interne par le gateway si nécessaire, mais le champ est requis ici pour le mapping.

#### Champs Metadata Optionnels
- `customerMessage`: Message affiché au client.
- `email`: Email du client.
- `preAuthorisationCode`: Code de pré-autorisation si applicable.

### Flux de Paiement
1.  **Frontend** : Envoie la requête d'initiation.
2.  **Backend** :
    *   `PaymentsService` délègue à `PawapayPaymentService`.
    *   `PawapayGateway` appelle l'API Pawapay `/deposits`.
3.  **Réponse** : Le backend retourne le `depositId` de la transaction.
4.  **Suivi** : Le statut final est généralement notifié par Webhook (non couvert ici) ou peut être vérifié via le statut.
