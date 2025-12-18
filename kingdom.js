// Kingdom Visual System
class KingdomManager {
    constructor() {
        this.grid = [];
        this.gridSize = 5; // Commence à 5x5
        this.buildingPositions = new Map();
        this.initializeGrid();
    }

    // Initialiser la grille
    initializeGrid() {
        this.grid = [];
        for (let i = 0; i < this.gridSize * this.gridSize; i++) {
            this.grid.push({
                index: i,
                building: null,
                occupied: false,
                x: i % this.gridSize,
                y: Math.floor(i / this.gridSize)
            });
        }
    }

    // Agrandir la grille
    expandGrid(newSize) {
        if (newSize > this.gridSize) {
            this.gridSize = newSize;
            this.initializeGrid();
        }
    }

    // Placer un bâtiment sur la grille
    placeBuilding(buildingId, buildingData) {
        // Trouver une position libre
        const freeCell = this.grid.find(cell => !cell.occupied);

        if (freeCell) {
            freeCell.building = {
                id: buildingId,
                icon: buildingData.icon,
                name: buildingData.name,
                category: buildingData.category
            };
            freeCell.occupied = true;
            this.buildingPositions.set(buildingId + '_' + Date.now(), freeCell.index);
            return freeCell.index;
        }

        return null;
    }

    // Retirer un bâtiment de la grille
    removeBuilding(position) {
        if (this.grid[position]) {
            this.grid[position].building = null;
            this.grid[position].occupied = false;
        }
    }

    // Redessiner la grille complète
    renderGrid(buildings) {
        // Réinitialiser la grille
        for (const cell of this.grid) {
            cell.building = null;
            cell.occupied = false;
        }
        this.buildingPositions.clear();

        // Placer les bâtiments selon leur nombre
        for (const [buildingId, count] of Object.entries(buildings)) {
            if (count > 0) {
                const buildingData = GameData.buildings[buildingId];

                // Placer plus d'instances selon la taille de la grille
                const maxDisplay = Math.min(count, Math.floor(this.gridSize * this.gridSize / 3));
                for (let i = 0; i < maxDisplay; i++) {
                    this.placeBuilding(buildingId, buildingData);
                }
            }
        }
    }

    // Obtenir le HTML de la grille avec des styles améliorés
    getGridHTML() {
        let html = '';

        for (const cell of this.grid) {
            let className = 'kingdom-cell';
            let content = '';
            let title = '';

            if (cell.occupied && cell.building) {
                className += ' has-building';
                className += ` category-${cell.building.category}`;
                content = `<div class="building-sprite">${cell.building.icon}</div>`;
                title = cell.building.name;
            } else {
                content = `<div class="empty-plot">+</div>`;
                title = 'Emplacement libre';
            }

            html += `<div class="${className}" title="${title}">${content}</div>`;
        }

        return html;
    }

    // Calculer le niveau du royaume basé sur le nombre de bâtiments
    calculateKingdomLevel(totalBuildings) {
        return Math.floor(totalBuildings / 5) + 1;
    }

    // Obtenir la taille actuelle de la grille
    getGridSize() {
        return this.gridSize;
    }

    // Sérialiser pour sauvegarde
    serialize() {
        return {
            grid: JSON.parse(JSON.stringify(this.grid)),
            gridSize: this.gridSize,
            buildingPositions: Array.from(this.buildingPositions.entries())
        };
    }

    // Désérialiser depuis sauvegarde
    deserialize(data) {
        if (data.gridSize) {
            this.gridSize = data.gridSize;
            this.initializeGrid();
        }
        if (data.grid) {
            this.grid = data.grid;
        }
        if (data.buildingPositions) {
            this.buildingPositions = new Map(data.buildingPositions);
        }
    }
}
