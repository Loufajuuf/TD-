# Gestion des accords de coopération

Application pédagogique full-stack :
- Frontend : Angular standalone + TypeScript + CSS
- Backend : Spring Boot 3, Java 17, Spring Data JPA, Spring Security (authentification HTTP Basic pour démarrage simple)
- Base de données : MySQL

## 1. Prérequis
- JDK 17+
- Maven 3.9+ (ou utiliser le wrapper Maven si tu en ajoutes un)
- Node.js 20.19+ et npm
- Angular CLI : `npm install -g @angular/cli`
- MySQL 8+

## 2. Créer la base de données
Dans MySQL :
```sql
CREATE DATABASE gestion_accords CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
Configure les identifiants dans `backend/src/main/resources/application.properties`.

## 3. Démarrer le backend
```bash
cd backend
mvn spring-boot:run
```
API : `http://localhost:8080/api`
Compte de démonstration : `admin` / `admin123`
Pour cette version pédagogique, l'API utilise HTTP Basic. Le frontend demande les identifiants à la connexion et les conserve uniquement en mémoire pendant la session de l'application. En production, remplacer ce mécanisme par une authentification JWT/OAuth2 et stocker les secrets dans un gestionnaire sécurisé.

## 4. Démarrer le frontend
Dans un autre terminal :
```bash
cd frontend
npm install
npm start
```
Ouvre `http://localhost:4200`.

## 5. Fonctionnalités
- Connexion administrateur
- Tableau de bord (indicateurs et derniers accords)
- CRUD partenaires
- CRUD accords de coopération
- Recherche d'accords et filtre par statut
- Validation des dates et références
- API REST avec validation serveur

## 6. Endpoints principaux
- `GET /api/dashboard`
- `GET|POST /api/partenaires`
- `GET|PUT|DELETE /api/partenaires/{id}`
- `GET|POST /api/accords`
- `GET|PUT|DELETE /api/accords/{id}`

## 7. Personnalisation
Le nom de package Java est `sn.unchk.gestionaccords`. Si tu veux intégrer le projet dans ton ancien projet `sn.unchk.Demo`, adapte le package et les imports. Fais une copie de sauvegarde avant de remplacer tes anciennes entités Client/Order/Product.

## Note pédagogique
Les données initiales sont créées automatiquement si les tables sont vides. Il s'agit de données fictives à remplacer par celles de votre groupe.
