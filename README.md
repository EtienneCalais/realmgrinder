# 🏰 Royaume Éternel

Un jeu incrémental/idle immersif où vous bâtissez votre royaume, combattez des ennemis et réincarnez pour devenir plus puissant !

![Version](https://img.shields.io/badge/version-1.2-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Fonctionnalités

### 🎮 Système de Jeu
- **Combat dynamique** : Affrontez des ennemis de difficulté croissante et des boss
- **Construction de royaume** : 10 types de bâtiments avec bonus uniques
- **Système de prestige** : Réincarnez pour des bonus permanents
- **Visualisation territoriale** : Votre royaume évolue visuellement avec vos constructions

### 🏗️ Types de Bâtiments

**Économiques** 🌾
- Ferme : Production d'or de base
- Mine : Production d'or avancée
- Scierie : Production de bois
- Marché : Multiplicateur de commerce

**Militaires** ⚔️
- Caserne : Bonus d'attaque
- Champ de Tir : Bonus de défense
- Forteresse : Défense massive

**Magiques** 🔮
- Temple : Production de mana
- Académie : Recherche et améliorations
- Tour de Sorcier : Puissance magique

### 🗺️ Système de Territoires
- **5 stades d'évolution** pour chaque type de bâtiment
- Visualisation SVG détaillée et animée
- Progression visuelle basée sur le nombre de constructions
- Légende interactive avec compteurs en temps réel

## 🚀 Démarrage Rapide

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Edge)
- Node.js (pour le serveur de développement)

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/VOTRE-USERNAME/realmgrinder.git
cd realmgrinder

# Lancer le serveur de développement
npx serve . -p 8080
```

Ouvrez votre navigateur à `http://localhost:8080`

### Sans installation
Ouvrez simplement `index.html` directement dans votre navigateur !

## 🎯 Comment Jouer

1. **Combattez** des ennemis pour gagner de l'or
2. **Achetez** des bâtiments pour augmenter votre production
3. **Améliorez** votre royaume avec des upgrades
4. **Réincarnez** pour des bonus permanents quand vous êtes prêt
5. **Explorez** la carte de votre royaume dans l'onglet Royaume

## 🛠️ Technologies

- **HTML5/CSS3** : Interface utilisateur
- **JavaScript Vanilla** : Logique du jeu (aucune dépendance externe)
- **SVG** : Visualisations du royaume
- **LocalStorage** : Sauvegarde automatique

## 📁 Structure du Projet

```
realmgrinder/
├── index.html          # Page principale
├── styles.css          # Styles globaux
├── territory-styles.css # Styles des territoires
├── data.js             # Données du jeu (bâtiments, ennemis)
├── game.js             # Boucle principale et logique du jeu
├── resources.js        # Gestion des ressources
├── buildings.js        # Système de bâtiments
├── combat.js           # Système de combat
├── prestige.js         # Système de réincarnation
├── territory.js        # Visualisation des territoires
├── ui.js               # Interface utilisateur
├── ui-territory.js     # UI extensions pour territoires
└── animations.js       # Effets visuels
```

## 🔄 Mises à Jour Récentes (v1.2)

- ✅ Système de territoires complet avec 10 types de bâtiments
- ✅ Évolution visuelle progressive (5 stades par bâtiment)
- ✅ Correction du bug de l'or du combat
- ✅ Modales de confirmation pour reset et prestige
- ✅ Correction de l'exploit du spam de prestige
- ✅ Légende interactive avec compteurs

## 🐛 Bugs Connus

Aucun bug critique connu ! Le jeu est stable et prêt à jouer.

## 📝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation
- Soumettre des pull requests

## 📄 License

MIT License - Voir le fichier LICENSE pour plus de détails

## 🙏 Remerciements

Créé avec passion pour la communauté des jeux incrémentaux !

---

**Bon jeu et que votre royaume prospère ! 👑**
