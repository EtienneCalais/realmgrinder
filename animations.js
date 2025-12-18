// Animation and Effects System
class AnimationManager {
    constructor() {
        this.floatingNumbersContainer = null;
        this.particleContainer = null;
    }

    // Initialiser les conteneurs
    init() {
        this.floatingNumbersContainer = document.getElementById('floatingNumbers');
        this.particleContainer = document.getElementById('particleContainer');
    }

    // Afficher un nombre flottant
    showFloatingNumber(x, y, value, type = 'gold') {
        if (!this.floatingNumbersContainer) return;

        const element = document.createElement('div');
        element.className = `floating-number ${type}`;

        let text = '';
        switch (type) {
            case 'gold':
                text = `+${this.formatNumber(value)} 💰`;
                break;
            case 'damage':
                text = `-${this.formatNumber(value)}`;
                break;
            case 'heal':
                text = `+${this.formatNumber(value)} ❤️`;
                break;
            default:
                text = `+${this.formatNumber(value)}`;
        }

        element.textContent = text;
        element.style.left = x + 'px';
        element.style.top = y + 'px';

        this.floatingNumbersContainer.appendChild(element);

        // Supprimer après l'animation
        setTimeout(() => {
            element.remove();
        }, 1000);
    }

    // Créer des particules
    createParticles(x, y, count = 10, color = '#ffd700') {
        if (!this.particleContainer) return;

        for (let i = 0; i < count; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.backgroundColor = color;

            // Position aléatoire autour du point
            const offsetX = (Math.random() - 0.5) * 100;
            const offsetY = (Math.random() - 0.5) * 100;

            particle.style.left = (x + offsetX) + 'px';
            particle.style.top = (y + offsetY) + 'px';

            this.particleContainer.appendChild(particle);

            // Supprimer après l'animation
            setTimeout(() => {
                particle.remove();
            }, 2000);
        }
    }

    // Animer un élément (shake)
    shake(element) {
        if (!element) return;

        element.classList.add('shake');
        setTimeout(() => {
            element.classList.remove('shake');
        }, 300);
    }

    // Animer un élément (pulse)
    pulse(element) {
        if (!element) return;

        element.classList.add('pulse');
        setTimeout(() => {
            element.classList.remove('pulse');
        }, 2000);
    }

    // Formater les nombres
    formatNumber(num) {
        if (num >= 1e12) return (num / 1e12).toFixed(2) + 'T';
        if (num >= 1e9) return (num / 1e9).toFixed(2) + 'B';
        if (num >= 1e6) return (num / 1e6).toFixed(2) + 'M';
        if (num >= 1e3) return (num / 1e3).toFixed(2) + 'K';
        return Math.floor(num).toString();
    }

    // Afficher les gains de combat
    showCombatDamage(damage, isPlayer = true) {
        const enemyDisplay = document.getElementById('enemyDisplay');
        if (!enemyDisplay) return;

        const rect = enemyDisplay.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        this.showFloatingNumber(x, y, damage, isPlayer ? 'damage' : 'heal');

        if (isPlayer) {
            this.createParticles(x, y, 5, '#e94560');
        }
    }

    // Afficher les gains de ressources
    showResourceGain(resourceType, amount) {
        const resourceElement = document.getElementById(`${resourceType}Value`);
        if (!resourceElement) return;

        const rect = resourceElement.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top;

        this.showFloatingNumber(x, y, amount, resourceType);
        this.pulse(resourceElement);
    }

    // Animation de victoire
    showVictory(rewards) {
        const enemyDisplay = document.getElementById('enemyDisplay');
        if (!enemyDisplay) return;

        const rect = enemyDisplay.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Particules dorées
        this.createParticles(x, y, 20, '#ffd700');

        // Afficher les récompenses
        setTimeout(() => {
            if (rewards.gold > 0) {
                this.showFloatingNumber(x - 50, y, rewards.gold, 'gold');
            }
        }, 200);
    }

    // Animation de construction
    showBuildingPurchase(buildingId) {
        const kingdomGrid = document.getElementById('kingdomGrid');
        if (!kingdomGrid) return;

        const rect = kingdomGrid.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        this.createParticles(x, y, 15, '#9d4edd');
    }

    // Animation de prestige
    showPrestigeEffect() {
        const prestigeBtn = document.getElementById('prestigeBtn');
        if (!prestigeBtn) return;

        const rect = prestigeBtn.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        this.createParticles(x, y, 50, '#06ffa5');
    }
}
