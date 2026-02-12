# Intégration Zendit (Recharges / Top-ups)

## Vue d'ensemble
L'intégration Zendit est utilisée pour effectuer des recharges mobiles (Top-ups) et acheter des produits du catalogue Zendit.
**Note** : Contrairement à Stripe ou Pawapay, Zendit est ici utilisé comme fournisseur de *service* (achat de recharge) plutôt que comme moyen d'encaissement direct d'argent de l'utilisateur.

## Prérequis
Les variables d'environnement suivantes doivent être définies dans `.env` :
- `ZENDIT_CLIENT_SECRET`: Clé API Zendit.

## Utilisation

### Initier une Recharge (Paiement)
Pour effectuer une recharge, utilisez l'endpoint POST `/payments/initiate`.

#### Payload (InitiatePaymentDto)
```json
{
  "amount": 1000,
  "currency": "XOF",
  "provider": "ZENDIT",
  "metadata": {
    "offerId": "topup-offer-123",
    "recipientPhoneNumber": "2250707070707",
    "transactionId": "unique-tx-id-optional"
  }
}
```
*Note: Le champ `amount` est requis par le DTO mais le coût réel dépend de l'offre Zendit (`offerId`).*

#### Champs Metadata Requis
- `offerId` : L'identifiant de l'offre top-up (récupéré via le catalogue Zendit/Enseignes).
- `recipientPhoneNumber` : Le numéro de téléphone du bénéficiaire de la recharge.

#### Champs Metadata Optionnels
- `transactionId`: Un ID unique pour la transaction. S'il n'est pas fourni, le système en génère un automatiquement.

### Flux
1.  **Frontend** : Envoie la requête.
2.  **Backend** :
    *   `PaymentsService` délègue à `ZenditPaymentService`.
    *   `ZenditGateway` appelle l'API Zendit `POST /topups/purchases`.
3.  **Réponse** : Le backend retourne l'ID de la transaction Zendit confirmé.
