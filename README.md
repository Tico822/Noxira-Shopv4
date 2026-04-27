# 🚀 NOXIRA - Système de Gestion de Boutique

![Version](https://img.shields.io/badge/version-2.0.0-violet)
![Build](https://img.shields.io/badge/build-passing-success)
![License](https://img.shields.io/badge/license-MIT-blue)

**Noxira** est un système de gestion professionnel pour boutiques en ligne avec authentification, multi-utilisateurs, et intégration Discord.

---

## ✨ Fonctionnalités

- 🔐 **Authentification complète** - Connexion, inscription, gestion des rôles
- 👥 **Multi-utilisateurs** - Gestion d'équipe avec permissions granulaires
- 📊 **Dashboard complet** - Statistiques, analytiques, graphiques
- 📦 **Gestion du stock** - Suivi en temps réel, alertes de stock bas
- 💰 **Ventes** - Vente express, historique, profits
- 👤 **Clients** - Base de données clients, programme de fidélité
- 🔔 **Notifications** - Alertes en temps réel
- 🎨 **Personnalisation** - 15 thèmes, 5 effets de fond
- 🌐 **Multi-boutiques** - Gérez plusieurs boutiques
- 📱 **Responsive** - Fonctionne sur PC, tablette, mobile
- 🤖 **Discord** - Annonces automatiques avec webhooks

---

## 🚀 Démarrage Rapide

### Installation

```bash
# Cloner le projet
git clone https://github.com/ton-username/noxira.git
cd noxira

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

### Build Production

```bash
npm run build
```

Le build sera dans le dossier `dist/`

---

## 📁 Structure du Projet

```
noxira/
├── src/
│   ├── components/      # Composants React
│   │   ├── auth/       # Authentification
│   │   ├── layout/     # Layout (Sidebar, etc.)
│   │   ├── modals/     # Modals
│   │   ├── shared/     # Composants partagés
│   │   └── views/      # Vues principales
│   ├── types/          # Types TypeScript
│   ├── utils/          # Utilitaires
│   ├── lib/            # Librairies (Supabase)
│   ├── App.tsx         # Composant principal
│   ├── main.tsx        # Point d'entrée
│   └── index.css       # Styles globaux
├── public/             # Assets statiques
├── docs/               # Documentation
├── dist/               # Build de production
└── README.md           # Ce fichier
```

---

## 📚 Documentation

Toute la documentation est dans le dossier `docs/` :

- **[NOXIRA_FINAL.md](docs/NOXIRA_FINAL.md)** - Guide complet du projet
- **[AUTHENTICATION_SYSTEM.md](docs/AUTHENTICATION_SYSTEM.md)** - Système d'authentification
- **[GUIDE_AUTHENTIFICATION.md](docs/GUIDE_AUTHENTIFICATION.md)** - Guide utilisateur
- **[GUIDE_SUPABASE.md](docs/GUIDE_SUPABASE.md)** - Configuration Supabase
- **[TUTO_SUPABASE_COMPLET.md](docs/TUTO_SUPABASE_COMPLET.md)** - Tutoriel Supabase
- **[MOBILE_READY.md](docs/MOBILE_READY.md)** - Optimisations mobile

---

## 🔧 Configuration

### Variables d'Environnement

Créez un fichier `.env` à la racine :

```env
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-clé-anon
```

### Supabase (Optionnel)

Pour activer le multi-utilisateurs avec base de données :

1. Créez un compte sur [supabase.com](https://supabase.com)
2. Suivez le guide dans `docs/TUTO_SUPABASE_COMPLET.md`
3. Exécutez le script SQL dans `docs/supabase-setup.sql`

---

## 🎨 Personnalisation

### Thèmes

15 thèmes disponibles :
- Default (Violet)
- Emerald, Amber, Rose, Blue, Cyan
- Lime, Fuchsia, Orange, Gold, Slate
- Indigo, Night, Deep, Discord

### Effets de Fond

5 effets animés :
- Neige ❄️
- Pluie 🌧️
- Étoiles ⭐
- Matrix 💚
- Bulles 🫧

---

## 🚀 Déploiement

### Netlify

```bash
npm run build
```

Puis uploadez le dossier `dist/` sur Netlify.

**Configuration :**
- Build command: `npm run build`
- Publish directory: `dist`

### Vercel

```bash
npm run build
```

Puis uploadez sur Vercel.

---

## 🛠️ Technologies

- **React** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **Tailwind CSS** - Styles
- **Framer Motion** - Animations
- **Supabase** - Backend (optionnel)
- **Lucide React** - Icônes

---

## 📊 Statistiques

- **Lignes de code** : ~15,000+
- **Composants** : 25+
- **Vues** : 10
- **Taille du build** : 608 KB (163 KB gzippé)
- **Temps de chargement** : <2 secondes

---

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

---

## 📝 License

MIT License - Voir le fichier LICENSE pour plus de détails.

---

## 👤 Auteur

**Noxira Team**

- Website: [noxira.com](https://noxira.com)
- GitHub: [@noxira](https://github.com/noxira)

---

## 🙏 Remerciements

Merci à tous les contributeurs et utilisateurs de Noxira !

---

**Développé avec ❤️ par l'équipe Noxira**

**Version 2.0.0 - Janvier 2025**
