# Vérification Manuelle - Module Commandes & Paiements

Ce guide détaille les étapes pour tester le flux complet : Authentification -> Création de Commande -> Paiement.

## 1. Prérequis
- L'application doit être lancée (`npm run start:dev`).
- Vous devez avoir un utilisateur créé (voir [MANUAL_VERIFICATION_AUTH.md](./MANUAL_VERIFICATION_AUTH.md)).
- Vous devez avoir une Enseigne en base de données (ID requis).

## 2. Scénario de Test

### A. Authentification (Login)
1. `POST /auth/login` pour obtenir un token.
2. Copiez l'`access_token`.
3. Autorisez Swagger (`Bearer <token>`).

### B. Créer une Commande (Create Order)
1. `POST /orders`
2. Payload :
   ```json
   {
     "amount": 5000,
     "currency": "XOF",
     "enseigneId": "REMPLACER_PAR_UN_UUID_VALIDE_D_ENSEIGNE",
     "metadata": {
       "note": "Test order"
     }
   }
   ```
   *Note : Pour trouver un `enseigneId`, vous pouvez regarder dans la base de données ou utiliser un ID fictif si la contrainte de clé étrangère ne bloque pas (mais elle bloquera surement).*

3. Réponse attendue (201 Created) :
   ```json
   {
     "id": "uuid-order",
     "amount": 5000,
     "status": "PROCESSING",
     "paymentId": "simulated_trans_...",
     ...
   }
   ```
   *Le statut passe à PROCESSING ou PENDING selon la logique implémentée.*

### C. Vérifier l'Historique (List Orders)
1. `GET /orders`
2. Vous devez voir la commande créée dans la liste.

### D. Détail Commande (Get Order)
1. `GET /orders/{id}` avec l'UUID de la commande.
2. Vous devez voir les détails de la commande.

## 3. Points de Vigilance
- Si l'`enseigneId` n'existe pas, une erreur 500 ou 400 (Foreign Key Violation) est attendue.
- Le mock de paiement (`PaymentsService`) simule toujours un succès pour l'instant et retourne un ID de transaction fictif.
