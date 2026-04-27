# 🎬 TUTO SUPABASE - Étape par Étape

## ⏱️ Temps Total : 20 minutes

---

## 📍 ÉTAPE 1 : Créer ton Compte Supabase (3 minutes)

### 1.1 Ouvrir le Site
1. Ouvre ton navigateur
2. Va sur : **https://supabase.com**
3. Tu vas voir une page avec un gros bouton vert

### 1.2 S'inscrire
```
┌─────────────────────────────────────────┐
│         Page d'accueil Supabase         │
│                                         │
│   [Start your project] ← CLIQUE ICI    │
│                                         │
└─────────────────────────────────────────┘
```

4. Tu vas voir 3 options :
   - **Continue with GitHub** ← CLIQUE ICI (recommandé)
   - Continue with Google
   - Continue with Email

5. Si tu choisis GitHub :
   - Connecte-toi à GitHub
   - Autorise Supabase
   - Tu es connecté ! ✅

### 1.3 Vérifier que tu es connecté
Tu dois voir :
```
┌─────────────────────────────────────────┐
│  Supabase Dashboard                     │
│                                         │
│  Ton nom en haut à droite ✅           │
│  "New Project" au centre               │
└─────────────────────────────────────────┘
```

---

## 📍 ÉTAPE 2 : Créer ton Projet (5 minutes)

### 2.1 Cliquer sur "New Project"
```
┌─────────────────────────────────────────┐
│                                         │
│     [+ New Project] ← CLIQUE ICI       │
│                                         │
└─────────────────────────────────────────┘
```

### 2.2 Remplir le Formulaire

Tu vas voir un formulaire. Remplis comme ça :

```
┌─────────────────────────────────────────────────┐
│  Create a new project                           │
│                                                 │
│  Name *                                         │
│  [shopbot-v2________________] ← Écris ça       │
│                                                 │
│  Database Password *                            │
│  [••••••••••••••••••••••••] ← Mot de passe     │
│  ⚠️ NOTE-LE QUELQUE PART !                     │
│                                                 │
│  Region *                                       │
│  [Europe West (London) ▼] ← Choisis proche     │
│                                                 │
│  Pricing Plan                                   │
│  ⚪ Free  ⚪ Pro                                │
│  ✅ Laisse sur FREE                            │
│                                                 │
│  [Create new project] ← CLIQUE ICI             │
└─────────────────────────────────────────────────┘
```

**⚠️ IMPORTANT :** Note ton mot de passe de base de données quelque part !

### 2.3 Attendre la Création
Tu vas voir :
```
┌─────────────────────────────────────────┐
│  Setting up your project...             │
│  ⏳ This may take a few minutes         │
│                                         │
│  [████████░░░░░░░░] 60%                │
└─────────────────────────────────────────┘
```

⏳ **Attends 2-3 minutes** (va boire un café ☕)

### 2.4 Vérifier que c'est Prêt
Quand c'est prêt, tu vois :
```
┌─────────────────────────────────────────┐
│  shopbot-v2                    [Active] │
│                                         │
│  Menu à gauche :                        │
│  - Table Editor                         │
│  - SQL Editor                           │
│  - Database                             │
│  - Authentication                       │
│  - Storage                              │
│  - Settings                             │
└─────────────────────────────────────────┘
```

✅ **C'est bon, ton projet est créé !**

---

## 📍 ÉTAPE 3 : Créer les Tables (5 minutes)

### 3.1 Ouvrir l'Éditeur SQL
1. Dans le menu de gauche, clique sur **"SQL Editor"**
2. Tu vas voir une page avec un éditeur de code
3. Clique sur **"New query"** (en haut à droite)

```
┌─────────────────────────────────────────┐
│  SQL Editor                             │
│                                         │
│  [+ New query] ← CLIQUE ICI            │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │ -- Écris ton SQL ici            │   │
│  │                                 │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
│  [Run] ← Tu cliqueras ici après        │
└─────────────────────────────────────────┘
```

### 3.2 Copier le Script SQL

**DANS TON PROJET :**
1. Ouvre le fichier **`supabase-setup.sql`**
2. **SÉLECTIONNE TOUT** (Ctrl+A ou Cmd+A)
3. **COPIE** (Ctrl+C ou Cmd+C)

**DANS SUPABASE :**
4. Retourne dans l'éditeur SQL
5. Clique dans la zone de texte
6. **COLLE** (Ctrl+V ou Cmd+V)

Tu dois voir tout le code SQL apparaître :
```sql
-- ============================================
-- CONFIGURATION SUPABASE POUR SHOPBOT V2
-- ============================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
...
(plein de lignes)
...
```

### 3.3 Exécuter le Script
1. Clique sur le bouton **"Run"** (en bas à droite)
2. Attends 2-3 secondes
3. Tu dois voir en bas :

```
┌─────────────────────────────────────────┐
│  ✅ Success. No rows returned           │
│  Completed in 1.2s                      │
└─────────────────────────────────────────┘
```

✅ **Si tu vois ça, c'est parfait !**

❌ **Si tu vois une erreur :**
- Vérifie que tu as bien copié TOUT le fichier
- Réessaye

### 3.4 Vérifier les Tables
1. Dans le menu de gauche, clique sur **"Table Editor"**
2. Tu dois voir ces tables :

```
┌─────────────────────────────────────────┐
│  Tables                                 │
│                                         │
│  ✅ shops                               │
│  ✅ user_profiles                       │
│  ✅ products                            │
│  ✅ customers                           │
│  ✅ sales                               │
│  ✅ notifications                       │
└─────────────────────────────────────────┘
```

✅ **Si tu vois les 6 tables, c'est BON !**

---

## 📍 ÉTAPE 4 : Récupérer tes Clés (3 minutes)

### 4.1 Aller dans les Paramètres
1. En bas à gauche, clique sur l'icône **⚙️ (engrenage)**
2. Clique sur **"API"**

### 4.2 Copier les Informations

Tu vas voir une page avec plein d'infos. Tu as besoin de 2 choses :

**1. Project URL**
```
┌─────────────────────────────────────────┐
│  Configuration                          │
│                                         │
│  Project URL                            │
│  https://abcdefgh.supabase.co          │
│  [📋 Copy] ← CLIQUE ICI                │
└─────────────────────────────────────────┘
```
→ Copie cette URL et colle-la dans un fichier texte temporaire

**2. anon public (clé publique)**

Descends un peu, tu vas voir :
```
┌─────────────────────────────────────────┐
│  Project API keys                       │
│                                         │
│  anon public                            │
│  eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...│
│  [📋 Copy] ← CLIQUE ICI                │
│                                         │
│  ⚠️ NE COPIE PAS "service_role" !      │
└─────────────────────────────────────────┘
```
→ Copie cette clé et colle-la aussi dans ton fichier texte

**⚠️ ATTENTION :** Il y a 2 clés :
- ✅ **anon public** ← Copie CELLE-LÀ
- ❌ **service_role** ← NE COPIE PAS celle-là (dangereuse)

### 4.3 Créer le Fichier .env

**DANS TON PROJET (VS Code) :**

1. À la racine du projet (là où il y a `package.json`)
2. Crée un nouveau fichier nommé **`.env`** (avec le point au début)
3. Colle ce contenu :

```env
VITE_SUPABASE_URL=https://abcdefgh.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

4. **REMPLACE** les valeurs par les tiennes (celles que tu as copiées)
5. **SAUVEGARDE** le fichier (Ctrl+S ou Cmd+S)

**Exemple final :**
```env
VITE_SUPABASE_URL=https://xyzabcdef.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5emFiY2RlZiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNjMyNzU4NDAwLCJleHAiOjE5NDgzMzQ0MDB9.abcdefghijklmnopqrstuvwxyz123456789
```

✅ **Fichier .env créé !**

---

## 📍 ÉTAPE 5 : Configurer l'Authentification (2 minutes)

### 5.1 Aller dans Authentication
1. Dans le menu de gauche, clique sur **"Authentication"**
2. Clique sur **"Providers"**

### 5.2 Vérifier Email
Tu vas voir une liste de providers :
```
┌─────────────────────────────────────────┐
│  Auth Providers                         │
│                                         │
│  Email          [✅ Enabled]           │
│  Phone          [  Disabled]           │
│  Google         [  Disabled]           │
│  GitHub         [  Disabled]           │
└─────────────────────────────────────────┘
```

✅ **Email doit être activé** (toggle vert)

### 5.3 Désactiver la Confirmation Email (pour les tests)
1. Clique sur **"Email"** dans la liste
2. Tu vas voir des options
3. **DÉSACTIVE** "Confirm email" (toggle à gauche)
4. Clique sur **"Save"** en bas

```
┌─────────────────────────────────────────┐
│  Email Auth                             │
│                                         │
│  Enable Email provider  [✅]           │
│  Confirm email          [❌] ← Désactive│
│  Secure email change    [✅]           │
│                                         │
│  [Save] ← CLIQUE ICI                   │
└─────────────────────────────────────────┘
```

### 5.4 Configurer l'URL du Site
1. Clique sur **"URL Configuration"** (dans le menu Authentication)
2. Dans **"Site URL"**, mets : `http://localhost:5173`
3. Clique sur **"Save"**

```
┌─────────────────────────────────────────┐
│  URL Configuration                      │
│                                         │
│  Site URL                               │
│  [http://localhost:5173___________]    │
│                                         │
│  [Save] ← CLIQUE ICI                   │
└─────────────────────────────────────────┘
```

✅ **Configuration terminée !**

---

## 📍 ÉTAPE 6 : Tester en Local (2 minutes)

### 6.1 Installer et Lancer
**DANS TON TERMINAL :**

```bash
# 1. Installe les dépendances (si pas déjà fait)
npm install

# 2. Lance l'app
npm run dev
```

Tu dois voir :
```
  VITE v7.2.4  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 6.2 Ouvrir l'App
1. Ouvre ton navigateur
2. Va sur **http://localhost:5173**
3. Tu dois voir l'écran de connexion

### 6.3 Créer un Compte Test
1. Clique sur **"INSCRIPTION"**
2. Remplis :
   - Nom : `Test Admin`
   - Email : `admin@test.com`
   - Mot de passe : `test123456`
3. Clique sur **"S'INSCRIRE"**

**⏳ Attends 2-3 secondes...**

✅ **Si tu es connecté et tu vois le dashboard → C'EST BON !**

### 6.4 Vérifier dans Supabase
**RETOURNE DANS SUPABASE :**

1. Va dans **"Authentication"** > **"Users"**
2. Tu dois voir ton utilisateur :

```
┌─────────────────────────────────────────┐
│  Users                                  │
│                                         │
│  ✅ admin@test.com                     │
│     Created: just now                   │
└─────────────────────────────────────────┘
```

✅ **Si tu le vois, TOUT FONCTIONNE !**

---

## 📍 ÉTAPE 7 : Test Multi-Utilisateur (2 minutes)

### 7.1 Créer un 2ème Utilisateur
**DANS TON APP :**

1. Déconnecte-toi (bouton en bas de la sidebar)
2. Clique sur **"INSCRIPTION"**
3. Crée un 2ème compte :
   - Nom : `Vendeur Test`
   - Email : `vendeur@test.com`
   - Mot de passe : `test123456`
4. Clique sur **"S'INSCRIRE"**

### 7.2 Vérifier les Utilisateurs
1. Déconnecte-toi
2. Reconnecte-toi avec le 1er compte (`admin@test.com`)
3. Va dans le menu **"UTILISATEURS"**
4. Tu dois voir les 2 utilisateurs :

```
┌─────────────────────────────────────────┐
│  Gestion des Utilisateurs               │
│                                         │
│  Admin                                  │
│  ✅ Test Admin (Propriétaire)          │
│                                         │
│  Client                                 │
│  ✅ Vendeur Test                        │
│     [Client ▼] [🗑️]                    │
└─────────────────────────────────────────┘
```

### 7.3 Changer le Rôle
1. Change le rôle de "Vendeur Test" de "Client" à "Vendeur"
2. Déconnecte-toi
3. Reconnecte-toi avec `vendeur@test.com`
4. Tu dois voir plus de menus maintenant ! ✅

---

## 🎉 ÉTAPE 8 : C'EST TERMINÉ !

### ✅ Checklist Finale

Vérifie que tout est OK :

- [ ] ✅ Compte Supabase créé
- [ ] ✅ Projet "shopbot-v2" créé
- [ ] ✅ 6 tables créées (shops, user_profiles, products, customers, sales, notifications)
- [ ] ✅ Fichier `.env` créé avec les bonnes clés
- [ ] ✅ Authentification configurée
- [ ] ✅ App lancée en local (`npm run dev`)
- [ ] ✅ 2 utilisateurs créés et visibles dans Supabase
- [ ] ✅ Changement de rôle fonctionne

### 🎯 Prochaine Étape

Maintenant tu peux :

**Option 1 : Continuer à tester en local**
```bash
npm run dev
# Teste toutes les fonctionnalités
```

**Option 2 : Déployer sur Vercel**
→ Dis-moi et je te fais le tuto Vercel !

---

## 🆘 Problèmes Courants

### ❌ "Invalid API key"
**Solution :**
1. Vérifie le fichier `.env`
2. Vérifie que tu as copié la clé **anon public** (pas service_role)
3. Redémarre le serveur : `Ctrl+C` puis `npm run dev`

### ❌ "Failed to fetch"
**Solution :**
1. Vérifie que l'URL dans `.env` est correcte
2. Vérifie que ton projet Supabase est bien actif (pas en pause)
3. Vérifie ta connexion internet

### ❌ "Email not confirmed"
**Solution :**
1. Va dans Supabase > Authentication > Providers > Email
2. Désactive "Confirm email"
3. Réessaye de t'inscrire

### ❌ Les tables ne se créent pas
**Solution :**
1. Vérifie que tu as copié TOUT le fichier `supabase-setup.sql`
2. Réexécute le script SQL
3. Vérifie qu'il n'y a pas d'erreur en rouge

### ❌ Je ne vois pas mes utilisateurs
**Solution :**
1. Va dans Supabase > Authentication > Users
2. Rafraîchis la page (F5)
3. Vérifie que tu es dans le bon projet

---

## 📞 Besoin d'Aide ?

Si tu bloques quelque part :
1. Note l'étape où tu bloques
2. Note le message d'erreur exact
3. Fais une capture d'écran
4. Demande-moi de l'aide !

---

## 🎉 Félicitations !

Tu as maintenant :
- ✅ Une base de données en ligne
- ✅ Un système multi-utilisateurs
- ✅ Une authentification sécurisée
- ✅ Une app qui fonctionne !

**Bravo ! 🚀**
