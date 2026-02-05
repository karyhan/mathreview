// Ratios Topic - Interactive Learning Module
class RatiosLearning {
    constructor() {
        this.quiz = { questions: [], currentIndex: 0, score: 0 };
        this.init();
    }

    init() {
        this.initRatioVisualizer();
    }

    // ===== Ratio Visualizer =====
    initRatioVisualizer() {
        this.updateRatio();
    }

    updateRatio() {
        const a = parseInt(document.getElementById('ratio-a').value) || 1;
        const b = parseInt(document.getElementById('ratio-b').value) || 1;

        const hcf = this.findHCF(a, b);
        const simplifiedA = a / hcf;
        const simplifiedB = b / hcf;

        // Draw circles for Group A
        const groupA = document.getElementById('ratio-group-a');
        let htmlA = '';
        for (let i = 0; i < Math.min(a, 12); i++) {
            htmlA += '<div class="ratio-circle blue-circle"></div>';
        }
        groupA.innerHTML = htmlA;

        // Draw circles for Group B
        const groupB = document.getElementById('ratio-group-b');
        let htmlB = '';
        for (let i = 0; i < Math.min(b, 12); i++) {
            htmlB += '<div class="ratio-circle purple-circle"></div>';
        }
        groupB.innerHTML = htmlB;

        // Update result
        const result = document.getElementById('ratio-result');
        if (hcf === 1) {
            result.innerHTML = `Ratio = ${a} : ${b} (already simplest)`;
        } else {
            result.innerHTML = `Ratio = ${a} : ${b} = <strong>${simplifiedA} : ${simplifiedB}</strong> (simplified)`;
        }
    }

    findHCF(a, b) {
        return b === 0 ? a : this.findHCF(b, a % b);
    }

    // ===== Simplifying Quiz =====
    checkSimplify(btn, isCorrect) {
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

        const explanation = document.createElement('div');
        explanation.style.marginTop = '10px';
        explanation.style.padding = '10px';
        explanation.style.background = 'rgba(0, 122, 255, 0.1)';
        explanation.style.borderRadius = '8px';
        explanation.innerHTML = `<strong>Solution:</strong> HCF of 15 and 25 is 5.<br>15 ÷ 5 = 3, 25 ÷ 5 = 5<br>Answer: 3 : 5`;
        quizCard.appendChild(explanation);
    }

    // ===== Sharing Calculator =====
    calculateShare() {
        const total = parseFloat(document.getElementById('share-amount').value) || 0;
        const a = parseInt(document.getElementById('share-a').value) || 1;
        const b = parseInt(document.getElementById('share-b').value) || 1;

        const totalParts = a + b;
        const onePart = total / totalParts;
        const shareA = onePart * a;
        const shareB = onePart * b;

        const result = document.getElementById('share-result');
        result.innerHTML = `
            <div class="calc-result-content">
                <div class="result-display">
                    <div class="share-result">
                        <span class="share-label">Share A (${a} parts):</span>
                        <span class="share-value">£${this.formatNumber(shareA)}</span>
                    </div>
                    <div class="share-result">
                        <span class="share-label">Share B (${b} parts):</span>
                        <span class="share-value">£${this.formatNumber(shareB)}</span>
                    </div>
                </div>
                <div class="working-out">
                    <span class="math">Total parts = ${a} + ${b} = ${totalParts}</span><br>
                    <span class="math">One part = £${total} ÷ ${totalParts} = £${this.formatNumber(onePart)}</span><br>
                    <span class="math">Check: £${this.formatNumber(shareA)} + £${this.formatNumber(shareB)} = £${this.formatNumber(shareA + shareB)} ✓</span>
                </div>
            </div>
        `;
    }

    formatNumber(num) {
        if (Number.isInteger(num)) return num.toString();
        return num.toFixed(2);
    }

    // ===== Proportion Quiz =====
    checkProportion(btn, isCorrect, answer) {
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

        const explanation = document.createElement('div');
        explanation.style.marginTop = '10px';
        explanation.style.padding = '10px';
        explanation.style.background = 'rgba(0, 122, 255, 0.1)';
        explanation.style.borderRadius = '8px';
        explanation.innerHTML = `<strong>Solution:</strong><br>1 apple = £1.20 ÷ 3 = £0.40<br>7 apples = 7 × £0.40 = £2.80`;
        quizCard.appendChild(explanation);
    }

    // ===== Scale Calculator =====
    calculateScale() {
        const scale = parseInt(document.getElementById('scale-value').value) || 1;
        const drawingDist = parseFloat(document.getElementById('drawing-dist').value) || 0;

        const realDistCm = drawingDist * scale;
        const realDistM = realDistCm / 100;
        const realDistKm = realDistM / 1000;

        let resultText = '';
        if (realDistKm >= 1) {
            resultText = `${realDistKm} km`;
        } else if (realDistM >= 1) {
            resultText = `${realDistM} m`;
        } else {
            resultText = `${realDistCm} cm`;
        }

        const result = document.getElementById('scale-result');
        result.innerHTML = `
            <div class="calc-result-content">
                <div class="result-display">
                    <span class="result-text">Real distance = </span>
                    <span class="result-value">${resultText}</span>
                </div>
                <div class="working-out">
                    <span class="math">Real = ${drawingDist} cm × ${scale} = ${realDistCm} cm</span><br>
                    <span class="math">= ${realDistM} m = ${realDistKm} km</span>
                </div>
            </div>
        `;
    }

    // ===== Quiz System =====
    startQuiz() {
        this.quiz.questions = [
            { question: 'Simplify the ratio 12 : 18', options: ['6 : 9', '2 : 3', '3 : 2', '12 : 18'], correct: 1, explanation: 'HCF of 12 and 18 is 6. 12÷6=2, 18÷6=3. Answer: 2:3' },
            { question: 'Share £60 in the ratio 1 : 5', options: ['£10 : £50', '£12 : £48', '£20 : £40', '£5 : £55'], correct: 0, explanation: 'Total parts = 1+5=6. One part = £60÷6=£10. Shares: £10 and £50' },
            { question: 'A map has scale 1:25000. 4cm on the map represents:', options: ['1 km', '10 km', '100 m', '1 m'], correct: 0, explanation: '4cm × 25000 = 100000 cm = 1000 m = 1 km' },
            { question: 'Simplify 2.5 : 5', options: ['1 : 2', '2 : 5', '5 : 10', '25 : 50'], correct: 0, explanation: 'Multiply by 10: 25:50, then divide by HCF(25)=5. Answer: 5:10 = 1:2' },
            { question: 'If 5 sweets cost 30p, how much do 9 sweets cost?', options: ['45p', '54p', '48p', '60p'], correct: 1, explanation: '1 sweet = 30p÷5 = 6p. 9 sweets = 9×6p = 54p' },
            { question: 'The ratio of boys to girls is 3:4. If there are 12 boys, how many girls?', options: ['15', '16', '9', '18'], correct: 1, explanation: '3 parts = 12, so 1 part = 4. Girls = 4 parts = 4×4 = 16' },
            { question: 'Share £100 in the ratio 3 : 2', options: ['£30 : £20', '£60 : £40', '£50 : £50', '£75 : £25'], correct: 1, explanation: 'Total parts = 5. One part = £100÷5=£20. Shares: 3×£20=£60 and 2×£20=£40' },
            { question: 'A recipe uses 2:3 ratio of flour to sugar. If you use 100g flour, how much sugar?', options: ['100g', '150g', '133g', '200g'], correct: 1, explanation: '2 parts = 100g, so 1 part = 50g. Sugar = 3 parts = 3×50g = 150g' },
            { question: 'Simplify 1/2 : 1/4', options: ['1 : 2', '2 : 1', '4 : 2', '1 : 4'], correct: 1, explanation: 'Multiply both by 4: 2:1' },
            { question: 'In a scale model 1cm represents 2m. What is the ratio?', options: ['1 : 2', '1 : 20', '1 : 200', '2 : 1'], correct: 2, explanation: '1cm : 2m = 1cm : 200cm = 1 : 200' }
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
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="ratiosApp.selectAnswer(${i})">${opt}</button>`).join('')}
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
            <button class="btn btn-primary" onclick="ratiosApp.nextQuestion()">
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
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered ratios!';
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
                    <button class="btn btn-primary" onclick="ratiosApp.startQuiz()">Try Again</button>
                    <a href="powers.html" class="btn btn-secondary">Next Topic: Powers →</a>
                </div>
            </div>
        `;

        mathApp.updateTopicProgress('ratios', this.quiz.score, this.quiz.questions.length);
    }
}

const ratiosApp = new RatiosLearning();
