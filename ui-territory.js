// UI Territory Extension - Adds kingdom map and legend updating methods to UIManager

// Extension des méthodes UIManager pour le système de territoires
(function () {
    const originalUpdate = UIManager.prototype.update;
    const originalUpdateKingdom = UIManager.prototype.updateKingdom;

    // Override update pour inclure la mise à jour de la légende
    UIManager.prototype.update = function () {
        if (originalUpdate) {
            originalUpdate.call(this);
        }

        // Mettre à jour la légende et la carte des territoires
        this.updateTerritoryMap();
        this.updateLegend();
    };

    // Nouvelle méthode pour mettre à jour la carte des territoires
    UIManager.prototype.updateTerritoryMap = function () {
        const kingdomMap = document.getElementById('kingdomMap');
        const kingdomLevelDisplay = document.getElementById('kingdomLevelDisplay');

        if (!kingdomMap) return;

        // Mettre à jour les territoires avec les comptes de bâtiments actuels
        this.game.territoryManager.updateTerritories(this.game.buildingManager.buildings);

        // Générer et afficher la carte SVG
        kingdomMap.innerHTML = this.game.territoryManager.generateMapHTML();

        // Mettre à jour le niveau du royaume
        if (kingdomLevelDisplay) {
            const totalBuildings = this.game.buildingManager.getTotalBuildings();
            const level = this.game.kingdomManager.calculateKingdomLevel(totalBuildings);
            kingdomLevelDisplay.textContent = level;
        }
    };

    // Nouvelle méthode pour mettre à jour la légende
    UIManager.prototype.updateLegend = function () {
        this.game.territoryManager.updateLegend(this.game.buildingManager.buildings);
    };

    // Améliorer updateKingdom pour tenir compte du tab actuel
    UIManager.prototype.updateKingdom = function () {
        // Si on n'est pas sur le tab royaume, pas besoin de la grille old-style
        const currentTab = document.querySelector('.tab-pane.active');
        if (!currentTab || currentTab.id === 'kingdom-tab') {
            // On est sur le nouveau tab royaume,donc mettre à jour les territoires
            this.updateTerritoryMap();
        }

        // Toujours mettre à jour le niveau du royaume partout où il apparaît
        const kingdomLevelDisplay = document.getElementById('kingdomLevelDisplay');
        if (kingdomLevelDisplay) {
            const totalBuildings = this.game.buildingManager.getTotalBuildings();
            const level = this.game.kingdomManager.calculateKingdomLevel(totalBuildings);
            kingdomLevelDisplay.textContent = level;
        }
    };
})();
