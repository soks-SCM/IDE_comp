/**
 * IDE Comparison Web Application
 * Interactive functionality and rendering
 */

// Application State
const AppState = {
    currentSort: 'total',
    theme: 'dark',
    openDetails: new Set()
};

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    try {
        initTheme();
        initNavigation();
        initParticles();
        renderComparisonCards();
        renderComparisonTable();
        renderCriteriaDescriptions();
        renderIDEDetails();
        renderRedFlags();
        // renderScenarios(); // Removed: section deleted
        // renderSources();   // Removed: section deleted
        initFilters();
        // initScrollAnimations(); // Removed

        // Render enriched data sections
        if (typeof EnrichedData !== 'undefined') {
            renderFactChecks();
            renderCompatibilityMatrix();
            renderBenchmarks();
            renderPromptExamples();
            renderMigrationGuide();
            renderNewScenarios();
            console.log('📊 Enriched data loaded with fact-checks and new metrics');
        }
    } catch (e) {
        console.error("CRITICAL APP ERROR:", e);
    }
});

// Theme Management
function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved) {
        AppState.theme = saved;
        document.documentElement.setAttribute('data-theme', saved);
        updateThemeIcon();
    }

    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
}

function toggleTheme() {
    AppState.theme = AppState.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', AppState.theme);
    localStorage.setItem('theme', AppState.theme);
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('.theme-icon');
    icon.textContent = AppState.theme === 'dark' ? '🌙' : '☀️';
}

// Navigation
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    // Smooth scroll
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').slice(1);
            const target = document.getElementById(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Active link on scroll
    window.addEventListener('scroll', () => {
        const sections = document.querySelectorAll('.section, .hero');
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            if (section.offsetTop <= scrollPos &&
                section.offsetTop + section.offsetHeight > scrollPos) {
                const id = section.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

// Particles Background
function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 20}s`;
        particle.style.animationDuration = `${15 + Math.random() * 10}s`;
        container.appendChild(particle);
    }
}

// Render Comparison Cards
function renderComparisonCards() {
    const grid = document.getElementById('comparisonGrid');
    const sortedIDEs = getSortedIDEs();

    grid.innerHTML = sortedIDEs.map((ide, index) => {
        const totalScore = calculateTotalScore(ide.scores);
        const roleScore = calculateSolutionDesignerScore(ide.scores);
        const isWinner = index === 0;

        // Always show Dual Scores
        const maxTotal = getMaxScore();
        const maxRole = 70; // 7 active metrics * 10

        const scoreHtml = `
            <div class="score-container">
                <span class="score-pill global" title="Global Force (Общая мощь)">🌍 ${totalScore}<span class="score-max">/${maxTotal}</span></span>
                <span class="score-pill role" title="Concept & Prototype Fit">♔ ${Math.round(roleScore)}<span class="score-max">/${maxRole}</span></span>
            </div>
        `;

        return `
            <div class="ide-card ${isWinner ? 'winner' : ''}" 
                 style="--ide-color: ${ide.color}"
                 data-ide="${ide.id}">
                <div class="ide-header">
                    <div class="ide-icon">
                        ${ide.iconType === 'image'
                ? `<img src="${ide.icon}" alt="${ide.name}">`
                : `<span class="ide-icon-emoji">${ide.icon}</span>`
            }
                    </div>
                    <div>
                        <div class="ide-name">${ide.name}</div>
                        <div class="ide-philosophy">${ide.philosophy}</div>
                         ${scoreHtml}
                    </div>
                </div>

                <div class="ide-metrics">
                    ${IDEData.metrics.map(metric => {
                // Medal icons for top C&P priority metrics
                const medalIcons = {
                    'design_metrics': '🥇',
                    'visual': '🥈',
                    'llm': '🥉'
                };
                const medalIcon = medalIcons[metric.id] || '';
                const labelWithMedal = medalIcon ? `${medalIcon} ${metric.label}` : metric.label;

                let isDimmed = false;
                if (AppState.currentSort === 'designer') {
                    isDimmed = ['design_arch', 'backend', 'testing'].includes(metric.id);
                } else if (AppState.currentSort !== 'total') {
                    isDimmed = metric.id !== AppState.currentSort;
                }
                return `
                        <div class="metric-row ${isDimmed ? 'dimmed' : ''}">
                            <span class="metric-label">${labelWithMedal}</span>
                            <div class="metric-bar">
                                <div class="metric-fill" style="width: ${ide.scores[metric.id] * 10}%"></div>
                            </div>
                            <span class="metric-value">${ide.scores[metric.id]}</span>
                        </div>
                    `;
            }).join('')}
                </div>
            </div>
        `;
    }).join('');

    // Add click handlers
    grid.querySelectorAll('.ide-card').forEach(card => {
        card.addEventListener('click', () => {
            const ideId = card.dataset.ide;
            const detailCard = document.querySelector(`.ide-detail-card[data-ide="${ideId}"]`);
            if (detailCard) {
                detailCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
                setTimeout(() => {
                    if (!detailCard.classList.contains('open')) {
                        detailCard.classList.add('open');
                        AppState.openDetails.add(ideId);
                    }
                }, 500);
            }
        });
    });
}

// Render Comparison Table
function renderComparisonTable() {
    const tbody = document.getElementById('tableBody');

    // Score rows
    const scoreRows = IDEData.metrics.map(metric => {
        let rowClass = '';
        // Adaptive Highlighting Logic
        if (AppState.currentSort === 'designer') {
            const excludedMetrics = ['design_arch', 'backend', 'testing'];

            if (excludedMetrics.includes(metric.id)) {
                rowClass = 'row-dim';
            } else {
                rowClass = 'row-highlight';
            }
        } else if (AppState.currentSort !== 'total') {
            if (metric.id === AppState.currentSort) {
                rowClass = 'row-highlight';
            } else {
                rowClass = 'row-dim';
            }
        }

        // Medal icons for top C&P priority metrics
        const medalIcons = {
            'design_metrics': '🥇',  // Gold - #1 priority
            'visual': '🥈',          // Silver - #2 priority  
            'llm': '🥉'              // Bronze - #3 priority
        };
        const medalIcon = medalIcons[metric.id] || '';
        const labelWithMedal = medalIcon ? `${medalIcon} ${metric.label}` : metric.label;

        return `
            <tr class="${rowClass}">
                <td>${labelWithMedal}</td>
                ${IDEData.ides.map(ide => {
            const score = ide.scores[metric.id];
            const scoreClass = score >= 9 ? 'high' : score >= 7 ? 'medium' : 'low';
            return `
                        <td class="score-cell">
                            <span class="score-badge ${scoreClass}">${score}</span>
                        </td>
                    `;
        }).join('')}
            </tr>
        `;
    }).join('');

    // Characteristic rows
    const charRows = IDEData.characteristics.map(char => {
        return `
            <tr>
                <td>${char.label}</td>
                ${IDEData.ides.map(ide => {
            return `<td>${ide[char.id] || '-'}</td>`;
        }).join('')}
            </tr>
        `;
    }).join('');

    tbody.innerHTML = scoreRows + `
        <tr class="table-divider">
            <td colspan="6" style="background: var(--bg-tertiary); height: 2px; padding: 0;"></td>
        </tr>
    ` + charRows;
}

// Render Criteria Descriptions
function renderCriteriaDescriptions() {
    const grid = document.getElementById('criteriaGrid');
    if (!grid) return;

    const medalIcons = {
        'design_metrics': '🥇',
        'visual': '🥈',
        'llm': '🥉'
    };

    grid.innerHTML = IDEData.metrics.map(metric => {
        const medal = medalIcons[metric.id] || '';
        const priorityClass = metric.cpImportance.includes('Критично') ? 'high-priority' :
            metric.cpImportance.includes('Важно') ? 'medium-priority' : 'low-priority';

        return `
            <div class="criteria-card ${priorityClass}">
                <div class="criteria-title">${medal} ${metric.label}</div>
                <div class="criteria-description">${metric.description}</div>
                <div class="criteria-importance">${metric.cpImportance}</div>
            </div>
        `;
    }).join('');
}

// Toggle Criteria Descriptions visibility
function toggleCriteriaDescriptions() {
    const container = document.getElementById('criteriaDescriptions');
    const grid = document.getElementById('criteriaGrid');
    const arrow = container.querySelector('.criteria-arrow');

    if (grid.style.display === 'none' || grid.style.display === '') {
        grid.style.display = 'grid';
        arrow.textContent = '▲';
    } else {
        grid.style.display = 'none';
        arrow.textContent = '▼';
    }
}

// Render IDE Details
function renderIDEDetails() {
    const container = document.getElementById('ideDetails');

    container.innerHTML = IDEData.ides.map(ide => {
        return `
            <div class="ide-detail-card" data-ide="${ide.id}">
                <div class="ide-detail-header" onclick="toggleIDEDetail('${ide.id}')">
                    <div class="ide-detail-icon">
                        ${ide.iconType === 'image'
                ? `<img src="${ide.icon}" alt="${ide.name}">`
                : ide.icon
            }
                    </div>
                    <div class="ide-detail-info">
                        <div class="ide-detail-name">${ide.name} ${ide.subtitle}</div>
                        <div class="ide-detail-verdict">${ide.verdict}</div>
                    </div>
                    <div class="ide-detail-toggle">▼</div>
                </div>
                <div class="ide-detail-content">
                    ${ide.details.sections.map(section => `
                        <div class="detail-section">
                            <h4>${section.title}</h4>
                            <p>${section.content}</p>
                        </div>
                    `).join('')}
                    <div class="detail-section">
                        <h4>✨ Ключевые возможности</h4>
                        <ul class="feature-list">
                            ${ide.features.map(f => `<li>${f}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Toggle IDE Detail
function toggleIDEDetail(ideId) {
    const card = document.querySelector(`.ide-detail-card[data-ide="${ideId}"]`);
    if (card) {
        card.classList.toggle('open');
        if (card.classList.contains('open')) {
            AppState.openDetails.add(ideId);
        } else {
            AppState.openDetails.delete(ideId);
        }
    }
}

// Render Red Flags
function renderRedFlags() {
    const grid = document.getElementById('redflagsGrid');

    grid.innerHTML = IDEData.redflags.map(rf => {
        return `
            <div class="redflag-card" data-ide="${rf.ide}">
                <div class="redflag-header">
                    <div class="redflag-icon">
                        ${rf.iconType === 'image'
                ? `<img src="${rf.icon}" alt="${rf.name}">`
                : `<span class="redflag-icon-emoji">${rf.icon}</span>`
            }
                    </div>
                    <div class="redflag-name">${rf.name}</div>
                </div>
                <ul class="redflag-list">
                    ${rf.flags.map(flag => `
                        <li class="redflag-item">
                            <strong>${flag.title}:</strong> ${flag.text}
                        </li>
                    `).join('')}
                </ul>
            </div>
        `;
    }).join('');
}

// Render Scenarios
function renderScenarios() {
    const grid = document.getElementById('scenariosGrid');

    grid.innerHTML = IDEData.scenarios.map(scenario => {
        return `
            <div class="scenario-card">
                <div class="scenario-header">
                    <div class="scenario-letter">${scenario.id}</div>
                    <div class="scenario-title">${scenario.title}</div>
                </div>
                <div class="scenario-task">
                    <strong>Задача:</strong> ${scenario.task}
                </div>
                <div class="scenario-recommendation">
                    <strong>Рекомендация:</strong>
                    <span class="scenario-ide">${scenario.recommendation}</span>
                </div>
                <div class="scenario-why">
                    <strong>Почему:</strong> ${scenario.why}
                </div>
            </div>
        `;
    }).join('');
}

// Render Sources
function renderSources() {
    const grid = document.getElementById('sourcesGrid');

    grid.innerHTML = IDEData.sources.map(source => {
        return `
            <div class="source-item">
                <span class="source-num">[${source.num}]</span>
                <a href="${source.url}" target="_blank" rel="noopener" class="source-link">
                    ${source.title}
                </a>
            </div>
        `;
    }).join('');
}

// ===================================================
// ENRICHED DATA RENDER FUNCTIONS
// ===================================================

// Render Fact Checks
function renderFactChecks() {
    const grid = document.getElementById('factcheckGrid');
    if (!grid || !EnrichedData.factChecks) return;

    const statusLabels = {
        'VERIFIED': '✅ Подтверждено',
        'NEEDS_UPDATE': '⚠️ Требует обновления',
        'OUTDATED': '⚠️ Устарело',
        'FALSE': '❌ Неверно',
        'PARTIALLY_RESOLVED': 'ℹ️ Частично решено'
    };

    grid.innerHTML = EnrichedData.factChecks.map(fc => {
        const statusClass = fc.status.toLowerCase().replace('_', '_');
        return `
            <div class="factcheck-card ${statusClass}">
                <div class="factcheck-header">
                    <span class="factcheck-status ${statusClass}">${statusLabels[fc.status] || fc.status}</span>
                </div>
                <div class="factcheck-claim">${fc.claim}</div>
                <div class="factcheck-info">${fc.currentInfo}</div>
                <div class="factcheck-meta">
                    <a href="${fc.source}" target="_blank" rel="noopener" class="factcheck-source">Источник</a>
                    <span>Проверено: ${fc.lastChecked}</span>
                </div>
            </div>
        `;
    }).join('');
}

// Render Compatibility Matrix
function renderCompatibilityMatrix() {
    const wrapper = document.getElementById('compatibilityWrapper');
    if (!wrapper || !EnrichedData.compatibilityMatrix) return;

    try {
        const matrix = EnrichedData.compatibilityMatrix;
        const ides = ['intellij', 'intellij-copilot', 'antigravity', 'vscode', 'windsurf', 'cursor'];
        const ideNames = ['IntelliJ + Junie', 'IntelliJ + Copilot', 'Antigravity', 'VS Code + Roo', 'Windsurf', 'Cursor'];

        const getIcon = (value) => {
            switch (value) {
                case 'yes': return '<span class="compat-yes">✅</span>';
                case 'partial': return '<span class="compat-partial">⚠️</span>';
                case 'no': return '<span class="compat-no">❌</span>';
                default: return '-';
            }
        };

        wrapper.innerHTML = `
            <table class="compatibility-table">
                <thead>
                    <tr>
                        <th>Функция</th>
                        ${ideNames.map(name => `<th>${name}</th>`).join('')}
                    </tr>
                </thead>
                <tbody>
                    ${matrix.features.map(feature => `
                        <tr class="compat-feature-row">
                            <td>
                                <div class="compat-feature-name">${feature.label}</div>
                                ${feature.description ? `<div class="compat-feature-desc">${feature.description}</div>` : ''}
                                ${feature.cpImportance ? `<div class="compat-feature-cp">${feature.cpImportance}</div>` : ''}
                            </td>
                            ${ides.map(ide => {
            const value = feature.values[ide];
            const note = feature.notes[ide];
            return `
                                    <td class="compat-tooltip" data-tooltip="${note || ''}">
                                        ${getIcon(value)}
                                    </td>
                                `;
        }).join('')}
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            <div class="compat-legend">
                <div class="legend-item">
                    <span class="compat-yes">✅</span>
                    <span>Полная поддержка</span>
                </div>
                <div class="legend-item">
                    <span class="compat-partial">⚠️</span>
                    <span>Частичная поддержка</span>
                </div>
                <div class="legend-item">
                    <span class="compat-no">❌</span>
                    <span>Не поддерживается</span>
                </div>
            </div>
        `;
    } catch (e) {
        wrapper.innerHTML = `<div class="error-message" style="color: coral; padding: 20px; background: rgba(255,0,0,0.1);">Error rendering matrix: ${e.message}<br><pre>${e.stack}</pre></div>`;
        console.error(e);
    }
}

// Render Benchmarks
function renderBenchmarks() {
    const grid = document.getElementById('benchmarksGrid');
    if (!grid || !EnrichedData.benchmarks) return;

    const benchmarks = EnrichedData.benchmarks;
    const icons = {
        'response_time': '⚡',
        'indexing_time': '🔍',
        'ram_usage': '💾',
        'daily_cost': '💰'
    };

    const ideNames = {
        'intellij': 'IntelliJ IDEA + Copilot',
        'antigravity': 'Antigravity',
        'vscode': 'VS Code + Roo',
        'windsurf': 'Windsurf',
        'cursor': 'Cursor'
    };

    grid.innerHTML = benchmarks.metrics.map(metric => `
        <div class="benchmark-card">
            <div class="benchmark-header">
                <div class="benchmark-icon">${icons[metric.id] || '📊'}</div>
                <div>
                    <div class="benchmark-title">${metric.label}</div>
                    <div class="benchmark-unit">${metric.unit}</div>
                </div>
            </div>
            <div class="benchmark-values">
                ${Object.entries(metric.values).map(([ide, value]) => `
                    <div class="benchmark-row">
                        <span class="benchmark-ide">${ideNames[ide]}</span>
                        <span class="benchmark-value">${value}</span>
                    </div>
                `).join('')}
            </div>
            <div class="benchmark-notes">${metric.notes}</div>
        </div>
    `).join('');
}

// Render Prompt Examples
function renderPromptExamples() {
    const grid = document.getElementById('promptsGrid');
    if (!grid || !EnrichedData.promptExamples) return;

    try {
        const examples = EnrichedData.promptExamples.examples;

        const ideIcons = {
            'intellij': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" alt="IntelliJ">',
            'intellij-copilot': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/intellij/intellij-original.svg" alt="IntelliJ">',
            'antigravity': '🚀',
            'vscode': '<img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code">',
            'windsurf': '🌊',
            'cursor': '🔮'
        };

        grid.innerHTML = examples.map(ex => `
            <div class="prompt-card">
                <div class="prompt-header">
                    <div class="prompt-ide-icon">${ideIcons[ex.ide]}</div>
                    <div class="prompt-ide-name">${ex.name}</div>
                </div>
                <div class="prompt-content">
                    <div class="prompt-code">
                        <pre>${escapeHtml(ex.prompt)}</pre>
                    </div>
                    <div class="prompt-context">
                        <span class="prompt-label">📍 Контекст:</span>
                        <div class="prompt-text">${ex.context}</div>
                    </div>
                    <div class="prompt-result">
                        <span class="prompt-label">✨ Ожидаемый результат:</span>
                        <div class="prompt-text">${ex.expectedResult}</div>
                    </div>
                </div>
            </div>
        `).join('');
    } catch (e) {
        grid.innerHTML = `<div class="error-message" style="color: coral; padding: 20px; background: rgba(255,0,0,0.1);">Error rendering prompts: ${e.message}<br><pre>${e.stack}</pre></div>`;
        console.error(e);
    }
}

// Render Migration Guide
function renderMigrationGuide() {
    const grid = document.getElementById('migrationGrid');
    if (!grid || !EnrichedData.migrationGuide) return;

    const guide = EnrichedData.migrationGuide;

    // Settings Export Section
    const settingsHtml = `
        <div class="migration-aspect">
            <div class="migration-header">📦 Экспорт настроек и промптов</div>
            <div class="migration-content">
                ${Object.entries(guide.aspects[0].data).map(([ide, data]) => `
                    <div class="migration-item">
                        <div class="migration-label">${ide.charAt(0).toUpperCase() + ide.slice(1)}</div>
                        <div class="migration-value">
                            <strong>Формат:</strong> ${data.format}<br>
                            <em>${data.notes}</em>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Config Compatibility Section  
    const configHtml = `
        <div class="migration-aspect">
            <div class="migration-header">🔄 Совместимость конфигураций</div>
            <div class="migration-content">
                ${Object.entries(guide.aspects[1].data).map(([migration, info]) => `
                    <div class="migration-item">
                        <div class="migration-label">${migration}</div>
                        <div class="migration-value">
                            <span class="migration-badge ${info.compatible === 'partial' ? 'medium' : info.compatible === 'yes' ? 'easy' : 'hard'}">
                                ${info.compatible === 'partial' ? 'Частично' : info.compatible === 'yes' ? 'Совместимо' : 'Несовместимо'}
                            </span>
                            ${info.notes}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Team Training Section
    const trainingHtml = `
        <div class="migration-aspect">
            <div class="migration-header">👥 Время на переобучение команды</div>
            <div class="migration-content">
                ${Object.entries(guide.aspects[2].data).map(([migration, info]) => `
                    <div class="migration-item">
                        <div class="migration-label">${migration}</div>
                        <div class="migration-value">
                            <span class="migration-badge ${info.difficulty === 'Низкая' ? 'easy' : 'medium'}">
                                ${info.time}
                            </span>
                            ${info.notes}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    grid.innerHTML = settingsHtml + configHtml + trainingHtml;
}

// Render New Scenarios (from enriched data)
function renderNewScenarios() {
    const grid = document.getElementById('scenariosGrid');
    if (!grid || !EnrichedData.newScenarios) return;

    // Append new scenarios to existing ones
    const newScenariosHtml = EnrichedData.newScenarios.map(scenario => `
        <div class="scenario-card">
            <div class="scenario-header">
                <div class="scenario-letter">🆕</div>
                <div class="scenario-title">${scenario.title}</div>
            </div>
            <div class="scenario-task">
                <strong>Контекст:</strong> ${scenario.context}
            </div>
            <div class="scenario-recommendation">
                <strong>Рекомендация:</strong>
                <span class="scenario-ide">${scenario.recommendation}</span>
            </div>
            <div class="scenario-why">
                <strong>Почему:</strong> ${scenario.why}
            </div>
        </div>
    `).join('');

    grid.innerHTML += newScenariosHtml;
}

// Helper: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Filter and Sort Handlers
// Filter and Sort Handlers
function initFilters() {
    // Sort chips
    document.querySelectorAll('.chip[data-sort]').forEach(chip => {
        chip.addEventListener('click', () => {
            // Update UI
            document.querySelectorAll('.chip[data-sort]').forEach(c => c.classList.remove('active'));
            chip.classList.add('active');

            // Update State
            AppState.currentSort = chip.dataset.sort;
            renderComparisonCards();
        });
    });
}

// Get sorted IDEs based on current sort
function getSortedIDEs() {
    const ides = [...IDEData.ides];

    if (AppState.currentSort === 'total') {
        return ides.sort((a, b) =>
            calculateTotalScore(b.scores) - calculateTotalScore(a.scores)
        );
    } else if (AppState.currentSort === 'designer') {
        return ides.sort((a, b) =>
            calculateSolutionDesignerScore(b.scores) - calculateSolutionDesignerScore(a.scores)
        );
    } else {
        return ides.sort((a, b) =>
            b.scores[AppState.currentSort] - a.scores[AppState.currentSort]
        );
    }
}

function calculateSolutionDesignerScore(scores) {
    // Weights for Solution Designer (Metric Design + Visual)
    const weights = {
        visual: 1.0,
        design_metrics: 1.0,
        llm: 1.0,
        context_team: 1.0,
        frontend: 1.0,
        multiproject: 1.0,
        context_resume: 1.0,
        // Excluded for Solution Designer
        design_arch: 0,
        backend: 0,
        testing: 0
    };

    return Object.keys(scores).reduce((total, key) => {
        const weight = weights[key] !== undefined ? weights[key] : 1.0;
        return total + (scores[key] * weight);
    }, 0);
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe elements including new sections
    document.querySelectorAll('.ide-card, .context-card, .layer-card, .scenario-card, .redflag-card, .rec-card, .factcheck-card, .benchmark-card, .prompt-card, .migration-aspect').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// Orbit hover effects
document.querySelectorAll('.orbit-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
        const ideId = item.dataset.ide;
        if (ideId) {
            const card = document.querySelector(`.ide-card[data-ide="${ideId}"]`);
            if (card) {
                card.style.transform = 'translateY(-12px) scale(1.02)';
                card.style.boxShadow = '0 20px 50px rgba(99, 102, 241, 0.2)';
            }
        }
    });

    item.addEventListener('mouseleave', () => {
        const ideId = item.dataset.ide;
        if (ideId) {
            const card = document.querySelector(`.ide-card[data-ide="${ideId}"]`);
            if (card) {
                card.style.transform = '';
                card.style.boxShadow = '';
            }
        }
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close all details
        document.querySelectorAll('.ide-detail-card.open').forEach(card => {
            card.classList.remove('open');
        });
        AppState.openDetails.clear();
    }
});

// Print-friendly adjustments
window.addEventListener('beforeprint', () => {
    document.querySelectorAll('.ide-detail-card').forEach(card => {
        card.classList.add('open');
    });
});

// ============================================
// IMPROVEMENT SECTIONS RENDERING
// ============================================

// TCO Calculator
function initTCOCalculator() {
    if (!EnrichedData?.tcoCalculator) return;

    const teamSizeInput = document.getElementById('teamSize');
    const hoursInput = document.getElementById('hoursPerDay');
    const complexitySelect = document.getElementById('complexity');
    const teamSizeValue = document.getElementById('teamSizeValue');
    const hoursValue = document.getElementById('hoursPerDayValue');
    const resultsContainer = document.getElementById('tcoResults');

    if (!teamSizeInput || !resultsContainer) return;

    function calculateTCO() {
        const teamSize = parseInt(teamSizeInput.value);
        const hoursPerDay = parseInt(hoursInput.value);
        const complexity = complexitySelect.value;

        teamSizeValue.textContent = teamSize;
        hoursValue.textContent = hoursPerDay;

        const tokensPerHour = {
            low: 50000,
            medium: 150000,
            high: 400000
        }[complexity];

        const monthlyTokens = teamSize * hoursPerDay * tokensPerHour * 22;
        const pricing = EnrichedData.tcoCalculator.pricing;
        const ideNames = {
            intellij: 'IntelliJ IDEA',
            antigravity: 'Antigravity',
            vscode: 'VS Code + Roo',
            windsurf: 'Windsurf',
            cursor: 'Cursor'
        };

        const results = {};
        Object.entries(pricing).forEach(([ide, config]) => {
            let monthlyCost = 0;
            if (config.tokensIncluded === 'unlimited') {
                monthlyCost = (config.license + (config.aiSubscription || 0)) / 12 * teamSize;
            } else {
                const excessTokens = Math.max(0, monthlyTokens - (config.tokensIncluded * teamSize));
                const tokenCost = config.perTokenCost?.input ?
                    (excessTokens / 1000000) * ((config.perTokenCost.input + config.perTokenCost.output) / 2) : 0;
                monthlyCost = (config.aiSubscription || 0) * teamSize + tokenCost;
            }
            results[ide] = Math.round(monthlyCost);
        });

        const minCost = Math.min(...Object.values(results));

        resultsContainer.innerHTML = Object.entries(results).map(([ide, cost]) => `
            <div class="tco-result-card ${cost === minCost ? 'best' : ''}">
                <div class="tco-result-ide">${ideNames[ide]}</div>
                <div class="tco-result-price">$${cost}</div>
                <div class="tco-result-period">в месяц</div>
                ${pricing[ide].note ? `<div class="tco-result-note">${pricing[ide].note}</div>` : ''}
            </div>
        `).join('');
    }

    teamSizeInput.addEventListener('input', calculateTCO);
    hoursInput.addEventListener('input', calculateTCO);
    complexitySelect.addEventListener('change', calculateTCO);

    calculateTCO();
}

// Task Matrix
function renderTaskMatrix() {
    if (!EnrichedData?.taskMatrix) return;
    const container = document.getElementById('taskMatrixGrid');
    if (!container) return;

    container.innerHTML = EnrichedData.taskMatrix.tasks.map(task => `
        <div class="task-matrix-card">
            <div class="task-matrix-icon">${task.icon}</div>
            <div class="task-matrix-task">${task.task}</div>
            <div class="task-matrix-best">🏆 ${task.bestIDE}</div>
            <div class="task-matrix-why">${task.why}</div>
            <div class="task-matrix-alt">
                Альтернативы: ${task.alternatives.map(a => `<span>${a}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

// Timeline
function renderTimeline() {
    if (!EnrichedData?.timeline) return;
    const container = document.getElementById('timelineGrid');
    if (!container) return;

    const riskLabels = EnrichedData.timeline.riskLegend;

    container.innerHTML = Object.entries(EnrichedData.timeline.ides).map(([ideId, ide]) => `
        <div class="timeline-card">
            <div class="timeline-card-header">
                <div class="timeline-ide-name">${ide.name}</div>
                <div class="timeline-last-release">
                    <span class="timeline-version">${ide.lastMajor.version}</span>
                    <span>${ide.lastMajor.date}</span>
                </div>
            </div>
            <div class="timeline-card-body">
                <div class="timeline-upcoming">
                    <div class="timeline-upcoming-title">Roadmap</div>
                    ${ide.upcoming.map(item => `
                        <div class="timeline-item">
                            <span class="timeline-date">${item.date}</span>
                            <span class="timeline-feature">${item.feature}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="timeline-risks">
                    <div class="timeline-risk">
                        <span class="timeline-risk-label">Vendor Lock</span>
                        <span class="timeline-risk-value ${ide.vendorLockRisk}">${riskLabels[ide.vendorLockRisk]?.label}</span>
                    </div>
                    <div class="timeline-risk">
                        <span class="timeline-risk-label">Deprecation</span>
                        <span class="timeline-risk-value ${ide.deprecationRisk}">${riskLabels[ide.deprecationRisk]?.label}</span>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// User Reviews
function renderReviews() {
    if (!EnrichedData?.userReviews) return;
    const container = document.getElementById('reviewsGrid');
    if (!container) return;

    const ideNames = {
        intellij: 'IntelliJ IDEA + Copilot',
        antigravity: 'Antigravity',
        vscode: 'VS Code + Roo',
        windsurf: 'Windsurf',
        cursor: 'Cursor'
    };

    const sentimentEmoji = {
        positive: '😍',
        mixed: '🤔',
        negative: '😤'
    };

    container.innerHTML = EnrichedData.userReviews.reviews.map(review => `
        <div class="review-card">
            <div class="review-sentiment">${sentimentEmoji[review.sentiment]}</div>
            <div class="review-quote-icon">"</div>
            <div class="review-ide-badge">${ideNames[review.ide]}</div>
            <div class="review-quote">${review.quote}</div>
            <div class="review-meta">
                <div>
                    <div class="review-author">${review.author}</div>
                    <div class="review-source">${review.source} • ${review.date}</div>
                </div>
                <div class="review-upvotes">
                    ⬆️ ${review.upvotes}
                </div>
            </div>
        </div>
    `).join('');
}

// A/B Comparison - SCM Focus
function initABComparison() {
    if (!EnrichedData?.abComparison) return;

    const ideASelect = document.getElementById('ideA');
    const ideBSelect = document.getElementById('ideB');
    const resultsContainer = document.getElementById('abResults');
    if (!ideASelect || !ideBSelect || !resultsContainer) return;

    const ideLabels = EnrichedData.abComparison.ideLabels;

    function renderComparison() {
        const ideA = ideASelect.value;
        const ideB = ideBSelect.value;
        const metrics = EnrichedData.abComparison.metrics;
        const scores = EnrichedData.abComparison.scores;

        let totalA = 0, totalB = 0;

        const rows = metrics.map(metric => {
            const scoreA = scores[ideA][metric.id];
            const scoreB = scores[ideB][metric.id];
            const aWins = scoreA >= scoreB;

            totalA += scoreA * metric.weight;
            totalB += scoreB * metric.weight;

            return `
                <div class="ab-row" title="${metric.description}">
                    <div class="ab-bar-container">
                        <div class="ab-bar ${aWins ? 'winner' : 'loser'}" style="width: ${scoreA * 10}%"></div>
                    </div>
                    <div class="ab-score ${aWins ? 'winner' : 'loser'}">${scoreA}</div>
                    <div class="ab-metric">
                        ${metric.label}
                        <span class="ab-weight">(×${metric.weight})</span>
                    </div>
                    <div class="ab-score ${!aWins ? 'winner' : 'loser'}">${scoreB}</div>
                    <div class="ab-bar-container">
                        <div class="ab-bar ${!aWins ? 'winner' : 'loser'}" style="width: ${scoreB * 10}%"></div>
                    </div>
                </div>
            `;
        }).join('');

        const aWinsTotal = totalA > totalB;

        resultsContainer.innerHTML = `
            ${rows}
            <div class="ab-total">
                <div class="ab-total-item">
                    <div class="ab-total-label">${ideLabels[ideA]}</div>
                    <div class="ab-total-score ${aWinsTotal ? 'winner' : ''}">${totalA.toFixed(1)}</div>
                    ${aWinsTotal ? '<div class="ab-total-winner">🏆 Победитель</div>' : ''}
                </div>
                <div class="ab-total-item">
                    <div class="ab-total-label">${ideLabels[ideB]}</div>
                    <div class="ab-total-score ${!aWinsTotal ? 'winner' : ''}">${totalB.toFixed(1)}</div>
                    ${!aWinsTotal ? '<div class="ab-total-winner">🏆 Победитель</div>' : ''}
                </div>
            </div>
        `;
    }

    ideASelect.addEventListener('change', renderComparison);
    ideBSelect.addEventListener('change', renderComparison);

    renderComparison();
}

// Initialize all improvement sections
function initImprovementSections() {
    if (typeof EnrichedData === 'undefined') return;

    initTCOCalculator();
    renderTaskMatrix();
    renderTimeline();
    renderReviews();
    initABComparison();

    // Add new sections to scroll animations
    document.querySelectorAll('.tco-result-card, .task-matrix-card, .timeline-card, .review-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transition = 'all 0.4s ease';
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.tco-result-card, .task-matrix-card, .timeline-card, .review-card').forEach(el => {
        observer.observe(el);
    });

    console.log('✨ All improvement sections initialized');
}

// Call improvement sections after DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImprovementSections);
} else {
    initImprovementSections();
}

console.log('🚀 IDE Comparison App initialized');
console.log(`📊 Loaded ${IDEData.ides.length} IDEs for comparison`);
console.log(`📚 ${IDEData.sources.length} sources available`);

// Global Tab Switching Function
function switchTab(tabId) {
    // Update buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        if (btn.dataset.tab === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Update content
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });

    const activeContent = document.getElementById(tabId === 'scenarios' ? 'workflowScenarios' : 'workflowMatrix');
    if (activeContent) {
        activeContent.classList.add('active');
    }
}
