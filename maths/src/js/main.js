// Cambridge Math Reviewer - Shared JavaScript
// This file contains common functionality used across all pages

class MathReviewer {
    constructor() {
        this.progressKey = 'mathReviewerProgress';
        this.init();
    }

    init() {
        this.initSidebar();
        this.loadGlobalProgress();
        this.initAnimations();
    }

    // ===== Sidebar Functionality =====
    initSidebar() {
        const toggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');

        if (toggle && sidebar) {
            toggle.addEventListener('click', () => {
                sidebar.classList.toggle('open');
            });

            // Close sidebar when clicking outside on mobile
            document.addEventListener('click', (e) => {
                if (window.innerWidth <= 768) {
                    if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
                        sidebar.classList.remove('open');
                    }
                }
            });
        }

        // Set active nav item
        this.setActiveNavItem();
    }

    setActiveNavItem() {
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        const navItems = document.querySelectorAll('.nav-item');

        navItems.forEach(item => {
            const href = item.getAttribute('href');
            if (href === currentPath || (currentPath === '' && href === 'index.html')) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // ===== Progress Tracking =====
    loadGlobalProgress() {
        const saved = localStorage.getItem(this.progressKey);
        if (saved) {
            return JSON.parse(saved);
        }
        return {
            topicProgress: {},
            quizScores: {},
            totalQuestions: 0,
            totalCorrect: 0,
            lastVisit: null
        };
    }

    saveProgress(progress) {
        progress.lastVisit = new Date().toISOString();
        localStorage.setItem(this.progressKey, JSON.stringify(progress));
    }

    updateTopicProgress(topicId, correct, total) {
        const progress = this.loadGlobalProgress();

        if (!progress.topicProgress[topicId]) {
            progress.topicProgress[topicId] = { correct: 0, total: 0 };
        }

        progress.topicProgress[topicId].correct += correct;
        progress.topicProgress[topicId].total += total;
        progress.totalQuestions += total;
        progress.totalCorrect += correct;

        this.saveProgress(progress);
        return progress;
    }

    getTopicProgress(topicId) {
        const progress = this.loadGlobalProgress();
        return progress.topicProgress[topicId] || { correct: 0, total: 0 };
    }

    // ===== Animations =====
    initAnimations() {
        // Fade in elements with animation class
        const animatedElements = document.querySelectorAll('.animate-in');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animationPlayState = 'running';
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(el => {
            el.style.animationPlayState = 'paused';
            observer.observe(el);
        });
    }

    // ===== Utility Functions =====
    celebrate(container) {
        // Simple confetti effect
        const colors = ['#007AFF', '#5856D6', '#FF9500', '#34C759', '#FF3B30'];
        const confettiCount = 30;

        for (let i = 0; i < confettiCount; i++) {
            const confetti = document.createElement('div');
            confetti.style.cssText = `
                position: fixed;
                width: 10px;
                height: 10px;
                background: ${colors[Math.floor(Math.random() * colors.length)]};
                left: ${Math.random() * 100}vw;
                top: -10px;
                opacity: ${Math.random() * 0.5 + 0.5};
                border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
                pointer-events: none;
                z-index: 9999;
                animation: fall ${Math.random() * 2 + 2}s linear forwards;
            `;

            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }

        // Add keyframe animation if not exists
        if (!document.getElementById('confetti-styles')) {
            const style = document.createElement('style');
            style.id = 'confetti-styles';
            style.textContent = `
                @keyframes fall {
                    to {
                        transform: translateY(100vh) rotate(720deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    formatTime(minutes) {
        if (minutes < 60) {
            return `~${minutes} min`;
        }
        const hours = Math.floor(minutes / 60);
        const mins = minutes % 60;
        return mins > 0 ? `~${hours}h ${mins}m` : `~${hours}h`;
    }

    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // ===== Quiz Utilities =====
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    getPercentage(correct, total) {
        return total > 0 ? Math.round((correct / total) * 100) : 0;
    }

    getGrade(percentage) {
        if (percentage >= 90) return { grade: 'A', color: '#34C759', message: 'Excellent!' };
        if (percentage >= 80) return { grade: 'B', color: '#30D158', message: 'Very Good!' };
        if (percentage >= 70) return { grade: 'C', color: '#FF9500', message: 'Good effort!' };
        if (percentage >= 60) return { grade: 'D', color: '#FF6B00', message: 'Keep practicing!' };
        return { grade: 'F', color: '#FF3B30', message: 'Try again!' };
    }
}

// Initialize global app
const mathApp = new MathReviewer();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MathReviewer;
}
