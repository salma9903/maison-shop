# Maison & Co — E-commerce de fournitures maison (TP6 Angular)

Application web complète : **front-end Angular 19 + Bootstrap 5 + font-awesome**, **back-end json-server** (`db.json`).

## Lancer le projet

```bash
npm install
npm start
```

`npm start` lance **en même temps** (grâce à `concurrently`, comme dans le TP) :
- Angular sur http://localhost:4200
- json-server sur http://localhost:3000 (ex. http://localhost:3000/products)

### Comptes de test
| Rôle | E-mail | Mot de passe |
|---|---|---|
| Admin | admin@maison.tn | admin123 |
| Client | client@maison.tn | client123 |

## Fonctionnalités

**Boutique (client)**
- Accueil : bannière, catégories, produits « mis en avant » (`selected=true`)
- Catalogue : recherche, filtre par catégorie, tri (prix, note), « en stock uniquement »
- Fiche produit : note, stock, choix de la quantité
- Panier enregistré dans le navigateur, livraison gratuite dès 200 DT
- Commande (connexion obligatoire) : formulaire validé, enregistrement dans `orders`, **le stock diminue automatiquement**
- Inscription / connexion, page « Mes commandes » avec suivi du statut

**Espace admin** (`/admin`, accessible seulement au rôle admin grâce à `adminGuard`)
- Tableau de bord : chiffre d'affaires, commandes en attente, ruptures, ventes par catégorie, stock faible
- **CRUD produits** : liste (Tous / Mis en avant / Disponibles / Recherche, comme dans le TP), ajout, modification, suppression, bascule « mis en avant » et « visible »
- **CRUD catégories** (suppression bloquée si des produits l'utilisent)
- **Commandes** : filtrer, voir le détail, changer le statut (en attente → confirmée → expédiée → livrée / annulée), supprimer
- **Utilisateurs** : changer le rôle client/admin, supprimer

## Architecture

```
db.json                  base de données json-server (products, categories, users, orders)
src/app/
├── model/               product, category, user, order, cart-item
├── state/               product.state.ts : DataStateEnum + AppDataState (comme le TP) + opérateur withDataState()
├── services/            products (méthodes du TP), categories, orders, users, auth, cart
├── guards/              authGuard (connecté) et adminGuard (admin)
├── pipes/               dt.pipe : affiche « 129,000 DT »
├── components/          nav-bar, product-card
├── pages/               home, catalog, product-detail, cart, checkout, login, register, my-orders, not-found
└── admin/               admin-layout, dashboard, products, product-form, categories, orders, users
```

## Différences avec le texte du TP (et pourquoi)

| Dans le TP | Dans ce projet | Raison |
|---|---|---|
| `app.module.ts` + `HttpClientModule` | composants *standalone* + `provideHttpClient()` dans `app.config.ts` | c'est ce que génère `ng new` depuis Angular 17 |
| `@import "~bootstrap/…"` dans styles.css | Bootstrap et font-awesome ajoutés dans `angular.json` (`styles`) | le `~` ne marche plus avec le nouveau builder d'Angular |
| `map` / `startWith` / `catchError` répétés dans chaque méthode | opérateur `withDataState()` dans `product.state.ts` | même logique, sans copier-coller |
| `*ngIf`, `*ngFor`, `ngSwitch` | `@if`, `@for`, `@switch` | nouvelle syntaxe Angular 17+ |
| `product-add` et `product-edit` séparés | un seul `product-form` (ajout et modification) | évite de dupliquer le formulaire |
| json-server dernière version | `json-server@0.17.4` | la v1 ne gère plus `name_like` utilisé par la recherche |

## Remarque sécurité

La connexion vérifie l'e-mail et le mot de passe dans `db.json` : c'est suffisant pour un TP,
mais en vrai il faudrait un back-end Node/Express avec mots de passe hachés (bcrypt) et un jeton JWT.
