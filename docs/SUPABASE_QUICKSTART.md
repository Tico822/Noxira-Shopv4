# ⚡ Supabase - Démarrage Rapide (15 minutes)

## 🎯 Ce que tu vas faire

Transformer ton app en système multi-utilisateurs avec base de données en ligne.

---

## 📝 Checklist Rapide

### ☑️ Étape 1 : Créer le Projet Supabase (3 min)
1. Va sur **https://supabase.com**
2. Clique **"Start your project"**
3. Connecte-toi avec GitHub
4. **"New Project"** → Nom: `shopbot-v2`
5. Choisis un mot de passe (note-le !)
6. Région: Europe West
7. **"Create new project"**
8. ⏳ Attends 2-3 minutes

### ☑️ Étape 2 : Configurer la Base de Données (2 min)
1. Menu gauche → **"SQL Editor"**
2. **"New query"**
3. Ouvre le fichier `supabase-setup.sql`
4. Copie TOUT et colle dans l'éditeur
5. Clique **"Run"**
6. ✅ Vérifie : Menu **"Table Editor"** → Tu dois voir 6 tables

### ☑️ Étape 3 : Récupérer les Clés (2 min)
1. Menu gauche → **"Settings"** (engrenage)
2. **"API"**
3. Copie **"Project URL"**
4. Copie **"anon public"** (la clé publique)
5. Crée un fichier `.env` à la racine du projet :
```env
VITE_SUPABASE_URL=https://ton-projet.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### ☑️ Étape 4 : Configurer l'Auth (2 min)
1. Menu **"Authentication"** → **"Providers"**
2. Vérifie que **"Email"** est activé
3. Clique sur **"Email"**
4. **DÉSACTIVE** "Confirm email" (pour les tests)
5. **"Save"**
6. Va dans **"URL Configuration"**
7. **"Site URL"** → `http://localhost:5173`
8. **"Save"**

### ☑️ Étape 5 : Tester (3 min)
```bash
npm install
npm run dev
```
1. Ouvre l'app
2. Inscris-toi avec un email
3. Va dans Supabase → **"Authentication"** → **"Users"**
4. ✅ Tu dois voir ton utilisateur !

### ☑️ Étape 6 : Déployer sur Vercel (3 min)
1. `npm run build`
2. Va sur **vercel.com**
3. Import ton repo
4. **IMPORTANT** : Ajoute les variables d'environnement :
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. **"Deploy"**
6. Copie l'URL Vercel
7. Retourne dans Supabase → **"Authentication"** → **"URL Configuration"**
8. Mets ton URL Vercel dans **"Site URL"**
9. Ajoute dans **"Redirect URLs"** : `https://ton-url.vercel.app/**`

---

## ✅ Test Final

1. Ouvre ton app sur Vercel
2. Inscris-toi
3. Ajoute un produit
4. Ouvre l'app sur un autre PC
5. Connecte-toi avec le même compte
6. ✅ Tu vois le produit ? **C'EST BON !** 🎉

---

## 🆘 Problème ?

### Erreur "Invalid API key"
→ Vérifie le fichier `.env`, redémarre `npm run dev`

### Erreur "Failed to fetch"
→ Vérifie l'URL Supabase dans `.env`

### "Email not confirmed"
→ Désactive la confirmation email dans Supabase

### Autre problème
→ Ouvre le guide complet : `GUIDE_SUPABASE.md`

---

## 📚 Fichiers Créés

- ✅ `src/lib/supabase.ts` - Configuration Supabase
- ✅ `supabase-setup.sql` - Script de création des tables
- ✅ `.env.example` - Exemple de configuration
- ✅ `GUIDE_SUPABASE.md` - Guide détaillé complet
- ✅ `SUPABASE_QUICKSTART.md` - Ce fichier

---

## 🎉 Résultat

Après ces 15 minutes, tu auras :
- ✅ Base de données en ligne
- ✅ Authentification sécurisée (mots de passe hachés)
- ✅ Multi-utilisateurs fonctionnel
- ✅ Synchronisation automatique
- ✅ Déployé sur Vercel
- ✅ **GRATUIT** (500 MB de BDD)

**C'est parti ! 🚀**
