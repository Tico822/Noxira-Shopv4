# Guide Utilisateur - Système d'Authentification

## 🚀 Démarrage Rapide

### Première Utilisation (Devenir Propriétaire)

1. **Ouvrir l'application**
   - Vous verrez l'écran de connexion

2. **Cliquer sur "INSCRIPTION"**
   - Remplir votre nom complet
   - Entrer votre email
   - Choisir un mot de passe (minimum 6 caractères)
   - Cliquer sur "S'INSCRIRE"

3. **🎉 Félicitations !**
   - Vous êtes maintenant le **Propriétaire** de la boutique
   - Vous avez accès à TOUTES les fonctionnalités
   - Vous pouvez gérer tous les utilisateurs

---

## 👥 Ajouter des Utilisateurs

### En tant que Propriétaire

1. **Demander aux nouveaux utilisateurs de s'inscrire**
   - Ils vont sur l'écran de connexion
   - Cliquent sur "INSCRIPTION"
   - Remplissent le formulaire
   - Ils reçoivent automatiquement le rôle "Client"

2. **Attribuer les bons rôles**
   - Allez dans le menu "UTILISATEURS" (visible uniquement pour vous)
   - Trouvez l'utilisateur dans la liste
   - Changez son rôle via le menu déroulant
   - Le changement est immédiat !

---

## 🎭 Les Différents Rôles

### 🔴 Admin (Propriétaire)
**Accès complet à tout**
- ✅ Tableau de bord
- ✅ Gestion du stock
- ✅ Analytiques
- ✅ Statistiques
- ✅ Clients
- ✅ Historique
- ✅ Notifications
- ✅ Nouvelle annonce
- ✅ Paramètres
- ✅ **Gestion des utilisateurs**

### 🟠 Vendeur
**Peut gérer les ventes et produits**
- ✅ Tableau de bord
- ✅ Gestion du stock
- ✅ Nouvelle annonce
- ✅ Historique
- ✅ Créer des ventes
- ✅ Annoncer des produits
- ❌ Pas d'accès aux paramètres
- ❌ Pas d'accès à la gestion des utilisateurs

### 🟡 Spectateur
**Consultation uniquement**
- ✅ Tableau de bord
- ✅ Historique
- ✅ Statistiques
- ✅ Voir les profits
- ❌ Ne peut PAS modifier le stock
- ❌ Ne peut PAS créer de ventes
- ❌ Ne peut PAS modifier les paramètres

### 🟢 Client
**Accès minimal**
- ✅ Tableau de bord (lecture seule)
- ✅ Historique (lecture seule)
- ❌ Aucune autre fonctionnalité

---

## 🔐 Connexion et Déconnexion

### Se Connecter
1. Entrer votre email
2. Entrer votre mot de passe
3. Cliquer sur "SE CONNECTER"
4. Vous êtes redirigé vers le tableau de bord

### Se Déconnecter
1. Regarder en bas de la sidebar (menu de gauche)
2. Cliquer sur le bouton rouge "DÉCONNEXION"
3. Vous êtes redirigé vers l'écran de connexion

---

## 📱 Interface Utilisateur

### Sidebar (Menu de Gauche)

**En haut:**
- Logo de la boutique
- Sélecteur de boutique

**Au milieu:**
- Menu avec UNIQUEMENT les vues autorisées
- Les autres vues sont automatiquement cachées

**En bas:**
- **Votre avatar** (première lettre de votre nom)
- **Votre nom**
- **Votre email**
- **Bouton de déconnexion** (rouge)
- Bouton pour réduire/agrandir la sidebar
- Indicateur "ShopBot v2 - Connecté"

### Vue Utilisateurs (Admin uniquement)

**Informations affichées:**
- Avatar coloré selon le rôle
- Nom de l'utilisateur
- Email
- Date d'inscription
- Badge "Propriétaire" pour le premier utilisateur
- Badge "Vous" pour votre compte

**Actions possibles:**
- Changer le rôle (menu déroulant)
- Supprimer l'utilisateur (sauf le propriétaire)

**Groupement:**
- Les utilisateurs sont groupés par rôle
- Compteur du nombre d'utilisateurs par rôle

---

## ⚠️ Règles Importantes

### Protection du Propriétaire
- ❌ Le propriétaire **NE PEUT PAS** être supprimé
- ❌ Le propriétaire **NE PEUT PAS** changer son propre rôle
- ✅ Le propriétaire a **TOUJOURS** tous les droits
- ℹ️ Message "Non modifiable" affiché dans la liste

### Sécurité
- 🔒 Chaque utilisateur ne voit QUE ce qu'il a le droit de voir
- 🔒 Impossible d'accéder à une vue sans permission
- 🔒 Les actions sont vérifiées côté application
- 🔒 La session est sauvegardée localement

### Multi-Boutiques
- 👥 Chaque boutique a ses propres utilisateurs
- 🔄 Changer de boutique ne vous déconnecte pas
- 📊 Les utilisateurs sont indépendants entre boutiques

---

## 🎯 Cas d'Usage Typiques

### Cas 1: Boutique Solo
**Vous êtes seul à gérer votre boutique**
- Créez votre compte (vous devenez propriétaire)
- Utilisez toutes les fonctionnalités
- Pas besoin d'ajouter d'autres utilisateurs

### Cas 2: Boutique avec Employés
**Vous avez des vendeurs**
1. Créez votre compte (propriétaire)
2. Demandez à vos vendeurs de s'inscrire
3. Changez leur rôle de "Client" à "Vendeur"
4. Ils peuvent maintenant gérer les ventes et le stock
5. Vous gardez le contrôle des paramètres et utilisateurs

### Cas 3: Boutique avec Comptable
**Vous voulez donner accès en lecture seule**
1. Créez votre compte (propriétaire)
2. Demandez au comptable de s'inscrire
3. Changez son rôle de "Client" à "Spectateur"
4. Il peut consulter les stats et l'historique
5. Il ne peut rien modifier

### Cas 4: Boutique avec Clients
**Vous voulez que vos clients voient leur historique**
1. Créez votre compte (propriétaire)
2. Demandez aux clients de s'inscrire
3. Laissez-les avec le rôle "Client"
4. Ils peuvent voir le dashboard et leur historique
5. Ils n'ont accès à rien d'autre

---

## 🆘 Problèmes Courants

### "Email ou mot de passe incorrect"
- ✅ Vérifiez que l'email est correct
- ✅ Vérifiez que le mot de passe est correct
- ✅ Le mot de passe est sensible à la casse (majuscules/minuscules)

### "Cet email est déjà utilisé"
- ℹ️ Un compte existe déjà avec cet email
- ✅ Utilisez la connexion au lieu de l'inscription
- ✅ Ou utilisez un autre email

### "Je ne vois pas certains menus"
- ℹ️ C'est normal ! Vous ne voyez que ce que votre rôle autorise
- ✅ Demandez au propriétaire de changer votre rôle
- ✅ Vérifiez votre rôle dans la vue "Utilisateurs" (si vous y avez accès)

### "Je ne peux pas modifier un utilisateur"
- ℹ️ Seul le propriétaire peut gérer les utilisateurs
- ℹ️ Le propriétaire ne peut pas être modifié
- ✅ Connectez-vous avec le compte propriétaire

### "Je suis déconnecté après un rechargement"
- ⚠️ Vérifiez que votre navigateur autorise localStorage
- ⚠️ Vérifiez que vous n'êtes pas en navigation privée
- ✅ Reconnectez-vous normalement

---

## 💡 Astuces

### Raccourcis
- **Sidebar réduite**: Survolez les icônes pour voir les noms
- **Changement rapide**: Le changement de rôle est immédiat
- **Multi-onglets**: Vous pouvez ouvrir plusieurs onglets avec le même compte

### Bonnes Pratiques
- 🔐 Utilisez un mot de passe fort (minimum 8 caractères recommandé)
- 📧 Utilisez un email valide pour la récupération future
- 👥 Attribuez le rôle minimum nécessaire à chaque utilisateur
- 🔄 Changez les rôles selon l'évolution des besoins
- 🗑️ Supprimez les comptes inutilisés

### Organisation
- **Admin**: Vous uniquement (propriétaire)
- **Vendeur**: Employés de confiance qui gèrent les ventes
- **Spectateur**: Comptables, superviseurs, consultants
- **Client**: Clients finaux, accès minimal

---

## 📞 Support

### En cas de problème
1. Vérifiez ce guide
2. Vérifiez la documentation technique (AUTHENTICATION_SYSTEM.md)
3. Vérifiez les logs de la console navigateur (F12)
4. Contactez le support technique

### Informations utiles pour le support
- Votre rôle actuel
- Le message d'erreur exact
- Les étapes pour reproduire le problème
- Capture d'écran si possible

---

## 🎉 Profitez de ShopBot v2 !

Votre système d'authentification est maintenant configuré et prêt à l'emploi.

**Bon commerce ! 🚀**
