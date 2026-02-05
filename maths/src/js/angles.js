// Angles Topic - Interactive Learning Module
class AnglesLearning {
    constructor() {
        this.quiz = { questions: [], currentIndex: 0, score: 0 };
        this.init();
    }

    init() {}

    // ===== Interactive Angle Problems =====
    checkAngle1() {
        const input = document.getElementById('angle1-answer');
        const feedback = document.getElementById('angle1-feedback');
        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        // Straight line = 180°, given 52°, so missing = 128°
        if (userAnswer === 128) {
            feedback.textContent = '✓ Correct! Angles on a straight line sum to 180°. 180° - 52° = 128°';
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Remember: angles on a straight line add up to 180°';
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Polygon Calculator =====
    calculatePolygon() {
        const n = parseInt(document.getElementById('poly-sides').value) || 3;

        const sum = (n - 2) * 180;
        const interiorAngle = Math.round(sum / n);
        const exteriorAngle = Math.round(360 / n);

        const result = document.getElementById('poly-result');
        result.innerHTML = `
            <div class="calc-result-content">
                <div class="result-display">
                    <span class="result-text">Sum of interior angles = </span>
                    <span class="result-value">${sum}°</span>
                </div>
                <div class="working-out">
                    <span class="math">Formula: (n - 2) × 180°</span><br>
                    <span class="math">= (${n} - 2) × 180° = ${sum}°</span><br>
                    ${n > 2 && n === Math.floor(n) ? `<span class="math">Each interior angle (regular) = ${sum}° ÷ ${n} = ${interiorAngle}°</span><br>` : ''}
                    ${n > 2 && n === Math.floor(n) ? `<span class="math">Exterior angle = 360° ÷ ${n} = ${exteriorAngle}°</span>` : ''}
                </div>
            </div>
        `;
    }

    celebrate() {
        const feedback = document.querySelectorAll('.answer-feedback');
        feedback.forEach(f => {
            if (f.style.color === 'rgb(52, 199, 89)') {
                f.style.animation = 'pulse 0.5s ease';
            }
        });
    }

    // ===== Quiz System =====
    startQuiz() {
        this.quiz.questions = [
            {
                question: 'What is the size of a right angle?',
                options: ['45°', '90°', '180°', '360°'],
                correct: 1,
                explanation: 'A right angle is exactly 90°'
            },
            {
                question: 'Angles on a straight line add up to:',
                options: ['90°', '180°', '270°', '360°'],
                correct: 1,
                explanation: 'Angles on a straight line always sum to 180°'
            },
            {
                question: 'What is an angle called that is greater than 90° but less than 180°?',
                options: ['Acute', 'Right', 'Obtuse', 'Reflex'],
                correct: 2,
                explanation: 'An obtuse angle is between 90° and 180°'
            },
            {
                question: 'What is the sum of angles in a triangle?',
                options: ['90°', '180°', '270°', '360°'],
                correct: 1,
                explanation: 'Angles in any triangle always sum to 180°'
            },
            {
                question: 'Find the sum of interior angles in a pentagon (5 sides)',
                options: ['360°', '540°', '720°', '900°'],
                correct: 1,
                explanation: '(5 - 2) × 180° = 3 × 180° = 540°'
            },
            {
                question: 'Vertically opposite angles are:',
                options: ['Complementary', 'Supplementary', 'Equal', 'None of these'],
                correct: 2,
                explanation: 'Vertically opposite angles are always equal'
            },
            {
                question: 'What is the sum of angles around a point?',
                options: ['180°', '270°', '360°', '90°'],
                correct: 2,
                explanation: 'Angles around a point always sum to 360° (full turn)'
            },
            {
                question: 'In a regular hexagon, each interior angle is:',
                options: ['108°', '120°', '135°', '144°'],
                correct: 1,
                explanation: '(6-2)×180° ÷ 6 = 720° ÷ 6 = 120°'
            },
            {
                question: 'An angle of 270° is a:',
                options: ['Acute angle', 'Obtuse angle', 'Reflex angle', 'Right angle'],
                correct: 2,
                explanation: 'A reflex angle is between 180° and 360°'
            },
            {
                question: 'The exterior angle of a regular pentagon is:',
                options: ['60°', '72°', '90°', '108°'],
                correct: 1,
                explanation: '360° ÷ 5 = 72°'
            }
        ];

        this.quiz.currentIndex = 0;
        this.quiz.score = 0;
        this.renderQuestion();
    }

    renderQuestion() {
        const q = this.quiz.questions[this.quiz.currentIndex];
        const total = this.quiz.questions.length;

        document.querySelector('.quiz-start').style.display = 'none';
        document.getElementById('quiz-active').style.display = 'block';
        document.getElementById('quiz-results').style.display = 'none';

        const container = document.getElementById('quiz-active');
        container.innerHTML = `
            <div class="quiz-progress">
                <div class="quiz-progress-bar">
                    <div class="quiz-progress-fill" style="width: ${((this.quiz.currentIndex + 1) / total) * 100}%"></div>
                </div>
                <span>Question ${this.quiz.currentIndex + 1} of ${total} | Score: ${this.quiz.score}</span>
            </div>
            <div class="quiz-question-card">
                <h3>${q.question}</h3>
                <div class="quiz-options">
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="anglesApp.selectAnswer(${i})">${opt}</button>`).join('')}
                </div>
                <div class="quiz-feedback" id="quiz-feedback" style="display:none;"></div>
            </div>
        `;
    }

    selectAnswer(index) {
        const q = this.quiz.questions[this.quiz.currentIndex];
        const isCorrect = index === q.correct;
        const options = document.querySelectorAll('.quiz-option');

        options.forEach((opt, i) => {
            opt.disabled = true;
            if (i === q.correct) opt.classList.add('correct');
            else if (i === index && !isCorrect) opt.classList.add('wrong');
        });

        const feedback = document.getElementById('quiz-feedback');
        feedback.style.display = 'block';
        feedback.innerHTML = `
            <span class="${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</span>
            <p>${q.explanation}</p>
            <button class="btn btn-primary" onclick="anglesApp.nextQuestion()">
                ${this.quiz.currentIndex === this.quiz.questions.length - 1 ? 'See Results' : 'Next'}
            </button>
        `;

        if (isCorrect) this.quiz.score++;
    }

    nextQuestion() {
        if (this.quiz.currentIndex < this.quiz.questions.length - 1) {
            this.quiz.currentIndex++;
            this.renderQuestion();
        } else {
            this.showResults();
        }
    }

    showResults() {
        document.getElementById('quiz-active').style.display = 'none';
        const results = document.getElementById('quiz-results');
        results.style.display = 'block';

        const percentage = Math.round((this.quiz.score / this.quiz.questions.length) * 100);

        let message = '';
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered angles!';
        else if (percentage >= 70) message = '👍 Great job! Keep practicing!';
        else if (percentage >= 50) message = '📚 Good effort! Review and try again.';
        else message = '💪 Keep studying! You\'ll get there!';

        results.innerHTML = `
            <div class="results-content">
                <h2>Quiz Complete!</h2>
                <div class="score-display">
                    <div class="score-circle">
                        <svg viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" stroke-width="8"/>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="${percentage >= 70 ? '#34C759' : percentage >= 40 ? '#FF9500' : '#FF3B30'}"
                                stroke-width="8" stroke-dasharray="283" stroke-dashoffset="${283 - (283 * percentage / 100)}"
                                transform="rotate(-90 50 50)"/>
                        </svg>
                        <span class="score-number">${percentage}%</span>
                    </div>
                    <p>You scored ${this.quiz.score} out of ${this.quiz.questions.length}</p>
                </div>
                <p class="results-message">${message}</p>
                <div class="results-actions">
                    <button class="btn btn-primary" onclick="anglesApp.startQuiz()">Try Again</button>
                    <a href="shapes.html" class="btn btn-secondary">Next Topic: 2D Shapes →</a>
                </div>
            </div>
        `;

        mathApp.updateTopicProgress('angles', this.quiz.score, this.quiz.questions.length);
    }
}

const anglesApp = new AnglesLearning();
