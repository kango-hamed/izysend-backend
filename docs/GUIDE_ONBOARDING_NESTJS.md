# 📚 Guide d'Onboarding - Architecture Backend NestJS SendGood

Bienvenue dans le projet backend SendGood ! Ce guide est conçu pour aider les développeurs junior à comprendre l'architecture générale du projet et les bonnes pratiques de développement.

---

## 1️⃣ Vue Globale du Projet

### 🎯 Objectif du Projet

**SendGood** est une plateforme de gestion de commandes et de paiements pour les partenaires commerciaux (enseignes). Le backend permet de :

- Gérer un catalogue de produits (collections, catégories)
- Créer et suivre les commandes
- Gérer les paiements via plusieurs passerelles (Stripe, Zendit, PawaPay)
- Gérer les utilisateurs et l'authentification
- Gérer les pays et devises
- Implémenter un système de fidélité

### 🔄 Rôle du Backend dans l'Application

Le backend est une **API REST** qui :
- Reçoit des requêtes HTTP (GET, POST, PUT, PATCH, DELETE) depuis le frontend ou des clients externes
- Traite la logique métier (validation, calculs, règles applicatives)
- Accède à la base de données pour persister les données
- Retourne des réponses JSON structurées au client

**Le backend ne gère PAS l'affichage** - c'est le rôle du frontend (web, mobile).

### 🛠️ Technologies Utilisées

| Technologie | Rôle | Version |
|---|---|---|
| **NestJS** | Framework backend principal | ^11.0.1 |
| **TypeScript** | Langage de programmation | ^5.7.3 |
| **PostgreSQL** | Base de données relationnelle | (via Docker/local) |
| **TypeORM** | ORM pour l'accès BD | ^0.3.27 |
| **Swagger** | Documentation API interactive | ^11.2.3 |
| **Class-Validator** | Validation des données entrantes | ^0.14.3 |
| **Stripe / Zendit** | Passerelles de paiement | Multiples |
| **Express** | Serveur HTTP (intégré à NestJS) | Automatique |

---

## 2️⃣ Architecture Générale

### 📂 Structure des Dossiers

```
src/
├── main.ts                          # Point d'entrée de l'application
├── app.module.ts                    # Module racine
├── app.controller.ts                # Controller global
├── app.service.ts                   # Service global
│
├── countries/                       # Module 1 : Gestion des pays
│   ├── countries.controller.ts      # Route HTTP
│   ├── countries.service.ts         # Logique métier
│   ├── countries.module.ts          # Configuration du module
│   ├── dto/
│   │   └── create-country.dto.ts    # Validation entrante
│   ├── entities/
│   │   └── countries.entity.ts      # Schéma BD
│   └── enums/
│       └── country.enum.ts          # Énumérations
│
├── categories/                      # Module 2 : Gestion des catégories
├── collections/                     # Module 3 : Gestion des collections
├── orders/                          # Module 4 : Gestion des commandes
├── users/                           # Module 5 : Gestion des utilisateurs
├── enseignes/                       # Module 6 : Gestion des partenaires
├── partenaires/                     # Module 7 : Données partenaires
│
├── modules/                         # Modules métier avancés
│   ├── catalog/                     # Gestion du catalogue
│   ├── identity/                    # Authentification / Autorisation
│   ├── loyalty/                     # Programme de fidélité
│   ├── orders/                      # Processus de commande complexe
│   ├── payments/                    # Gestion des paiements
│   └── partners/                    # Gestion partenaires
│
├── gateways/                        # Intégrations externes
│   ├── stripe.gateway.ts            # Intégration Stripe
│   ├── zendit.gateway.ts            # Intégration Zendit
│   ├── pawapay.gateway.ts           # Intégration PawaPay
│   └── dto/                         # DTOs pour les passerelles
│
├── infrastructure/                  # Infrastructure globale
│   ├── database/                    # Configurations BD
│   ├── queue/                       # File d'attente (async)
│   └── storage/                     # Stockage (fichiers)
│
└── common/                          # Code partagé
    ├── decorators/                  # Décorateurs personnalisés
    │   └── idempotent.decorator.ts  # Idempotence
    └── filters/                     # Gestion d'erreurs
        └── http-exception.filter.ts # Filtre d'exceptions
```

### 🏗️ Pourquoi Cette Architecture ?

1. **Modularité** : Chaque feature est isolée dans son propre module
2. **Scalabilité** : Facile d'ajouter de nouveaux modules sans affecter les autres
3. **Maintenabilité** : Code organisé et prévisible
4. **Testabilité** : Chaque couche peut être testée indépendamment
5. **Réutilisabilité** : Les modules peuvent partager des services

### ✅ Bonnes Pratiques NestJS Appliquées

| Pratique | Implémentation | Bénéfice |
|---|---|---|
| **Injection de dépendances** | Constructor injection avec @Injectable() | Code testable et découplé |
| **Décorateurs** | @Controller, @Service, @Module | Métadonnées claires |
| **DTOs** | Validation avec class-validator | Sécurité des entrées |
| **Entities TypeORM** | @Entity, @Column, relations | Synchronisation BD auto |
| **Filtres d'exceptions** | AllExceptionsFilter | Gestion cohérente des erreurs |
| **Décorateurs personnalisés** | @Idempotent() | Fonctionnalités réutilisables |
| **Swagger/OpenAPI** | @ApiTags, @ApiProperty | Doc auto et testable |

---

## 3️⃣ Cycle d'une Requête HTTP

### 📋 Étapes Détaillées

Voyons comment une requête HTTP traverse l'application en prenant l'exemple : **Créer un nouveau pays**.

```
CLIENT (Frontend)
    ↓
    └─→ POST /countries
         │ Contenu: { "name": "Sénégal", "code": "SN", "currency": "XOF", "status": "ACTIVE" }
    ↓
ROUTING LAYER (Express)
    ├─ Identifie la route → Controller
    └─ Prépare les paramètres
    ↓
CONTROLLER (countries.controller.ts)
    ├─ Reçoit la requête dans create()
    ├─ Extrait le Body avec @Body()
    └─ Appelle countriesService.create(payload)
    ↓
DTO VALIDATION (create-country.dto.ts)
    ├─ Valide les types (IsString, IsEnum, etc.)
    ├─ Si validation KO → Erreur 400 Bad Request
    └─ Si validation OK → Objet CreateCountryDto
    ↓
SERVICE (countries.service.ts)
    ├─ Reçoit le DTO validé
    ├─ Applique la logique métier
    │  └─ Vérifications, transformations, etc.
    ├─ Utilise le Repository TypeORM
    └─ Retourne le résultat
    ↓
REPOSITORY & ORM (TypeORM)
    ├─ Construit la requête SQL
    ├─ Exécute INSERT INTO countries...
    ├─ Exécute les hooks (BeforeInsert, AfterInsert)
    └─ Retourne l'entité sauvegardée
    ↓
DATABASE (PostgreSQL)
    ├─ INSERT dans la table 'countries'
    ├─ Génère l'UUID
    ├─ Exécute les contraintes
    └─ Confirme la création
    ↓
SERVICE → Reçoit la réponse de la BD
    └─ Retourne l'entité créée (Country)
    ↓
CONTROLLER
    └─ Retourne la réponse HTTP
    ↓
HTTP RESPONSE
    ├─ Code: 201 Created
    ├─ Headers: Content-Type: application/json
    └─ Body: { "id": "uuid...", "name": "Sénégal", ... }
    ↓
CLIENT (Frontend)
    └─ Affiche le nouveau pays
```

### 🎯 Détail de chaque composant

#### **1️⃣ Controller (Point d'entrée)**

```typescript
// Responsabilité : Recevoir et router les requêtes HTTP

@Post()  // Décorateur : définit la route HTTP
create(@Body() payload: CreateCountryDto) {  // @Body() = lecture du corps JSON
  return this.countriesService.create(payload);  // Appelle le service
}

// Responsabilités du Controller :
// ✅ Décorer les routes (@Get, @Post, @Patch, etc.)
// ✅ Extraire les données : @Body(), @Param(), @Query()
// ✅ Appeler le service approprié
// ✅ Retourner la réponse

// ❌ NE PAS faire dans le controller :
// ❌ Requêtes directes à la BD
// ❌ Logique métier complexe
// ❌ Validations manuelles
// ❌ Gestion d'erreurs bas niveau
```

#### **2️⃣ DTO & Validation**

```typescript
// Responsabilité : Valider et typer les données entrantes

export class CreateCountryDto {
  @IsString()              // Validateur : doit être une string
  @IsNotEmpty()            // Validateur : ne peut pas être vide
  @ApiProperty()           // Pour Swagger : documente le champ
  name: string;

  @IsEnum(CountryCurrencyEnum)  // Validateur : doit être un des enums
  @ApiProperty()
  currency: CountryCurrencyEnum;
}

// Flux :
// 1. Avant le Controller → Validation automatique
// 2. Si validation échoue → Erreur 400 Bad Request
// 3. Si validation OK → DTO typé reçu par le Controller
// 4. Le Service reçoit des données garanties valides

// Validateurs courants :
// @IsString() - doit être une string
// @IsEmail() - doit être un email valide
// @IsNumber() - doit être un nombre
// @IsEnum(EnumClass) - doit être une valeur de l'enum
// @IsUUID() - doit être un UUID valide
// @IsNotEmpty() - ne peut pas être vide
// @MinLength(5) - longueur minimum
// @MaxLength(50) - longueur maximum
```

#### **3️⃣ Service (Logique métier)**

```typescript
// Responsabilité : Implémentation de la logique métier

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly repository: Repository<Country>,
  ) {}

  async create(payload: CreateCountryDto): Promise<Country> {
    // Logique métier :
    // ✅ Vérifications business rules
    // ✅ Transformations de données
    // ✅ Appels aux autres services
    // ✅ Interaction avec le repository

    return await this.repository.save(payload);  // Persist en BD
  }

  async findById(id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: { id },
    });

    if (!country) {
      throw new NotFoundException('Pays non trouvé');  // Erreur bien typée
    }

    return country;
  }
}

// Responsabilités du Service :
// ✅ Logique métier
// ✅ Accès aux données via le repository
// ✅ Orchestration entre plusieurs ressources
// ✅ Gestion des erreurs applicatives

// ❌ NE PAS faire dans le service :
// ❌ Retourner des réponses HTTP
// ❌ Accéder directement aux objets Express (req, res)
```

#### **4️⃣ Repository & Accès Base de Données**

```typescript
// TypeORM gère la couche repository automatiquement

// Dans le Service :
@InjectRepository(Country)
private readonly repository: Repository<Country>

// Méthodes principales du Repository :
repository.find()                    // Récupère tous les enregistrements
repository.findOne({ where: {...} }) // Récupère un enregistrement
repository.save(entity)              // Crée ou met à jour
repository.update(id, data)          // Met à jour
repository.delete(id)                // Supprime

// Exemple :
const countries = await this.repository.find({
  where: { status: CountryStatusEnum.ACTIVE },
  relations: ['enseignes'],           // Charge les relations
  order: { name: 'ASC' },             // Tri
  take: 10,                            // Limite
  skip: 0,                             // Pagination
});
```

#### **5️⃣ Entity (Schéma de la Base de Données)**

```typescript
// Responsabilité : Définir la structure des données

@Entity({ name: 'countries' })  // Nom de la table
export class Country {
  @PrimaryGeneratedColumn('uuid')  // Clé primaire, UUID auto-généré
  id: string;

  @Column()                         // Colonne simple
  name: string;

  @Column({ nullable: true })       // Colonne optionnelle
  isoCode: string;

  @Column({
    type: 'enum',
    enum: CountryCurrencyEnum,
  })
  currency: CountryCurrencyEnum;

  @OneToMany(() => Enseigne, (enseigne) => enseigne.country)
  enseignes: Enseigne[];  // Relation : un pays a plusieurs enseignes

  @CreateDateColumn()               // Timestamp de création (auto)
  createdAt: Date;

  @UpdateDateColumn()               // Timestamp de modification (auto)
  updatedAt: Date;
}

// Relations TypeORM :
// @OneToMany()  - Un pays a PLUSIEURS enseignes
// @ManyToOne()  - Une enseigne appartient à UN pays
// @ManyToMany() - Relation N-N
```

---

## 4️⃣ Où Écrire Quoi ?

### 📍 Guide de Placement du Code

| Quoi | Où | Pourquoi |
|---|---|---|
| **Routes HTTP** | `Controller` | Point d'entrée naturel |
| **Validation des entrées** | `DTO` + `class-validator` | Automatique et cohérent |
| **Logique métier** | `Service` | Réutilisable, testable |
| **Requêtes BD** | `Repository TypeORM` | Abstraction de la BD |
| **Schéma BD** | `Entity` | Source unique de vérité |
| **Règles d'énumération** | `enum/` dossier | Centralisé et maintenable |
| **Intégrations externes** | `gateways/` | Isolé et facile à remplacer |
| **Logique partagée** | `common/` dossier | Réutilisable globalement |
| **Configuration** | `.env` + `ConfigModule` | Pas de hardcoding |

### 🎯 Responsabilités par Couche

#### **Controller - REÇOIT les requêtes**

```typescript
@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()  // Route GET /countries
  findAll() {
    // ✅ Responsabilités :
    // - Recevoir la requête
    // - Extraire les paramètres
    // - Appeler le service
    return this.countriesService.getAllCountries();
  }

  @Post()
  create(@Body() payload: CreateCountryDto) {
    // Le DTO est validé automatiquement AVANT d'arriver ici
    return this.countriesService.create(payload);
  }

  // ❌ À NE PAS FAIRE :
  // async create(@Body() payload: any) {  // Ne pas utiliser "any"
  //   const country = new Country();
  //   country.name = payload.name;
  //   await country.save();  // NE PAS requêter la BD directement
  // }
}
```

#### **DTO - VALIDE les entrées**

```typescript
import { IsString, IsNotEmpty, IsEnum, ValidateIf } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCountryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Sénégal',
    description: 'Nom du pays'
  })
  name: string;

  @IsEnum(CountryCurrencyEnum)
  @ApiProperty({ enum: CountryCurrencyEnum })
  currency: CountryCurrencyEnum;

  @IsEnum(CountryStatusEnum)
  @ApiProperty({ enum: CountryStatusEnum })
  status: CountryStatusEnum;

  // Validation conditionnelle
  @ValidateIf((o) => o.isoCode !== undefined)
  @IsString()
  @ApiProperty({ required: false })
  isoCode?: string;
}

// ✅ Bénéfices :
// - Validation automatique avant le controller
// - Types TypeScript appliqués
// - Documentation Swagger auto
// - Gestion centralisée des règles
```

#### **Service - LOGIQUE MÉTIER**

```typescript
@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly repository: Repository<Country>,
  ) {}

  // ✅ Responsabilités du service :

  // 1. Créer avec logique métier
  async create(payload: CreateCountryDto): Promise<Country> {
    // Vérifications métier
    const exists = await this.repository.findOne({
      where: { code: payload.code },
    });

    if (exists) {
      throw new ConflictException('Ce code pays existe déjà');
    }

    // Sauvegarde
    return await this.repository.save(payload);
  }

  // 2. Récupérer les données
  async findById(id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: { id },
      relations: ['enseignes'],  // Charge les relations
    });

    if (!country) {
      throw new NotFoundException('Pays non trouvé');
    }

    return country;
  }

  // 3. Logique métier complexe
  async enableCountry(country_id: string): Promise<Country> {
    const country = await this.findById(country_id);  // Réutilise la méthode

    await this.repository.update(country.id, {
      status: CountryStatusEnum.ACTIVE,
    });

    return await this.findById(country.id);  // Retourne la version mise à jour
  }

  // ❌ À NE PAS FAIRE :
  // async badExample() {
  //   const country = await this.repository.find();
  //   country.forEach(c => console.log(c));  // Logs en service
  //   return new Response(country);  // Ne retourne pas Response HTTP
  // }
}
```

### 🔐 Authentification et Autorisation

```typescript
// 1. L'authentification génère un JWT/Token
// 2. L'autorisation vérife si l'user peut faire une action

@Controller('users')
export class UsersController {
  // Exemple simple (à implémenter proprement dans identity module)

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    // Vérifie les credentials (user + password)
    // Retourne un JWT token
    const token = await this.usersService.login(loginDto);
    return { access_token: token };
  }

  @Get('profile')
  @UseGuards(AuthGuard)  // Décorateur : exige un token valide
  async getProfile(@Req() request) {
    // request.user contient les infos du user connecté
    return request.user;
  }

  @Delete(':id')
  @UseGuards(AuthGuard, AdminGuard)  // Exige token valide ET role admin
  async deleteUser(@Param('id') id: string) {
    return await this.usersService.delete(id);
  }
}

// À implémenter dans le module 'identity'
```

### 🚫 Ce qu'il NE FAUT PAS faire dans un Controller

```typescript
// ❌ MAUVAIS
@Controller('countries')
export class BadCountriesController {
  // ❌ Requêtes BD directes
  @Get()
  async getAll() {
    return await Country.find();  // Pas de repository !
  }

  // ❌ Logique métier dans le controller
  @Post()
  async create(@Body() body: any) {
    if (!body.name || body.name.length < 3) {  // Validation manuelle
      throw new Error('Invalid name');
    }
    const country = new Country();
    country.name = body.name.toUpperCase();  // Transformation
    country.code = body.name.substring(0, 2);
    await country.save();
    return { message: 'OK', country };  // Format custom
  }

  // ❌ Logique métier complexe
  @Patch(':id/enable')
  async enable(@Param('id') id: string) {
    const country = await Country.findOne(id);
    if (!country) throw new Error('Not found');
    country.status = 'ACTIVE';
    country.enabledAt = new Date();
    country.enabledBy = 'system';
    await country.save();
    return country;
  }

  // ❌ Appels externes non gérés
  @Post('send-email/:id')
  async sendNotification(@Param('id') countryId: string) {
    const email = 'admin@example.com';
    await fetch('https://email-service.com/send', {  // Pas d'abstraction !
      method: 'POST',
      body: JSON.stringify({ to: email, countryId }),
    });
  }
}

// ✅ BON - Structure correcte
@Controller('countries')
export class GoodCountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  async getAll() {
    return await this.countriesService.getAllCountries();  // Service !
  }

  @Post()
  async create(@Body() payload: CreateCountryDto) {  // DTO !
    return await this.countriesService.create(payload);  // Service !
  }

  @Patch(':id/enable')
  async enable(@Param('id') id: string) {
    return await this.countriesService.enableCountry(id);  // Service !
  }
}
```

---

## 5️⃣ Exemple Concret : Création d'un Pays

Analysons un exemple complet avec tous les fichiers impliqués.

### 📚 Fichier 1 : DTO (Validation)

**Fichier** : `src/countries/dto/create-country.dto.ts`

```typescript
import { IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { CountryCurrencyEnum, CountryStatusEnum } from '../enums/country.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCountryDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'Sénégal',
    description: 'Nom du pays'
  })
  name: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    example: 'SN',
    description: 'Code ISO'
  })
  code: string;

  @IsEnum(CountryCurrencyEnum)
  @ApiProperty({
    enum: CountryCurrencyEnum,
    example: CountryCurrencyEnum.XOF
  })
  currency: CountryCurrencyEnum;

  @IsEnum(CountryStatusEnum)
  @IsNotEmpty()
  @ApiProperty({
    enum: CountryStatusEnum,
    example: CountryStatusEnum.ACTIVE
  })
  status: CountryStatusEnum;
}
```

**À savoir** :
- Les validateurs sont appliqués **avant** que le DTO n'atteigne le controller
- Si validation échoue → Erreur `400 Bad Request` automatique
- Les décorateurs `@ApiProperty()` génèrent la doc Swagger

### 📚 Fichier 2 : Entity (Schéma BD)

**Fichier** : `src/countries/entities/countries.entity.ts`

```typescript
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { CountryCurrencyEnum, CountryStatusEnum } from '../enums/country.enum';
import { Enseigne } from 'src/enseignes/entities/enseignes.entity';

@Entity({
  name: 'countries',  // Nom de la table SQL
})
export class Country {
  @PrimaryGeneratedColumn('uuid')  // Clé primaire, UUID auto-généré
  id: string;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column({
    type: 'enum',
    enum: CountryCurrencyEnum,
  })
  currency: CountryCurrencyEnum;

  @Column({
    type: 'enum',
    enum: CountryStatusEnum,
  })
  status: CountryStatusEnum;

  @OneToMany(() => Enseigne, (enseigne) => enseigne.country)
  enseignes: Enseigne[];  // Relation : un pays a plusieurs enseignes

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
```

**À savoir** :
- L'Entity est la représentation TypeScript de la table SQL
- TypeORM crée/met à jour la table automatiquement (si `synchronize: true`)
- Les relations sont définies ici

### 📚 Fichier 3 : Service (Logique Métier)

**Fichier** : `src/countries/countries.service.ts`

```typescript
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/countries.entity';
import { Repository } from 'typeorm';
import { CreateCountryDto } from './dto/create-country.dto';
import { CountryStatusEnum } from './enums/country.enum';

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly repository: Repository<Country>,
  ) {}

  // Créer un nouveau pays
  async create(payload: CreateCountryDto): Promise<Country> {
    // 1. Vérification métier : le code doit être unique
    const existingCountry = await this.repository.findOne({
      where: { code: payload.code },
    });

    if (existingCountry) {
      throw new ConflictException(
        `Un pays avec le code ${payload.code} existe déjà`
      );
    }

    // 2. Sauvegarde en base de données
    return await this.repository.save(payload);
    // TypeORM génère automatiquement : id (UUID), createdAt, updatedAt
  }

  // Récupérer tous les pays
  async getAllCountries(): Promise<Country[]> {
    return await this.repository.find();
  }

  // Récupérer par ID avec gestion d'erreur
  async findById(id: string): Promise<Country> {
    const country = await this.repository.findOne({
      where: { id },
      relations: ['enseignes'],  // Charge aussi les enseignes associées
    });

    if (!country) {
      throw new NotFoundException(`Pays avec l'ID ${id} non trouvé`);
    }

    return country;
  }

  // Récupérer les pays actifs
  async getAllActiveCountries(): Promise<Country[]> {
    return await this.repository.find({
      where: {
        status: CountryStatusEnum.ACTIVE,
      },
    });
  }

  // Activer un pays
  async enableCountry(country_id: string): Promise<Country> {
    // 1. Vérifier que le pays existe
    const country = await this.findById(country_id);

    // 2. Mettre à jour le statut
    await this.repository.update(country.id, {
      status: CountryStatusEnum.ACTIVE,
    });

    // 3. Retourner la version mise à jour
    return await this.findById(country.id);
  }
}
```

**À savoir** :
- Le service reçoit un **DTO déjà validé**
- Il applique la logique métier (vérifications, règles)
- Il utilise le repository pour accéder à la BD
- Il jette les **bonnes exceptions** (NotFound, Conflict, etc.)

### 📚 Fichier 4 : Controller (Routes HTTP)

**Fichier** : `src/countries/countries.controller.ts`

```typescript
import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { CountriesService } from './countries.service';
import { ApiTags } from '@nestjs/swagger';
import { CreateCountryDto } from './dto/create-country.dto';

@ApiTags('Countries')  // Tag pour Swagger
@Controller('countries')  // Route de base : /countries
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  // GET /countries
  @Get()
  async findAll() {
    return await this.countriesService.getAllCountries();
  }

  // GET /countries/active
  @Get('active')
  async findAllActive() {
    return await this.countriesService.getAllActiveCountries();
  }

  // GET /countries/:country_id
  @Get(':country_id')
  async findById(@Param('country_id') country_id: string) {
    return await this.countriesService.findById(country_id);
  }

  // POST /countries
  // Body reçu : { "name": "Sénégal", "code": "SN", "currency": "XOF", "status": "ACTIVE" }
  @Post()
  async create(@Body() payload: CreateCountryDto) {
    // Le DTO est validé automatiquement
    // Si validation échoue → Erreur 400
    // Si validation OK → On reçoit un objet CreateCountryDto
    return await this.countriesService.create(payload);
  }

  // PATCH /countries/enable/:country_id
  @Patch('enable/:country_id')
  async enableCountry(@Param('country_id') country_id: string) {
    return await this.countriesService.enableCountry(country_id);
  }

  // PATCH /countries/disable/:country_id
  @Patch('disable/:country_id')
  async disabledCountry(@Param('country_id') country_id: string) {
    return await this.countriesService.disabledCountry(country_id);
  }
}
```

**À savoir** :
- Les décorateurs (`@Get`, `@Post`, `@Patch`) définissent la route HTTP
- `@Body()` extrait le JSON du corps
- `@Param()` extrait les paramètres d'URL
- Le contrôleur est très **simple** - il route juste vers le service

### 📚 Fichier 5 : Module (Configuration)

**Fichier** : `src/countries/countries.module.ts`

```typescript
import { Module } from '@nestjs/common';
import { CountriesController } from './countries.controller';
import { CountriesService } from './countries.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Country } from './entities/countries.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Country])],  // Enregistre l'Entity
  controllers: [CountriesController],              // Enregistre le Controller
  providers: [CountriesService],                   // Enregistre le Service
  exports: [CountriesService],                     // Exporte le Service pour d'autres modules
})
export class CountriesModule {}
```

**À savoir** :
- Le module **enregistre** tous les composants (Entity, Controller, Service)
- Les exports permettent à d'autres modules d'utiliser ce service
- Un module est isolé et indépendant

### 📚 Fichier 6 : Enum (Énumérations)

**Fichier** : `src/countries/enums/country.enum.ts`

```typescript
export enum CountryStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export enum CountryCurrencyEnum {
  USD = 'USD',
  EUR = 'EUR',
  XOF = 'XOF',  // Franc CFA
  CAD = 'CAD',
  MAD = 'MAD',
}
```

**À savoir** :
- Les énums sont centralisés et réutilisables
- Ils garantissent qu'on utilise les bonnes valeurs

### 🔄 Flux Complet d'une Création

```
1️⃣ CLIENT envoie :
   POST /countries
   Body: { "name": "Sénégal", "code": "SN", "currency": "XOF", "status": "ACTIVE" }

2️⃣ ROUTING EXPRESS
   Identifie que c'est le countries.controller.ts

3️⃣ DTO VALIDATION (automatique)
   CreateCountryDto valide :
   ✅ name : string, non-empty
   ✅ code : string, non-empty
   ✅ currency : doit être dans CountryCurrencyEnum
   ✅ status : doit être dans CountryStatusEnum
   
   Si une validation échoue → 400 Bad Request

4️⃣ CONTROLLER
   countries.controller.ts::create() est appelé
   @Body() payload : CreateCountryDto
   Appelle : countriesService.create(payload)

5️⃣ SERVICE
   countries.service.ts::create() est appelé
   
   a) Vérification métier :
      SELECT * FROM countries WHERE code = 'SN'
      Si existe → throw ConflictException
   
   b) Sauvegarde :
      INSERT INTO countries (name, code, currency, status, createdAt, updatedAt)
      VALUES ('Sénégal', 'SN', 'XOF', 'ACTIVE', NOW(), NOW())
   
   c) TypeORM génère automatiquement :
      - id: UUID
      - createdAt: timestamp
      - updatedAt: timestamp

6️⃣ BASE DE DONNÉES
   PostgreSQL exécute la requête
   Retourne la ligne insérée

7️⃣ SERVICE retourne
   Country {
     id: "550e8400-e29b-41d4-a716-446655440000",
     name: "Sénégal",
     code: "SN",
     currency: "XOF",
     status: "ACTIVE",
     createdAt: 2025-02-03T10:00:00.000Z,
     updatedAt: 2025-02-03T10:00:00.000Z,
     enseignes: []
   }

8️⃣ CONTROLLER retourne au CLIENT
   HTTP 201 Created
   Body: {
     "id": "550e8400-e29b-41d4-a716-446655440000",
     "name": "Sénégal",
     ...
   }

9️⃣ CLIENT reçoit et affiche le nouveau pays
```

---

## 6️⃣ Bonnes Pratiques pour un Dev Junior

### 📋 Checklist de Programmation

Avant d'écrire du code, pose-toi ces questions :

```
□ Le code est-il dans le bon fichier ?
  - Logique métier → Service
  - Routes HTTP → Controller
  - Validation → DTO
  - Accès BD → Repository (auto avec TypeORM)
  - Schéma BD → Entity

□ Est-ce que j'ai une DTO avec validation ?
  - Classes avec décorateurs @IsString, @IsEnum, etc.
  - Jamais utiliser "any"

□ Est-ce que le Service est indépendant ?
  - Ne pas utiliser Express (req, res)
  - Retourner des objets métier, pas des Response HTTP

□ Est-ce que j'ai géré les erreurs ?
  - NotFoundException : ressource pas trouvée
  - ConflictException : violation de contrainte
  - BadRequestException : paramètre invalide
  - UnauthorizedException : pas d'accès

□ Est-ce que c'est testé ?
  - Tests unitaires du Service
  - Tests d'intégration du Module
  - Tests E2E du Controller (optionnel pour junior)

□ Est-ce que c'est documenté ?
  - @ApiProperty dans les DTOs
  - Commentaires pour la logique complexe
  - Swagger accessible sur /docs
```

### 🏗️ Organisation du Code

#### Nommage des Fichiers

```
✅ BON
src/countries/                          # Pluriel
  countries.controller.ts               # countries + .controller
  countries.service.ts                  # countries + .service
  countries.module.ts                   # countries + .module
  dto/
    create-country.dto.ts               # Singulier + action
  entities/
    countries.entity.ts                 # countries + .entity
  enums/
    country.enum.ts                     # Singulier + .enum

❌ MAUVAIS
src/Country/                             # Singulier
  CountriesController.ts                # Pas de suffixe
  services/countryService.ts            # Service dans sous-dossier
  validations/countryValidator.ts       # Validateur séparé
```

#### Nommage des Classes et Méthodes

```typescript
// ✅ BON

// Classes : PascalCase
export class CountriesService { }
export class CountriesController { }
export class CreateCountryDto { }

// Méthodes : camelCase, verbe présent
async create(payload: CreateCountryDto): Promise<Country>
async findById(id: string): Promise<Country>
async getAllCountries(): Promise<Country[]>
async enableCountry(id: string): Promise<Country>
async deleteCountry(id: string): Promise<void>

// Propriétés : camelCase
export class Country {
  id: string;
  name: string;
  createdAt: Date;
}

// Enums : UPPER_CASE
enum CountryStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

// ❌ MAUVAIS
export class countryservice { }           // Pas PascalCase
export class GetCountriesForSpecificId {} // Nom trop long
async get_countries() { }                 // snake_case en TypeScript
export class c { }                        # Abbréviation
```

### 🚨 Gestion des Erreurs

```typescript
// Toujours utiliser les exceptions NestJS

import { Injectable, NotFoundException, BadRequestException, ConflictException, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class ExampleService {
  async example() {
    // ✅ BON - Exception avec message clair
    throw new NotFoundException('Pays non trouvé');
    throw new BadRequestException('Le code doit être unique');
    throw new ConflictException('Ce code existe déjà');
    throw new UnauthorizedException('Vous n\'avez pas d\'accès');

    // ❌ MAUVAIS - Exception générique
    throw new Error('Not found');  // Ne pas faire
    throw new Exception();          // Ne pas faire
    return null;                    // Ne pas faire - ambiguïté
  }
}

// Le filtre d'exceptions gère le reste
// → Convertit les exceptions en réponses HTTP 404, 400, 409, 401...
```

### 🔒 Sécurité - Pas d'Injection SQL

```typescript
// ✅ BON - TypeORM échappe les paramètres
async findByCode(code: string): Promise<Country> {
  return await this.repository.findOne({
    where: { code },  // TypeORM échappe automatiquement
  });
}

// ✅ BON - Requête construite avec QueryBuilder
async findByCodeQuery(code: string): Promise<Country> {
  return await this.repository
    .createQueryBuilder('country')
    .where('country.code = :code', { code })  // Paramètres liés
    .getOne();
}

// ❌ MAUVAIS - Concaténation (JAMAIS !)
async badFind(code: string): Promise<Country> {
  const sql = `SELECT * FROM countries WHERE code = '${code}'`;  // ⚠️ Injection SQL !
  return await this.repository.query(sql);
}
```

### 🧪 Structure pour les Tests

```typescript
// Créer un fichier .spec.ts parallèle

src/countries/
  countries.service.ts
  countries.service.spec.ts      // Test du service

// Exemple de test simple
import { Test, TestingModule } from '@nestjs/testing';
import { CountriesService } from './countries.service';
import { Repository } from 'typeorm';
import { Country } from './entities/countries.entity';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('CountriesService', () => {
  let service: CountriesService;
  let repository: Repository<Country>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CountriesService,
        {
          provide: getRepositoryToken(Country),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<CountriesService>(CountriesService);
    repository = module.get<Repository<Country>>(
      getRepositoryToken(Country),
    );
  });

  describe('create', () => {
    it('should create a country', async () => {
      const payload = {
        name: 'Sénégal',
        code: 'SN',
        currency: 'XOF',
        status: 'ACTIVE',
      };

      jest.spyOn(repository, 'save').mockResolvedValue(payload as Country);

      const result = await service.create(payload);

      expect(result).toEqual(payload);
    });
  });
});
```

### 🎯 Séparation des Responsabilités

```typescript
// ✅ BON - Chaque classe a 1 responsabilité

@Injectable()
export class CountriesService {
  constructor(
    @InjectRepository(Country)
    private readonly countriesRepository: Repository<Country>,
  ) {}

  async create(payload: CreateCountryDto): Promise<Country> {
    return await this.countriesRepository.save(payload);
  }
}

// ❌ MAUVAIS - Une classe qui fait trop
@Injectable()
export class SuperService {
  async doEverything() {
    // Gère les pays
    // Gère les enseignes
    // Gère les paiements
    // Gère les emails
    // ... 500 lignes
  }
}

// ✅ BON - Injection de dépendances
@Injectable()
export class OrdersService {
  constructor(
    private readonly countriesService: CountriesService,
    private readonly paymentsService: PaymentsService,
  ) {}

  async createOrder() {
    // Utilise les autres services
  }
}
```

### 🚫 Erreurs Courantes à Éviter

| Erreur | Exemple MAUVAIS | Solution BONNE |
|---|---|---|
| Accès BD au Controller | `const user = User.find()` | Appeler le Service |
| Validation manuelle | `if (name.length < 3) {...}` | Utiliser DTO + @IsMinLength |
| Type "any" | `@Body() body: any` | `@Body() body: CreateUserDto` |
| Pas de gestion d'erreur | `const user = await find()` | Jeter NotFoundException |
| Requête SQL à la main | `WHERE id = '${id}'` | Utiliser Repository TypeORM |
| Service retourne Response HTTP | `return res.json(...)` | Retourner l'objet métier |
| Import circulaire | Module A import Module B qui import Module A | Créer un module partagé |
| Tests uniquement manuels | Tester via Postman | Écrire des tests Jest |
| Pas de validation des entrées | Pas de DTO | Créer un DTO avec validateurs |
| Logique dans Constructor | `this.data = loadFromDB()` | Utiliser des méthodes async |

### 💡 Conseils de Pro

1. **Toujours créer un DTO pour les entrées**
   ```typescript
   // Même si petit
   export class DeleteCountryDto {
     id: string;
   }
   ```

2. **Utiliser les relations TypeORM correctement**
   ```typescript
   // Charge les enseignes avec le pays
   const country = await this.repository.findOne({
     where: { id },
     relations: ['enseignes'],
   });
   ```

3. **Penser aux cas d'erreur**
   ```typescript
   if (!country) {
     throw new NotFoundException('Country not found');
   }
   ```

4. **Documenter l'API avec Swagger**
   ```typescript
   @ApiProperty({ example: 'Sénégal' })
   name: string;
   ```

5. **Tester le code**
   ```bash
   npm run test                 # Tests unitaires
   npm run test:cov            # Couverture de tests
   ```

6. **Utiliser les variables d'environnement**
   ```typescript
   // ✅ BON
   const port = process.env.PORT ?? 3000;

   // ❌ MAUVAIS
   const port = 3000;  // Hardcoded
   ```

7. **Garder le code simple (KISS)**
   - Une fonction = une responsabilité
   - Pas de code inutile
   - Noms clairs et longs plutôt que courts et obscurs

---

## 📚 Ressources Utiles

### 🔗 Documentation Officielle

- [NestJS Docs](https://docs.nestjs.com) - Documentation officielle
- [TypeORM Docs](https://typeorm.io) - ORM TypeScript
- [Class-Validator](https://github.com/typestack/class-validator) - Validation

### 📖 Concepts Clés à Approfondir

1. **Injection de Dépendances (DI)** - Fondamental dans NestJS
2. **Patterns de Design** - Repository, Service, Decorator
3. **Async/Await** - Essentiel pour les opérations BD
4. **TypeORM Relations** - OneToMany, ManyToOne, ManyToMany
5. **Gestion d'Erreurs** - Exceptions NestJS
6. **Tests Unitaires** - Jest et @nestjs/testing

### 🛠️ Commandes Utiles

```bash
# Développement
npm run start:dev        # Démarrer en watch mode

# Tests
npm run test            # Tests unitaires
npm run test:watch      # Tests en watch mode
npm run test:cov        # Couverture de tests
npm run test:e2e        # Tests d'intégration

# Documentation
npm run build           # Compiler
npm run lint            # Vérifier le code
npm run format          # Formater le code

# Accès
http://localhost:3000           # API
http://localhost:3000/docs      # Swagger
```

---

## 🎓 Conclusion

Ce guide couvre l'essentiel pour débuter en tant que backend developer dans ce projet NestJS.

### 📌 Points Clés à Retenir

1. **Un module = une feature** (Countries, Orders, Payments, etc.)
2. **Flux standardisé** : Controller → Service → Repository → BD
3. **Validation aux frontières** : DTOs à l'entrée
4. **Logique métier au Service** : Jamais au Controller
5. **Exceptions typées** : NotFound, Conflict, BadRequest, Unauthorized
6. **Tests partout** : Au moins le Service

### 🚀 Prochaines Étapes pour Approfondir

1. Lire et comprendre le module `identity/` (authentification)
2. Lire et comprendre le module `payments/` (intégration passerelles)
3. Implémenter une nouvelle feature simple (ex : créer une catégorie)
4. Écrire les tests du service
5. Mettre en place les guards d'authentification

---

**Bonne chance ! 🎉 N'hésite pas à poser des questions à l'équipe !**
