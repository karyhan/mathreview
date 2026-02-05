// Fractions Topic - Interactive Learning Module
class FractionsLearning {
    constructor() {
        this.quiz = {
            questions: [],
            currentIndex: 0,
            score: 0
        };
        this.decimalAnswer = 0.375;
        this.init();
    }

    init() {
        this.initFractionVisualizer();
        this.loadDefaultFraction();
    }

    // ===== Fraction Visualizer =====
    initFractionVisualizer() {
        // Default visualization of 3/4
        this.createFractionBar('fraction-bar', 3, 4);
    }

    loadDefaultFraction() {
        this.createFractionBar('custom-fraction-bar', 3, 4);
    }

    visualizeFraction() {
        const num = parseInt(document.getElementById('frac-num').value) || 0;
        const den = parseInt(document.getElementById('frac-den').value) || 1;

        if (den <= 0) {
            alert('Denominator must be greater than 0');
            return;
        }

        if (num > den) {
            alert('For this visualizer, please use a proper fraction (numerator < denominator)');
            return;
        }

        this.createFractionBar('custom-fraction-bar', num, den);
    }

    createFractionBar(containerId, numerator, denominator) {
        const container = document.getElementById(containerId);
        if (!container) return;

        const segmentWidth = 100 / denominator;
        let html = '';

        for (let i = 0; i < denominator; i++) {
            const isFilled = i < numerator;
            const classes = isFilled ? 'fraction-segment numerator' : 'fraction-segment denominator';

            html += `<div class="${classes}" style="width: ${segmentWidth}%">${isFilled ? '' : ''}</div>`;
        }

        container.innerHTML = html;
    }

    // ===== Equivalent Fractions =====
    checkEquivalent(btn, isCorrect, fraction) {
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

    // ===== Decimal Conversion Steps =====
    showDecimalStep(step) {
        const explanation = document.getElementById('decimal-step-explanation');
        const steps = [
            `<strong>Step 1: Set up the division</strong><br>
             We need to calculate: <span class="math">3 ÷ 8</span><br>
             Set up as: <span class="math">8 ) 3</span><br>
             <span class="rule-applied">Tip: 3 is less than 8, so we add a decimal point and zeros</span>`,

            `<strong>Step 2: Add decimal point and zeros</strong><br>
             <span class="math">8 ) 3.000</span><br>
             8 goes into 30 <strong>3 times</strong> (3 × 8 = 24)<br>
             <span class="rule-applied">First decimal digit is 3, remainder is 6</span>`,

            `<strong>Step 3: Complete the division</strong><br>
             Bring down another 0: 60<br>
             8 goes into 60 <strong>7 times</strong> (7 × 8 = 56)<br>
             Bring down another 0: 40<br>
             8 goes into 40 <strong>5 times</strong> (5 × 8 = 40)<br>
             <span class="rule-applied">Result: 0.375</span>`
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

    checkDecimal() {
        const input = document.getElementById('decimal-answer');
        const feedback = document.getElementById('decimal-feedback');
        const userAnswer = parseFloat(input.value);

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        // Allow small floating point errors
        const diff = Math.abs(userAnswer - this.decimalAnswer);
        if (diff < 0.001) {
            feedback.textContent = '✓ Correct! 3/8 = 0.375';
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = '✗ Not quite. Try following the steps above!';
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Percentage Calculator =====
    calculatePercentage() {
        const pct = parseFloat(document.getElementById('pct-value').value) || 0;
        ofValue = parseFloat(document.getElementById('pct-of').value) || 0;
        const result = (pct / 100) * ofValue;

        const resultDiv = document.getElementById('pct-result');
        resultDiv.innerHTML = `
            <div class="calc-result-content">
                <div class="result-display">
                    <span class="result-text">${pct}% of ${ofValue} = </span>
                    <span class="result-value">${this.formatNumber(result)}</span>
                </div>
                <div class="working-out">
                    <span class="math">Working: (${pct} ÷ 100) × ${ofValue} = ${this.formatNumber(pct / 100)} × ${ofValue} = ${this.formatNumber(result)}</span>
                </div>
            </div>
        `;
    }

    formatNumber(num) {
        // Handle repeating decimals and clean up floating point errors
        if (Number.isInteger(num)) return num.toString();
        return parseFloat(num.toPrecision(10)).toString();
    }

    // ===== Fraction Problem Generator =====
    generateFractionProblem(type) {
        const container = document.getElementById('fraction-generated-problem');
        let num1, den1, num2, den2, answer, explanation;
        const symbol = type === 'add' ? '+' : type === 'sub' ? '-' : type === 'mult' ? '×' : '÷';

        // Generate random fractions
        if (type === 'add' || type === 'sub') {
            // Use same denominator for simplicity, or simple LCM
            den1 = [2, 3, 4, 5, 6, 8, 10][Math.floor(Math.random() * 7)];
            den2 = den1; // Same denominator for start
            num1 = Math.floor(Math.random() * (den1 - 1)) + 1;
            num2 = Math.floor(Math.random() * (den2 - 1)) + 1;

            if (type === 'add') {
                answerNum = num1 + num2;
                answerDen = den1;
                explanation = `Same denominator: add numerators`;
            } else {
                // Ensure result is positive
                if (num1 < num2) [num1, num2] = [num2, num1];
                answerNum = num1 - num2;
                answerDen = den1;
                explanation = `Same denominator: subtract numerators`;
            }

            answer = `${answerNum}/${answerDen}`;

            container.innerHTML = `
                <div class="generated-problem-content">
                    <div class="problem-display">
                        <span class="problem-text">${num1}/${den1} ${symbol} ${num2}/${den2} = ?</span>
                    </div>
                    <div class="problem-input">
                        <label>Your answer (as a/b): </label>
                        <input type="text" id="frac-answer" placeholder="e.g., 3/4">
                        <button class="btn btn-primary" onclick="fractionsApp.checkFractionAnswer('${answer}', '${explanation}')">Check</button>
                    </div>
                    <div class="generated-feedback" id="fraction-feedback"></div>
                </div>
            `;
        } else if (type === 'mult') {
            den1 = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
            den2 = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
            num1 = Math.floor(Math.random() * (den1 - 1)) + 1;
            num2 = Math.floor(Math.random() * (den2 - 1)) + 1;

            answerNum = num1 * num2;
            answerDen = den1 * den2;

            // Simplify if possible
            const gcd = this.findGCD(answerNum, answerDen);
            if (gcd > 1) {
                answerNum /= gcd;
                answerDen /= gcd;
            }

            answer = `${answerNum}/${answerDen}`;
            explanation = `Multiply numerators: ${num1} × ${num2} = ${num1 * num2}. Multiply denominators: ${den1} × ${den2} = ${den1 * den2}`;

            container.innerHTML = `
                <div class="generated-problem-content">
                    <div class="problem-display">
                        <span class="problem-text">${num1}/${den1} ${symbol} ${num2}/${den2} = ?</span>
                    </div>
                    <div class="problem-input">
                        <label>Your answer (as a/b): </label>
                        <input type="text" id="frac-answer" placeholder="e.g., 3/4">
                        <button class="btn btn-primary" onclick="fractionsApp.checkFractionAnswer('${answer}', '${explanation}')">Check</button>
                    </div>
                    <div class="generated-feedback" id="fraction-feedback"></div>
                </div>
            `;
        } else {
            // Division
            den2 = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
            num2 = Math.floor(Math.random() * (den2 - 1)) + 1;
            // Answer should be simple, so work backwards
            answerDen = [2, 3, 4, 5][Math.floor(Math.random() * 4)];
            answerNum = Math.floor(Math.random() * (answerDen - 1)) + 1;
            // num1/den1 ÷ num2/den2 = answerNum/answerDen
            // num1/den1 × den2/num2 = answerNum/answerDen
            // num1 * den2 / (den1 * num2) = answerNum/answerDen
            // For simplicity: num1/den1 = answerNum/answerDen, so use num2=1, den2=1
            num2 = 1;
            den2 = 1;
            num1 = answerNum;
            den1 = answerDen;

            answer = `${answerNum}/${answerDen}`;
            explanation = `Flip second fraction and multiply: ${num1}/${den1} × ${den2}/${num2}`;

            container.innerHTML = `
                <div class="generated-problem-content">
                    <div class="problem-display">
                        <span class="problem-text">${num1}/${den1} ${symbol} ${num2}/${den2} = ?</span>
                    </div>
                    <div class="problem-input">
                        <label>Your answer (as a/b): </label>
                        <input type="text" id="frac-answer" placeholder="e.g., 3/4">
                        <button class="btn btn-primary" onclick="fractionsApp.checkFractionAnswer('${answer}', '${explanation}')">Check</button>
                    </div>
                    <div class="generated-feedback" id="fraction-feedback"></div>
                </div>
            `;
        }
    }

    checkFractionAnswer(correctAnswer, explanation) {
        const input = document.getElementById('frac-answer');
        const feedback = document.getElementById('fraction-feedback');
        const userAnswer = input.value.trim();

        // Parse both answers for comparison
        const parseFraction = (frac) => {
            const parts = frac.split('/');
            if (parts.length === 2) {
                return { num: parseInt(parts[0]), den: parseInt(parts[1]) };
            }
            const decimal = parseFloat(frac);
            if (!isNaN(decimal)) {
                // Convert to fraction
                const den = 1000;
                return { num: Math.round(decimal * den), den: den };
            }
            return null;
        };

        const correct = parseFraction(correctAnswer);
        const user = parseFraction(userAnswer);

        if (!user) {
            feedback.innerHTML = '<span class="incorrect">Please enter a fraction (e.g., 3/4)</span>';
            return;
        }

        // Cross-multiply to check equivalence
        const isCorrect = correct.num * user.den === user.num * correct.den;

        if (isCorrect) {
            feedback.innerHTML = `<span class="correct">✓ Correct! ${explanation}</span>`;
        } else {
            feedback.innerHTML = `<span class="incorrect">Not quite. Answer: ${correctAnswer}. ${explanation}</span>`;
        }
    }

    findGCD(a, b) {
        return b === 0 ? a : this.findGCD(b, a % b);
    }

    celebrate() {
        const feedback = document.getElementById('decimal-feedback');
        if (feedback) {
            feedback.style.animation = 'pulse 0.5s ease';
        }
    }

    // ===== Quiz System =====
    startQuiz() {
        this.quiz.questions = [
            {
                question: 'What is 3/4 as a decimal?',
                options: ['0.34', '0.75', '0.25', '0.43'],
                correct: 1,
                explanation: '3/4 = 3 ÷ 4 = 0.75'
            },
            {
                question: 'What is 25% as a fraction in simplest form?',
                options: ['25/100', '1/4', '1/25', '2/5'],
                correct: 1,
                explanation: '25% = 25/100 = 1/4 when simplified'
            },
            {
                question: 'Calculate: 1/4 + 1/4',
                options: ['1/8', '2/8', '1/2', '2/4'],
                correct: 2,
                explanation: '1/4 + 1/4 = (1+1)/4 = 2/4 = 1/2'
            },
            {
                question: 'What is 0.5 as a percentage?',
                options: ['5%', '50%', '500%', '0.5%'],
                correct: 1,
                explanation: '0.5 × 100 = 50%'
            },
            {
                question: 'Calculate: 2/3 × 3/4',
                options: ['5/7', '6/12', '1/2', '5/12'],
                correct: 2,
                explanation: 'Multiply: (2×3)/(3×4) = 6/12 = 1/2'
            },
            {
                question: 'A shirt costs £40 and is 20% off. What is the sale price?',
                options: ['£20', £32', '£36', '£8'],
                correct: 1,
                explanation: '20% of £40 = £8. Sale price = £40 - £8 = £32'
            },
            {
                question: 'Which fraction is equivalent to 2/3?',
                options: ['4/9', '6/9', '3/4', '4/6'],
                correct: 1,
                explanation: '2/3 = (2×3)/(3×3) = 6/9'
            },
            {
                question: 'What is 1/8 as a decimal?',
                options: ['0.18', '0.125', '0.8', '1.25'],
                correct: 1,
                explanation: '1 ÷ 8 = 0.125'
            },
            {
                question: 'Calculate: 3/4 - 1/4',
                options: ['2/4', '2/0', '1/2', '1/4'],
                correct: 2,
                explanation: '3/4 - 1/4 = (3-1)/4 = 2/4 = 1/2'
            },
            {
                question: 'What is 15% of 200?',
                options: ['15', '30', '150', '35'],
                correct: 1,
                explanation: '(15 ÷ 100) × 200 = 0.15 × 200 = 30'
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
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="fractionsApp.selectAnswer(${i})">${opt}</button>`).join('')}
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
            <button class="btn btn-primary" onclick="fractionsApp.nextQuestion()">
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
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered fractions!';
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
                    <button class="btn btn-primary" onclick="fractionsApp.startQuiz()">Try Again</button>
                    <a href="ratios.html" class="btn btn-secondary">Next Topic: Ratios →</a>
                </div>
            </div>
        `;

        // Save progress
        mathApp.updateTopicProgress('fractions', this.quiz.score, this.quiz.questions.length);
    }
}

// Initialize
const fractionsApp = new FractionsLearning();
