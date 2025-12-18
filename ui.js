// UI Management System
class UIManager {
    constructor(game) {
        this.game = game;
        this.currentTab = 'buildings';
    }

    // Initialiser l'UI
    init() {
        this.setupTabs();
        this.setupButtons();
        this.update();
    }

    // Configuration des onglets
    setupTabs() {
        const tabButtons = document.querySelectorAll('.tab-btn');

        tabButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const tabName = btn.dataset.tab;
                this.switchTab(tabName);
            });
        });
    }

    // Changer d'onglet
    switchTab(tabName) {
        // Désactiver tous les onglets
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });

        // Activer l'onglet sélectionné
        const btn = document.querySelector(`[data-tab="${tabName}"]`);
        const pane = document.getElementById(`${tabName}-tab`);

        if (btn) btn.classList.add('active');
        if (pane) pane.classList.add('active');

        this.currentTab = tabName;
    }

    // Configuration des boutons
    setupButtons() {
        // Bouton d'attaque
        const attackBtn = document.getElementById('attackBtn');
        if (attackBtn) {
            attackBtn.addEventListener('click', () => {
                this.game.attack();
            });
        }

        // Bouton auto-attaque
        const autoAttackBtn = document.getElementById('autoAttackBtn');
        if (autoAttackBtn) {
            autoAttackBtn.addEventListener('click', () => {
                const canUse = this.game.buildingManager.hasUpgrade('auto_combat');
                if (canUse) {
                    this.game.toggleAutoAttack();
                } else {
                    this.showMessage('Amélioration "Combat Automatique" requise!');
                }
            });
        }

        // Bouton de prestige
        const prestigeBtn = document.getElementById('prestigeBtn');
        const prestigeModal = document.getElementById('prestigeModal');
        const confirmPrestigeBtn = document.getElementById('confirmPrestigeBtn');
        const cancelPrestigeBtn = document.getElementById('cancelPrestigeBtn');
        const prestigePointsToGain = document.getElementById('prestigePointsToGain');

        if (prestigeBtn && prestigeModal) {
            prestigeBtn.addEventListener('click', () => {
                if (!this.game.prestigeManager.canPrestige()) {
                    this.showMessage('Pas assez de progression pour réincarner!');
                    return;
                }

                // Afficher combien de points on va gagner
                const points = this.game.prestigeManager.calculatePrestigeReward();
                if (prestigePointsToGain) {
                    prestigePointsToGain.textContent = points;
                }

                // Afficher la modal
                prestigeModal.style.display = 'flex';
            });

            if (confirmPrestigeBtn) {
                confirmPrestigeBtn.addEventListener('click', () => {
                    prestigeModal.style.display = 'none';
                    this.game.performPrestige(true); // true = skip confirmation
                });
            }

            if (cancelPrestigeBtn) {
                cancelPrestigeBtn.addEventListener('click', () => {
                    prestigeModal.style.display = 'none';
                });
            }
        }

        // Bouton de sauvegarde
        const saveBtn = document.getElementById('saveBtn');
        if (saveBtn) {
            saveBtn.addEventListener('click', () => {
                this.game.save();
                this.showMessage('Jeu sauvegardé!');
            });
        }

        // Bouton des paramètres
        const settingsBtn = document.getElementById('settingsBtn');
        if (settingsBtn) {
            settingsBtn.addEventListener('click', () => {
                this.showSettings();
            });
        }

        // Fermer les paramètres
        const closeSettings = document.getElementById('closeSettings');
        if (closeSettings) {
            closeSettings.addEventListener('click', () => {
                this.hideSettings();
            });
        }

        // Bouton de réinitialisation
        const resetBtn = document.getElementById('resetBtn');
        const resetModal = document.getElementById('resetModal');
        const confirmResetBtn = document.getElementById('confirmResetBtn');
        const cancelResetBtn = document.getElementById('cancelResetBtn');

        if (resetBtn && resetModal) {
            resetBtn.addEventListener('click', () => {
                // Afficher la modal de confirmation
                resetModal.style.display = 'flex';
            });

            if (confirmResetBtn) {
                confirmResetBtn.addEventListener('click', () => {
                    resetModal.style.display = 'none';
                    this.showMessage('🔄 Réinitialisation en cours...');

                    // Petit délai pour que l'utilisateur voie le message
                    setTimeout(() => {
                        this.game.hardReset();
                    }, 500);
                });
            }

            if (cancelResetBtn) {
                cancelResetBtn.addEventListener('click', () => {
                    resetModal.style.display = 'none';
                });
            }
        }
    }

    // Mettre à jour l'UI complète
    update() {
        this.updateResources();
        this.updateBuildings();
        this.updateCombat();
        this.updateUpgrades();
        this.updatePrestige();
        this.updateStats();
        this.updateKingdom();
    }

    // Mettre à jour l'affichage des ressources
    updateResources() {
        const resources = ['gold', 'mana', 'gems', 'food'];

        for (const resource of resources) {
            const value = this.game.resourceManager.get(resource);
            const rate = this.game.resourceManager.getRate(resource);

            const valueEl = document.getElementById(`${resource}Value`);
            const rateEl = document.getElementById(`${resource}Rate`);

            if (valueEl) valueEl.textContent = this.formatNumber(value);
            if (rateEl) rateEl.textContent = `+${this.formatNumber(rate)}/s`;
        }
    }

    // Mettre à jour la liste des bâtiments
    updateBuildings() {
        const categories = {
            economic: document.getElementById('economicBuildings'),
            military: document.getElementById('militaryBuildings'),
            magic: document.getElementById('magicBuildings')
        };

        for (const [category, container] of Object.entries(categories)) {
            if (!container) continue;

            let html = '';

            for (const [buildingId, buildingData] of Object.entries(GameData.buildings)) {
                if (buildingData.category !== category) continue;

                const count = this.game.buildingManager.getCount(buildingId);
                const cost = this.game.buildingManager.calculateCost(buildingId);
                const canAfford = this.game.buildingManager.canPurchase(buildingId);

                const cardClass = canAfford ? 'building-card' : 'building-card cant-afford';

                // Production info
                let productionText = '';
                if (Object.keys(buildingData.baseProduction).length > 0) {
                    const productions = [];
                    for (const [resource, amount] of Object.entries(buildingData.baseProduction)) {
                        productions.push(`${this.formatNumber(amount)} ${resource}/s`);
                    }
                    productionText = productions.join(', ');
                }

                if (buildingData.attackBonus) {
                    productionText += `+${buildingData.attackBonus} attaque`;
                }
                if (buildingData.defenseBonus) {
                    productionText += `+${buildingData.defenseBonus} défense`;
                }

                // Cost text
                const costParts = [];
                for (const [resource, amount] of Object.entries(cost)) {
                    costParts.push(`${this.formatNumber(amount)} ${resource}`);
                }
                const costText = costParts.join(', ');

                html += `
                    <div class="${cardClass}" onclick="game.purchaseBuilding('${buildingId}')">
                        <div class="building-icon">${buildingData.icon}</div>
                        <div class="building-info">
                            <div class="building-name">${buildingData.name}</div>
                            <div class="building-description">${buildingData.description}</div>
                            ${productionText ? `<div class="building-stats"><span class="building-stat">${productionText}</span></div>` : ''}
                        </div>
                        <div class="building-actions">
                            <div class="building-cost">${costText}</div>
                            <div class="building-count">Possédé: ${count}</div>
                        </div>
                    </div>
                `;
            }

            container.innerHTML = html;
        }
    }

    // Mettre à jour le combat
    updateCombat() {
        const enemy = this.game.combatManager.currentEnemy;
        if (!enemy) return;

        const enemySprite = document.getElementById('enemySprite');
        const enemyName = document.getElementById('enemyName');
        const enemyLevel = document.getElementById('enemyLevel');
        const enemyHealth = document.getElementById('enemyHealth');
        const enemyMaxHealth = document.getElementById('enemyMaxHealth');
        const enemyHealthBar = document.getElementById('enemyHealthBar');

        if (enemySprite) enemySprite.textContent = enemy.icon;
        if (enemyName) enemyName.textContent = enemy.name;
        if (enemyLevel) enemyLevel.textContent = enemy.level;
        if (enemyHealth) enemyHealth.textContent = this.formatNumber(enemy.currentHealth);
        if (enemyMaxHealth) enemyMaxHealth.textContent = this.formatNumber(enemy.maxHealth);

        if (enemyHealthBar) {
            const healthPercent = (enemy.currentHealth / enemy.maxHealth) * 100;
            enemyHealthBar.style.width = healthPercent + '%';
        }

        // Stats du joueur
        const bonuses = this.game.buildingManager.getCombatBonuses();
        const playerStats = this.game.combatManager.getPlayerStats(bonuses);

        const playerAttack = document.getElementById('playerAttack');
        const playerDefense = document.getElementById('playerDefense');
        const playerHealth = document.getElementById('playerHealth');

        if (playerAttack) playerAttack.textContent = playerStats.attack;
        if (playerDefense) playerDefense.textContent = playerStats.defense;
        if (playerHealth) playerHealth.textContent = playerStats.health;

        // Auto-attaque
        const autoAttackBtn = document.getElementById('autoAttackBtn');
        if (autoAttackBtn) {
            const status = this.game.combatManager.autoAttackEnabled ? 'ON' : 'OFF';
            autoAttackBtn.textContent = `🔄 Auto Combat: ${status}`;
        }
    }

    // Mettre à jour les améliorations
    updateUpgrades() {
        const upgradesGrid = document.getElementById('upgradesGrid');
        if (!upgradesGrid) return;

        let html = '';

        for (const [upgradeId, upgradeData] of Object.entries(GameData.upgrades)) {
            const purchased = this.game.buildingManager.hasUpgrade(upgradeId);
            const canAfford = this.game.resourceManager.canAfford(upgradeData.cost);

            const cardClass = purchased ? 'upgrade-card purchased' :
                canAfford ? 'upgrade-card' : 'upgrade-card cant-afford';

            const costParts = [];
            for (const [resource, amount] of Object.entries(upgradeData.cost)) {
                costParts.push(`${this.formatNumber(amount)} ${resource}`);
            }
            const costText = costParts.join(', ');

            const statusText = purchased ? '✓ Acheté' : costText;

            html += `
                <div class="${cardClass}" onclick="game.purchaseUpgrade('${upgradeId}')">
                    <div class="upgrade-icon">${upgradeData.icon}</div>
                    <div class="upgrade-name">${upgradeData.name}</div>
                    <div class="upgrade-description">${upgradeData.description}</div>
                    <div class="upgrade-cost">${statusText}</div>
                </div>
            `;
        }

        upgradesGrid.innerHTML = html;
    }

    // Mettre à jour le prestige
    updatePrestige() {
        const prestigeLevel = document.getElementById('prestigeLevel');
        const nextPrestigePoints = document.getElementById('nextPrestigePoints');
        const prestigeMultiplier = document.getElementById('prestigeMultiplier');
        const prestigeBtn = document.getElementById('prestigeBtn');
        const prestigeBonusesList = document.getElementById('prestigeBonusesList');

        if (prestigeLevel) {
            prestigeLevel.textContent = this.game.prestigeManager.prestigeLevel;
        }

        const nextPoints = this.game.prestigeManager.calculatePrestigeReward();
        if (nextPrestigePoints) {
            nextPrestigePoints.textContent = nextPoints;
        }

        if (prestigeMultiplier) {
            const multiplier = this.game.prestigeManager.getMultiplier();
            prestigeMultiplier.textContent = `x${multiplier.toFixed(2)}`;
        }

        if (prestigeBtn) {
            prestigeBtn.disabled = !this.game.prestigeManager.canPrestige();
        }

        if (prestigeBonusesList) {
            const bonuses = this.game.prestigeManager.getActiveBonuses();

            if (bonuses.length === 0) {
                prestigeBonusesList.innerHTML = '<div class="bonus-item">Aucun bonus pour le moment</div>';
            } else {
                let html = '';
                for (const bonus of bonuses) {
                    html += `<div class="bonus-item"><strong>${bonus.name}:</strong> ${bonus.description}</div>`;
                }
                prestigeBonusesList.innerHTML = html;
            }
        }
    }

    // Mettre à jour les statistiques
    updateStats() {
        const totalGold = document.getElementById('totalGold');
        const totalBuildings = document.getElementById('totalBuildings');
        const enemiesKilled = document.getElementById('enemiesKilled');
        const bossesKilled = document.getElementById('bossesKilled');
        const playTime = document.getElementById('playTime');
        const totalPrestiges = document.getElementById('totalPrestiges');

        if (totalGold) {
            totalGold.textContent = this.formatNumber(this.game.resourceManager.totalResources.gold);
        }

        if (totalBuildings) {
            totalBuildings.textContent = this.game.buildingManager.getTotalBuildings();
        }

        if (enemiesKilled) {
            enemiesKilled.textContent = this.game.combatManager.stats.enemiesKilled;
        }

        if (bossesKilled) {
            bossesKilled.textContent = this.game.combatManager.stats.bossesKilled;
        }

        if (playTime) {
            const seconds = Math.floor(this.game.playTime);
            const minutes = Math.floor(seconds / 60);
            const hours = Math.floor(minutes / 60);

            if (hours > 0) {
                playTime.textContent = `${hours}h ${minutes % 60}m`;
            } else if (minutes > 0) {
                playTime.textContent = `${minutes}m ${seconds % 60}s`;
            } else {
                playTime.textContent = `${seconds}s`;
            }
        }

        if (totalPrestiges) {
            totalPrestiges.textContent = this.game.prestigeManager.prestigeLevel;
        }
    }

    // Mettre à jour le royaume visuel
    updateKingdom() {
        const kingdomGrid = document.getElementById('kingdomGrid');
        const kingdomLevel = document.getElementById('kingdomLevel');

        if (kingdomGrid) {
            // Appliquer la classe de taille de grille
            const gridSize = this.game.kingdomManager.getGridSize();
            kingdomGrid.className = 'kingdom-grid';
            kingdomGrid.classList.add(`size-${gridSize}`);

            this.game.kingdomManager.renderGrid(this.game.buildingManager.buildings);
            kingdomGrid.innerHTML = this.game.kingdomManager.getGridHTML();
        }

        if (kingdomLevel) {
            const totalBuildings = this.game.buildingManager.getTotalBuildings();
            const level = this.game.kingdomManager.calculateKingdomLevel(totalBuildings);
            kingdomLevel.textContent = level;
        }
    }

    // Ajouter une entrée au log de combat
    addCombatLog(message, type = 'normal') {
        const combatLog = document.getElementById('combatLog');
        if (!combatLog) return;

        const entry = document.createElement('div');
        entry.className = `log-entry ${type}`;
        entry.textContent = message;

        combatLog.insertBefore(entry, combatLog.firstChild);

        // Garder seulement les 20 dernières entrées
        while (combatLog.children.length > 20) {
            combatLog.removeChild(combatLog.lastChild);
        }
    }

    // Afficher les paramètres
    showSettings() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.add('active');
        }
    }

    // Cacher les paramètres
    hideSettings() {
        const modal = document.getElementById('settingsModal');
        if (modal) {
            modal.classList.remove('active');
        }
    }

    // Afficher un message temporaire
    showMessage(message) {
        // Créer un toast notification (simple pour l'instant)
        this.addCombatLog(message, 'victory');
    }

    // Formater les nombres
    formatNumber(num) {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return Math.floor(num).toString();
    }
}
