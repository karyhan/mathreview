// Integers Topic - Interactive Learning Module
class IntegersLearning {
    constructor() {
        this.currentProblem = null;
        this.currentAnswer = null;
        this.quiz = {
            questions: [],
            currentIndex: 0,
            score: 0
        };
        this.init();
    }

    init() {
        this.initNumberLine();
        this.initAbsoluteValue();
        this.initStepProblem();
    }

    // ===== Number Line Module =====
    initNumberLine() {
        const points = document.querySelectorAll('.number-point');
        points.forEach(point => {
            point.addEventListener('click', () => {
                const value = parseInt(point.dataset.value);
                this.highlightNumber(value);
            });
        });

        // Quiz button handlers
        document.querySelectorAll('.quiz-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const isCorrect = btn.dataset.correct === 'true';
                const feedback = btn.parentElement.querySelector('.quiz-feedback');

                document.querySelectorAll('.quiz-btn').forEach(b => b.style.display = 'none');

                if (isCorrect) {
                    feedback.textContent = '✓ Correct! 1 is greater than -3 because it\'s to the right on the number line.';
                    feedback.style.color = '#34C759';
                } else {
                    feedback.textContent = '✗ Not quite. Try again!';
                    feedback.style.color = '#FF3B30';
                    // Show try again button
                    const retryBtn = document.createElement('button');
                    retryBtn.textContent = 'Try Again';
                    retryBtn.className = 'btn-link';
                    retryBtn.style.marginLeft = '10px';
                    retryBtn.onclick = () => {
                        feedback.textContent = '';
                        document.querySelectorAll('.quiz-btn').forEach(b => b.style.display = 'inline-block');
                        retryBtn.remove();
                    };
                    feedback.appendChild(retryBtn);
                }
            });
        });
    }

    highlightNumber(value) {
        const points = document.querySelectorAll('.number-point');
        points.forEach(p => {
            const pointValue = parseInt(p.dataset.value);
            if (pointValue === value) {
                p.classList.add('highlighted');
                p.style.transform = 'scale(1.3)';
            } else {
                p.classList.remove('highlighted');
                p.style.transform = 'scale(1)';
            }
        });
    }

    // ===== Step-by-Step Problem Solver =====
    initStepProblem() {
        this.currentProblem = -8 + (-5);
        this.currentAnswer = -13;
    }

    showStep(step) {
        const explanation = document.getElementById('step-explanation');
        const steps = [
            `<strong>Step 1: Identify the signs</strong><br>
             Both numbers are negative: <span class="math">-8</span> and <span class="math">-5</span><br>
             <span class="rule-applied">Rule: Same signs → add the numbers, keep the negative sign</span>`,

            `<strong>Step 2: Apply the rule</strong><br>
             Add the absolute values: <span class="math">8 + 5 = 13</span><br>
             Keep the negative sign<br>
             <span class="rule-applied">Result: -13</span>`,

            `<strong>Step 3: Final Answer</strong><br>
             <span class="math">-8 + (-5) = -13</span><br>
             Think of it as: Starting at -8 and moving 5 more in the negative direction.`
        ];

        explanation.innerHTML = steps[step - 1];
        explanation.classList.add('show');

        // Update step buttons
        document.querySelectorAll('.step-btn').forEach((btn, i) => {
            if (i < step) {
                btn.classList.add('completed');
                btn.querySelector('.step-num').textContent = '✓';
            }
        });
    }

    checkAnswer() {
        const input = document.getElementById('answer-input');
        const feedback = document.querySelector('.answer-feedback');
        const userAnswer = parseInt(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        if (userAnswer === this.currentAnswer) {
            feedback.textContent = '✓ Correct! Great job!';
            feedback.style.color = '#34C759';
            input.disabled = true;
            // Show celebration
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Try using the step buttons above!';
            feedback.style.color = '#FF3B30';
        }
    }

    celebrate() {
        // Simple celebration animation
        const feedback = document.querySelector('.answer-feedback');
        feedback.style.animation = 'pulse 0.5s ease';
    }

    // ===== Problem Generator =====
    generateProblem(type) {
        const container = document.getElementById('generated-problem');
        let problem, answer, explanation;

        if (type === 'mult') {
            const a = Math.floor(Math.random() * 9) + 1;
            const b = Math.floor(Math.random() * 9) + 1;
            const signs = ['+', '+', '-', '-'];
            const sign1 = signs[Math.floor(Math.random() * signs.length)];
            const sign2 = signs[Math.floor(Math.random() * signs.length)];

            problem = `${sign1}${a} × ${sign2}${b}`;
            const aVal = sign1 === '-' ? -a : a;
            const bVal = sign2 === '-' ? -b : b;
            answer = aVal * bVal;
            explanation = `Multiply the numbers: ${aVal} × ${bVal} = ${answer}`;
        } else {
            // Division
            const b = Math.floor(Math.random() * 8) + 1;
            const answerOptions = [1, 2, 3, 4, 5, 6, 7, 8, 9];
            const aVal = answerOptions[Math.floor(Math.random() * answerOptions.length)] * b;
            const aSign = Math.random() > 0.5 ? '-' : '';
            const bSign = Math.random() > 0.5 ? '-' : '';

            problem = `${aSign}${aVal} ÷ ${bSign}${b}`;
            const aFinal = aSign === '-' ? -aVal : aVal;
            const bFinal = bSign === '-' ? -b : b;
            answer = aFinal / bFinal;
            explanation = `${aFinal} ÷ ${bFinal} = ${answer}`;
        }

        container.innerHTML = `
            <div class="generated-problem-content">
                <div class="problem-display">
                    <span class="problem-text">${problem} = ?</span>
                </div>
                <div class="problem-input">
                    <input type="number" id="gen-answer" placeholder="Your answer">
                    <button class="btn btn-primary" onclick="integersApp.checkGenerated('${answer}', '${explanation}')">Check</button>
                </div>
                <div class="generated-feedback" id="generated-feedback"></div>
            </div>
        `;
    }

    checkGenerated(answer, explanation) {
        const input = document.getElementById('gen-answer');
        const feedback = document.getElementById('generated-feedback');
        const userAnswer = parseFloat(input.value);

        if (userAnswer === parseFloat(answer)) {
            feedback.innerHTML = `<span class="correct">✓ Correct! ${explanation}</span>`;
        } else {
            feedback.innerHTML = `<span class="incorrect">Not quite. ${explanation}</span>`;
        }
    }

    // ===== Absolute Value Module =====
    initAbsoluteValue() {
        const points = document.querySelectorAll('.abs-point');
        const result = document.getElementById('abs-result');

        points.forEach(point => {
            point.addEventListener('click', () => {
                const value = parseInt(point.dataset.val);
                const absValue = Math.abs(value);

                // Visual feedback
                points.forEach(p => {
                    const v = parseInt(p.dataset.val);
                    if (Math.abs(v) <= Math.abs(value)) {
                        p.classList.add('in-range');
                        p.style.background = 'rgba(0, 122, 255, 0.2)';
                    }
                });
                point.style.background = '#007AFF';
                point.style.color = 'white';

                result.innerHTML = `
                    <div class="abs-result-content">
                        <div class="abs-original">|${value}|</div>
                        <div class="abs-arrow">→</div>
                        <div class="abs-final">${absValue}</div>
                        <div class="abs-explanation">Distance from zero = ${absValue} units</div>
                    </div>
                `;
            });
        });
    }

    checkAbs(btn, correctValue) {
        const quizCard = btn.closest('.quiz-card');
        const options = quizCard.querySelectorAll('.quiz-opt');

        options.forEach(opt => {
            opt.disabled = true;
            if (opt.dataset.correct === 'true') {
                opt.classList.add('correct-answer');
            }
        });

        if (btn.dataset.correct === 'true') {
            btn.classList.add('correct-answer');
        } else {
            btn.classList.add('wrong-answer');
        }

        // Add "Try Another" button
        const resetBtn = document.createElement('button');
        resetBtn.textContent = 'Try Another';
        resetBtn.className = 'btn-link';
        resetBtn.style.marginTop = '10px';
        resetBtn.onclick = () => {
            options.forEach(opt => {
                opt.disabled = false;
                opt.classList.remove('correct-answer', 'wrong-answer');
            });
            resetBtn.remove();
        };
        quizCard.appendChild(resetBtn);
    }

    // ===== Quiz System =====
    startQuiz() {
        this.quiz.questions = [
            {
                question: 'Calculate: -7 + (-3)',
                options: ['-10', '-4', '4', '10'],
                correct: 0,
                explanation: 'Same signs: add and keep negative. 7 + 3 = 10, so -10.'
            },
            {
                question: 'Calculate: 15 - (-8)',
                options: ['7', '23', '-23', '-7'],
                correct: 1,
                explanation: 'Subtracting negative = adding. 15 + 8 = 23.'
            },
            {
                question: 'Calculate: (-4) × 6',
                options: ['24', '-24', '10', '-10'],
                correct: 1,
                explanation: 'Different signs = negative. 4 × 6 = 24, so -24.'
            },
            {
                question: 'Calculate: (-3) × (-5)',
                options: ['-15', '15', '-8', '8'],
                correct: 1,
                explanation: 'Same signs = positive. 3 × 5 = 15.'
            },
            {
                question: 'What is |-8|?',
                options: ['-8', '8', '0', '80'],
                correct: 1,
                explanation: 'Absolute value is always positive. |-8| = 8.'
            },
            {
                question: 'Which is greater: -5 or -2?',
                options: ['-5', '-2', 'They are equal'],
                correct: 1,
                explanation: 'On the number line, -2 is to the right of -5, so -2 is greater.'
            },
            {
                question: 'Calculate: 20 + (-35)',
                options: ['15', '-15', '55', '-55'],
                correct: 1,
                explanation: 'Different signs: 35 - 20 = 15, keep negative sign: -15.'
            },
            {
                question: 'Calculate: (-12) ÷ 4',
                options: ['-3', '3', '-8', '8'],
                correct: 0,
                explanation: '12 ÷ 4 = 3, different signs = negative: -3.'
            },
            {
                question: 'Calculate: 0 - (-7)',
                options: ['-7', '7', '0', '14'],
                correct: 1,
                explanation: '0 - (-7) = 0 + 7 = 7.'
            },
            {
                question: 'What is the opposite of 9?',
                options: ['9', '-9', '0', '1'],
                correct: 1,
                explanation: 'The opposite (additive inverse) of 9 is -9.'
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
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="integersApp.selectAnswer(${i})">${opt}</button>`).join('')}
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
            <button class="btn btn-primary" onclick="integersApp.nextQuestion()">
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
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered integers!';
        else if (percentage >= 70) message = '👍 Great job! Keep practicing!';
        else if (percentage >= 50) message = '📚 Good effort! Review the explanations and try again.';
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
                    <button class="btn btn-primary" onclick="integersApp.startQuiz()">Try Again</button>
                    <a href="fractions.html" class="btn btn-secondary">Next Topic: Fractions →</a>
                </div>
            </div>
        `;
    }
}

// Initialize
const integersApp = new IntegersLearning();
