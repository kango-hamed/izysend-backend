# Vérification Manuelle - Module Authentification

Ce guide détaille les étapes pour tester le nouveau système d'authentification JWT.

## 1. Démarrer l'Application

```bash
npm run start:dev
```

## 2. Tester via Swagger

Ouvrez : [http://localhost:3000/docs](http://localhost:3000/docs)

### A. Inscription (Register)
1. Ouvrez `POST /auth/register`.
2. Payload :
   ```json
   {
     "email": "test@example.com",
     "password": "password123",
     "phoneNumber": "+33612345678",
     "roles": "USER"
   }
   ```
3. Exécutez. Vous devez recevoir un objet utilisateur (sans mot de passe).

### B. Connexion (Login)
1. Ouvrez `POST /auth/login`.
2. Payload :
   ```json
   {
     "email": "test@example.com",
     "password": "password123"
   }
   ```
3. Exécutez. Vous devez recevoir un `access_token`.

### C. Profil Protégé
1. Copiez le token reçu (sans les guillemets).
2. Cliquez sur le bouton "Authorize" en haut de Swagger.
3. Collez le token (format : `Bearer <token>` si Swagger ne le fait pas auto, mais généralement Swagger gère le Bearer).
4. Ouvrez `GET /auth/profile`.
5. Exécutez. Vous devez voir vos infos utilisateur.

## 3. Gestion des Erreurs

- Essayez de vous réinscrire avec le même email -> Erreur 409 Conflict.
- Essayez de vous connecter avec un mauvais mot de passe -> Erreur 401 Unauthorized.
