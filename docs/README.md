# 🛍️ ShopBot v2 - Système de Gestion de Boutique Professionnel

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18-61DAFB.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC.svg)

Une application web moderne et complète pour gérer votre boutique en ligne avec des fonctionnalités professionnelles.

## ✨ Fonctionnalités Principales

### 🎯 Gestion Complète
- **Produits**: Création, modification, suppression avec galerie d'images
- **Stock**: Gestion en temps réel avec alertes automatiques
- **Ventes**: Système de vente express et détaillée
- **Clients**: Base de données complète avec historique et fidélité
- **Analytiques**: Statistiques avancées et tableaux de bord

### 📊 Analytiques & Rapports
- Statistiques en temps réel
- Top produits et catégories
- Tendances mensuelles
- Calculs de rentabilité automatiques
- Alertes de stock intelligent

### 👥 Gestion Clients
- Profils clients détaillés
- Tags personnalisables (VIP, Régulier, etc.)
- Historique d'achats complet
- Programme de fidélité
- Notes privées

### 🔔 Notifications
- Alertes en temps réel
- Notifications de stock bas
- Confirmations de ventes
- Toast notifications visuelles
- Système de rappels

### 🎨 Personnalisation
- 12 thèmes de couleurs
- 16 thèmes de sidebar
- Effets de fond (neige, pluie, étoiles, matrix, bulles)
- Contrôle d'opacité
- Niveaux d'arrondi personnalisables

### 🔗 Intégrations
- Webhooks Discord pour annonces
- EmailJS pour confirmations automatiques
- Export/Import de données
- Multi-boutiques

### 🔒 Sécurité & Permissions
- Système de rôles et permissions
- Gestion multi-utilisateurs
- Contrôle d'accès granulaire

## 🚀 Installation

### Prérequis
- Node.js 18+ 
- npm ou yarn

### Installation
```bash
# Cloner le repository
git clone [votre-repo]

# Installer les dépendances
npm install

# Lancer en développement
npm run dev

# Build pour production
npm run build
```

## 📖 Documentation

- **[Guide d'Utilisation](GUIDE_UTILISATION.md)** - Guide complet pour utiliser toutes les fonctionnalités
- **[Améliorations](AMELIORATIONS.md)** - Liste détaillée des nouvelles fonctionnalités v2.0
- **[Changelog](CHANGELOG.md)** - Historique des versions et modifications

## 🎯 Démarrage Rapide

### 1. Première Utilisation
```bash
npm run dev
```
Ouvrez `http://localhost:5173` dans votre navigateur

### 2. Créer Votre Premier Produit
1. Cliquez sur "Nouvelle Annonce" dans la sidebar
2. Remplissez les informations du produit
3. Cliquez sur "Créer l'annonce"

### 3. Effectuer une Vente
1. Dans le Dashboard, cliquez sur "Vente Express" pour une vente rapide
2. Ou cliquez sur "-" pour une vente avec fiche client complète

### 4. Voir les Statistiques
1. Cliquez sur "Analytiques" pour voir les statistiques détaillées
2. Consultez les top produits et catégories
3. Vérifiez les alertes de stock

## 📱 Captures d'Écran

### Dashboard
Interface principale avec vue grille/liste des produits

### Analytiques
Statistiques détaillées avec cartes de métriques

### Gestion Clients
Base de données clients avec tags et historique

### Notifications
Centre de notifications en temps réel

## 🛠️ Technologies Utilisées

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icônes
- **Vite** - Build tool
- **LocalStorage** - Persistance des données

## 📦 Structure du Projet

```
shopbot-v2/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   └── Sidebar.tsx
│   │   ├── views/
│   │   │   ├── DashboardView.tsx
│   │   │   ├── AnalyticsView.tsx
│   │   │   ├── NotificationsView.tsx
│   │   │   ├── ClientsView.tsx
│   │   │   ├── StockView.tsx
│   │   │   ├── StatsView.tsx
│   │   │   ├── HistoryView.tsx
│   │   │   ├── CreateView.tsx
│   │   │   └── SettingsView.tsx
│   │   ├── modals/
│   │   │   ├── SaleModal.tsx
│   │   │   ├── AnnounceModal.tsx
│   │   │   └── ProductDetailsModal.tsx
│   │   └── shared/
│   │       ├── Toast.tsx
│   │       └── DiscordEmbed.tsx
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   └── cn.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
│   └── logo.png
├── GUIDE_UTILISATION.md
├── AMELIORATIONS.md
├── CHANGELOG.md
└── README.md
```

## 🎨 Thèmes Disponibles

### Couleurs Secondaires
Violet • Indigo • Blue • Cyan • Emerald • Lime • Amber • Orange • Rose • Fuchsia • Gold • Slate

### Thèmes Sidebar
Noir Pur • Abysse • Discord • Nuit Indigo • Acier • Violet • Indigo • Bleu • Cyan • Emerald • Lime • Amber • Orange • Rose • Fuchsia • Gold

### Effets de Fond
Neige • Pluie • Étoiles • Matrix • Bulles

## 🔧 Configuration

### Programme de Fidélité
```typescript
// Dans Paramètres
settings: {
  enableLoyaltyProgram: true,
  loyaltyPointsPerEuro: 10 // 10 points par euro
}
```

### Alertes de Stock
```typescript
// Global
settings: {
  lowStockThreshold: 5 // Alerte à 5 unités
}

// Par produit
product: {
  lowStockThreshold: 10 // Override global
}
```

### Webhooks Discord
1. Aller dans Paramètres > Bots
2. Créer un nouveau profil
3. Configurer le webhook Discord
4. Tester la connexion

### EmailJS
1. Créer un compte sur emailjs.com
2. Configurer un template
3. Ajouter les clés dans Paramètres > Email

## 📊 Données et Stockage

### LocalStorage
Toutes les données sont stockées localement dans le navigateur:
- Produits
- Clients
- Historique
- Notifications
- Paramètres

### Export/Import
- **Export**: Sauvegarde JSON complète
- **Import**: Restauration de sauvegarde
- **Recommandation**: Exporter régulièrement

## 🔒 Sécurité

- Validation des données côté client
- Sanitization des inputs
- Gestion des erreurs
- Protection contre les injections
- Système de permissions

## 🌐 Compatibilité

### Navigateurs
- ✅ Chrome/Edge (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### Appareils
- ✅ Desktop (optimal)
- ✅ Tablette (responsive)
- ✅ Mobile (responsive)

## 📈 Performance

- Optimisation avec `useMemo`
- Lazy loading des composants
- Limitation des données (notifications: 100, historique: 50)
- Animations optimisées
- Images optimisées recommandées

## 🐛 Résolution de Problèmes

### Le serveur ne démarre pas
```bash
npm install
npm run dev
```

### Les données ne se sauvegardent pas
- Vérifier que le localStorage est activé
- Exporter régulièrement vos données

### Port déjà utilisé
Le serveur choisit automatiquement un autre port (5174, 5175, etc.)

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à:
- Signaler des bugs
- Proposer des fonctionnalités
- Soumettre des pull requests

## 📝 Licence

Ce projet est sous licence MIT.

## 🙏 Remerciements

Merci d'utiliser ShopBot v2 ! Cette application a été conçue pour vous aider à gérer votre boutique de manière professionnelle et efficace.

## 📞 Support

Pour toute question ou problème:
- Consulter le [Guide d'Utilisation](GUIDE_UTILISATION.md)
- Lire les [Améliorations](AMELIORATIONS.md)
- Vérifier le [Changelog](CHANGELOG.md)

## 🔮 Roadmap

### Version 2.1 (Prochaine)
- Variantes de produits
- Bundles/Packs
- Coupons avancés
- Backup automatique
- Graphiques visuels

### Version 2.2
- Mode hors-ligne (PWA)
- Synchronisation cloud
- API REST
- Intégrations paiement

### Version 3.0
- Application mobile
- IA pour prévisions
- Marketplace

---

**Développé avec ❤️ pour les entrepreneurs**

**Version 2.0.0** - Avril 2024

🚀 **Bon business !**
