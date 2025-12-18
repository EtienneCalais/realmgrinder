// Resource Management System
class ResourceManager {
    constructor() {
        this.resources = {
            gold: { value: 0, rate: 0, cap: Infinity },
            mana: { value: 0, rate: 0, cap: Infinity },
            gems: { value: 0, rate: 0, cap: Infinity },
            food: { value: 0, rate: 0, cap: Infinity }
        };

        this.totalResources = {
            gold: 0,
            mana: 0,
            gems: 0,
            food: 0
        };
    }

    // Obtenir une ressource
    get(type) {
        return this.resources[type]?.value || 0;
    }

    // Définir une valeur de ressource
    set(type, value) {
        if (this.resources[type]) {
            this.resources[type].value = Math.min(value, this.resources[type].cap);
        }
    }

    // Ajouter des ressources
    add(type, amount) {
        if (this.resources[type]) {
            const newValue = this.resources[type].value + amount;
            this.resources[type].value = Math.min(newValue, this.resources[type].cap);
            this.totalResources[type] += amount;
            return amount;
        }
        return 0;
    }

    // Retirer des ressources
    spend(type, amount) {
        if (this.resources[type] && this.resources[type].value >= amount) {
            this.resources[type].value -= amount;
            return true;
        }
        return false;
    }

    // Dépenser plusieurs ressources
    spendMultiple(costs) {
        // Vérifier si on peut payer
        for (const [type, amount] of Object.entries(costs)) {
            if (this.get(type) < amount) {
                return false;
            }
        }

        // Dépenser
        for (const [type, amount] of Object.entries(costs)) {
            this.spend(type, amount);
        }

        return true;
    }

    // Vérifier si on peut payer
    canAfford(costs) {
        for (const [type, amount] of Object.entries(costs)) {
            if (this.get(type) < amount) {
                return false;
            }
        }
        return true;
    }

    // Définir le taux de production
    setRate(type, rate) {
        if (this.resources[type]) {
            this.resources[type].rate = rate;
        }
    }

    // Obtenir le taux de production
    getRate(type) {
        return this.resources[type]?.rate || 0;
    }

    // Mettre à jour les ressources (appelé chaque tick)
    update(deltaTime) {
        for (const [type, resource] of Object.entries(this.resources)) {
            if (resource.rate > 0) {
                const gain = resource.rate * deltaTime;
                this.add(type, gain);
            }
        }
    }

    // Calculer les gains hors-ligne
    calculateOfflineGains(timeAway) {
        const maxOfflineTime = 3600 * 4; // 4 heures max
        const effectiveTime = Math.min(timeAway, maxOfflineTime);
        const offlineEfficiency = 0.5; // 50% d'efficacité hors-ligne

        const gains = {};
        for (const [type, resource] of Object.entries(this.resources)) {
            if (resource.rate > 0) {
                gains[type] = resource.rate * effectiveTime * offlineEfficiency;
                this.add(type, gains[type]);
            }
        }

        return { gains, time: effectiveTime };
    }

    // Sérialiser pour sauvegarde
    serialize() {
        return {
            resources: JSON.parse(JSON.stringify(this.resources)),
            totalResources: JSON.parse(JSON.stringify(this.totalResources))
        };
    }

    // Désérialiser depuis sauvegarde
    deserialize(data) {
        if (data.resources) {
            this.resources = data.resources;

            // Restaurer Infinity pour les caps (JSON ne peut pas sérialiser Infinity)
            for (const type in this.resources) {
                if (this.resources[type].cap === null || this.resources[type].cap === undefined) {
                    this.resources[type].cap = Infinity;
                }
            }
        }
        if (data.totalResources) {
            this.totalResources = data.totalResources;
        }
    }

    // Réinitialiser les ressources (pour prestige)
    reset(keepGems = false) {
        const gemsValue = keepGems ? this.resources.gems.value : 0;

        for (const type in this.resources) {
            this.resources[type].value = 0;
            this.resources[type].rate = 0;
        }

        // IMPORTANT: Réinitialiser aussi les totaux pour éviter le spam de prestige
        for (const type in this.totalResources) {
            this.totalResources[type] = 0;
        }

        if (keepGems) {
            this.resources.gems.value = gemsValue;
        }
    }
}
