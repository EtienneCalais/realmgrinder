// Main Game Engine
class Game {
    constructor() {
        // Managers
        this.resourceManager = new ResourceManager();
        this.buildingManager = new BuildingManager(this.resourceManager);
        this.combatManager = new CombatManager(this.resourceManager);
        this.prestigeManager = new PrestigeManager(this.resourceManager);
        this.kingdomManager = new KingdomManager();
        this.territoryManager = new TerritoryManager();
        this.animationManager = new AnimationManager();
        this.uiManager = new UIManager(this);

        // Game state
        this.playTime = 0;
        this.lastSaveTime = Date.now();
        this.lastTickTime = Date.now();
        this.autoSaveEnabled = true;
        this.particlesEnabled = true;

        // Game loop
        this.running = false;
        this.tickRate = 1000 / 60; // 60 FPS
    }

    // Initialiser le jeu
    init() {
        console.log('🎮 Initialisation de Royaume Éternel...');

        this.animationManager.init();
        this.territoryManager.initializeTerritories();
        this.uiManager.init();

        // Charger la sauvegarde
        this.load();

        // Appliquer les bonus de prestige
        this.applyPrestigeBonuses();

        // Démarrer la boucle de jeu
        this.start();

        // Auto-sauvegarde toutes les 30 secondes
        setInterval(() => {
            if (this.autoSaveEnabled) {
                this.save();
            }
        }, 30000);

        console.log('✅ Jeu initialisé avec succès!');
    }

    // Démarrer la boucle de jeu
    start() {
        this.running = true;
        this.lastTickTime = Date.now();
        this.gameLoop();
    }

    // Boucle de jeu principale
    gameLoop() {
        if (!this.running) return;

        const now = Date.now();
        const deltaTime = (now - this.lastTickTime) / 1000; // Convertir en secondes
        this.lastTickTime = now;

        // Mise à jour du jeu
        this.update(deltaTime);

        // Continuer la boucle
        requestAnimationFrame(() => this.gameLoop());
    }

    // Mise à jour du jeu
    update(deltaTime) {
        // Limiter le delta time pour éviter de gros sauts
        deltaTime = Math.min(deltaTime, 0.1);

        // Mettre à jour les ressources
        this.resourceManager.update(deltaTime);

        // Mettre à jour le temps de jeu
        this.playTime += deltaTime;

        // Mettre à jour l'UI (pas à chaque frame pour économiser les performances)
        if (Math.random() < 0.1) { // ~6 fois par seconde
            this.uiManager.update();
        }
    }

    // Acheter un bâtiment
    purchaseBuilding(buildingId) {
        const buildingData = GameData.buildings[buildingId];

        if (!buildingData) return;

        if (this.buildingManager.purchase(buildingId)) {
            this.animationManager.showBuildingPurchase(buildingId);
            this.uiManager.update();

            // Placer visuellement dans le royaume
            this.kingdomManager.placeBuilding(buildingId, buildingData);
        }
    }

    // Acheter une amélioration
    purchaseUpgrade(upgradeId) {
        const upgradeData = GameData.upgrades[upgradeId];
        if (!upgradeData) return;

        if (this.buildingManager.purchaseUpgrade(upgradeId)) {
            // Gérer les effets spéciaux
            switch (upgradeData.effect.type) {
                case 'unlock':
                    if (upgradeData.effect.target === 'kingdom_expansion') {
                        this.kingdomManager.expandGrid(7);
                        this.uiManager.showMessage('🗺️ Royaume agrandi à 7x7!');
                    } else if (upgradeData.effect.target === 'mega_expansion') {
                        this.kingdomManager.expandGrid(10);
                        this.uiManager.showMessage('🌍 Royaume agrandi à 10x10!');
                    }
                    break;
            }

            this.uiManager.update();
            this.uiManager.showMessage(`Amélioration "${upgradeData.name}" achetée!`);
        }
    }

    // Attaquer
    attack() {
        const bonuses = this.buildingManager.getCombatBonuses();
        const result = this.combatManager.attack(bonuses);

        if (!result) return;

        // Afficher les dégâts
        this.animationManager.showCombatDamage(result.playerDamage, true);

        // Log de combat
        this.uiManager.addCombatLog(`Vous infligez ${Math.floor(result.playerDamage)} dégâts`, 'damage');

        if (result.enemyDamage > 0) {
            this.uiManager.addCombatLog(`L'ennemi vous inflige ${Math.floor(result.enemyDamage)} dégâts`);
        }

        // Victoire
        if (result.enemyDefeated) {
            this.animationManager.showVictory(result.rewards);
            this.uiManager.addCombatLog(`Victoire! +${Math.floor(result.rewards.gold)} or`, 'victory');

            if (this.combatManager.currentEnemy.isBoss) {
                this.uiManager.showMessage('🎉 Boss vaincu! Récompenses doublées!');
            }
        }

        this.uiManager.update();
    }

    // Activer/désactiver l'auto-attaque
    toggleAutoAttack() {
        const bonuses = this.buildingManager.getCombatBonuses();
        const enabled = this.combatManager.toggleAutoAttack(bonuses);

        this.uiManager.update();
        this.uiManager.showMessage(`Combat automatique ${enabled ? 'activé' : 'désactivé'}!`);
    }

    // Effectuer le prestige
    performPrestige(skipConfirmation = false) {
        if (!this.prestigeManager.canPrestige()) {
            this.uiManager.showMessage('Pas assez de progression pour réincarner!');
            return;
        }

        if (!skipConfirmation && !confirm('Voulez-vous vraiment réincarner? Cela réinitialisera votre progression!')) {
            return;
        }

        const result = this.prestigeManager.performPrestige();

        // Réinitialiser le jeu
        this.resourceManager.reset(true); // Garder les gemmes
        this.buildingManager.reset();
        this.combatManager.reset();

        // Appliquer les bonus
        this.applyPrestigeBonuses();

        // Mise à jour
        this.uiManager.update();

        // Animation
        this.animationManager.showPrestigeEffect();

        // Message
        this.uiManager.showMessage(`🎉 Réincarnation ${result.level}! +${result.pointsGained} points de prestige!`);
    }

    // Appliquer les bonus de prestige
    applyPrestigeBonuses() {
        const bonuses = this.prestigeManager.getStartBonuses();

        if (bonuses.gold > 0) {
            this.resourceManager.add('gold', bonuses.gold);
        }

        if (bonuses.attack > 0) {
            this.combatManager.applyPrestigeBonuses({ attack: bonuses.attack });
        }

        // Appliquer le multiplicateur global
        const multiplier = this.prestigeManager.getMultiplier();
        // Le multiplicateur sera appliqué lors du calcul de production
    }

    // Sauvegarder
    save() {
        const saveData = {
            version: '1.0.0',
            timestamp: Date.now(),
            playTime: this.playTime,
            resources: this.resourceManager.serialize(),
            buildings: this.buildingManager.serialize(),
            combat: this.combatManager.serialize(),
            prestige: this.prestigeManager.serialize(),
            kingdom: this.kingdomManager.serialize()
        };

        try {
            localStorage.setItem('realmgrinder_save', JSON.stringify(saveData));
            this.lastSaveTime = Date.now();
            console.log('💾 Jeu sauvegardé');
        } catch (e) {
            console.error('❌ Erreur de sauvegarde:', e);
        }
    }

    // Charger
    load() {
        try {
            const saveDataStr = localStorage.getItem('realmgrinder_save');

            if (!saveDataStr) {
                console.log('📁 Aucune sauvegarde trouvée, nouvelle partie');
                return;
            }

            const saveData = JSON.parse(saveDataStr);

            // Charger les données
            if (saveData.playTime) {
                this.playTime = saveData.playTime;
            }

            if (saveData.resources) {
                this.resourceManager.deserialize(saveData.resources);
            }

            if (saveData.buildings) {
                this.buildingManager.deserialize(saveData.buildings);
            }

            if (saveData.combat) {
                this.combatManager.deserialize(saveData.combat);
            }

            if (saveData.prestige) {
                this.prestigeManager.deserialize(saveData.prestige);
            }

            if (saveData.kingdom) {
                this.kingdomManager.deserialize(saveData.kingdom);
            }

            // Calculer les gains hors-ligne
            const timeAway = (Date.now() - saveData.timestamp) / 1000;

            if (timeAway > 60) { // Plus d'une minute
                const offlineGains = this.resourceManager.calculateOfflineGains(timeAway);

                console.log('⏰ Gains hors-ligne calculés:', offlineGains);

                // Afficher un message
                setTimeout(() => {
                    const minutes = Math.floor(offlineGains.time / 60);
                    this.uiManager.showMessage(`Vous étiez absent ${minutes} minutes. Gains hors-ligne reçus!`);
                }, 1000);
            }

            console.log('✅ Save complete chargée');
        } catch (e) {
            console.error('❌ Erreur de chargement:', e);
        }
    }

    // Réinitialisation complète
    hardReset() {
        // Désactiver la sauvegarde avant de recharger
        this.isResetting = true;
        localStorage.removeItem('realmgrinder_save');
        location.reload();
    }
}

// Initialisation globale
let game;

window.addEventListener('DOMContentLoaded', () => {
    game = new Game();
    game.init();
});

// Sauvegarder avant de quitter (sauf si reset en cours)
window.addEventListener('beforeunload', () => {
    if (game && !game.isResetting) {
        game.save();
    }
});
