# 🚀 Guide d'Installation Supabase pour ShopBot v2

## 📋 Ce que tu vas avoir après

✅ **Base de données en ligne** - Toutes les données dans le cloud
✅ **Multi-utilisateurs** - Plusieurs personnes peuvent utiliser l'app en même temps
✅ **Authentification sécurisée** - Mots de passe hachés automatiquement
✅ **Synchronisation automatique** - Tout le monde voit les mêmes données en temps réel
✅ **Gratuit** - 500 MB de base de données + 2 GB de stockage gratuits
✅ **Compatible Vercel** - Fonctionne parfaitement ensemble

---

## 🎯 Étape 1 : Créer un Compte Supabase (5 minutes)

### 1.1 Inscription
1. Va sur **https://supabase.com**
2. Clique sur **"Start your project"**
3. Connecte-toi avec **GitHub** (recommandé) ou email

### 1.2 Créer un Projet
1. Clique sur **"New Project"**
2. Remplis les informations :
   - **Name** : `shopbot-v2` (ou ce que tu veux)
   - **Database Password** : Choisis un mot de passe FORT (note-le quelque part !)
   - **Region** : Choisis le plus proche de toi (ex: Europe West pour la France)
   - **Pricing Plan** : Laisse sur **"Free"**
3. Clique sur **"Create new project"**
4. ⏳ Attends 2-3 minutes que le projet se crée

---

## 🗄️ Étape 2 : Configurer la Base de Données (5 minutes)

### 2.1 Ouvrir l'Éditeur SQL
1. Dans ton projet Supabase, va dans le menu de gauche
2. Clique sur **"SQL Editor"**
3. Clique sur **"New query"**

### 2.2 Exécuter le Script SQL
1. Ouvre le fichier **`supabase-setup.sql`** (dans ton projet)
2. **COPIE TOUT** le contenu du fichier
3. **COLLE** dans l'éditeur SQL de Supabase
4. Clique sur **"Run"** (en bas à droite)
5. ✅ Tu devrais voir "Success. No rows returned"

### 2.3 Vérifier que ça a marché
1. Va dans **"Table Editor"** (menu de gauche)
2. Tu devrais voir ces tables :
   - ✅ shops
   - ✅ user_profiles
   - ✅ products
   - ✅ customers
   - ✅ sales
   - ✅ notifications

---

## 🔑 Étape 3 : Récupérer tes Clés (2 minutes)

### 3.1 Trouver tes Clés
1. Va dans **"Settings"** (icône engrenage en bas à gauche)
2. Clique sur **"API"**
3. Tu vas voir 2 informations importantes :

**Project URL** (ressemble à ça) :
```
https://abcdefghijklmnop.supabase.co
```

**anon public** (clé publique, ressemble à ça) :
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTYzMjc1ODQwMCwiZXhwIjoxOTQ4MzM0NDAwfQ.abcdefghijklmnopqrstuvwxyz123456789
```

### 3.2 Créer le Fichier .env
1. Dans ton projet (dossier racine), crée un fichier nommé **`.env`**
2. Copie ce contenu et **REMPLACE** avec tes vraies valeurs :

```env
VITE_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. **SAUVEGARDE** le fichier

⚠️ **IMPORTANT** : Ne partage JAMAIS ce fichier ! Il est déjà dans `.gitignore`

---

## 🔐 Étape 4 : Configurer l'Authentification (3 minutes)

### 4.1 Activer l'Authentification par Email
1. Va dans **"Authentication"** (menu de gauche)
2. Clique sur **"Providers"**
3. Trouve **"Email"** et vérifie qu'il est activé (toggle vert)

### 4.2 Désactiver la Confirmation Email (Optionnel)
Pour faciliter les tests, tu peux désactiver la confirmation email :

1. Va dans **"Authentication"** > **"Providers"**
2. Clique sur **"Email"**
3. **DÉSACTIVE** "Confirm email"
4. Clique sur **"Save"**

⚠️ En production, réactive-le pour plus de sécurité !

### 4.3 Configurer l'URL du Site
1. Va dans **"Authentication"** > **"URL Configuration"**
2. Dans **"Site URL"**, mets :
   - Pour le développement : `http://localhost:5173`
   - Pour la production : ton URL Vercel (ex: `https://shopbot.vercel.app`)
3. Clique sur **"Save"**

---

## 💻 Étape 5 : Tester en Local (5 minutes)

### 5.1 Installer les Dépendances
```bash
npm install
```

### 5.2 Lancer l'App
```bash
npm run dev
```

### 5.3 Tester l'Inscription
1. Ouvre l'app dans ton navigateur
2. Clique sur **"INSCRIPTION"**
3. Remplis :
   - Nom : `Admin Test`
   - Email : `admin@test.com`
   - Mot de passe : `test123456`
4. Clique sur **"S'INSCRIRE"**

### 5.4 Vérifier dans Supabase
1. Va dans Supabase > **"Authentication"** > **"Users"**
2. Tu devrais voir ton utilisateur ! ✅
3. Va dans **"Table Editor"** > **"user_profiles"**
4. Tu devrais voir ton profil ! ✅

### 5.5 Tester avec un 2ème Utilisateur
1. Déconnecte-toi
2. Inscris un 2ème utilisateur
3. Connecte-toi avec le 1er utilisateur
4. Va dans **"Utilisateurs"**
5. Tu devrais voir les 2 utilisateurs ! ✅

---

## 🚀 Étape 6 : Déployer sur Vercel (5 minutes)

### 6.1 Préparer le Build
```bash
npm run build
```

### 6.2 Déployer sur Vercel
1. Va sur **https://vercel.com**
2. Connecte ton repo GitHub
3. Clique sur **"Import"**
4. **IMPORTANT** : Ajoute les variables d'environnement :
   - Clique sur **"Environment Variables"**
   - Ajoute `VITE_SUPABASE_URL` avec ta valeur
   - Ajoute `VITE_SUPABASE_ANON_KEY` avec ta valeur
5. Clique sur **"Deploy"**

### 6.3 Mettre à Jour l'URL dans Supabase
1. Une fois déployé, copie ton URL Vercel (ex: `https://shopbot.vercel.app`)
2. Va dans Supabase > **"Authentication"** > **"URL Configuration"**
3. Mets ton URL Vercel dans **"Site URL"**
4. Ajoute aussi dans **"Redirect URLs"** :
   - `https://shopbot.vercel.app/**`
5. Clique sur **"Save"**

---

## ✅ Vérification Finale

### Checklist
- [ ] Projet Supabase créé
- [ ] Script SQL exécuté (6 tables créées)
- [ ] Fichier `.env` créé avec les bonnes clés
- [ ] Authentification configurée
- [ ] Test en local réussi (inscription + connexion)
- [ ] Déployé sur Vercel
- [ ] URL Vercel configurée dans Supabase

### Test Final
1. Ouvre ton app sur Vercel
2. Inscris-toi
3. Ajoute un produit
4. Ouvre l'app sur un autre PC/navigateur
5. Connecte-toi avec le même compte
6. ✅ Tu devrais voir le produit !

---

## 🎉 C'est Terminé !

Tu as maintenant :
- ✅ Une base de données en ligne
- ✅ Authentification sécurisée
- ✅ Multi-utilisateurs fonctionnel
- ✅ Synchronisation en temps réel
- ✅ Déployé sur Vercel

---

## 🆘 Problèmes Courants

### "Invalid API key"
- ✅ Vérifie que tu as bien copié la clé **anon public** (pas service_role)
- ✅ Vérifie qu'il n'y a pas d'espace avant/après dans le `.env`
- ✅ Redémarre le serveur de dev (`npm run dev`)

### "Failed to fetch"
- ✅ Vérifie que l'URL Supabase est correcte
- ✅ Vérifie que ton projet Supabase est bien démarré
- ✅ Vérifie ta connexion internet

### "Email not confirmed"
- ✅ Va dans Supabase > Authentication > Providers > Email
- ✅ Désactive "Confirm email"
- ✅ Ou vérifie tes emails pour le lien de confirmation

### "Row Level Security policy violation"
- ✅ Vérifie que tu as bien exécuté TOUT le script SQL
- ✅ Va dans Table Editor > Clique sur une table > RLS doit être activé
- ✅ Vérifie que les policies sont créées

### Les données ne se synchronisent pas
- ✅ Vérifie que tu es bien connecté (regarde la console)
- ✅ Recharge la page (F5)
- ✅ Vérifie dans Supabase Table Editor que les données sont bien là

---

## 📞 Besoin d'Aide ?

1. Vérifie la console du navigateur (F12) pour les erreurs
2. Vérifie les logs Supabase (Dashboard > Logs)
3. Relis ce guide étape par étape
4. Contacte-moi avec le message d'erreur exact

---

## 🔄 Prochaines Étapes (Optionnel)

### Améliorer la Sécurité
- [ ] Activer la confirmation email
- [ ] Configurer les templates d'email
- [ ] Ajouter l'authentification à 2 facteurs
- [ ] Configurer les politiques RLS plus finement

### Ajouter des Fonctionnalités
- [ ] Réinitialisation de mot de passe
- [ ] Notifications en temps réel (Supabase Realtime)
- [ ] Upload d'images (Supabase Storage)
- [ ] Backup automatique

---

**Bon courage ! 🚀**
