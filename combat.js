// Combat System
class CombatManager {
    constructor(resourceManager) {
        this.resourceManager = resourceManager;
        this.currentEnemy = null;
        this.enemyLevel = 1;
        this.autoAttackEnabled = false;
        this.autoAttackInterval = null;

        // Statistiques du joueur
        this.playerStats = {
            baseAttack: 10,
            baseDefense: 5,
            baseHealth: 100,
            currentHealth: 100,
            bonusAttack: 0,
            bonusDefense: 0
        };

        // Statistiques de combat
        this.stats = {
            enemiesKilled: 0,
            bossesKilled: 0,
            damageDealt: 0,
            damageTaken: 0
        };

        this.generateEnemy();
    }

    // Générer un nouvel ennemi
    generateEnemy() {
        const isBoss = this.enemyLevel % 10 === 0;

        if (isBoss) {
            this.generateBoss();
        } else {
            this.generateNormalEnemy();
        }
    }

    // Générer un ennemi normal
    generateNormalEnemy() {
        // Trouver le tier approprié
        const tiers = GameData.enemies.tiers;
        let currentTier = tiers[0];

        for (const tier of tiers) {
            if (this.enemyLevel >= tier.level) {
                currentTier = tier;
            }
        }

        // Choisir un ennemi aléatoire du tier
        const enemyTemplate = currentTier.enemies[Math.floor(Math.random() * currentTier.enemies.length)];

        // Calculer les stats
        const baseHealth = 50 + (this.enemyLevel * 10);
        const baseAttack = 5 + (this.enemyLevel * 2);
        const baseGold = 10 + (this.enemyLevel * 5);

        this.currentEnemy = {
            name: enemyTemplate.name,
            icon: enemyTemplate.icon,
            level: this.enemyLevel,
            maxHealth: Math.floor(baseHealth * enemyTemplate.healthMultiplier),
            currentHealth: 0,
            attack: Math.floor(baseAttack * enemyTemplate.attackMultiplier),
            goldReward: Math.floor(baseGold * enemyTemplate.goldMultiplier),
            isBoss: false
        };

        this.currentEnemy.currentHealth = this.currentEnemy.maxHealth;
    }

    // Générer un boss
    generateBoss() {
        const bossIndex = Math.min(Math.floor(this.enemyLevel / 10) - 1, GameData.enemies.bosses.length - 1);
        const bossTemplate = GameData.enemies.bosses[Math.max(0, bossIndex)];

        const baseHealth = 200 + (this.enemyLevel * 30);
        const baseAttack = 10 + (this.enemyLevel * 5);
        const baseGold = 100 + (this.enemyLevel * 20);

        this.currentEnemy = {
            name: bossTemplate.name,
            icon: bossTemplate.icon,
            level: this.enemyLevel,
            maxHealth: Math.floor(baseHealth * bossTemplate.healthMultiplier),
            currentHealth: 0,
            attack: Math.floor(baseAttack * bossTemplate.attackMultiplier),
            goldReward: Math.floor(baseGold * bossTemplate.goldMultiplier),
            isBoss: true
        };

        this.currentEnemy.currentHealth = this.currentEnemy.maxHealth;
    }

    // Attaquer l'ennemi
    attack(buildingBonuses = { attack: 0, defense: 0 }) {
        if (!this.currentEnemy) return null;

        // Calculer les dégâts du joueur
        const totalAttack = this.playerStats.baseAttack +
            this.playerStats.bonusAttack +
            buildingBonuses.attack;

        const playerDamage = Math.max(1, totalAttack - Math.floor(this.currentEnemy.attack * 0.1));

        // Infliger des dégâts
        this.currentEnemy.currentHealth -= playerDamage;
        this.stats.damageDealt += playerDamage;

        const result = {
            playerDamage,
            enemyDamage: 0,
            enemyDefeated: false,
            rewards: null
        };

        // Vérifier si l'ennemi est vaincu
        if (this.currentEnemy.currentHealth <= 0) {
            result.enemyDefeated = true;
            result.rewards = this.defeatEnemy();
        } else {
            // L'ennemi contre-attaque
            const totalDefense = this.playerStats.baseDefense +
                this.playerStats.bonusDefense +
                buildingBonuses.defense;

            const enemyDamage = Math.max(1, this.currentEnemy.attack - totalDefense);
            this.playerStats.currentHealth -= enemyDamage;
            this.stats.damageTaken += enemyDamage;
            result.enemyDamage = enemyDamage;

            // Vérifier si le joueur est vaincu (pas encore implémenté)
            if (this.playerStats.currentHealth <= 0) {
                this.playerStats.currentHealth = this.playerStats.baseHealth;
            }
        }

        return result;
    }

    // Vaincre un ennemi
    defeatEnemy() {
        const rewards = {
            gold: this.currentEnemy.goldReward,
            mana: Math.floor(this.currentEnemy.goldReward * 0.1),
            gems: this.currentEnemy.isBoss ? Math.random() * 5 : Math.random() * 0.5
        };

        // Donner les récompenses
        this.resourceManager.add('gold', rewards.gold);
        this.resourceManager.add('mana', rewards.mana);
        this.resourceManager.add('gems', rewards.gems);

        // Mettre à jour les stats
        if (this.currentEnemy.isBoss) {
            this.stats.bossesKilled++;
        } else {
            this.stats.enemiesKilled++;
        }

        // Niveau suivant
        this.enemyLevel++;
        this.generateEnemy();

        return rewards;
    }

    // Activer/désactiver le combat automatique
    toggleAutoAttack(buildingBonuses) {
        this.autoAttackEnabled = !this.autoAttackEnabled;

        if (this.autoAttackEnabled) {
            this.autoAttackInterval = setInterval(() => {
                this.attack(buildingBonuses);
            }, 1000); // Attaque toutes les secondes
        } else {
            if (this.autoAttackInterval) {
                clearInterval(this.autoAttackInterval);
                this.autoAttackInterval = null;
            }
        }

        return this.autoAttackEnabled;
    }

    // Appliquer des bonus de prestige
    applyPrestigeBonuses(bonuses) {
        this.playerStats.bonusAttack = bonuses.attack || 0;
    }

    // Obtenir les stats du joueur
    getPlayerStats(buildingBonuses = { attack: 0, defense: 0 }) {
        return {
            attack: this.playerStats.baseAttack + this.playerStats.bonusAttack + buildingBonuses.attack,
            defense: this.playerStats.baseDefense + this.playerStats.bonusDefense + buildingBonuses.defense,
            health: this.playerStats.currentHealth,
            maxHealth: this.playerStats.baseHealth
        };
    }

    // Sérialiser pour sauvegarde
    serialize() {
        return {
            currentEnemy: this.currentEnemy,
            enemyLevel: this.enemyLevel,
            playerStats: JSON.parse(JSON.stringify(this.playerStats)),
            stats: JSON.parse(JSON.stringify(this.stats)),
            autoAttackEnabled: this.autoAttackEnabled
        };
    }

    // Désérialiser depuis sauvegarde
    deserialize(data) {
        if (data.currentEnemy) {
            this.currentEnemy = data.currentEnemy;
        }
        if (data.enemyLevel) {
            this.enemyLevel = data.enemyLevel;
        }
        if (data.playerStats) {
            this.playerStats = data.playerStats;
        }
        if (data.stats) {
            this.stats = data.stats;
        }
        if (data.autoAttackEnabled && this.autoAttackEnabled !== data.autoAttackEnabled) {
            this.autoAttackEnabled = data.autoAttackEnabled;
        }
    }

    // Réinitialiser pour prestige
    reset() {
        // Garder les bonus de prestige
        const bonusAttack = this.playerStats.bonusAttack;

        this.enemyLevel = 1;
        this.playerStats = {
            baseAttack: 10,
            baseDefense: 5,
            baseHealth: 100,
            currentHealth: 100,
            bonusAttack: bonusAttack,
            bonusDefense: 0
        };

        this.generateEnemy();

        // Désactiver l'auto-attaque
        if (this.autoAttackInterval) {
            clearInterval(this.autoAttackInterval);
            this.autoAttackInterval = null;
        }
        this.autoAttackEnabled = false;
    }
}
