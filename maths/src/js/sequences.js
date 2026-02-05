// Sequences Topic - Interactive Learning Module
class SequencesLearning {
    constructor() {
        this.quiz = { questions: [], currentIndex: 0, score: 0 };
        this.init();
    }

    init() {
        this.updateSequence();
    }

    // ===== Sequence Visualizer =====
    updateSequence() {
        const diff = parseInt(document.getElementById('seq-diff').value) || 3;
        const sequence = [2, 2 + diff, 2 + 2 * diff, 2 + 3 * diff, 2 + 4 * diff];
        const nextTerm = sequence[4];

        const display = document.getElementById('sequence-display');
        display.innerHTML = `
            <span class="seq-term">${sequence[0]}</span>
            <span class="seq-arrow">→</span>
            <span class="seq-term">${sequence[1]}</span>
            <span class="seq-arrow">→</span>
            <span class="seq-term">${sequence[2]}</span>
            <span class="seq-arrow">→</span>
            <span class="seq-term">${sequence[3]}</span>
            <span class="seq-arrow">→</span>
            <span class="seq-term highlight">?</span>
        `;
    }

    checkSequence() {
        const diff = parseInt(document.getElementById('seq-diff').value) || 3;
        const input = document.getElementById('seq-answer');
        const feedback = document.getElementById('seq-feedback');
        const userAnswer = parseInt(input.value);
        const correctAnswer = 2 + 4 * diff;

        if (isNaN(userAnswer)) {
            feedback.textContent = 'Please enter a number';
            feedback.style.color = '#FF9500';
            return;
        }

        if (userAnswer === correctAnswer) {
            feedback.textContent = `✓ Correct! The pattern is +${diff}, so the next term is ${correctAnswer}`;
            feedback.style.color = '#34C759';
            input.disabled = true;
            this.celebrate();
        } else {
            feedback.textContent = `✗ Not quite. Try adding ${diff} to the last term (${2 + 3 * diff})`;
            feedback.style.color = '#FF3B30';
        }
    }

    // ===== Arithmetic Quiz =====
    checkArith(btn, isCorrect, answer) {
        const quizCard = btn.closest('.quiz-card');
        const options = quizCard.querySelectorAll('.quiz-opt');

        options.forEach(opt => {
            opt.disabled = true;
            if (opt.dataset.correct === 'true') opt.classList.add('correct-answer');
        });

        if (isCorrect) btn.classList.add('correct-answer');
        else btn.classList.add('wrong-answer');

        const explanation = document.createElement('div');
        explanation.style.marginTop = '10px';
        explanation.style.padding = '10px';
        explanation.style.background = 'rgba(0, 122, 255, 0.1)';
        explanation.style.borderRadius = '8px';
        explanation.innerHTML = `<strong>Solution:</strong><br>Difference = 9-5 = 4<br>nth term starts with 4n<br>When n=1: 4(1) = 4, but we want 5<br>4n + 1 = 5<br>Answer: 4n + 1`;
        quizCard.appendChild(explanation);
    }

    // ===== Geometric Sequence Generator =====
    generateGeometric() {
        const a = parseInt(document.getElementById('geo-a').value) || 1;
        const r = parseInt(document.getElementById('geo-r').value) || 2;
        const n = parseInt(document.getElementById('geo-n').value) || 5;

        const sequence = [];
        for (let i = 0; i < n; i++) {
            sequence.push(a * Math.pow(r, i));
        }

        const result = document.getElementById('geo-result');
        result.innerHTML = `
            <div class="generated-problem-content">
                <div class="problem-display">
                    <span class="problem-text">First ${n} terms: ${sequence.join(', ')}</span>
                </div>
                <div class="working-out">
                    <span class="math">First term (a) = ${a}</span><br>
                    <span class="math">Common ratio (r) = ${r}</span><br>
                    <span class="math">nth term = ${a} × ${r}ⁿ⁻¹</span><br>
                    <span class="math">Next term would be: ${sequence[sequence.length - 1]} × ${r} = ${sequence[sequence.length - 1] * r}</span>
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
                question: 'What is the next term: 3, 7, 11, 15, ...?',
                options: ['17', '18', '19', '21'],
                correct: 2,
                explanation: 'This is an arithmetic sequence with common difference +4. 15 + 4 = 19'
            },
            {
                question: 'Find the 10th term of: 5, 9, 13, 17, ...',
                options: ['37', '41', '45', '49'],
                correct: 1,
                explanation: 'nth term = 4n + 1. When n=10: 4(10) + 1 = 41'
            },
            {
                question: 'What is the next term: 2, 6, 18, 54, ...?',
                options: ['108', '162', '216', '324'],
                correct: 1,
                explanation: 'This is a geometric sequence. Multiply by 3: 54 × 3 = 162'
            },
            {
                question: 'What is the nth term of: 4, 7, 10, 13, ...?',
                options: ['3n + 1', '3n + 4', '4n + 3', 'n + 3'],
                correct: 0,
                explanation: 'Difference is 3, so starts with 3n. When n=1: 3(1)=3, but we want 4. So 3n + 1'
            },
            {
                question: 'What are the next 2 terms of: 1, 1, 2, 3, 5, 8, ...?',
                options: ['11, 19', '13, 21', '13, 20', '11, 13'],
                correct: 1,
                explanation: 'This is Fibonacci: each term is the sum of previous two. 5+8=13, 8+13=21'
            },
            {
                question: 'What is the 6th square number?',
                options: ['25', '30', '36', '49'],
                correct: 2,
                explanation: 'Square numbers: 1, 4, 9, 16, 25, 36... The 6th is 36 = 6²'
            },
            {
                question: 'Find the next term: 1, 4, 9, 16, 25, ...?',
                options: ['30', '35', '36', '49'],
                correct: 2,
                explanation: 'These are square numbers: 1², 2², 3², 4², 5²... Next is 6² = 36'
            },
            {
                question: 'What is the nth term of: 1, 4, 7, 10, ...?',
                options: ['4n - 3', '3n + 1', '3n - 2', 'n + 3'],
                correct: 2,
                explanation: 'Difference is 3. 3n gives: 3, 6, 9, 12. We need to subtract 2: 3n - 2'
            },
            {
                question: 'The sequence 2, 5, 10, 17, 26 has a second difference of:',
                options: ['2', '3', '5', 'No constant second difference'],
                correct: 0,
                explanation: '1st differences: 3, 5, 7, 9. 2nd differences: 2, 2, 2 (constant)'
            },
            {
                question: 'Find the 8th term of: 3, 6, 12, 24, ...',
                options: ['192', '256', '384', '768'],
                correct: 2,
                explanation: 'Geometric with r=2. nth term = 3 × 2ⁿ⁻¹. 8th term = 3 × 2⁷ = 3 × 128 = 384'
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
                    ${q.options.map((opt, i) => `<button class="quiz-option" onclick="sequencesApp.selectAnswer(${i})">${opt}</button>`).join('')}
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
            <button class="btn btn-primary" onclick="sequencesApp.nextQuestion()">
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
        if (percentage >= 90) message = '🎉 Excellent! You\'ve mastered sequences!';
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
                    <button class="btn btn-primary" onclick="sequencesApp.startQuiz()">Try Again</button>
                    <a href="data.html" class="btn btn-secondary">Next Topic: Data Handling →</a>
                </div>
            </div>
        `;

        mathApp.updateTopicProgress('sequences', this.quiz.score, this.quiz.questions.length);
    }
}

const sequencesApp = new SequencesLearning();
