// Game Data - Configuration et définitions
const GameData = {
    // Bâtiments
    buildings: {
        // Économiques
        farm: {
            id: 'farm',
            name: 'Ferme',
            category: 'economic',
            icon: '🌾',
            description: 'Produit de la nourriture',
            baseCost: { gold: 10 },
            baseProduction: { food: 1 },
            costMultiplier: 1.15,
            unlockLevel: 0
        },
        mine: {
            id: 'mine',
            name: 'Mine',
            category: 'economic',
            icon: '⛏️',
            description: 'Produit de l\'or',
            baseCost: { gold: 50 },
            baseProduction: { gold: 2 },
            costMultiplier: 1.15,
            unlockLevel: 0
        },
        sawmill: {
            id: 'sawmill',
            name: 'Scierie',
            category: 'economic',
            icon: '🪓',
            description: 'Produit de l\'or et de la nourriture',
            baseCost: { gold: 200, food: 50 },
            baseProduction: { gold: 5, food: 3 },
            costMultiplier: 1.18,
            unlockLevel: 2
        },
        market: {
            id: 'market',
            name: 'Marché',
            category: 'economic',
            icon: '🏪',
            description: 'Multiplie la production d\'or',
            baseCost: { gold: 1000, food: 200 },
            baseProduction: { gold: 15 },
            costMultiplier: 1.20,
            unlockLevel: 5
        },

        // Militaires
        barracks: {
            id: 'barracks',
            name: 'Caserne',
            category: 'military',
            icon: '🏰',
            description: 'Augmente l\'attaque',
            baseCost: { gold: 100, food: 20 },
            baseProduction: {},
            attackBonus: 2,
            costMultiplier: 1.20,
            unlockLevel: 1
        },
        archeryRange: {
            id: 'archeryRange',
            name: 'Champ de Tir',
            category: 'military',
            icon: '🏹',
            description: 'Augmente l\'attaque',
            baseCost: { gold: 500, food: 100 },
            baseProduction: {},
            attackBonus: 5,
            costMultiplier: 1.22,
            unlockLevel: 3
        },
        fortress: {
            id: 'fortress',
            name: 'Forteresse',
            category: 'military',
            icon: '🛡️',
            description: 'Augmente la défense',
            baseCost: { gold: 800, food: 150 },
            baseProduction: {},
            defenseBonus: 3,
            costMultiplier: 1.22,
            unlockLevel: 4
        },

        // Magiques
        temple: {
            id: 'temple',
            name: 'Temple',
            category: 'magic',
            icon: '⛩️',
            description: 'Produit du mana',
            baseCost: { gold: 300, food: 50 },
            baseProduction: { mana: 1 },
            costMultiplier: 1.25,
            unlockLevel: 2
        },
        academy: {
            id: 'academy',
            name: 'Académie',
            category: 'magic',
            icon: '📚',
            description: 'Produit du mana et des gemmes',
            baseCost: { gold: 2000, mana: 50 },
            baseProduction: { mana: 5, gems: 0.1 },
            costMultiplier: 1.30,
            unlockLevel: 6
        },
        wizard_tower: {
            id: 'wizard_tower',
            name: 'Tour de Sorcier',
            category: 'magic',
            icon: '🔮',
            description: 'Multiplie la production de mana',
            baseCost: { gold: 5000, mana: 200 },
            baseProduction: { mana: 20 },
            costMultiplier: 1.35,
            unlockLevel: 8
        }
    },

    // Améliorations
    upgrades: {
        // Améliorations Économiques - Tier 1
        double_farm: {
            id: 'double_farm',
            name: 'Agriculture Avancée',
            icon: '🌾',
            description: 'Double la production des fermes',
            cost: { gold: 500 },
            effect: { type: 'multiply', target: 'farm', multiplier: 2 },
            unlockLevel: 3
        },
        double_mine: {
            id: 'double_mine',
            name: 'Géologie Avancée',
            icon: '⛏️',
            description: 'Double la production des mines',
            cost: { gold: 1000 },
            effect: { type: 'multiply', target: 'mine', multiplier: 2 },
            unlockLevel: 4
        },
        efficient_sawmill: {
            id: 'efficient_sawmill',
            name: 'Scieries Efficaces',
            icon: '🪓',
            description: 'Double la production des scieries',
            cost: { gold: 3000, food: 200 },
            effect: { type: 'multiply', target: 'sawmill', multiplier: 2 },
            unlockLevel: 5
        },
        golden_touch: {
            id: 'golden_touch',
            name: 'Main de Midas',
            icon: '✋',
            description: '+20% production d\'or globale',
            cost: { gold: 5000 },
            effect: { type: 'multiply_resource', target: 'gold', multiplier: 1.2 },
            unlockLevel: 6
        },

        // Améliorations Économiques - Tier 2
        triple_farm: {
            id: 'triple_farm',
            name: 'Révolution Agricole',
            icon: '🚜',
            description: 'Triple la production des fermes',
            cost: { gold: 10000, food: 500 },
            effect: { type: 'multiply', target: 'farm', multiplier: 3 },
            unlockLevel: 8,
            requires: ['double_farm']
        },
        master_mining: {
            id: 'master_mining',
            name: 'Maître Mineur',
            icon: '💎',
            description: 'Triple la production des mines',
            cost: { gold: 15000 },
            effect: { type: 'multiply', target: 'mine', multiplier: 3 },
            unlockLevel: 9,
            requires: ['double_mine']
        },
        trade_routes: {
            id: 'trade_routes',
            name: 'Routes Commerciales',
            icon: '🛤️',
            description: 'Les marchés produisent 50% de plus',
            cost: { gold: 25000, food: 1000 },
            effect: { type: 'multiply', target: 'market', multiplier: 1.5 },
            unlockLevel: 10
        },

        // Améliorations Militaires - Tier 1
        strong_warriors: {
            id: 'strong_warriors',
            name: 'Guerriers d\'Élite',
            icon: '⚔️',
            description: '+10 attaque de base',
            cost: { gold: 2000, food: 200 },
            effect: { type: 'stat', target: 'attack', bonus: 10 },
            unlockLevel: 5
        },
        iron_armor: {
            id: 'iron_armor',
            name: 'Armure de Fer',
            icon: '🛡️',
            description: '+10 défense de base',
            cost: { gold: 2500, food: 250 },
            effect: { type: 'stat', target: 'defense', bonus: 10 },
            unlockLevel: 6
        },
        combat_training: {
            id: 'combat_training',
            name: 'Entraînement au Combat',
            icon: '🎯',
            description: 'Double les bonus d\'attaque des casernes',
            cost: { gold: 5000, food: 400 },
            effect: { type: 'multiply', target: 'barracks', multiplier: 2 },
            unlockLevel: 7
        },

        // Améliorations Militaires - Tier 2
        legendary_weapons: {
            id: 'legendary_weapons',
            name: 'Armes Légendaires',
            icon: '⚡',
            description: '+25 attaque de base',
            cost: { gold: 20000, mana: 100, food: 1000 },
            effect: { type: 'stat', target: 'attack', bonus: 25 },
            unlockLevel: 11,
            requires: ['strong_warriors']
        },
        fortress_walls: {
            id: 'fortress_walls',
            name: 'Murailles Renforcées',
            icon: '🏰',
            description: 'Triple les bonus de défense des forteresses',
            cost: { gold: 30000, food: 1500 },
            effect: { type: 'multiply', target: 'fortress', multiplier: 3 },
            unlockLevel: 12
        },
        berserker_rage: {
            id: 'berserker_rage',
            name: 'Rage du Berserker',
            icon: '😤',
            description: '+50% dégâts au combat',
            cost: { gold: 50000, mana: 200 },
            effect: { type: 'combat_multiplier', value: 1.5 },
            unlockLevel: 13
        },

        // Améliorations Magiques - Tier 1
        mana_efficiency: {
            id: 'mana_efficiency',
            name: 'Efficacité Magique',
            icon: '✨',
            description: 'Double la production de mana',
            cost: { mana: 100 },
            effect: { type: 'multiply_resource', target: 'mana', multiplier: 2 },
            unlockLevel: 6
        },
        arcane_knowledge: {
            id: 'arcane_knowledge',
            name: 'Savoir Arcanique',
            icon: '📖',
            description: 'Double la production des temples',
            cost: { gold: 5000, mana: 50 },
            effect: { type: 'multiply', target: 'temple', multiplier: 2 },
            unlockLevel: 7
        },
        gem_crafting: {
            id: 'gem_crafting',
            name: 'Artisanat de Gemmes',
            icon: '💠',
            description: '+50% production de gemmes',
            cost: { gold: 10000, mana: 200 },
            effect: { type: 'multiply_resource', target: 'gems', multiplier: 1.5 },
            unlockLevel: 9
        },

        // Améliorations Magiques - Tier 2
        mana_mastery: {
            id: 'mana_mastery',
            name: 'Maîtrise du Mana',
            icon: '🔮',
            description: 'Triple la production de mana',
            cost: { gold: 30000, mana: 500 },
            effect: { type: 'multiply_resource', target: 'mana', multiplier: 3 },
            unlockLevel: 12,
            requires: ['mana_efficiency']
        },
        wizard_council: {
            id: 'wizard_council',
            name: 'Conseil des Mages',
            icon: '🧙',
            description: 'Triple la production des académies',
            cost: { gold: 40000, mana: 1000 },
            effect: { type: 'multiply', target: 'academy', multiplier: 3 },
            unlockLevel: 13
        },
        crystal_reactor: {
            id: 'crystal_reactor',
            name: 'Réacteur à Cristaux',
            icon: '⚗️',
            description: 'Double la production de gemmes',
            cost: { mana: 2000, gems: 10 },
            effect: { type: 'multiply_resource', target: 'gems', multiplier: 2 },
            unlockLevel: 14,
            requires: ['gem_crafting']
        },

        // Améliorations Spéciales
        auto_combat: {
            id: 'auto_combat',
            name: 'Combat Automatique',
            icon: '🤖',
            description: 'Débloque le combat automatique',
            cost: { gold: 5000, mana: 100 },
            effect: { type: 'unlock', target: 'auto_combat' },
            unlockLevel: 7
        },
        faster_auto_combat: {
            id: 'faster_auto_combat',
            name: 'Combat Auto Rapide',
            icon: '⚡',
            description: 'Combat auto 2x plus rapide',
            cost: { gold: 25000, mana: 500 },
            effect: { type: 'unlock', target: 'faster_auto_combat' },
            unlockLevel: 10,
            requires: ['auto_combat']
        },
        treasure_hunter: {
            id: 'treasure_hunter',
            name: 'Chasseur de Trésors',
            icon: '🗺️',
            description: '+50% or gagné au combat',
            cost: { gold: 15000 },
            effect: { type: 'combat_loot', multiplier: 1.5 },
            unlockLevel: 9
        },
        boss_slayer: {
            id: 'boss_slayer',
            name: 'Tueur de Boss',
            icon: '👑',
            description: '+100% récompenses des boss',
            cost: { gold: 50000, gems: 5 },
            effect: { type: 'boss_loot', multiplier: 2 },
            unlockLevel: 14
        },
        divine_blessing: {
            id: 'divine_blessing',
            name: 'Bénédiction Divine',
            icon: '🌟',
            description: '+10% à toutes les productions',
            cost: { gold: 100000, mana: 1000, gems: 20 },
            effect: { type: 'global_multiplier', multiplier: 1.1 },
            unlockLevel: 15
        },
        kingdom_expansion: {
            id: 'kingdom_expansion',
            name: 'Expansion du Royaume',
            icon: '🗺️',
            description: 'Grille du royaume 7x7',
            cost: { gold: 50000, food: 2000 },
            effect: { type: 'unlock', target: 'kingdom_expansion' },
            unlockLevel: 12
        },
        mega_expansion: {
            id: 'mega_expansion',
            name: 'Méga Expansion',
            icon: '🌍',
            description: 'Grille du royaume 10x10',
            cost: { gold: 200000, food: 5000, mana: 1000 },
            effect: { type: 'unlock', target: 'mega_expansion' },
            unlockLevel: 18,
            requires: ['kingdom_expansion']
        }
    },

    // Ennemis
    enemies: {
        tiers: [
            {
                level: 1,
                enemies: [
                    { name: 'Gobelin', icon: '👹', healthMultiplier: 1, attackMultiplier: 1, goldMultiplier: 1 },
                    { name: 'Slime', icon: '🟢', healthMultiplier: 0.8, attackMultiplier: 0.7, goldMultiplier: 0.9 },
                    { name: 'Rat Géant', icon: '🐀', healthMultiplier: 0.7, attackMultiplier: 0.9, goldMultiplier: 0.8 }
                ]
            },
            {
                level: 5,
                enemies: [
                    { name: 'Orc', icon: '👺', healthMultiplier: 1.5, attackMultiplier: 1.3, goldMultiplier: 1.5 },
                    { name: 'Loup', icon: '🐺', healthMultiplier: 1.2, attackMultiplier: 1.4, goldMultiplier: 1.3 },
                    { name: 'Bandit', icon: '🥷', healthMultiplier: 1.3, attackMultiplier: 1.2, goldMultiplier: 1.6 }
                ]
            },
            {
                level: 10,
                enemies: [
                    { name: 'Troll', icon: '🧌', healthMultiplier: 2, attackMultiplier: 1.8, goldMultiplier: 2 },
                    { name: 'Squelette', icon: '💀', healthMultiplier: 1.7, attackMultiplier: 1.6, goldMultiplier: 1.8 },
                    { name: 'Vampire', icon: '🧛', healthMultiplier: 1.8, attackMultiplier: 2, goldMultiplier: 2.2 }
                ]
            },
            {
                level: 20,
                enemies: [
                    { name: 'Démon', icon: '😈', healthMultiplier: 3, attackMultiplier: 2.5, goldMultiplier: 3 },
                    { name: 'Liche', icon: '☠️', healthMultiplier: 2.5, attackMultiplier: 3, goldMultiplier: 3.5 },
                    { name: 'Dragon Mineur', icon: '🐉', healthMultiplier: 3.5, attackMultiplier: 2.8, goldMultiplier: 4 }
                ]
            }
        ],
        bosses: [
            { name: 'Roi Gobelin', icon: '👑', healthMultiplier: 5, attackMultiplier: 3, goldMultiplier: 10 },
            { name: 'Chef Orc', icon: '🔱', healthMultiplier: 8, attackMultiplier: 4, goldMultiplier: 20 },
            { name: 'Seigneur Vampire', icon: '🦇', healthMultiplier: 12, attackMultiplier: 6, goldMultiplier: 50 },
            { name: 'Dragon Ancien', icon: '🐲', healthMultiplier: 20, attackMultiplier: 10, goldMultiplier: 100 }
        ]
    },

    // Formules de prestige
    prestige: {
        // Points de prestige basés sur l'or total gagné
        pointsFormula: (totalGold) => Math.floor(Math.sqrt(totalGold / 1000000)),

        // Multiplicateur basé sur les points de prestige
        multiplierFormula: (prestigePoints) => 1 + (prestigePoints * 0.1),

        // Bonus débloquables
        bonuses: [
            { points: 1, name: 'Bénédiction I', description: '+10% production', multiplier: 1.1 },
            { points: 5, name: 'Bénédiction II', description: '+25% production', multiplier: 1.25 },
            { points: 10, name: 'Bénédiction III', description: '+50% production', multiplier: 1.5 },
            { points: 25, name: 'Ancien Royaume', description: 'Commence avec 1000 or', startGold: 1000 },
            { points: 50, name: 'Héros Légendaire', description: '+50 attaque de base', attackBonus: 50 }
        ]
    }
};
