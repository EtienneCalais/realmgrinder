// Complete Territory Visualization with Progressive Development for ALL Buildings
class TerritoryManager {
    constructor() {
        this.territories = new Map();
        this.sceneSize = 100;
    }

    initializeTerritories() {
        const buildingTypes = Object.keys(GameData.buildings);

        buildingTypes.forEach((buildingId, index) => {
            const buildingData = GameData.buildings[buildingId];
            this.territories.set(buildingId, {
                id: buildingId,
                name: buildingData.name,
                icon: buildingData.icon,
                category: buildingData.category,
                count: 0,
                stage: 0,
                position: this.calculatePosition(buildingId, index)
            });
        });
    }

    calculatePosition(buildingId, index) {
        const cols = 4;
        const row = Math.floor(index / cols);
        const col = index % cols;

        return {
            x: col * (this.sceneSize + 10) + 10,
            y: row * (this.sceneSize + 10) + 10
        };
    }

    getStage(count) {
        if (count === 0) return 0;
        if (count <= 2) return 1;
        if (count <= 5) return 2;
        if (count <= 10) return 3;
        if (count <= 20) return 4;
        return 5;
    }

    updateTerritories(buildingCounts) {
        for (const [buildingId, count] of Object.entries(buildingCounts)) {
            const territory = this.territories.get(buildingId);
            if (territory) {
                territory.count = count;
                territory.stage = this.getStage(count);
            }
        }
    }

    getCategoryColors(category) {
        const colors = {
            economic: {
                primary: '#4a7c2e',
                secondary: '#6b9d47',
                accent: '#8fbc5f',
                ground: '#7a5c3a'
            },
            military: {
                primary: '#8b4049',
                secondary: '#a55662',
                accent: '#c0717d',
                ground: '#6b5450'
            },
            magic: {
                primary: '#5a3d7a',
                secondary: '#7856a1',
                accent: '#9d76c1',
                ground: '#5a4f6b'
            }
        };
        return colors[category] || colors.economic;
    }

    // 🌾 FERME - Farm Evolution
    generateFarmScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene" data-building="${territory.id}">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            svg += `<rect x="${x + 35}" y="${y + 50}" width="30" height="25" fill="#8b4513" stroke="#654321" stroke-width="1"/>`;
            svg += `<polygon points="${x + 35},${y + 50} ${x + 50},${y + 38} ${x + 65},${y + 50}" fill="#a0522d"/>`;
            svg += `<rect x="${x + 10}" y="${y + 15}" width="12" height="12" fill="#d4a574" stroke="#8f7554" stroke-width="0.5"/>`;
            svg += `<rect x="${x + 25}" y="${y + 15}" width="12" height="12" fill="#c9a068" stroke="#8f7554" stroke-width="0.5"/>`;
        } else if (stage === 2) {
            svg += `<rect x="${x + 55}" y="${y + 55}" width="35" height="30" fill="#8b4513" stroke="#654321" stroke-width="1"/>`;
            svg += `<polygon points="${x + 55},${y + 55} ${x + 72.5},${y + 43} ${x + 90},${y + 55}" fill="#a0522d"/>`;
            for (let i = 0; i < 2; i++) {
                for (let j = 0; j < 2; j++) {
                    const fx = x + 10 + i * 18;
                    const fy = y + 10 + j * 18;
                    svg += `<rect x="${fx}" y="${fy}" width="15" height="15" fill="#d4a574" stroke="#8f7554" stroke-width="0.5"/>`;
                    for (let k = 0; k < 3; k++) {
                        svg += `<circle cx="${fx + 4 + k * 4}" cy="${fy + 7.5}" r="1.5" fill="#6b9d47"/>`;
                    }
                }
            }
        } else if (stage >= 3) {
            svg += `<rect x="${x + 55}" y="${y + 58}" width="40" height="35" fill="#8b4513" stroke="#654321" stroke-width="2"/>`;
            svg += `<polygon points="${x + 55},${y + 58} ${x + 75},${y + 42} ${x + 95},${y + 58}" fill="#a0522d"/>`;
            svg += `<rect x="${x + 45}" y="${y + 63}" width="8" height="22" fill="#999" stroke="#666" stroke-width="0.5"/>`;
            svg += `<ellipse cx="${x + 49}" cy="${y + 63}" rx="4.5" ry="2.5" fill="#aaa"/>`;

            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < 2; j++) {
                    const fx = x + 5 + i * 16;
                    const fy = y + 5 + j * 16;
                    svg += `<rect x="${fx}" y="${fy}" width="13" height="13" fill="#d4a574" stroke="#8f7554" stroke-width="0.5"/>`;
                    for (let row = 0; row < 4; row++) {
                        svg += `<line x1="${fx + 2}" y1="${fy + 2 + row * 2.5}" x2="${fx + 11}" y2="${fy + 2 + row * 2.5}" 
                                stroke="#f4d03f" stroke-width="1.2"/>`;
                    }
                }
            }

            if (stage >= 4) {
                svg += `<rect x="${x + 52}" y="${y + 25}" width="25" height="18" fill="none" stroke="${colors.ground}" stroke-width="1"/>`;
                for (let i = 0; i < Math.min(stage, 5); i++) {
                    const ax = x + 55 + (i % 3) * 7;
                    const ay = y + 28 + Math.floor(i / 3) * 6;
                    svg += `<ellipse cx="${ax}" cy="${ay}" rx="2.5" ry="2" fill="#fff" stroke="#999" stroke-width="0.5"/>`;
                }
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // ⛏️ MINE - Mine Evolution
    generateMineScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="#654321" stroke="#8b7355" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            // Petite entrée de mine
            svg += `<ellipse cx="${x + 50}" cy="${y + 60}" rx="15" ry="12" fill="#333" stroke="#222" stroke-width="2"/>`;
            svg += `<rect x="${x + 35}" y="${y + 60}" width="30" height="35" fill="#654321"/>`;
            // Rails simples
            svg += `<line x1="${x + 45}" y1="${y + 80}" x2="${x + 45}" y2="${y + 95}" stroke="#888" stroke-width="1.5"/>`;
            svg += `<line x1="${x + 55}" y1="${y + 80}" x2="${x + 55}" y2="${y + 95}" stroke="#888" stroke-width="1.5"/>`;
        } else if (stage === 2) {
            // Mine moyenne avec support bois
            svg += `<rect x="${x + 10}" y="${y + 50}" width="4" height="25" fill="#8b4513"/>`;
            svg += `<rect x="${x + 86}" y="${y + 50}" width="4" height="25" fill="#8b4513"/>`;
            svg += `<rect x="${x + 10}" y="${y + 50}" width="80" height="4" fill="#8b4513"/>`;
            svg += `<ellipse cx="${x + 50}" cy="${y + 65}" rx="20" ry="15" fill="#222" stroke="#000" stroke-width="2"/>`;

            // Piles de minerai
            svg += `<circle cx="${x + 20}" cy="${y + 85}" r="5" fill="#888" stroke="#666" stroke-width="1"/>`;
            svg += `<circle cx="${x + 25}" cy="${y + 88}" r="4" fill="#999" stroke="#777" stroke-width="1"/>`;
        } else if (stage >= 3) {
            // Grande mine industrielle
            svg += `<rect x="${x + 5}" y="${y + 45}" width="6" height="30" fill="#8b4513" stroke="#654321"/>`;
            svg += `<rect x="${x + 89}" y="${y + 45}" width="6" height="30" fill="#8b4513" stroke="#654321"/>`;
            svg += `<rect x="${x + 5}" y="${y + 45}" width="90" height="6" fill="#8b4513" stroke="#654321"/>`;

            // Deux entrées
            svg += `<ellipse cx="${x + 35}" cy="${y + 68}" rx="18" ry="14" fill="#111" stroke="#000" stroke-width="2"/>`;
            svg += `<ellipse cx="${x + 65}" cy="${y + 68}" rx="18" ry="14" fill="#111" stroke="#000" stroke-width="2"/>`;

            // Rails multiples
            for (let i = 0; i < 3; i++) {
                const rx = x + 25 + i * 25;
                svg += `<line x1="${rx}" y1="${y + 75}" x2="${rx}" y2="${y + 95}" stroke="#888" stroke-width="1.5"/>`;
                svg += `<line x1="${rx + 5}" y1="${y + 75}" x2="${rx + 5}" y2="${y + 95}" stroke="#888" stroke-width="1.5"/>`;
            }

            // Piles de minerai
            for (let i = 0; i < stage; i++) {
                const mx = x + 12 + (i % 4) * 10;
                const my = y + 15 + Math.floor(i / 4) * 8;
                svg += `<circle cx="${mx}" cy="${my}" r="4" fill="#666" stroke="#444" stroke-width="0.5"/>`;
            }

            if (stage >= 4) {
                // Chariot de mine
                svg += `<rect x="${x + 45}" y="${y + 85}" width="12" height="8" fill="#8b4513" stroke="#654321"/>`;
                svg += `<circle cx="${x + 48}" cy="${y + 93}" r="2" fill="#333"/>`;
                svg += `<circle cx="${x + 54}" cy="${y + 93}" r="2" fill="#333"/>`;
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 🪓 SAWMILL - Scierie Evolution
    generateSawmillScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="#5d7c3e" stroke="#7a9d57" stroke-width="2" rx="3"/>`;

        // Arbres (augmentent avec stage)
        const treeCount = Math.min(stage * 3, 12);
        for (let i = 0; i < treeCount; i++) {
            const tx = x + 10 + (i % 4) * 15;
            const ty = y + 10 + Math.floor(i / 4) * 15;
            svg += `<rect x="${tx}" y="${ty + 8}" width="3" height="10" fill="#654321"/>`;
            svg += `<circle cx="${tx + 1.5}" cy="${ty + 5}" r="6" fill="#2d5016" stroke="#1a3d0a"/>`;
        }

        if (stage === 1) {
            // Petite scierie
            svg += `<rect x="${x + 60}" y="${y + 60}" width="30" height="28" fill="#8b4513" stroke="#654321" stroke-width="1"/>`;
            svg += `<polygon points="${x + 60},${y + 60} ${x + 75},${y + 50} ${x + 90},${y + 60}" fill="#a0522d"/>`;
            // Troncs
            for (let i = 0; i < 2; i++) {
                svg += `<rect x="${x + 55 + i * 8}" y="${y + 85}" width="6" height="12" fill="#8b4513" stroke="#654321"/>`;
            }
        } else if (stage === 2) {
            // Scierie moyenne
            svg += `<rect x="${x + 55}" y="${y + 58}" width="38" height="32" fill="#8b4513" stroke="#654321" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 55},${y + 58} ${x + 74},${y + 46} ${x + 93},${y + 58}" fill="#a0522d"/>`;

            // Roue à eau
            svg += `<circle cx="${x + 50}" cy="${y + 75}" r="8" fill="#654321" stroke="#4a2f1a" stroke-width="1"/>`;
            for (let i = 0; i < 8; i++) {
                const angle = (i * Math.PI) / 4;
                const x1 = x + 50 + Math.cos(angle) * 5;
                const y1 = y + 75 + Math.sin(angle) * 5;
                svg += `<line x1="${x + 50}" y1="${y + 75}" x2="${x1}" y2="${y1}" stroke="#8b4513" stroke-width="1"/>`;
            }

            // Pile de planches
            for (let i = 0; i < 4; i++) {
                svg += `<rect x="${x + 10}" y="${y + 85 - i * 2}" width="20" height="2" fill="#d2b48c" stroke="#a0826d"/>`;
            }
        } else if (stage >= 3) {
            // Grande scierie industrielle
            svg += `<rect x="${x + 50}" y="${y + 55}" width="45" height="38" fill="#8b4513" stroke="#654321" stroke-width="2"/>`;
            svg += `<polygon points="${x + 50},${y + 55} ${x + 72.5},${y + 40} ${x + 95},${y + 55}" fill="#a0522d"/>`;
            svg += `<rect x="${x + 65}" y="${y + 70}" width="10" height="18" fill="#654321"/>`;

            // Grande roue à eau
            svg += `<circle cx="${x + 45}" cy="${y + 75}" r="12" fill="#654321" stroke="#4a2f1a" stroke-width="1.5"/>`;
            for (let i = 0; i < 12; i++) {
                const angle = (i * Math.PI) / 6;
                const x1 = x + 45 + Math.cos(angle) * 8;
                const y1 = y + 75 + Math.sin(angle) * 8;
                svg += `<line x1="${x + 45}" y1="${y + 75}" x2="${x1}" y2="${y1}" stroke="#8b4513" stroke-width="1.5"/>`;
            }

            // Piles de planches organisées
            for (let i = 0; i < 3; i++) {
                for (let j = 0; j < stage; j++) {
                    svg += `<rect x="${x + 8 + i * 12}" y="${y + 88 - j * 1.5}" width="10" height="1.5" fill="#d2b48c" stroke="#a0826d" stroke-width="0.3"/>`;
                }
            }

            if (stage >= 4) {
                // Scie circulaire
                svg += `<circle cx="${x + 72}" cy="${y + 65}" r="5" fill="#999" stroke="#666" stroke-width="1"/>`;
                for (let i = 0; i < 8; i++) {
                    const angle = (i * Math.PI) / 4;
                    const x1 = x + 72 + Math.cos(angle) * 6;
                    const y1 = y + 65 + Math.sin(angle) * 6;
                    svg += `<line x1="${x + 72}" y1="${y + 65}" x2="${x1}" y2="${y1}" stroke="#666" stroke-width="0.8"/>`;
                }
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 🏪 MARKET - Marché Evolution
    generateMarketScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="#c9a068" stroke="#d4b896" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            // Petit étal
            svg += `<rect x="${x + 35}" y="${y + 50}" width="30" height="35" fill="#8b4513" stroke="#654321"/>`;
            svg += `<rect x="${x + 35}" y="${y + 40}" width="30" height="12" fill="#d2691e" stroke="#a0522d"/>`;
            // Quelques marchandises
            svg += `<circle cx="${x + 42}" cy="${y + 60}" r="3" fill="#ff6b6b"/>`;
            svg += `<circle cx="${x + 50}" cy="${y + 62}" r="3" fill="#4ecdc4"/>`;
        } else if (stage === 2) {
            // Marché moyen avec toit
            svg += `<polygon points="${x + 30},${y + 45} ${x + 50},${y + 35} ${x + 70},${y + 45}" fill="#c92a2a" stroke="#a61e1e"/>`;
            svg += `<rect x="${x + 30}" y="${y + 45}" width="40" height="40" fill="#8b4513" stroke="#654321" stroke-width="1.5"/>`;

            // Étals avec marchandises
            for (let i = 0; i < 3; i++) {
                const ex = x + 35 + i * 12;
                svg += `<circle cx="${ex}" cy="${y + 60}" r="3" fill="${['#ff6b6b', '#4ecdc4', '#ffd43b'][i]}"/>`;
                svg += `<circle cx="${ex}" cy="${y + 68}" r="3" fill="${['#51cf66', '#ff8787', '#74c0fc'][i]}"/>`;
            }
        } else if (stage >= 3) {
            // Grand marché avec multiple étals
            svg += `<polygon points="${x + 20},${y + 40} ${x + 50},${y + 25} ${x + 80},${y + 40}" fill="#c92a2a" stroke="#a61e1e" stroke-width="1.5"/>`;
            svg += `<rect x="${x + 20}" y="${y + 40}" width="60" height="48" fill="#8b4513" stroke="#654321" stroke-width="2"/>`;
            svg += `<rect x="${x + 35}" y="${y + 70}" width="12" height="16" fill="#654321"/>`;

            // Fenêtres
            svg += `<rect x="${x + 28}" y="${y + 52}" width="8" height="8" fill="#87ceeb" opacity="0.7"/>`;
            svg += `<rect x="${x + 64}" y="${y + 52}" width="8" height="8" fill="#87ceeb" opacity="0.7"/>`;

            // Étals extérieurs
            for (let i = 0; i < 4; i++) {
                const ex = x + 10 + i * 22;
                const ey = y + 15;
                svg += `<rect x="${ex}" y="${ey}" width="15" height="8" fill="#d2691e" stroke="#a0522d"/>`;

                // Marchandises variées
                for (let j = 0; j < 2; j++) {
                    svg += `<circle cx="${ex + 4 + j * 6}" cy="${ey + 4}" r="2.5" fill="${['#ff6b6b', '#4ecdc4', '#ffd43b', '#51cf66'][i]}"/>`;
                }
            }

            if (stage >= 4) {
                // Personnes (clients)
                for (let i = 0; i < Math.min(stage - 2, 4); i++) {
                    const px = x + 15 + i * 20;
                    const py = y + 28;
                    svg += `<circle cx="${px}" cy="${py}" r="3" fill="#ffec99"/>`;
                    svg += `<rect x="${px - 2}" y="${py + 3}" width="4" height="6" fill="#4a90e2"/>`;
                }
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // ⚔️ BARRACKS - Caserne Evolution
    generateBarracksScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            // Petite caserne
            svg += `<rect x="${x + 30}" y="${y + 50}" width="40" height="35" fill="#8b4045" stroke="#6b3035" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 30},${y + 50} ${x + 50},${y + 38} ${x + 70},${y + 50}" fill="#c0505d"/>`;
            // Quelques soldats
            for (let i = 0; i < 2; i++) {
                svg += `<rect x="${x + 38 + i * 16}" y="${y + 20}" width="6" height="10" fill="#4a90e2" stroke="#2e5c8f"/>`;
                svg += `<circle cx="${x + 41 + i * 16}" cy="${y + 17}" r="3" fill="#ffec99"/>`;
            }
        } else if (stage === 2) {
            // Caserne moyenne avec tour
            svg += `<rect x="${x + 25}" y="${y + 48}" width="50" height="40" fill="#8b4045" stroke="#6b3035" stroke-width="2"/>`;
            svg += `<polygon points="${x + 25},${y + 48} ${x + 50},${y + 34} ${x + 75},${y + 48}" fill="#c0505d"/>`;
            svg += `<rect x="${x + 70}" y="${y + 35}" width="15" height="25" fill="#8b4045" stroke="#6b3035" stroke-width="1.5"/>`;
            svg += `<rect x="${x + 72}" y="${y + 30}" width="11" height="6" fill="#c0505d"/>`;

            // Soldats en formation
            for (let i = 0; i < 4; i++) {
                const sx = x + 30 + (i % 2) * 12;
                const sy = y + 15 + Math.floor(i / 2) * 12;
                svg += `<rect x="${sx}" y="${sy + 3}" width="5" height="8" fill="#4a90e2"/>`;
                svg += `<circle cx="${sx + 2.5}" cy="${sy}" r="2.5" fill="#ffec99"/>`;
            }
        } else if (stage >= 3) {
            // Grande caserne fortifiée
            svg += `<rect x="${x + 20}" y="${y + 45}" width="60" height="45" fill="#8b4045" stroke="#6b3035" stroke-width="2.5"/>`;
            svg += `<polygon points="${x + 20},${y + 45} ${x + 50},${y + 28} ${x + 80},${y + 45}" fill="#c0505d"/>`;

            // Tours de garde
            svg += `<rect x="${x + 15}" y="${y + 30}" width="12" height="30" fill="#8b4045" stroke="#6b3035" stroke-width="1.5"/>`;
            svg += `<rect x="${x + 73}" y="${y + 30}" width="12" height="30" fill="#8b4045" stroke="#6b3035" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 15},${y + 30} ${x + 21},${y + 23} ${x + 27},${y + 30}" fill="#c0505d"/>`;
            svg += `<polygon points="${x + 73},${y + 30} ${x + 79},${y + 23} ${x + 85},${y + 30}" fill="#c0505d"/>`;

            // Drapeaux
            svg += `<rect x="${x + 21}" y="${y + 18}" width="1" height="8" fill="#654321"/>`;
            svg += `<polygon points="${x + 22},${y + 18} ${x + 22},${y + 22} ${x + 27},${y + 20}" fill="#c92a2a"/>`;

            // Formation de soldats
            const soldiers = Math.min(stage * 2, 12);
            for (let i = 0; i < soldiers; i++) {
                const sx = x + 25 + (i % 4) * 10;
                const sy = y + 10 + Math.floor(i / 4) * 10;
                svg += `<rect x="${sx}" y="${sy + 3}" width="4" height="7" fill="#4a90e2"/>`;
                svg += `<circle cx="${sx + 2}" cy="${sy}" r="2" fill="#ffec99"/>`;
                if (stage >= 4 && i < 4) {
                    // Armes pour les premiers
                    svg += `<line x1="${sx + 4}" y1="${sy + 5}" x2="${sx + 7}" y2="${sy + 3}" stroke="#666" stroke-width="1"/>`;
                }
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 🏹 ARCHERY RANGE - Champ de Tir Evolution
    generateArcheryRangeScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        // Cibles (augmentent avec stage)
        const targets = Math.min(stage * 2, 6);
        for (let i = 0; i < targets; i++) {
            const tx = x + 60 + (i % 3) * 15;
            const ty = y + 15 + Math.floor(i / 3) * 25;
            // Cible concentrique
            svg += `<circle cx="${tx}" cy="${ty}" r="8" fill="#fff" stroke="#333" stroke-width="1"/>`;
            svg += `<circle cx="${tx}" cy="${ty}" r="6" fill="#ff6b6b" stroke="#333" stroke-width="0.5"/>`;
            svg += `<circle cx="${tx}" cy="${ty}" r="4" fill="#fff" stroke="#333" stroke-width="0.5"/>`;
            svg += `<circle cx="${tx}" cy="${ty}" r="2" fill="#ff6b6b"/>`;

            if (stage >= 3) {
                // Flèches dans les cibles
                svg += `<line x1="${tx - 1}" y1="${ty - 5}" x2="${tx - 1}" y2="${ty - 1}" stroke="#654321" stroke-width="0.8"/>`;
            }
        }

        if (stage >= 2) {
            // Archers
            const archers = Math.min(stage, 5);
            for (let i = 0; i < archers; i++) {
                const ax = x + 15 + i * 12;
                const ay = y + 70;
                svg += `<rect x="${ax}" y="${ay}" width="5" height="10" fill="#2f855a"/>`;
                svg += `<circle cx="${ax + 2.5}" cy="${ay - 3}" r="2.5" fill="#ffec99"/>`;

                if (stage >= 3) {
                    // Arc
                    svg += `<path d="M${ax + 5},${ay + 3} Q${ax + 8},${ay + 5} ${ax + 5},${ay + 7}" 
                            stroke="#654321" fill="none" stroke-width="1"/>`;
                }
            }
        }

        if (stage >= 4) {
            // Tour d'observation
            svg += `<rect x="${x + 10}" y="${y + 50}" width="15" height="35" fill="#8b4045" stroke="#6b3035" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 10},${y + 50} ${x + 17.5},${y + 43} ${x + 25},${y + 50}" fill="#c0505d"/>`;
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 🛡️ FORTRESS - Forteresse Evolution
    generateFortressScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            // Petite forteresse
            svg += `<rect x="${x + 25}" y="${y + 40}" width="50" height="45" fill="#6b5450" stroke="#4a3630" stroke-width="2"/>`;
            svg += `<rect x="${x + 20}" y="${y + 35}" width="10" height="20" fill="#6b5450" stroke="#4a3630" stroke-width="1.5"/>`;
            svg += `<rect x="${x + 70}" y="${y + 35}" width="10" height="20" fill="#6b5450" stroke="#4a3630" stroke-width="1.5"/>`;
        } else if (stage === 2) {
            // Forteresse moyenne avec créneaux
            svg += `<rect x="${x + 20}" y="${y + 35}" width="60" height="50" fill="#6b5450" stroke="#4a3630" stroke-width="2.5"/>`;
            for (let i = 0; i < 6; i++) {
                const cx = x + 20 + i * 10;
                svg += `<rect x="${cx}" y="${y + 30}" width="5" height="6" fill="#6b5450" stroke="#4a3630"/>`;
            }

            svg += `<rect x="${x + 15}" y="${y + 25}" width="12" height="30" fill="#6b5450" stroke="#4a3630" stroke-width="1.5"/>`;
            svg += `<rect x="${x + 73}" y="${y + 25}" width="12" height="30" fill="#6b5450" stroke="#4a3630" stroke-width="1.5"/>`;
        } else if (stage >= 3) {
            // Grande forteresse
            svg += `<rect x="${x + 15}" y="${y + 30}" width="70" height="58" fill="#6b5450" stroke="#4a3630" stroke-width="3"/>`;

            // Créneaux détaillés
            for (let i = 0; i < 8; i++) {
                const cx = x + 15 + i * 8.75;
                svg += `<rect x="${cx}" y="${y + 25}" width="4" height="6" fill="#6b5450" stroke="#4a3630" stroke-width="0.5"/>`;
            }

            // Tours d'angle massives
            svg += `<rect x="${x + 8}" y="${y + 20}" width="15" height="40" fill="#6b5450" stroke="#4a3630" stroke-width="2"/>`;
            svg += `<rect x="${x + 77}" y="${y + 20}" width="15" height="40" fill="#6b5450" stroke="#4a3630" stroke-width="2"/>`;

            for (let i = 0; i < 2; i++) {
                const tx = x + (i === 0 ? 8 : 77);
                for (let j = 0; j < 4; j++) {
                    svg += `<rect x="${tx + j * 3.75}" y="${y + 16}" width="2" height="5" fill="#6b5450" stroke="#4a3630" stroke-width="0.3"/>`;
                }
            }

            // Porte massive
            svg += `<rect x="${x + 42}" y="${y + 65}" width="16" height="20" fill="#4a3630" stroke="#2a1a10" stroke-width="2"/>`;
            svg += `<circle cx="${x + 45}" cy="${y + 75}" r="1.5" fill="#c9a068"/>`;

            if (stage >= 4) {
                // Donjon central
                svg += `<rect x="${x + 42}" y="${y + 38}" width="16" height="30" fill="#6b5450" stroke="#4a3630" stroke-width="2"/>`;
                svg += `<polygon points="${x + 42},${y + 38} ${x + 50},${y + 28} ${x + 58},${y + 38}" fill="#8b7370"/>`;

                // Drapeaux
                for (let i = 0; i < 2; i++) {
                    const fx = x + (i === 0 ? 12 : 82);
                    svg += `<rect x="${fx}" y="${y + 10}" width="1" height="10" fill="#654321"/>`;
                    svg += `<polygon points="${fx + 1},${y + 10} ${fx + 1},${y + 14} ${fx + 6},${y + 12}" fill="#c92a2a"/>`;
                }
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // ⛩️ TEMPLE - Temple Evolution
    generateTempleScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        if (stage === 1) {
            // Petit temple
            svg += `<rect x="${x + 30}" y="${y + 50}" width="40" height="35" fill="#7856a1" stroke="#5a3d7a" stroke-width="2"/>`;
            svg += `<polygon points="${x + 30},${y + 50} ${x + 50},${y + 38} ${x + 70},${y + 50}" fill="#9d76c1"/>`;
            svg += `<rect x="${x + 45}" y="${y + 70}" width="10" height="13" fill="#5a3d7a"/>`;

            // Cristal magique
            svg += `<polygon points="${x + 50},${y + 30} ${x + 47},${y + 36} ${x + 53},${y + 36}" fill="#9d76c1" opacity="0.8"/>`;
        } else if (stage === 2) {
            // Temple moyen avec colonnes
            for (let i = 0; i < 3; i++) {
                const cx = x + 28 + i * 22;
                svg += `<rect x="${cx}" y="${y + 52}" width="6" height="33" fill="#9d76c1" stroke="#7856a1" stroke-width="1"/>`;
            }

            svg += `<rect x="${x + 26}" y="${y + 48}" width="48" height="6" fill="#9d76c1" stroke="#7856a1" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 25},${y + 48} ${x + 50},${y + 35} ${x + 75},${y + 48}" fill="#b396d1"/>`;

            // Cristaux magiques
            for (let i = 0; i < 3; i++) {
                const cx = x + 35 + i * 15;
                svg += `<polygon points="${cx},${y + 25} ${cx - 3},${y + 32} ${cx + 3},${y + 32}" fill="#9d76c1" opacity="0.8"/>`;
                svg += `<circle cx="${cx}" cy="${y + 28}" r="2" fill="#fff" opacity="0.6"/>`;
            }
        } else if (stage >= 3) {
            // Grand temple mystique
            // Colonnes massives
            for (let i = 0; i < 5; i++) {
                const cx = x + 18 + i * 16;
                svg += `<rect x="${cx}" y="${y + 48}" width="8" height="40" fill="#9d76c1" stroke="#7856a1" stroke-width="1.5"/>`;
            }

            svg += `<rect x="${x + 16}" y="${y + 43}" width="68" height="7" fill="#9d76c1" stroke="#7856a1" stroke-width="2"/>`;
            svg += `<polygon points="${x + 15},${y + 43} ${x + 50},${y + 25} ${x + 85},${y + 43}" fill="#b396d1" stroke="#9d76c1"/>`;

            // Tour centrale mystique
            svg += `<rect x="${x + 42}" y="${y + 35}" width="16" height="25" fill="#7856a1" stroke="#5a3d7a" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 42},${y + 35} ${x + 50},${y + 20} ${x + 58},${y + 35}" fill="#9d76c1"/>`;

            // Orbe magique au sommet
            svg += `<circle cx="${x + 50}" cy="${y + 18}" r="5" fill="#fff" opacity="0.3" stroke="#9d76c1" stroke-width="1"/>`;
            svg += `<circle cx="${x + 50}" cy="${y + 18}" r="3" fill="#9d76c1" opacity="0.8"/>`;

            if (stage >= 4) {
                // Aura magique
                svg += `<circle cx="${x + 50}" cy="${y + 18}" r="8" fill="none" stroke="#9d76c1" stroke-width="0.5" opacity="0.5"/>`;
                svg += `<circle cx="${x + 50}" cy="${y + 18}" r="11" fill="none" stroke="#b396d1" stroke-width="0.3" opacity="0.3"/>`;
            }

            // Multiple cristaux flottants
            const crystals = Math.min(stage * 2, 10);
            for (let i = 0; i < crystals; i++) {
                const cx = x + 15 + (i % 5) * 18;
                const cy = y + 10 + Math.floor(i / 5) * 15;
                svg += `<polygon points="${cx},${cy} ${cx - 2},${cy + 4} ${cx + 2},${cy + 4}" fill="#9d76c1" opacity="0.6"/>`;
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 📚 ACADEMY - Académie Evolution
    generateAcademyScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        if (stage >= 1) {
            // Bâtiment principal
            const width = 30 + stage * 8;
            const height = 25 + stage * 5;
            const startX = x + 50 - width / 2;
            const startY = y + 90 - height;

            svg += `<rect x="${startX}" y="${startY}" width="${width}" height="${height}" 
                    fill="#7856a1" stroke="#5a3d7a" stroke-width="2"/>`;
            svg += `<polygon points="${startX},${startY} ${x + 50},${startY - 12} ${startX + width},${startY}" fill="#9d76c1"/>`;

            // Fenêtres (augmentent avec stage)
            const windows = Math.min(stage * 2, 8);
            for (let i = 0; i < windows; i++) {
                const wx = startX + 5 + (i % 4) * (width / 5);
                const wy = startY + 8 + Math.floor(i / 4) * 10;
                svg += `<rect x="${wx}" y="${wy}" width="6" height="8" fill="#ffd43b" opacity="0.8" stroke="#e6a800" stroke-width="0.5"/>`;
            }
        }

        if (stage >= 2) {
            // Livres flottants
            for (let i = 0; i < stage; i++) {
                const bx = x + 15 + (i % 4) * 20;
                const by = y + 15 + Math.floor(i / 4) * 15;
                svg += `<rect x="${bx}" y="${by}" width="8" height="10" fill="#9d76c1" stroke="#7856a1" stroke-width="0.5" opacity="0.8"/>`;
                svg += `<line x1="${bx}" y1="${by + 5}" x2="${bx + 8}" y2="${by + 5}" stroke="#fff" stroke-width="0.3"/>`;
            }
        }

        if (stage >= 3) {
            // Étudiants/Sorciers
            const students = Math.min(stage, 6);
            for (let i = 0; i < students; i++) {
                const sx = x + 20 + (i % 3) * 25;
                const sy = y + 70 + Math.floor(i / 3) * 12;
                svg += `<rect x="${sx}" y="${sy}" width="6" height="10" fill="#5a3d7a"/>`;
                svg += `<circle cx="${sx + 3}" cy="${sy - 3}" r="3" fill="#ffec99"/>`;
                // Chapeau pointu
                svg += `<polygon points="${sx + 3},${sy - 6} ${sx},${sy - 2} ${sx + 6},${sy - 2}" fill="#5a3d7a"/>`;
            }
        }

        if (stage >= 4) {
            // Bibliothèque annexe
            svg += `<rect x="${x + 10}" y="${y + 60}" width="20" height="25" fill="#7856a1" stroke="#5a3d7a" stroke-width="1.5"/>`;
            svg += `<polygon points="${x + 10},${y + 60} ${x + 20},${y + 53} ${x + 30},${y + 60}" fill="#9d76c1"/>`;

            // Étagères de livres visibles
            for (let i = 0; i < 3; i++) {
                svg += `<rect x="${x + 12}" y="${y + 65 + i * 6}" width="16" height="2" fill="#654321"/>`;
            }
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // 🔮 WIZARD TOWER - Tour de Sorcier Evolution
    generateWizardTowerScene(territory, colors) {
        const { x, y } = territory.position;
        const stage = territory.stage;
        const count = territory.count;

        if (stage === 0) return '';

        let svg = `<g class="territory-scene">`;
        svg += `<rect x="${x}" y="${y}" width="${this.sceneSize}" height="${this.sceneSize}" 
                fill="${colors.primary}" stroke="${colors.accent}" stroke-width="2" rx="3"/>`;

        // Tour qui grandit
        const towerHeight = 30 + stage * 10;
        const towerWidth = 15 + stage * 3;
        const towerX = x + 50 - towerWidth / 2;
        const towerY = y + 88 - towerHeight;

        svg += `<rect x="${towerX}" y="${towerY}" width="${towerWidth}" height="${towerHeight}" 
                fill="#7856a1" stroke="#5a3d7a" stroke-width="2"/>`;

        // Toit conique
        svg += `<polygon points="${towerX},${towerY} ${x + 50},${towerY - 15} ${towerX + towerWidth},${towerY}" 
                fill="#9d76c1" stroke="#7856a1" stroke-width="1.5"/>`;

        // Orbe magique au sommet
        svg += `<circle cx="${x + 50}" cy="${towerY - 18}" r="${3 + stage}" fill="#fff" opacity="0.4" stroke="#9d76c1" stroke-width="1"/>`;
        svg += `<circle cx="${x + 50}" cy="${towerY - 18}" r="${2 + stage * 0.5}" fill="#9d76c1" opacity="0.9"/>`;

        if (stage >= 2) {
            // Fenêtres lumineuses le long de la tour
            const windowCount = Math.min(stage * 2, 8);
            for (let i = 0; i < windowCount; i++) {
                const wy = towerY + 5 + i * (towerHeight / (windowCount + 1));
                svg += `<circle cx="${x + 50}" cy="${wy}" r="3" fill="#ffd43b" opacity="0.8" stroke="#e6a800" stroke-width="0.5"/>`;
            }
        }

        if (stage >= 3) {
            // Éclairs magiques
            for (let i = 0; i < stage - 2; i++) {
                const lx = x + 20 + i * 20;
                const ly = y + 30 + (i % 2) * 15;
                svg += `<path d="M${lx},${ly} L${lx + 5},${ly + 8} L${lx + 2},${ly + 8} L${lx + 7},${ly + 15}" 
                        stroke="#ffd43b" fill="none" stroke-width="1.5" opacity="0.7"/>`;
            }
        }

        if (stage >= 4) {
            // Cercle magique au sol
            svg += `<circle cx="${x + 50}" cy="${y + 90}" r="20" fill="none" stroke="#9d76c1" stroke-width="1" opacity="0.5"/>`;
            svg += `<circle cx="${x + 50}" cy="${y + 90}" r="18" fill="none" stroke="#b396d1" stroke-width="0.5" opacity="0.4"/>`;

            // Runes
            for (let i = 0; i < 6; i++) {
                const angle = (i * Math.PI) / 3;
                const rx = x + 50 + Math.cos(angle) * 19;
                const ry = y + 90 + Math.sin(angle) * 19;
                svg += `<text x="${rx}" y="${ry}" font-size="5" fill="#9d76c1" text-anchor="middle">✦</text>`;
            }
        }

        if (stage >= 5) {
            // Aura énergétique pulsante
            svg += `<circle cx="${x + 50}" cy="${towerY - 18}" r="${8 + stage}" fill="none" stroke="#9d76c1" stroke-width="0.5" opacity="0.3"/>`;
            svg += `<circle cx="${x + 50}" cy="${towerY - 18}" r="${12 + stage}" fill="none" stroke="#b396d1" stroke-width="0.3" opacity="0.2"/>`;
        }

        svg += `<text x="${x + 5}" y="${y + 12}" font-size="8" fill="white" font-weight="bold" stroke="#000" stroke-width="0.3">×${count}</text>`;
        svg += `<text x="${x + 50}" y="${y + 96}" font-size="6" fill="white" text-anchor="middle">${territory.name}</text>`;
        svg += `</g>`;
        return svg;
    }

    // Générer le SVG complet
    generateMapSVG() {
        const totalScenes = this.territories.size;
        const cols = 4;
        const rows = Math.ceil(totalScenes / cols);
        const width = cols * (this.sceneSize + 10) + 10;
        const height = rows * (this.sceneSize + 10) + 10;

        let svg = `<svg class="kingdom-map-svg" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet">`;
        svg += `<rect width="${width}" height="${height}" fill="rgba(10, 20, 10, 0.8)"/>`;

        // Générer chaque territoire selon son type
        const sceneGenerators = {
            'farm': (t, c) => this.generateFarmScene(t, c),
            'mine': (t, c) => this.generateMineScene(t, c),
            'sawmill': (t, c) => this.generateSawmillScene(t, c),
            'market': (t, c) => this.generateMarketScene(t, c),
            'barracks': (t, c) => this.generateBarracksScene(t, c),
            'archeryRange': (t, c) => this.generateArcheryRangeScene(t, c),
            'fortress': (t, c) => this.generateFortressScene(t, c),
            'temple': (t, c) => this.generateTempleScene(t, c),
            'academy': (t, c) => this.generateAcademyScene(t, c),
            'wizard_tower': (t, c) => this.generateWizardTowerScene(t, c)
        };

        for (const [buildingId, territory] of this.territories.entries()) {
            const colors = this.getCategoryColors(territory.category);
            const generator = sceneGenerators[buildingId];

            if (generator) {
                svg += generator(territory, colors);
            }
        }

        svg += '</svg>';
        return svg;
    }

    generateMapHTML() {
        return `<div class="kingdom-map-container">${this.generateMapSVG()}</div>`;
    }

    updateLegend(buildingCounts) {
        for (const [buildingId, count] of Object.entries(buildingCounts)) {
            const legendElement = document.getElementById(`legend-${buildingId}`);
            if (legendElement) {
                legendElement.textContent = count;
                const legendItem = legendElement.closest('.legend-item');
                if (legendItem) {
                    if (count > 0) {
                        legendItem.classList.add('has-buildings');
                    } else {
                        legendItem.classList.remove('has-buildings');
                    }
                }
            }
        }
    }

    serialize() {
        return {};
    }

    deserialize(data) { }
}
