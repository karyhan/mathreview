// Topics Page JavaScript
class TopicsPage {
    constructor() {
        this.categories = [
            {
                id: "number",
                name: "Number",
                icon: "🔢",
                color: "#007AFF",
                description: "Numbers, calculations, and numerical relationships",
                topics: [
                    { id: "integers", name: "Integers", level: "foundation", description: "Positive and negative whole numbers", time: "~25 min" },
                    { id: "fractions", name: "Fractions, Decimals, Percentages", level: "foundation", description: "Parts of whole numbers and conversions", time: "~35 min" },
                    { id: "ratios", name: "Ratio and Proportion", level: "foundation", description: "Comparing quantities and sharing", time: "~20 min" },
                    { id: "powers", name: "Powers and Roots", level: "foundation", description: "Indices, standard form, and surds", time: "~25 min" }
                ]
            },
            {
                id: "algebra",
                name: "Algebra",
                icon: "∑",
                color: "#5856D6",
                description: "Symbols, equations, and mathematical relationships",
                topics: [
                    { id: "basics", name: "Algebraic Basics", level: "foundation", description: "Notation, like terms, expanding", time: "~20 min" },
                    { id: "equations", name: "Equations", level: "foundation", description: "Solving linear and quadratic equations", time: "~30 min" },
                    { id: "inequalities", name: "Inequalities", level: "higher", description: "Solving and representing inequalities", time: "~20 min" },
                    { id: "functions", name: "Functions", level: "higher", description: "Domain, range, and composite functions", time: "~25 min" },
                    { id: "sequences", name: "Sequences", level: "foundation", description: "Arithmetic, geometric, quadratic", time: "~20 min" }
                ]
            },
            {
                id: "geometry",
                name: "Geometry",
                icon: "📐",
                color: "#FF9500",
                description: "Shapes, space, and measurements",
                topics: [
                    { id: "angles", name: "Angles", level: "foundation", description: "Angle facts and circle theorems", time: "~25 min" },
                    { id: "shapes", name: "2D Shapes", level: "foundation", description: "Triangles, quadrilaterals, area", time: "~30 min" },
                    { id: "3d", name: "3D Shapes", level: "foundation", description: "Volume and surface area", time: "~25 min" },
                    { id: "transformations", name: "Transformations", level: "foundation", description: "Reflections, rotations, enlargements", time: "~20 min" },
                    { id: "vectors", name: "Vectors", level: "higher", description: "Direction and magnitude", time: "~20 min" }
                ]
            },
            {
                id: "statistics",
                name: "Statistics & Probability",
                icon: "📊",
                color: "#34C759",
                description: "Data handling and chance",
                topics: [
                    { id: "data", name: "Data Handling", level: "foundation", description: "Charts, graphs, and statistics", time: "~25 min" },
                    { id: "averages", name: "Averages and Spread", level: "foundation", description: "Mean, median, mode, range", time: "~20 min" },
                    { id: "probability", name: "Probability", level: "foundation", description: "Calculating probabilities", time: "~25 min" }
                ]
            },
            {
                id: "calculus",
                name: "Calculus",
                icon: "∫",
                color: "#FF3B30",
                description: "Rates of change and accumulation",
                topics: [
                    { id: "differentiation", name: "Differentiation", level: "advanced", description: "Gradients and rates of change", time: "~30 min" },
                    { id: "integration", name: "Integration", level: "advanced", description: "Area under curves", time: "~30 min" }
                ]
            }
        ];

        this.init();
    }

    init() {
        this.renderCategories();
        this.initSidebar();
        this.loadProgress();
    }

    renderCategories() {
        const container = document.getElementById('categoriesContainer');
        if (!container) return;

        container.innerHTML = this.categories.map(cat => `
            <div class="category-section">
                <h2 style="color: ${cat.color}; margin-bottom: var(--spacing-lg);">${cat.icon} ${cat.name}</h2>
                <p style="margin-bottom: var(--spacing-md); color: var(--gray-600);">${cat.description}</p>
                <div class="topics-grid">
                    ${cat.topics.map(topic => this.createTopicCard(topic, cat)).join('')}
                </div>
            </div>
        `).join('');

        // Initialize topic card interactions
        this.initTopicCards();
    }

    createTopicCard(topic, category) {
        const topicFile = topic.id === 'basics' ? 'algebra-basics.html' : `${topic.id}.html`;

        // Check if topic file exists
        const topicFiles = ['integers', 'fractions', 'ratios', 'powers', 'equations', 'inequalities', 'functions', 'sequences', 'angles', 'shapes', '3d', 'transformations', 'vectors', 'data', 'averages', 'probability', 'differentiation', 'integration', 'algebra-basics'];
        const exists = topicFiles.includes(topic.id);

        return `
            <a href="${exists ? topicFile : '#'}" class="topic-card-link ${!exists ? 'disabled' : ''}">
                <div class="topic-card">
                    <div class="topic-card-header">
                        <span class="topic-level ${topic.level}">${topic.level}</span>
                        ${!exists ? '<span class="coming-soon">Coming Soon</span>' : ''}
                    </div>
                    <h3>${topic.name}</h3>
                    <p>${topic.description}</p>
                    <div class="topic-meta">
                        <span class="time-estimate">⏱ ${topic.time}</span>
                        <span class="progress-indicator" data-topic="${topic.id}">
                            <span class="progress-bar"><span class="progress-fill" style="width: 0%"></span></span>
                        </span>
                    </div>
                    ${!exists ? '<div class="locked-overlay"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></div>' : ''}
                </div>
            </a>
        `;
    }

    initTopicCards() {
        // Add hover effects and progress loading
        const cards = document.querySelectorAll('.topic-card:not(.disabled)');
        cards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });

        // Load progress from localStorage
        this.loadProgress();
    }

    initSidebar() {
        const toggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');

        if (toggle && sidebar) {
            toggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });
        }
    }

    loadProgress() {
        const saved = localStorage.getItem('mathReviewerProgress');
        if (saved) {
            const progress = JSON.parse(saved);

            // Update progress bars
            Object.keys(progress.topicProgress || {}).forEach(topicId => {
                const indicator = document.querySelector(`.progress-indicator[data-topic="${topicId}"]`);
                if (indicator) {
                    const data = progress.topicProgress[topicId];
                    const percentage = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                    indicator.querySelector('.progress-fill').style.width = `${percentage}%`;

                    if (percentage >= 80) {
                        indicator.querySelector('.progress-bar').style.background = 'linear-gradient(90deg, #34C759, #30D158)';
                    } else if (percentage >= 50) {
                        indicator.querySelector('.progress-bar').style.background = 'linear-gradient(90deg, #FF9500, #FF6B00)';
                    }
                }
            });
        }
    }
}

// Initialize
const topicsPage = new TopicsPage();
