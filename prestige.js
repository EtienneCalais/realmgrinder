// Prestige / Reincarnation System
class PrestigeManager {
    constructor(resourceManager) {
        this.resourceManager = resourceManager;
        this.prestigeLevel = 0;
        this.prestigePoints = 0;
        this.totalPrestigePoints = 0;
        this.unlockedBonuses = [];
    }

    // Calculer les points de prestige qu'on obtiendrait
    calculatePrestigeReward() {
        const totalGold = this.resourceManager.totalResources.gold;
        return GameData.prestige.pointsFormula(totalGold);
    }

    // Vérifier si on peut faire prestige
    canPrestige() {
        return this.calculatePrestigeReward() > 0;
    }

    // Effectuer le prestige
    performPrestige() {
        const points = this.calculatePrestigeReward();

        if (points <= 0) {
            return false;
        }

        this.prestigeLevel++;
        this.prestigePoints += points;
        this.totalPrestigePoints += points;

        // Débloquer les bonus
        this.checkUnlockBonuses();

        return {
            level: this.prestigeLevel,
            pointsGained: points,
            totalPoints: this.totalPrestigePoints
        };
    }

    // Vérifier et débloquer les bonus
    checkUnlockBonuses() {
        for (const bonus of GameData.prestige.bonuses) {
            if (this.totalPrestigePoints >= bonus.points &&
                !this.unlockedBonuses.find(b => b.name === bonus.name)) {
                this.unlockedBonuses.push(bonus);
            }
        }
    }

    // Obtenir le multiplicateur total
    getMultiplier() {
        let multiplier = GameData.prestige.multiplierFormula(this.totalPrestigePoints);

        // Appliquer les bonus
        for (const bonus of this.unlockedBonuses) {
            if (bonus.multiplier) {
                multiplier *= bonus.multiplier;
            }
        }

        return multiplier;
    }

    // Obtenir les bonus de démarrage
    getStartBonuses() {
        const bonuses = {
            gold: 0,
            attack: 0
        };

        for (const bonus of this.unlockedBonuses) {
            if (bonus.startGold) {
                bonuses.gold += bonus.startGold;
            }
            if (bonus.attackBonus) {
                bonuses.attack += bonus.attackBonus;
            }
        }

        return bonuses;
    }

    // Obtenir tous les bonus actifs
    getActiveBonuses() {
        return this.unlockedBonuses.map(bonus => ({
            name: bonus.name,
            description: bonus.description
        }));
    }

    // Sérialiser pour sauvegarde
    serialize() {
        return {
            prestigeLevel: this.prestigeLevel,
            prestigePoints: this.prestigePoints,
            totalPrestigePoints: this.totalPrestigePoints,
            unlockedBonuses: JSON.parse(JSON.stringify(this.unlockedBonuses))
        };
    }

    // Désérialiser depuis sauvegarde
    deserialize(data) {
        if (data.prestigeLevel !== undefined) {
            this.prestigeLevel = data.prestigeLevel;
        }
        if (data.prestigePoints !== undefined) {
            this.prestigePoints = data.prestigePoints;
        }
        if (data.totalPrestigePoints !== undefined) {
            this.totalPrestigePoints = data.totalPrestigePoints;
        }
        if (data.unlockedBonuses) {
            this.unlockedBonuses = data.unlockedBonuses;
        }
    }
}
