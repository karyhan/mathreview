// Equations Topic - Interactive Learning Module
class EquationsLearning {
    constructor() {
        this.quiz = {
            questions: [],
            currentIndex: 0,
            score: 0
        };
        this.step1Answer = 8;
        this.step2Answer = 8;
        this.bracketAnswer = 4;
        this.init();
    }

    init() {
        // Initialize any default state
    }

    // ===== One-Step Equation Steps =====
    showStep1(step) {
        const explanation = document.getElementById('step1-explanation');
        const steps = [
            `<strong>Step 1: Identify the operation</strong><br>
             The equation is: <span class="math">x + 7 = 15</span><br>
             The operation connecting x to the number is <strong>addition (+7)</strong><br>
             <span class="rule-applied">To undo addition, we need to SUBTRACT</span>`,

            `<strong>Step 2: Apply the inverse operation</strong><br>
             Subtract 7 from <strong>both sides</strong>:<br>
             <span class="math">x + 7 - 7 = 15 - 7</span><br>
             <span class="rule-applied">Left: x + 7 - 7 = x (the +7 and -7 cancel out)</span><br>
             <span class="rule-applied">Right: 15 - 7 = 8</span>`,

            `<strong>Step 3: Final Answer</strong><br>
             <span class="math">x = 8</span><br>
             <strong>Check:</strong> Substitute back: 8 + 7 = 15 ✓<br>
             <span class="rule-applied">The equation balances!</span>`
        ];

        explanation.innerHTML = steps[step - 1];
        explanation.classList.add('show');

        // Update step buttons
        const allStepBtns = document.querySelectorAll('.step-problem .step-btn');
        allStepBtns.forEach((btn, i) => {
            if (i < step) {
                btn.classList.add('completed');
                btn.querySelector('.step-num').textContent = '✓';
            }
        });
    }

    checkStep1() {
        const input = document.getElementById('step1-answer');
        const feedback = document.getElementById('step1-feedback');
        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        if (userAnswer === this.step1Answer) {
            feedback.textContent = '✓ Correct! x = 8, since 8 + 7 = 15';
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Try following the steps!';
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Two-Step Equation Steps =====
    showStep2(step) {
        const explanation = document.getElementById('step2-explanation');
        const steps = [
            `<strong>Step 1: Add 5 to both sides</strong><br>
             The equation is: <span class="math">2x - 5 = 11</span><br>
             First, undo the subtraction by <strong>adding 5</strong> to both sides:<br>
             <span class="math">2x - 5 + 5 = 11 + 5</span><br>
             <span class="rule-applied">2x = 16</span>`,

            `<strong>Step 2: Divide both sides by 2</strong><br>
             Now undo the multiplication by <strong>dividing by 2</strong>:<br>
             <span class="math">2x ÷ 2 = 16 ÷ 2</span><br>
             <span class="rule-applied">x = 8</span><br>
             <strong>Check:</strong> 2(8) - 5 = 16 - 5 = 11 ✓`
        ];

        explanation.innerHTML = steps[step - 1];
        explanation.classList.add('show');

        // Update step buttons
        const stepBtns = document.querySelectorAll('.step-problem:nth-of-type(3) .step-btn');
        stepBtns.forEach((btn, i) => {
            if (i < step) {
                btn.classList.add('completed');
                btn.querySelector('.step-num').textContent = '✓';
            }
        });
    }

    checkStep2() {
        const input = document.getElementById('step2-answer');
        const feedback = document.getElementById('step2-feedback');
        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        if (userAnswer === this.step2Answer) {
            feedback.textContent = '✓ Correct! x = 8';
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Try again!';
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Bracket Problems =====
    expandBracket() {
        const result = document.getElementById('bracket-result');
        result.innerHTML = `
            <div class="expansion-steps">
                <div class="expansion-step">
                    <span class="math">2(x + 3) = 14</span>
                </div>
                <div class="expansion-step">
                    <span class="math">2 × x + 2 × 3 = 14</span>
                </div>
                <div class="expansion-step">
                    <span class="math">2x + 6 = 14</span>
                </div>
                <div class="expansion-step">
                    <span class="math">2x = 14 - 6 = 8</span>
                </div>
                <div class="expansion-step">
                    <span class="math">x = 8 ÷ 2 = 4</span>
                </div>
            </div>
        `;
    }

    checkBracket() {
        const input = document.getElementById('bracket-answer');
        const feedback = document.getElementById('bracket-feedback');
        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        if (userAnswer === this.bracketAnswer) {
            feedback.textContent = '✓ Correct! x = 4';
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Try expanding the bracket first!';
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Quadratic Practice =====
    checkQuad(btn, isCorrect, answer) {
        const quizCard = btn.closest('.quiz-card');
        const options = quizCard.querySelectorAll('.quiz-opt');

        options.forEach(opt => {
            opt.disabled = true;
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct-answer');
            }
        });

        if (isCorrect) {
            btn.classList.add('correct-answer');
        } else {
            btn.classList.add('wrong-answer');
        }

        // Add explanation
        const explanation = document.createElement('div');
        explanation.style.marginTop = '10px';
        explanation.style.padding = '10px';
        explanation.style.background = 'rgba(0, 122, 255, 0.1)';
        explanation.style.borderRadius = '8px';
        explanation.innerHTML = `<strong>Solution:</strong> x² - 9 = 0 → x² = 9 → x = ±√9 = ±3`;
        quizCard.appendChild(explanation);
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
                question: 'Solve: x + 5 = 12',
                options: ['x = 5', 'x = 7', 'x = 17', 'x = 60'],
                correct: 1,
                explanation: 'Subtract 5 from both sides: x = 12 - 5 = 7'
            },
            {
                question: 'Solve: 3x = 18',
                options: ['x = 6', 'x = 15', 'x = 21', 'x = 54'],
                correct: 0,
                explanation: 'Divide both sides by 3: x = 18 ÷ 3 = 6'
            },
            {
                question: 'Solve: x - 7 = 3',
                options: ['x = -4', 'x = 4', 'x = 10', 'x = 21'],
                correct: 2,
                explanation: 'Add 7 to both sides: x = 3 + 7 = 10'
            },
            {
                question: 'Solve: x ÷ 4 = 5',
                options: ['x = 1', 'x = 1.25', 'x = 9', 'x = 20'],
                correct: 3,
                explanation: 'Multiply both sides by 4: x = 5 × 4 = 20'
            },
            {
                question: 'Solve: 2x + 3 = 11',
                options: ['x = 4', 'x = 7', 'x = 8', 'x = 14'],
                correct: 0,
                explanation: '2x = 11 - 3 = 8, so x = 8 ÷ 2 = 4'
            },
            {
                question: 'Solve: 5x - 2 = 18',
                options: ['x = 3', 'x = 4', 'x = 5', 'x = 16'],
                correct: 1,
                explanation: '5x = 18 + 2 = 20, so x = 20 ÷ 5 = 4'
            },
            {
                question: 'Solve: 3(x + 2) = 21',
                options: ['x = 5', 'x = 7', 'x = 9', 'x = 11'],
                correct: 0,
                explanation: '3x + 6 = 21, 3x = 15, x = 5'
            },
            {
                question: 'If x + 9 = 20, what is 2x?',
                options: ['11', '18', '22', '40'],
                correct: 2,
                explanation: 'x = 20 - 9 = 11, so 2x = 2 × 11 = 22'
            },
            {
                question: 'Solve: -3x = 12',
                options: ['x = -4', 'x = 4', 'x = -9', 'x = 15'],
                correct: 0,
                explanation: 'x = 12 ÷ (-3) = -4'
            },
            {
                question: 'Solve: x/2 + 4 = 10',
                options: ['x = 8', 'x = 12', 'x = 14', 'x = 28'],
                correct: 1,
                explanation: 'x/2 = 10 - 4 = 6, x = 6 × 2 = 12'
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
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="equationsApp.selectAnswer(${i})">${opt}</button>`).join('')}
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
            if (i === q.correct) {
                opt.classList.add('correct');
            } else if (i === index && !isCorrect) {
                opt.classList.add('wrong');
            }
        });

        const feedback = document.getElementById('quiz-feedback');
        feedback.style.display = 'block';
        feedback.innerHTML = `
            <span class="${isCorrect ? 'correct' : 'wrong'}">${isCorrect ? '✓ Correct!' : '✗ Incorrect'}</span>
            <p>${q.explanation}</p>
            <button class="btn btn-primary" onclick="equationsApp.nextQuestion()">
                ${this.quiz.currentIndex === this.quiz.questions.length - 1 ? 'See Results' : 'Next'}
            </button>
        `;

        if (isCorrect) {
            this.quiz.score++;
        }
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
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered equations!';
        else if (percentage >= 70) message = '👍 Great job! Keep practicing!';
        else if (percentage >= 50) message = '📚 Good effort! Review the steps and try again.';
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
                    <button class="btn btn-primary" onclick="equationsApp.startQuiz()">Try Again</button>
                    <a href="inequalities.html" class="btn btn-secondary">Next Topic: Inequalities →</a>
                </div>
            </div>
        `;

        // Save progress
        mathApp.updateTopicProgress('equations', this.quiz.score, this.quiz.questions.length);
    }
}

// Initialize
const equationsApp = new EquationsLearning();
