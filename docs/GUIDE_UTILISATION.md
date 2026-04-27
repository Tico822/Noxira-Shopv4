# 📖 Guide d'Utilisation - ShopBot v2

## 🚀 Démarrage Rapide

### Lancer l'Application
```bash
npm run dev
```
L'application sera disponible sur `http://localhost:5173` (ou 5174 si le port est occupé)

## 🎯 Fonctionnalités Principales

### 1. 📊 Tableau de Bord (Dashboard)
**Accès**: Cliquez sur "Tableau de bord" dans la sidebar

**Fonctionnalités**:
- Voir tous vos produits en grille ou liste
- Rechercher des produits
- Filtrer par catégorie
- Vente express (1 clic)
- Modifier un produit
- Supprimer un produit
- Annoncer sur Discord

**Actions Rapides**:
- **Vente Express**: Clic sur le bouton "Vente Express" → Vente immédiate sans fiche client
- **Vente Détaillée**: Clic sur "-" dans le stock → Formulaire complet avec client
- **Modifier**: Clic sur l'icône crayon
- **Annoncer**: Clic sur l'icône mégaphone

---

### 2. 👥 Gestion Clients
**Accès**: Cliquez sur "Clients" dans la sidebar

#### Ajouter un Client
1. Cliquer sur "Nouveau"
2. Remplir les informations:
   - **Nom** (obligatoire)
   - Email
   - Téléphone
   - Adresse
   - Notes privées
3. Ajouter des tags (VIP, Régulier, Nouveau, Fidèle, Entreprise)
4. Cliquer sur "Ajouter"

#### Modifier un Client
1. Cliquer sur l'icône crayon sur la fiche client
2. Modifier les informations
3. Cliquer sur "Mettre à jour"

#### Filtrer les Clients
- Utiliser la barre de recherche (nom, email, téléphone)
- Cliquer sur un tag pour filtrer par catégorie
- Cliquer sur "Tous" pour réinitialiser

#### Statistiques Client
Chaque fiche client affiche:
- **Achats**: Nombre total de commandes
- **Dépensé**: Montant total dépensé
- **Dernier**: Date du dernier achat
- **Points**: Points de fidélité (si activé)

---

### 3. 📈 Analytiques Avancées
**Accès**: Cliquez sur "Analytiques" dans la sidebar

#### Cartes de Statistiques
- **Revenu Total**: Avec tendance mensuelle
- **Ventes Totales**: Nombre de ventes
- **Produits**: Total avec ruptures de stock
- **Clients**: Nombre de clients enregistrés

#### Top 5 Produits
Liste des 5 produits les plus vendus avec:
- Nombre de ventes
- Revenu généré

#### Alertes de Stock
- **Stock Bas**: Produits sous le seuil d'alerte
- **Rupture**: Produits à 0 en stock

#### Top Catégories
Les 3 catégories les plus rentables

---

### 4. 🔔 Notifications
**Accès**: Cliquez sur "Notifications" dans la sidebar

#### Types de Notifications
- 🟡 **Stock Bas**: Alerte quand un produit atteint le seuil
- 🟢 **Vente**: Confirmation de vente
- 🔵 **Rappel**: Rappels personnalisés
- 🔴 **Avertissement**: Alertes importantes
- ⚪ **Info**: Informations générales

#### Actions
- **Marquer comme lu**: Clic sur l'icône ✓
- **Supprimer**: Clic sur l'icône poubelle
- **Tout effacer**: Bouton en haut à droite

#### Toast Notifications
Des notifications visuelles apparaissent automatiquement en haut à droite pour:
- Ventes réussies
- Clients ajoutés/modifiés
- Actions importantes

---

### 5. 📦 Gestion du Stock
**Accès**: Cliquez sur "Gestion Stock" dans la sidebar

#### Ajuster le Stock
- **+1, +5, +10**: Ajouter du stock
- **-1**: Déclenche une vente avec formulaire client
- **Modifier**: Éditer le produit complet

#### Seuil d'Alerte
Chaque produit peut avoir un seuil personnalisé:
1. Modifier le produit
2. Définir "Seuil d'alerte de stock"
3. Recevoir des notifications automatiques

---

### 6. 📝 Créer une Annonce
**Accès**: Cliquez sur "Nouvelle Annonce" dans la sidebar

#### Informations Produit
- **Nom**: Nom du produit
- **Description**: Description détaillée
- **Image**: URL de l'image principale
- **Galerie**: Images supplémentaires
- **Catégorie**: Sélectionner ou créer
- **Prix de vente**: Prix public
- **Prix d'achat**: Pour calcul de marge
- **Prix original**: Pour afficher une promo
- **Stock initial**: Quantité disponible
- **Notes privées**: Informations fournisseur

#### Sauvegarder
- Cliquer sur "Créer l'annonce"
- Le produit apparaît immédiatement dans le dashboard

---

### 7. 📊 Statistiques
**Accès**: Cliquez sur "Statistiques" dans la sidebar

Vue des statistiques générales de la boutique.

---

### 8. 📜 Historique
**Accès**: Cliquez sur "Historique" dans la sidebar

#### Types d'Événements
- **Vente**: Ventes effectuées
- **Réapprovisionnement**: Ajouts de stock
- **Création**: Nouveaux produits
- **Suppression**: Produits supprimés

#### Informations Affichées
- Date et heure
- Produit concerné
- Client (si vente)
- Montant/Quantité
- Profit (si vente)

---

### 9. ⚙️ Paramètres
**Accès**: Cliquez sur "Paramètres" dans la sidebar

#### Onglet Design
- **Couleur Secondaire**: Choisir parmi 12 thèmes
- **Apparence du Menu**: 16 thèmes de sidebar
- **Image de fond**: Fond fixe
- **Fond Animé**: Vidéo ou GIF
- **Opacité du fond**: Contrôle de l'assombrissement
- **Structure**: Grille ou liste, arrondi
- **Ambiance**: Effets (neige, pluie, étoiles, matrix, bulles)
- **Devise**: €, $, £, etc.

#### Onglet Bots
Configuration des webhooks Discord pour annoncer vos produits.

#### Onglet Permissions
Système complet de gestion des permissions:
- **Permissions**: Créer des permissions personnalisées
- **Rôles**: Assigner des permissions à des rôles
- **Utilisateurs**: Attribuer des rôles aux utilisateurs

#### Onglet Email
Configuration EmailJS pour envoi automatique d'emails de confirmation.

#### Paramètres Avancés (à venir)
- Seuil global de stock bas
- Backup automatique
- Programme de fidélité
- Notifications

---

## 🎁 Programme de Fidélité

### Activation
1. Aller dans "Paramètres"
2. Activer "Programme de Fidélité"
3. Configurer les points par euro (ex: 10 points = 1€)

### Fonctionnement
- Les points s'accumulent automatiquement lors des ventes
- Visible dans la fiche client
- Calcul: `profit × (points par euro / 100)`

**Exemple**: 
- Vente de 50€ de profit
- Configuration: 10 points par euro
- Client gagne: 5 points

---

## 🔍 Recherche et Filtres

### Recherche Globale
- **Dashboard**: Recherche par nom ou description de produit
- **Clients**: Recherche par nom, email ou téléphone
- **Historique**: Filtrage par type d'événement

### Filtres
- **Dashboard**: Par catégorie
- **Clients**: Par tags (VIP, Régulier, etc.)
- **Notifications**: Par type

---

## 💡 Astuces et Raccourcis

### Ventes Rapides
1. **Vente Express**: Pour les ventes sans suivi client
2. **Vente Détaillée**: Pour créer/lier un client automatiquement

### Gestion Multi-Boutiques
- Cliquer sur le logo en haut de la sidebar
- Sélectionner une boutique
- Ajouter une nouvelle boutique
- Supprimer une boutique (minimum 1)

### Export/Import
- **Export**: Bouton dans Paramètres → Sauvegarde JSON complète
- **Import**: Restaurer une sauvegarde

### Notifications Visuelles
Les toasts apparaissent automatiquement pour:
- ✅ Succès (vert)
- ❌ Erreurs (rouge)
- ⚠️ Avertissements (orange)
- ℹ️ Informations (bleu)

---

## 🎨 Personnalisation

### Thèmes Disponibles
**Couleurs Secondaires**:
- Violet (défaut), Indigo, Blue, Cyan
- Emerald, Lime, Amber, Orange
- Rose, Fuchsia, Gold, Slate

**Thèmes Sidebar**:
- Noir Pur, Abysse, Discord, Nuit Indigo
- Acier, Violet, Indigo, Bleu
- Cyan, Emerald, Lime, Amber
- Orange, Rose, Fuchsia, Gold

### Effets de Fond
- **Aucun**: Pas d'effet
- **Neige**: Flocons qui tombent
- **Pluie**: Gouttes de pluie
- **Étoiles**: Étoiles scintillantes
- **Matrix**: Code binaire qui tombe
- **Bulles**: Bulles qui montent

### Arrondi
- **Aucun**: Coins carrés
- **Petit**: Légèrement arrondi
- **Moyen**: Arrondi standard (défaut)
- **Complet**: Très arrondi

---

## 🐛 Résolution de Problèmes

### Le serveur ne démarre pas
```bash
# Installer les dépendances
npm install

# Relancer
npm run dev
```

### Les données ne se sauvegardent pas
- Vérifier que le localStorage est activé dans le navigateur
- Exporter régulièrement vos données (Paramètres → Export)

### Les notifications ne s'affichent pas
- Vérifier que les notifications sont activées dans les paramètres
- Rafraîchir la page

### Les images ne s'affichent pas
- Vérifier que les URLs sont valides et accessibles
- Utiliser des URLs HTTPS

---

## 📱 Compatibilité

### Navigateurs Supportés
- ✅ Chrome/Edge (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### Appareils
- ✅ Desktop (optimal)
- ✅ Tablette (responsive)
- ✅ Mobile (responsive)

---

## 🆘 Support

### Problèmes Courants
1. **Port déjà utilisé**: Le serveur choisit automatiquement un autre port
2. **Données perdues**: Toujours exporter régulièrement
3. **Performance**: Limiter le nombre de produits affichés avec la recherche

### Bonnes Pratiques
- ✅ Exporter les données régulièrement
- ✅ Utiliser des images optimisées (< 500KB)
- ✅ Nettoyer l'historique ancien
- ✅ Limiter les notifications à 100 max

---

## 🎉 Profitez de ShopBot v2 !

Toutes les fonctionnalités sont maintenant disponibles et prêtes à l'emploi. N'hésitez pas à explorer et personnaliser votre expérience !
