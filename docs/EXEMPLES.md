# 💡 Exemples d'Utilisation - ShopBot v2

## 🎯 Scénarios Pratiques

### Scénario 1: Première Vente avec Nouveau Client

#### Étape 1: Créer un Produit
```
1. Cliquer sur "Nouvelle Annonce"
2. Remplir:
   - Nom: "Nitro Discord 1 Mois"
   - Description: "Abonnement Nitro Discord"
   - Prix: 9.99
   - Prix d'achat: 4.50
   - Stock: 10
3. Cliquer "Créer l'annonce"
```

#### Étape 2: Effectuer la Vente
```
1. Dans Dashboard, trouver le produit
2. Cliquer sur le bouton "-" (vente détaillée)
3. Remplir le formulaire:
   - Nom: Jean Dupont
   - Email: jean@example.com
   - Téléphone: +33 6 12 34 56 78
   - Adresse: Paris
   - Quantité: 1
4. Cliquer "Confirmer la vente"
```

#### Résultat Automatique
- ✅ Client créé automatiquement
- ✅ Vente enregistrée dans l'historique
- ✅ Stock mis à jour (10 → 9)
- ✅ Statistiques client mises à jour
- ✅ Points de fidélité ajoutés (si activé)
- ✅ Notification de vente générée
- ✅ Toast de confirmation affiché

---

### Scénario 2: Client VIP Régulier

#### Configuration Initiale
```
1. Aller dans "Clients"
2. Trouver le client
3. Cliquer sur "Modifier"
4. Ajouter le tag "VIP"
5. Ajouter une note: "Client fidèle, -10% sur tout"
6. Sauvegarder
```

#### Lors d'une Vente
```
1. Effectuer la vente normalement
2. Le système reconnaît automatiquement le client
3. Les statistiques se mettent à jour:
   - Total dépensé augmente
   - Nombre d'achats augmente
   - Points de fidélité ajoutés
   - Date dernier achat mise à jour
```

#### Suivi
```
1. Aller dans "Clients"
2. Filtrer par tag "VIP"
3. Voir tous les clients VIP
4. Consulter leur historique d'achats
5. Envoyer une offre spéciale (bouton message)
```

---

### Scénario 3: Gestion du Stock Bas

#### Configuration
```
1. Aller dans "Paramètres"
2. Définir le seuil global: 5 unités
3. Pour un produit spécifique:
   - Modifier le produit
   - Définir seuil personnalisé: 10 unités
```

#### Fonctionnement Automatique
```
Quand le stock atteint le seuil:
1. ✅ Notification automatique créée
2. ✅ Alerte visible dans "Notifications"
3. ✅ Produit affiché dans "Analytiques" > Stock Bas
4. ✅ Toast d'alerte (si activé)
```

#### Action
```
1. Voir la notification
2. Cliquer pour aller au produit
3. Réapprovisionner:
   - Aller dans "Gestion Stock"
   - Cliquer "+10" pour ajouter 10 unités
   - Stock mis à jour automatiquement
```

---

### Scénario 4: Programme de Fidélité

#### Activation
```
1. Aller dans "Paramètres"
2. Activer "Programme de Fidélité"
3. Configurer: 10 points par euro de profit
```

#### Exemple de Calcul
```
Vente:
- Prix de vente: 50€
- Prix d'achat: 30€
- Profit: 20€

Points gagnés:
- 20€ × (10 points / 100) = 2 points

Client reçoit: 2 points de fidélité
```

#### Utilisation
```
1. Voir les points dans la fiche client
2. Créer des récompenses manuellement:
   - 100 points = -10% sur prochaine commande
   - 500 points = Produit gratuit
```

---

### Scénario 5: Analytiques Mensuelles

#### Consulter les Stats
```
1. Aller dans "Analytiques"
2. Voir les cartes:
   - Revenu total: 1,234.56€
   - Croissance: +15.3% ce mois
   - Ventes: 45 ce mois
   - Clients: 23 actifs
```

#### Top Produits
```
Top 5 ce mois:
1. Nitro Discord - 15 ventes - 82.35€
2. Compte Steam - 8 ventes - 200.00€
3. VPN Premium - 12 ventes - 144.00€
4. Spotify Premium - 10 ventes - 49.90€
5. Netflix 4K - 6 ventes - 71.94€
```

#### Actions
```
1. Identifier les produits performants
2. Augmenter le stock des top produits
3. Créer des promotions sur les moins vendus
4. Annoncer les nouveautés sur Discord
```

---

### Scénario 6: Annonce Discord

#### Configuration Webhook
```
1. Aller dans "Paramètres" > "Bots"
2. Créer un nouveau profil:
   - Nom: "Annonces Produits"
   - Bot Name: "ShopBot"
   - Server: "Ma Boutique"
   - Channel: "#annonces"
   - Webhook URL: [votre webhook Discord]
3. Tester la connexion
```

#### Annoncer un Produit
```
1. Dans Dashboard, trouver le produit
2. Cliquer sur l'icône mégaphone
3. Sélectionner les destinations
4. Cliquer "Diffuser"
```

#### Résultat Discord
```
Embed Discord avec:
- 🚀 Titre du produit
- 📝 Description
- 💰 Prix (avec promo si applicable)
- 📦 Stock disponible
- 🖼️ Image du produit
- ⏰ Timestamp
- 🎨 Couleur du thème
```

---

### Scénario 7: Multi-Boutiques

#### Créer une Nouvelle Boutique
```
1. Cliquer sur le logo en haut de la sidebar
2. Cliquer "Nouvelle Boutique"
3. Entrer le nom: "Boutique Gaming"
4. La boutique est créée avec:
   - Produits vides
   - Paramètres par défaut
   - Historique vide
```

#### Basculer entre Boutiques
```
1. Cliquer sur le logo
2. Sélectionner la boutique
3. Toutes les données changent:
   - Produits
   - Clients
   - Historique
   - Statistiques
   - Paramètres
```

#### Cas d'Usage
```
Boutique 1: "Comptes Gaming"
- Produits: Comptes Steam, Epic, etc.
- Clients: Gamers
- Thème: Bleu gaming

Boutique 2: "Services Premium"
- Produits: VPN, Streaming, etc.
- Clients: Professionnels
- Thème: Violet professionnel
```

---

### Scénario 8: Export/Import de Données

#### Export Régulier
```
1. Aller dans "Paramètres"
2. Cliquer "Export"
3. Fichier téléchargé: shopbot-backup-2024-04-27.json
4. Sauvegarder dans un lieu sûr
```

#### Import après Problème
```
1. Aller dans "Paramètres"
2. Cliquer "Import"
3. Sélectionner le fichier de backup
4. Confirmer l'import
5. Recharger la page
6. Toutes les données sont restaurées
```

---

### Scénario 9: Recherche Avancée

#### Recherche de Produits
```
Dashboard:
1. Taper dans la barre de recherche: "nitro"
2. Résultats filtrés en temps réel
3. Affiche tous les produits contenant "nitro"
```

#### Recherche de Clients
```
Clients:
1. Taper: "jean"
2. Recherche dans:
   - Noms
   - Emails
   - Téléphones
3. Résultats instantanés
```

#### Filtres Combinés
```
Clients:
1. Rechercher: "paris"
2. Filtrer par tag: "VIP"
3. Résultat: Tous les VIP de Paris
```

---

### Scénario 10: Personnalisation Complète

#### Thème Sombre Violet
```
1. Paramètres > Design
2. Couleur Secondaire: Violet
3. Apparence Menu: Abysse
4. Effet: Matrix
5. Arrondi: Complet
```

#### Thème Clair Emerald
```
1. Couleur Secondaire: Emerald
2. Apparence Menu: Acier
3. Effet: Bulles
4. Arrondi: Moyen
```

#### Fond Personnalisé
```
1. Image de fond: [URL image]
2. Opacité: 30%
3. Effet: Étoiles
4. Résultat: Image visible avec étoiles par-dessus
```

---

## 🎓 Bonnes Pratiques

### Gestion Quotidienne
```
Matin:
1. Consulter les notifications
2. Vérifier les alertes de stock
3. Voir les ventes de la veille

Midi:
1. Traiter les ventes
2. Répondre aux clients
3. Mettre à jour le stock

Soir:
1. Consulter les analytiques
2. Planifier les réapprovisionnements
3. Exporter les données (backup)
```

### Gestion Hebdomadaire
```
Lundi:
1. Analyser les stats de la semaine
2. Identifier les top produits
3. Planifier les promotions

Mercredi:
1. Vérifier les stocks
2. Commander les réapprovisionnements
3. Mettre à jour les prix

Vendredi:
1. Annoncer les nouveautés
2. Envoyer les offres aux VIP
3. Préparer le weekend
```

### Gestion Mensuelle
```
Début de mois:
1. Exporter les données du mois précédent
2. Analyser les tendances
3. Ajuster la stratégie

Mi-mois:
1. Vérifier les objectifs
2. Ajuster les stocks
3. Créer des promotions

Fin de mois:
1. Bilan complet
2. Statistiques détaillées
3. Planification mois suivant
```

---

## 💡 Astuces Avancées

### Astuce 1: Tags Intelligents
```
Créer des tags stratégiques:
- "VIP" → Clients importants
- "Régulier" → Achats fréquents
- "Nouveau" → Premiers achats
- "Fidèle" → Programme fidélité
- "Entreprise" → Clients B2B
- "Influenceur" → Partenariats
```

### Astuce 2: Notes Clients
```
Utiliser les notes pour:
- Préférences du client
- Historique de communication
- Demandes spéciales
- Problèmes rencontrés
- Opportunités de vente
```

### Astuce 3: Seuils Personnalisés
```
Adapter les seuils par type:
- Produits populaires: Seuil 20
- Produits moyens: Seuil 10
- Produits rares: Seuil 5
- Produits sur commande: Seuil 0
```

### Astuce 4: Analytiques Prédictives
```
Utiliser les tendances pour:
- Prévoir les ruptures de stock
- Anticiper les pics de vente
- Optimiser les commandes
- Planifier les promotions
```

### Astuce 5: Automatisation
```
Laisser le système gérer:
- Création de clients
- Calcul de fidélité
- Alertes de stock
- Notifications de ventes
- Mise à jour des stats
```

---

## 🎯 Objectifs Mesurables

### Objectif 1: Augmenter les Ventes
```
Stratégie:
1. Identifier les top produits (Analytiques)
2. Augmenter leur visibilité (Annonces Discord)
3. Créer des bundles
4. Offrir des promotions aux VIP

Mesure:
- Ventes mensuelles: +20%
- Panier moyen: +15%
```

### Objectif 2: Fidéliser les Clients
```
Stratégie:
1. Activer le programme de fidélité
2. Taguer les clients réguliers
3. Envoyer des offres personnalisées
4. Récompenser les achats

Mesure:
- Taux de retour: +30%
- Clients VIP: +50%
```

### Objectif 3: Optimiser le Stock
```
Stratégie:
1. Configurer les alertes
2. Analyser les tendances
3. Anticiper les ruptures
4. Optimiser les commandes

Mesure:
- Ruptures de stock: -80%
- Rotation du stock: +40%
```

---

**Utilisez ces exemples comme guide pour exploiter pleinement ShopBot v2 ! 🚀**
