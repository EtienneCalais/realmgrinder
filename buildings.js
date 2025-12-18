// Building Management System
class BuildingManager {
    constructor(resourceManager) {
        this.resourceManager = resourceManager;
        this.buildings = {};
        this.upgrades = new Set();
        this.buildingMultipliers = {};

        // Initialiser les compteurs de bâtiments
        for (const buildingId in GameData.buildings) {
            this.buildings[buildingId] = 0;
            this.buildingMultipliers[buildingId] = 1;
        }
    }

    // Acheter un bâtiment
    purchase(buildingId) {
        const buildingData = GameData.buildings[buildingId];
        if (!buildingData) return false;

        const cost = this.calculateCost(buildingId);

        if (this.resourceManager.spendMultiple(cost)) {
            this.buildings[buildingId]++;
            this.updateProduction();
            return true;
        }

        return false;
    }

    // Calculer le coût d'un bâtiment
    calculateCost(buildingId) {
        const buildingData = GameData.buildings[buildingId];
        const count = this.buildings[buildingId];
        const multiplier = Math.pow(buildingData.costMultiplier, count);

        const cost = {};
        for (const [resource, baseAmount] of Object.entries(buildingData.baseCost)) {
            cost[resource] = Math.floor(baseAmount * multiplier);
        }

        return cost;
    }

    // Vérifier si un bâtiment peut être acheté
    canPurchase(buildingId) {
        const cost = this.calculateCost(buildingId);
        return this.resourceManager.canAfford(cost);
    }

    // Obtenir le nombre de bâtiments
    getCount(buildingId) {
        return this.buildings[buildingId] || 0;
    }

    // Définir le multiplicateur d'un bâtiment
    setMultiplier(buildingId, multiplier) {
        this.buildingMultipliers[buildingId] = multiplier;
        this.updateProduction();
    }

    // Acheter une amélioration
    purchaseUpgrade(upgradeId) {
        if (this.upgrades.has(upgradeId)) return false;

        const upgradeData = GameData.upgrades[upgradeId];
        if (!upgradeData) return false;

        if (this.resourceManager.spendMultiple(upgradeData.cost)) {
            this.upgrades.add(upgradeId);
            this.applyUpgrade(upgradeData);
            return true;
        }

        return false;
    }

    // Appliquer l'effet d'une amélioration
    applyUpgrade(upgradeData) {
        const effect = upgradeData.effect;

        switch (effect.type) {
            case 'multiply':
                this.buildingMultipliers[effect.target] *= effect.multiplier;
                break;
            case 'multiply_resource':
                // Géré par le game manager
                break;
            case 'stat':
                // Géré par le combat manager
                break;
            case 'unlock':
                // Géré par le game manager
                break;
        }

        this.updateProduction();
    }

    // Vérifier si une amélioration est achetée
    hasUpgrade(upgradeId) {
        return this.upgrades.has(upgradeId);
    }

    // Mettre à jour la production de toutes les ressources
    updateProduction() {
        const production = {
            gold: 0,
            mana: 0,
            gems: 0,
            food: 0
        };

        // Calculer la production de chaque type de bâtiment
        for (const [buildingId, count] of Object.entries(this.buildings)) {
            if (count === 0) continue;

            const buildingData = GameData.buildings[buildingId];
            const multiplier = this.buildingMultipliers[buildingId];

            for (const [resource, baseAmount] of Object.entries(buildingData.baseProduction)) {
                production[resource] += baseAmount * count * multiplier;
            }
        }

        // Appliquer les multiplicateurs de ressources
        for (const upgradeId of this.upgrades) {
            const upgradeData = GameData.upgrades[upgradeId];
            if (upgradeData.effect.type === 'multiply_resource') {
                const resource = upgradeData.effect.target;
                production[resource] *= upgradeData.effect.multiplier;
            }
        }

        // Mettre à jour les taux de production
        for (const [resource, rate] of Object.entries(production)) {
            this.resourceManager.setRate(resource, rate);
        }
    }

    // Calculer les bonus d'attaque et défense
    getCombatBonuses() {
        let attack = 0;
        let defense = 0;

        // Bonus des bâtiments
        for (const [buildingId, count] of Object.entries(this.buildings)) {
            const buildingData = GameData.buildings[buildingId];
            if (buildingData.attackBonus) {
                attack += buildingData.attackBonus * count;
            }
            if (buildingData.defenseBonus) {
                defense += buildingData.defenseBonus * count;
            }
        }

        // Bonus des améliorations
        for (const upgradeId of this.upgrades) {
            const upgradeData = GameData.upgrades[upgradeId];
            if (upgradeData.effect.type === 'stat') {
                if (upgradeData.effect.target === 'attack') {
                    attack += upgradeData.effect.bonus;
                } else if (upgradeData.effect.target === 'defense') {
                    defense += upgradeData.effect.bonus;
                }
            }
        }

        return { attack, defense };
    }

    // Obtenir le nombre total de bâtiments
    getTotalBuildings() {
        let total = 0;
        for (const count of Object.values(this.buildings)) {
            total += count;
        }
        return total;
    }

    // Sérialiser pour sauvegarde
    serialize() {
        return {
            buildings: JSON.parse(JSON.stringify(this.buildings)),
            upgrades: Array.from(this.upgrades),
            buildingMultipliers: JSON.parse(JSON.stringify(this.buildingMultipliers))
        };
    }

    // Désérialiser depuis sauvegarde
    deserialize(data) {
        if (data.buildings) {
            this.buildings = data.buildings;
        }
        if (data.upgrades) {
            this.upgrades = new Set(data.upgrades);
            // Réappliquer les améliorations
            for (const upgradeId of this.upgrades) {
                const upgradeData = GameData.upgrades[upgradeId];
                if (upgradeData && upgradeData.effect.type === 'multiply') {
                    this.buildingMultipliers[upgradeData.effect.target] = upgradeData.effect.multiplier;
                }
            }
        }
        if (data.buildingMultipliers) {
            this.buildingMultipliers = data.buildingMultipliers;
        }
        this.updateProduction();
    }

    // Réinitialiser pour prestige
    reset() {
        for (const buildingId in this.buildings) {
            this.buildings[buildingId] = 0;
            this.buildingMultipliers[buildingId] = 1;
        }
        this.upgrades.clear();
        this.updateProduction();
    }
}
