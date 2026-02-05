// Cambridge Math Reviewer - Main Application
// Elegant & Classy Design with Sound Effects

class SoundManager {
    constructor() {
        this.sounds = {
            click: document.getElementById('soundClick'),
            correct: document.getElementById('soundCorrect'),
            incorrect: document.getElementById('soundIncorrect'),
            achievement: document.getElementById('soundAchievement'),
            stars12: document.getElementById('soundStars1-2'),
            stars3: document.getElementById('soundStars3')
        };
        this.enabled = true;
        this.volume = 0.5;
    }

    play(soundName) {
        if (!this.enabled || !this.sounds[soundName]) return;

        const sound = this.sounds[soundName];
        sound.volume = this.volume;
        sound.currentTime = 0;
        sound.play().catch(err => {
            console.log('Sound play failed:', err);
        });
    }

    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem('soundEnabled', this.enabled);
        return this.enabled;
    }

    loadSettings() {
        const saved = localStorage.getItem('soundEnabled');
        if (saved !== null) {
            this.enabled = saved === 'true';
        }
    }
}

class MathReviewer {
    constructor() {
        this.data = {
            topics: null,
            quizzes: null,
            memoryAids: null,
            topicDetails: null
        };
        this.progress = this.loadProgress();
        this.currentPage = 'home';
        this.currentTopic = null;
        this.currentCategory = null;
        this.currentTab = 'explanation';
        this.quiz = {
            questions: [],
            currentIndex: 0,
            score: 0,
            answered: false
        };
        this.flashcards = {
            cards: [],
            currentIndex: 0,
            flipped: false
        };
        this.topicQuiz = {
            questions: [],
            currentIndex: 0,
            score: 0,
            answered: false
        };
        this.soundManager = new SoundManager();
        this.init();
    }

    async init() {
        this.loadTheme();
        this.soundManager.loadSettings();
        await this.loadData();
        this.bindEvents();
        this.renderHome();
        this.updateStats();
    }

    // ===== Theme Management =====
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.classList.toggle('dark-theme', savedTheme === 'dark');
        document.body.classList.toggle('light-theme', savedTheme === 'light');
    }

    toggleTheme() {
        const isDark = document.body.classList.toggle('dark-theme');
        document.body.classList.toggle('light-theme', !isDark);
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        this.soundManager.play('click');
    }

    // ===== Data Loading =====
    async loadData() {
        try {
            const [topicsRes, quizzesRes, aidsRes] = await Promise.all([
                fetch('shared/data/topics.json'),
                fetch('shared/data/quizzes.json'),
                fetch('shared/data/memory-aids.json')
            ]);

            this.data.topics = await topicsRes.json();
            this.data.quizzes = await quizzesRes.json();
            this.data.memoryAids = await aidsRes.json();
            this.data.topicDetails = this.getTopicDetails();
        } catch (error) {
            console.error('Error loading data:', error);
            // Use fallback data if fetch fails
            this.data.topics = this.getFallbackTopics();
            this.data.quizzes = this.getFallbackQuizzes();
            this.data.memoryAids = this.getFallbackMemoryAids();
            this.data.topicDetails = this.getTopicDetails();
        }
    }

    getFallbackTopics() {
        return {
            categories: [
                {
                    id: "number",
                    name: "Number",
                    icon: "123",
                    color: "#007AFF",
                    description: "Numbers, calculations, and numerical relationships",
                    topics: [
                        { id: "integers", name: "Integers", level: "foundation", description: "Positive and negative whole numbers", concepts: ["Place value", "Ordering", "Operations"] },
                        { id: "fractions", name: "Fractions, Decimals, Percentages", level: "foundation", description: "Understanding parts of whole numbers", concepts: ["Equivalent fractions", "Operations", "Conversions"] }
                    ]
                },
                {
                    id: "algebra",
                    name: "Algebra",
                    icon: "",
                    color: "#5856D6",
                    description: "Symbols, equations, and mathematical relationships",
                    topics: [
                        { id: "basics", name: "Algebraic Basics", level: "foundation", description: "Introduction to algebraic notation", concepts: ["Notation", "Like terms", "Expanding"] }
                    ]
                }
            ]
        };
    }

    getFallbackQuizzes() {
        return {
            quizzes: [
                { id: "q1", topicId: "integers", category: "number", level: "foundation", question: "-5 + (-3) = ?", options: ["-8", "-2", "2", "8"], correctAnswer: 0, explanation: "Adding two negatives: -5 + (-3) = -8" },
                { id: "q2", topicId: "integers", category: "number", level: "foundation", question: "|-12| = ?", options: ["-12", "12", "0", "144"], correctAnswer: 1, explanation: "Absolute value is always non-negative" }
            ]
        };
    }

    getFallbackMemoryAids() {
        return {
            flashcards: [
                { id: "fc1", topicId: "fractions", category: "number", level: "foundation", front: "How do you multiply fractions?", back: "Multiply numerators together and denominators together.\n\n2/3 × 4/5 = 8/15" }
            ],
            formulas: [
                {
                    id: "form1", name: "Area of 2D Shapes", category: "geometry", level: "foundation",
                    formulas: [
                        { name: "Rectangle", formula: "A = l × w", notes: "l = length, w = width" },
                        { name: "Triangle", formula: "A = ½ × b × h", notes: "b = base, h = height" },
                        { name: "Circle", formula: "A = πr²", notes: "r = radius" }
                    ]
                }
            ],
            mnemonics: [
                { id: "mn1", title: "BIDMAS", category: "number", mnemonic: "BIDMAS", expansion: "B - Brackets\nI - Indices\nD - Division\nM - Multiplication\nA - Addition\nS - Subtraction", example: "3 + 4 × 2 = 3 + 8 = 11" }
            ]
        };
    }

    // ===== Topic Details Data =====
    getTopicDetails() {
        return {
            integers: {
                explanation: [
                    {
                        title: 'Understanding Integers',
                        content: [
                            { type: 'text', content: 'Integers are whole numbers that can be positive, negative, or zero. They are used to represent quantities above and below zero, such as temperature, altitude, or financial balances.' },
                            { type: 'keyPoint', content: 'Integers include: ..., -3, -2, -1, 0, 1, 2, 3, ...' },
                            { type: 'info', content: 'Zero is neither positive nor negative - it is neutral.' }
                        ]
                    },
                    {
                        title: 'Ordering Integers',
                        content: [
                            { type: 'text', content: 'On a number line, numbers increase from left to right. Negative numbers are always less than positive numbers.' },
                            { type: 'keyPoint', content: 'When comparing negative numbers, the one with the larger absolute value is actually smaller.' },
                            { type: 'concept', title: 'Example', content: '-8 < -3 because -8 is further left on the number line' }
                        ]
                    },
                    {
                        title: 'Operations with Integers',
                        content: [
                            { type: 'concept', title: 'Adding Integers', content: 'Same signs: Add and keep the sign. Different signs: Subtract and keep the sign of the larger absolute value.' },
                            { type: 'concept', title: 'Subtracting Integers', content: 'Subtracting a negative is the same as adding a positive: a - (-b) = a + b' },
                            { type: 'concept', title: 'Multiplying/Dividing', content: 'Same signs = positive result. Different signs = negative result.' }
                        ]
                    },
                    {
                        title: 'Absolute Value',
                        content: [
                            { type: 'text', content: 'The absolute value of a number is its distance from zero on the number line, regardless of direction.' },
                            { type: 'keyPoint', content: '|x| ≥ 0 always. The absolute value is never negative.' },
                            { type: 'warning', content: 'Be careful: |-5| = 5, not -5' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Calculate: -8 + (-5)',
                        difficulty: 'Basic',
                        steps: [
                            'Both numbers are negative (same sign)',
                            'Add the absolute values: 8 + 5 = 13',
                            'Keep the negative sign',
                            'Answer: -13'
                        ],
                        answer: '-13'
                    },
                    {
                        question: 'Calculate: 12 - (-7)',
                        difficulty: 'Basic',
                        steps: [
                            'Subtracting a negative becomes addition',
                            'Rewrite: 12 - (-7) = 12 + 7',
                            'Add: 12 + 7 = 19',
                            'Answer: 19'
                        ],
                        answer: '19'
                    },
                    {
                        question: 'Evaluate: |-15| + |7|',
                        difficulty: 'Medium',
                        steps: [
                            'Find absolute value of -15: |-15| = 15',
                            'Find absolute value of 7: |7| = 7',
                            'Add: 15 + 7 = 22',
                            'Answer: 22'
                        ],
                        answer: '22'
                    }
                ],
                formulas: [
                    { name: 'Absolute Value', formula: '|x| = x if x ≥ 0, |x| = -x if x < 0', notes: 'The absolute value is always non-negative' }
                ],
                mnemonics: [
                    { title: 'Integer Signs', content: 'SAME signs = POSITIVE\nDIFFERENT signs = NEGATIVE\n\nFor multiplication and division only!', example: '(-2) × (-3) = 6 (same signs)\n(-2) × 3 = -6 (different signs)' }
                ],
                tips: [
                    'Always draw a number line if you\'re stuck',
                    'When adding negatives, think of "adding debt"',
                    'Double-check your signs - this is where most mistakes happen',
                    'Remember: subtracting a negative = adding'
                ]
            },
            fractions: {
                explanation: [
                    {
                        title: 'Understanding Fractions',
                        content: [
                            { type: 'text', content: 'A fraction represents a part of a whole. It consists of a numerator (top number) and a denominator (bottom number).' },
                            { type: 'keyPoint', content: 'Numerator = how many parts we have. Denominator = how many equal parts the whole is divided into.' }
                        ]
                    },
                    {
                        title: 'Fraction Operations',
                        content: [
                            { type: 'concept', title: 'Adding/Subtracting', content: 'Find a common denominator first, then add/subtract the numerators.' },
                            { type: 'concept', title: 'Multiplying', content: 'Multiply numerator × numerator and denominator × denominator.' },
                            { type: 'concept', title: 'Dividing', content: 'Use KCF: Keep first fraction, Change × to ÷, Flip second fraction.' }
                        ]
                    },
                    {
                        title: 'Percentages',
                        content: [
                            { type: 'text', content: 'Percentage means "per hundred". It\'s a way to express a fraction with denominator 100.' },
                            { type: 'keyPoint', content: 'To convert decimal to %: multiply by 100. To convert % to decimal: divide by 100.' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Simplify: 18/24',
                        difficulty: 'Basic',
                        steps: [
                            'Find GCF of 18 and 24 = 6',
                            'Divide both by 6: 18÷6/24÷6 = 3/4',
                            'Answer: 3/4'
                        ],
                        answer: '3/4'
                    },
                    {
                        question: 'Calculate: 2/5 + 3/10',
                        difficulty: 'Basic',
                        steps: [
                            'Find common denominator (LCM = 10)',
                            'Convert: 2/5 = 4/10',
                            'Add numerators: 4/10 + 3/10 = 7/10',
                            'Answer: 7/10'
                        ],
                        answer: '7/10'
                    },
                    {
                        question: 'A shirt costs £40. It is reduced by 25%. What is the new price?',
                        difficulty: 'Medium',
                        steps: [
                            'Find 25% of £40: 25/100 × 40 = £10',
                            'Subtract the discount: £40 - £10 = £30',
                            'Answer: £30'
                        ],
                        answer: '£30'
                    }
                ],
                formulas: [
                    { name: 'Percentage change', formula: '(change/original) × 100%', notes: 'For percentage increase or decrease' }
                ],
                mnemonics: [
                    { title: 'KCF for Dividing Fractions', content: 'K - Keep the first fraction\nC - Change to multiplication\nF - Flip the second fraction', example: '2/3 ÷ 4/5 = 2/3 × 5/4' }
                ],
                tips: [
                    'Always simplify fractions at the end',
                    'For mixed numbers, convert to improper fractions first',
                    'Draw diagrams to visualize fractions'
                ]
            },
            ratios: {
                explanation: [
                    {
                        title: 'Understanding Ratios',
                        content: [
                            { type: 'text', content: 'A ratio compares two or more quantities. It shows the relative size of two quantities using division.' },
                            { type: 'keyPoint', content: 'Ratios are written in the form a:b or a/b. Always simplify to lowest terms.' }
                        ]
                    },
                    {
                        title: 'Sharing in a Ratio',
                        content: [
                            { type: 'text', content: 'To share an amount in a given ratio:' },
                            { type: 'keyPoint', content: '1) Add the parts 2) Divide amount by total parts 3) Multiply each part by the value' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Simplify the ratio 15:25',
                        difficulty: 'Basic',
                        steps: [
                            'Find GCF = 5',
                            '15 ÷ 5 = 3, 25 ÷ 5 = 5',
                            'Answer: 3:5'
                        ],
                        answer: '3:5'
                    },
                    {
                        question: 'Share £72 in the ratio 5:3',
                        difficulty: 'Medium',
                        steps: [
                            'Total parts: 5 + 3 = 8',
                            'Value of one part: £72 ÷ 8 = £9',
                            'First share: 5 × £9 = £45',
                            'Second share: 3 × £9 = £27',
                            'Answer: £45 and £27'
                        ],
                        answer: '£45 and £27'
                    }
                ],
                formulas: [
                    { name: 'Speed', formula: 'Speed = Distance ÷ Time', notes: 'S = D/T' }
                ],
                mnemonics: [
                    { title: 'SIDOT Triangle', content: '    D\n  S   T\n\nCover what you want to find', example: 'S = D/T, D = S×T, T = D/S' }
                ],
                tips: [
                    'Always write the units in your answer',
                    'Check that your answer makes sense'
                ]
            },
            powers: {
                explanation: [
                    {
                        title: 'Index Laws',
                        content: [
                            { type: 'concept', title: 'Multiplying Powers', content: 'a^m × a^n = a^(m+n)' },
                            { type: 'concept', title: 'Dividing Powers', content: 'a^m ÷ a^n = a^(m-n)' },
                            { type: 'concept', title: 'Power of a Power', content: '(a^m)^n = a^(mn)' },
                            { type: 'concept', title: 'Negative Indices', content: 'a^(-n) = 1/a^n' }
                        ]
                    },
                    {
                        title: 'Standard Form',
                        content: [
                            { type: 'text', content: 'Standard form writes large/small numbers as A × 10^n where 1 ≤ A < 10.' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Simplify: x^4 × x^3',
                        difficulty: 'Basic',
                        steps: [
                            'Add the indices: 4 + 3 = 7',
                            'Answer: x^7'
                        ],
                        answer: 'x^7'
                    },
                    {
                        question: 'Evaluate: 2^-3',
                        difficulty: 'Basic',
                        steps: [
                            'Negative index means reciprocal',
                            '2^-3 = 1/2^3 = 1/8',
                            'Answer: 1/8'
                        ],
                        answer: '1/8'
                    },
                    {
                        question: 'Write 0.0047 in standard form',
                        difficulty: 'Medium',
                        steps: [
                            'Move decimal to get number between 1 and 10',
                            '0.0047 → 4.7 (moved 3 places left)',
                            'Answer: 4.7 × 10^-3'
                        ],
                        answer: '4.7 × 10^-3'
                    }
                ],
                formulas: [
                    { name: 'Multiplication Law', formula: 'a^m × a^n = a^(m+n)', notes: 'Add the indices' },
                    { name: 'Division Law', formula: 'a^m ÷ a^n = a^(m-n)', notes: 'Subtract the indices' },
                    { name: 'Power Law', formula: '(a^m)^n = a^(mn)', notes: 'Multiply the indices' }
                ],
                mnemonics: [],
                tips: [
                    'For standard form, the number must be between 1 and 10'
                ]
            },
            basics: {
                explanation: [
                    {
                        title: 'Algebraic Notation',
                        content: [
                            { type: 'text', content: 'Algebra uses letters to represent unknown values. These letters are called variables.' },
                            { type: 'keyPoint', content: '3x means 3 × x. We don\'t write the × sign in algebra.' }
                        ]
                    },
                    {
                        title: 'Collecting Like Terms',
                        content: [
                            { type: 'text', content: 'Like terms have the same letters and powers. You can only add/subtract like terms.' }
                        ]
                    },
                    {
                        title: 'Expanding and Factorising',
                        content: [
                            { type: 'concept', title: 'Expanding', content: 'Multiply everything inside brackets by the term outside.' },
                            { type: 'concept', title: 'Factorising', content: 'Find the HCF and put it outside brackets.' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Simplify: 4x + 3y + 2x - y',
                        difficulty: 'Basic',
                        steps: [
                            'Group like terms',
                            '4x + 2x = 6x',
                            '3y - y = 2y',
                            'Answer: 6x + 2y'
                        ],
                        answer: '6x + 2y'
                    },
                    {
                        question: 'Expand: 4(x - 3)',
                        difficulty: 'Basic',
                        steps: [
                            'Multiply 4 by each term',
                            '4 × x = 4x',
                            '4 × (-3) = -12',
                            'Answer: 4x - 12'
                        ],
                        answer: '4x - 12'
                    },
                    {
                        question: 'Factorise: 8x + 12',
                        difficulty: 'Basic',
                        steps: [
                            'Find HCF = 4',
                            '8x ÷ 4 = 2x, 12 ÷ 4 = 3',
                            'Answer: 4(2x + 3)'
                        ],
                        answer: '4(2x + 3)'
                    }
                ],
                formulas: [],
                mnemonics: [
                    { title: 'FOIL for Double Brackets', content: 'F - First terms\nO - Outer terms\nI - Inner terms\nL - Last terms' }
                ],
                tips: [
                    'Always check your answer by expanding it back',
                    'Remember: x² and x are NOT like terms!'
                ]
            },
            equations: {
                explanation: [
                    {
                        title: 'Solving Linear Equations',
                        content: [
                            { type: 'text', content: 'Use inverse operations to isolate the variable. Whatever you do to one side, do to the other!' }
                        ]
                    },
                    {
                        title: 'Quadratic Equations',
                        content: [
                            { type: 'concept', title: 'Factorising Method', content: 'Set = 0, factorise, then solve each bracket = 0.' },
                            { type: 'concept', title: 'Quadratic Formula', content: 'x = (-b ± √(b²-4ac)) / 2a' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Solve: 3x - 7 = 14',
                        difficulty: 'Basic',
                        steps: [
                            'Add 7 to both sides: 3x = 21',
                            'Divide by 3: x = 7',
                            'Answer: x = 7'
                        ],
                        answer: 'x = 7'
                    },
                    {
                        question: 'Solve: x² - 5x + 6 = 0',
                        difficulty: 'Medium',
                        steps: [
                            'Factorise: (x - 2)(x - 3) = 0',
                            'x - 2 = 0 or x - 3 = 0',
                            'Answer: x = 2 or x = 3'
                        ],
                        answer: 'x = 2 or x = 3'
                    }
                ],
                formulas: [
                    { name: 'Quadratic Formula', formula: 'x = (-b ± √(b²-4ac)) / 2a', notes: 'For ax² + bx + c = 0' }
                ],
                mnemonics: [],
                tips: [
                    'Always check your answer by substituting back',
                    'For quadratics, always try factorising first'
                ]
            },
            inequalities: {
                explanation: [
                    {
                        title: 'Solving Inequalities',
                        content: [
                            { type: 'text', content: 'Solve inequalities like equations, BUT...' },
                            { type: 'warning', content: 'When multiplying or dividing by a NEGATIVE number, FLIP the inequality sign!' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Solve: 3x + 5 > 14',
                        difficulty: 'Basic',
                        steps: [
                            'Subtract 5: 3x > 9',
                            'Divide by 3: x > 3',
                            'Answer: x > 3'
                        ],
                        answer: 'x > 3'
                    },
                    {
                        question: 'Solve: -2x ≤ 8',
                        difficulty: 'Medium',
                        steps: [
                            'Divide by -2 (flip sign)',
                            'x ≥ -4',
                            'Answer: x ≥ -4'
                        ],
                        answer: 'x ≥ -4'
                    }
                ],
                formulas: [],
                mnemonics: [
                    { title: 'The Flip Rule', content: 'Multiply/divide by NEGATIVE\n= FLIP the sign!' }
                ],
                tips: [
                    'Draw a number line to visualize the solution',
                    'Always check if you need to flip the sign'
                ]
            },
            functions: {
                explanation: [
                    {
                        title: 'Function Notation',
                        content: [
                            { type: 'text', content: 'f(x) means "f of x". Each input has exactly one output.' }
                        ]
                    },
                    {
                        title: 'Composite and Inverse Functions',
                        content: [
                            { type: 'concept', title: 'Composite', content: 'gf(x) means apply f first, then g.' },
                            { type: 'concept', title: 'Inverse', content: 'f⁻¹(x) "undoes" the function. Swap x and y, then rearrange.' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Given f(x) = 3x + 2, find f(4)',
                        difficulty: 'Basic',
                        steps: [
                            'Substitute x = 4',
                            'f(4) = 3(4) + 2 = 14',
                            'Answer: 14'
                        ],
                        answer: '14'
                    },
                    {
                        question: 'Find the inverse of f(x) = 2x + 4',
                        difficulty: 'Medium',
                        steps: [
                            'Write y = 2x + 4',
                            'Swap x and y: x = 2y + 4',
                            'Rearrange: y = (x - 4)/2',
                            'Answer: f⁻¹(x) = (x - 4)/2'
                        ],
                        answer: 'f⁻¹(x) = (x - 4)/2'
                    }
                ],
                formulas: [],
                mnemonics: [],
                tips: [
                    'For gf(x), work from right to left',
                    'Check inverse by verifying f(f⁻¹(x)) = x'
                ]
            },
            sequences: {
                explanation: [
                    {
                        title: 'Arithmetic Sequences',
                        content: [
                            { type: 'text', content: 'Common difference (d) is constant. nth term: Tₙ = a + (n-1)d' }
                        ]
                    },
                    {
                        title: 'Geometric Sequences',
                        content: [
                            { type: 'text', content: 'Common ratio (r) is constant. nth term: Tₙ = ar^(n-1)' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Find the next 3 terms of: 5, 9, 13, 17, ...',
                        difficulty: 'Basic',
                        steps: [
                            'Common difference = 4',
                            '17 + 4 = 21, 21 + 4 = 25, 25 + 4 = 29',
                            'Answer: 21, 25, 29'
                        ],
                        answer: '21, 25, 29'
                    },
                    {
                        question: 'Find the nth term of: 4, 7, 10, 13, ...',
                        difficulty: 'Medium',
                        steps: [
                            'd = 3, so Tₙ = 3n + c',
                            '4 = 3(1) + c, so c = 1',
                            'Answer: 3n + 1'
                        ],
                        answer: '3n + 1'
                    }
                ],
                formulas: [
                    { name: 'Arithmetic nth term', formula: 'Tₙ = a + (n-1)d', notes: 'a = first term, d = common difference' }
                ],
                mnemonics: [],
                tips: [
                    'Always check the pattern continues'
                ]
            },
            angles: {
                explanation: [
                    {
                        title: 'Basic Angle Facts',
                        content: [
                            { type: 'keyPoint', content: 'Angles at a point = 360°' },
                            { type: 'keyPoint', content: 'Angles on a straight line = 180°' },
                            { type: 'keyPoint', content: 'Angles in a triangle = 180°' },
                            { type: 'keyPoint', content: 'Vertically opposite angles are equal' }
                        ]
                    },
                    {
                        title: 'Parallel Lines',
                        content: [
                            { type: 'concept', title: 'Corresponding (F-shape)', content: 'Equal' },
                            { type: 'concept', title: 'Alternate (Z-shape)', content: 'Equal' },
                            { type: 'concept', title: 'Co-interior (C-shape)', content: 'Sum to 180°' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Calculate the sum of interior angles of a hexagon',
                        difficulty: 'Basic',
                        steps: [
                            'Hexagon has 6 sides',
                            'Sum = (6-2) × 180° = 720°',
                            'Answer: 720°'
                        ],
                        answer: '720°'
                    }
                ],
                formulas: [
                    { name: 'Sum of interior angles', formula: '(n-2) × 180°', notes: 'n = number of sides' }
                ],
                mnemonics: [
                    { title: 'Parallel Line Angles', content: 'F - Corresponding (F-shape) = EQUAL\nZ - Alternate (Z-shape) = EQUAL\nC - Co-interior (C-shape) = 180°' }
                ],
                tips: [
                    'Always state the angle fact you are using'
                ]
            },
            shapes: {
                explanation: [
                    {
                        title: 'Triangles and Quadrilaterals',
                        content: [
                            { type: 'concept', title: 'Equilateral Triangle', content: 'All sides equal, all angles 60°' },
                            { type: 'concept', title: 'Isosceles Triangle', content: 'Two sides equal, two angles equal' },
                            { type: 'concept', title: 'Rectangle', content: 'Opposite sides equal, all angles 90°' }
                        ]
                    },
                    {
                        title: 'Area Formulas',
                        content: [
                            { type: 'keyPoint', content: 'Rectangle: A = l × w' },
                            { type: 'keyPoint', content: 'Triangle: A = ½ × b × h' },
                            { type: 'keyPoint', content: 'Trapezium: A = ½(a + b) × h' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Find the area of a triangle with base 12cm and height 8cm',
                        difficulty: 'Basic',
                        steps: [
                            'A = ½ × 12 × 8 = 48',
                            'Answer: 48 cm²'
                        ],
                        answer: '48 cm²'
                    },
                    {
                        question: 'Find the area of a trapezium with parallel sides 5cm and 9cm, height 6cm',
                        difficulty: 'Medium',
                        steps: [
                            'A = ½ × (5 + 9) × 6 = 42',
                            'Answer: 42 cm²'
                        ],
                        answer: '42 cm²'
                    }
                ],
                formulas: [
                    { name: 'Rectangle area', formula: 'A = l × w', notes: 'length × width' },
                    { name: 'Triangle area', formula: 'A = ½ × b × h', notes: 'half × base × height' },
                    { name: 'Trapezium area', formula: 'A = ½(a + b)h', notes: 'half × sum of parallel sides × height' },
                    { name: 'Circle area', formula: 'A = πr²', notes: 'π × radius²' }
                ],
                mnemonics: [],
                tips: [
                    'Always include units in your answer'
                ]
            },
            '3d': {
                explanation: [
                    {
                        title: '3D Shapes',
                        content: [
                            { type: 'concept', title: 'Cuboid', content: 'Volume = l × w × h' },
                            { type: 'concept', title: 'Cylinder', content: 'Volume = πr²h' },
                            { type: 'concept', title: 'Sphere', content: 'Volume = ⁴⁄₃πr³' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Find the volume of a cuboid 4cm × 5cm × 6cm',
                        difficulty: 'Basic',
                        steps: [
                            'V = 4 × 5 × 6 = 120',
                            'Answer: 120 cm³'
                        ],
                        answer: '120 cm³'
                    }
                ],
                formulas: [
                    { name: 'Cuboid volume', formula: 'V = l × w × h', notes: 'length × width × height' },
                    { name: 'Cylinder volume', formula: 'V = πr²h', notes: 'π × radius² × height' }
                ],
                mnemonics: [],
                tips: [
                    'Give volume units as cubed (cm³)'
                ]
            },
            transformations: {
                explanation: [
                    {
                        title: 'Types of Transformations',
                        content: [
                            { type: 'concept', title: 'Translation', content: 'Move by vector (x →, y ↑)' },
                            { type: 'concept', title: 'Reflection', content: 'Flip in mirror line' },
                            { type: 'concept', title: 'Rotation', content: 'Turn about centre' },
                            { type: 'concept', title: 'Enlargement', content: 'Scale from centre' }
                        ]
                    }
                ],
                examples: [],
                formulas: [],
                mnemonics: [],
                tips: [
                    'Always describe transformations fully'
                ]
            },
            vectors: {
                explanation: [
                    {
                        title: 'Vector Notation',
                        content: [
                            { type: 'text', content: 'Column vector (a, b) means "a units right, b units up"' }
                        ]
                    },
                    {
                        title: 'Vector Arithmetic',
                        content: [
                            { type: 'concept', title: 'Adding', content: '(a,b) + (c,d) = (a+c, b+d)' },
                            { type: 'concept', title: 'Multiplying', content: 'k(a,b) = (ka, kb)' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Add (3, 4) and (2, -1)',
                        difficulty: 'Basic',
                        steps: [
                            '(3+2, 4+(-1))',
                            'Answer: (5, 3)'
                        ],
                        answer: '(5, 3)'
                    }
                ],
                formulas: [],
                mnemonics: [],
                tips: []
            },
            data: {
                explanation: [
                    {
                        title: 'Data Representation',
                        content: [
                            { type: 'concept', title: 'Bar Chart', content: 'Categories vs frequency' },
                            { type: 'concept', title: 'Pie Chart', content: 'Angle = (frequency/total) × 360°' },
                            { type: 'concept', title: 'Scatter Graph', content: 'Shows correlation' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'In a survey of 40, 12 chose red. What angle on a pie chart?',
                        difficulty: 'Basic',
                        steps: [
                            '(12/40) × 360° = 108°',
                            'Answer: 108°'
                        ],
                        answer: '108°'
                    }
                ],
                formulas: [
                    { name: 'Pie chart angle', formula: '(f/total) × 360°', notes: 'Calculate the angle' }
                ],
                mnemonics: [],
                tips: [
                    'Always label charts and give a title'
                ]
            },
            averages: {
                explanation: [
                    {
                        title: 'Measures of Central Tendency',
                        content: [
                            { type: 'concept', title: 'Mean', content: 'Sum ÷ count' },
                            { type: 'concept', title: 'Median', content: 'Middle value when ordered' },
                            { type: 'concept', title: 'Mode', content: 'Most frequent value' }
                        ]
                    },
                    {
                        title: 'Measures of Spread',
                        content: [
                            { type: 'concept', title: 'Range', content: 'Max - min' },
                            { type: 'concept', title: 'IQR', content: 'Q3 - Q1' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Find the mean of: 5, 8, 12, 15, 20',
                        difficulty: 'Basic',
                        steps: [
                            'Sum = 60, Count = 5',
                            'Mean = 60 ÷ 5 = 12',
                            'Answer: 12'
                        ],
                        answer: '12'
                    },
                    {
                        question: 'Find the median of: 3, 7, 2, 9, 5',
                        difficulty: 'Basic',
                        steps: [
                            'Order: 1, 2, 3, 5, 7, 8, 9',
                            'Middle = 5',
                            'Answer: 5'
                        ],
                        answer: '5'
                    }
                ],
                formulas: [
                    { name: 'Mean', formula: 'x̄ = Σx / n', notes: 'Sum ÷ number of values' },
                    { name: 'Range', formula: 'max - min', notes: 'Difference' }
                ],
                mnemonics: [
                    { title: 'Averages Rhyme', content: 'Hey diddle diddle,\nThe median\'s the middle,\nYou add and divide for the mean,\nThe mode is the one you see the most!' }
                ],
                tips: [
                    'For even number of values, average the two middle values'
                ]
            },
            probability: {
                explanation: [
                    {
                        title: 'Basic Probability',
                        content: [
                            { type: 'text', content: 'P(E) = favorable outcomes ÷ total outcomes' },
                            { type: 'keyPoint', content: 'Probability ranges from 0 (impossible) to 1 (certain)' }
                        ]
                    },
                    {
                        title: 'Probability Rules',
                        content: [
                            { type: 'concept', title: 'Mutually Exclusive', content: 'P(A or B) = P(A) + P(B)' },
                            { type: 'concept', title: 'Independent', content: 'P(A and B) = P(A) × P(B)' },
                            { type: 'concept', title: 'Complement', content: 'P(not A) = 1 - P(A)' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'A fair die is rolled. What is P(even)?',
                        difficulty: 'Basic',
                        steps: [
                            'Even: 2, 4, 6 (3 outcomes)',
                            'Total: 6',
                            'P(even) = 3/6 = 1/2',
                            'Answer: 1/2'
                        ],
                        answer: '1/2'
                    },
                    {
                        question: 'P(A) = 0.3. What is P(not A)?',
                        difficulty: 'Basic',
                        steps: [
                            'P(not A) = 1 - 0.3 = 0.7',
                            'Answer: 0.7'
                        ],
                        answer: '0.7'
                    }
                ],
                formulas: [
                    { name: 'Basic probability', formula: 'P(E) = n(outcomes) / n(total)', notes: 'Favorable ÷ total' }
                ],
                mnemonics: [],
                tips: [
                    'Probabilities can be fractions, decimals, or percentages',
                    'Check: all probabilities should be between 0 and 1'
                ]
            },
            differentiation: {
                explanation: [
                    {
                        title: 'Understanding Differentiation',
                        content: [
                            { type: 'text', content: 'Differentiation finds the gradient (rate of change) of a function.' }
                        ]
                    },
                    {
                        title: 'Power Rule',
                        content: [
                            { type: 'keyPoint', content: 'For ax^n: multiply by power (n), reduce power by 1' },
                            { type: 'info', content: 'd/dx(ax^n) = anx^(n-1)' }
                        ]
                    },
                    {
                        title: 'Stationary Points',
                        content: [
                            { type: 'text', content: 'Where dy/dx = 0. Use d²y/dx² to test: positive = min, negative = max' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Differentiate y = 5x³ - 2x² + 7x - 1',
                        difficulty: 'Basic',
                        steps: [
                            'd/dx(5x³) = 15x²',
                            'd/dx(-2x²) = -4x',
                            'd/dx(7x) = 7',
                            'Answer: dy/dx = 15x² - 4x + 7'
                        ],
                        answer: 'dy/dx = 15x² - 4x + 7'
                    },
                    {
                        question: 'Find gradient of y = x² - 4x when x = 3',
                        difficulty: 'Basic',
                        steps: [
                            'dy/dx = 2x - 4',
                            'At x = 3: 2(3) - 4 = 2',
                            'Answer: 2'
                        ],
                        answer: '2'
                    }
                ],
                formulas: [
                    { name: 'Power Rule', formula: 'd/dx(ax^n) = anx^(n-1)', notes: 'Multiply by power, reduce power by 1' }
                ],
                mnemonics: [],
                tips: [
                    'Always simplify before differentiating',
                    'Stationary points occur where dy/dx = 0'
                ]
            },
            integration: {
                explanation: [
                    {
                        title: 'Understanding Integration',
                        content: [
                            { type: 'text', content: 'Integration is the reverse of differentiation. Always add +c for indefinite integrals!' }
                        ]
                    },
                    {
                        title: 'Integrating Polynomials',
                        content: [
                            { type: 'keyPoint', content: 'For ax^n: increase power by 1, divide by new power' },
                            { type: 'info', content: '∫ax^n dx = ax^(n+1)/(n+1) + c' }
                        ]
                    },
                    {
                        title: 'Definite Integrals',
                        content: [
                            { type: 'text', content: '∫[a to b] f(x)dx = F(b) - F(a). Gives area under curve.' }
                        ]
                    }
                ],
                examples: [
                    {
                        question: 'Find ∫(3x² + 4x)dx',
                        difficulty: 'Basic',
                        steps: [
                            '∫3x²dx = x³',
                            '∫4xdx = 2x²',
                            'Answer: x³ + 2x² + c'
                        ],
                        answer: 'x³ + 2x² + c'
                    },
                    {
                        question: 'Evaluate ∫[0 to 2] (3x²)dx',
                        difficulty: 'Medium',
                        steps: [
                            '∫3x²dx = x³',
                            '[x³]₀² = 2³ - 0³',
                            'Answer: 8'
                        ],
                        answer: '8'
                    }
                ],
                formulas: [
                    { name: 'Power Rule (integration)', formula: '∫ax^n dx = ax^(n+1)/(n+1) + c', notes: 'Add 1 to power, divide by new power' }
                ],
                mnemonics: [],
                tips: [
                    'NEVER forget the + c for indefinite integrals!',
                    'Area below x-axis comes out negative'
                ]
            }
        };
    }

    // ===== Progress Management =====
    loadProgress() {
        const saved = localStorage.getItem('mathReviewerProgress');
        return saved ? JSON.parse(saved) : {
            questionsAnswered: 0,
            correctAnswers: 0,
            topicProgress: {},
            lastStudyDate: null,
            streak: 0
        };
    }

    saveProgress() {
        localStorage.setItem('mathReviewerProgress', JSON.stringify(this.progress));
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastDate = this.progress.lastStudyDate;

        if (lastDate) {
            const last = new Date(lastDate);
            const diff = Math.floor((new Date(today) - last) / (1000 * 60 * 60 * 24));

            if (diff === 1) {
                this.progress.streak++;
            } else if (diff > 1) {
                this.progress.streak = 1;
            }
        } else {
            this.progress.streak = 1;
        }

        this.progress.lastStudyDate = today;
        this.saveProgress();
    }

    // ===== Event Binding =====
    bindEvents() {
        // Theme toggle
        const themeToggle = document.getElementById('themeToggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }

        // Navigation
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', () => {
                this.soundManager.play('click');
                this.navigate(item.dataset.page);
            });
        });

        // Sidebar toggle (mobile)
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                this.soundManager.play('click');
                sidebar.classList.toggle('open');
            });
        }

        // Quiz controls
        document.getElementById('startQuiz')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.startQuiz();
        });
        document.getElementById('nextQuestion')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.nextQuestion();
        });
        document.getElementById('retryQuiz')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.resetQuiz();
        });
        document.getElementById('backToSetup')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.resetQuiz();
        });

        // Flashcard controls
        document.getElementById('startFlashcards')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.startFlashcards();
        });
        document.getElementById('flashcard')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.flipFlashcard();
        });
        document.getElementById('prevFlashcard')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.prevFlashcard();
        });
        document.getElementById('nextFlashcard')?.addEventListener('click', () => {
            this.soundManager.play('click');
            this.nextFlashcard();
        });

        // Topic detail tab switching
        document.querySelectorAll('.topic-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                this.soundManager.play('click');
                this.switchTab(tab.dataset.tab);
            });
        });

        // Add click sound to all buttons
        document.addEventListener('click', (e) => {
            if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
                const btn = e.target.tagName === 'BUTTON' ? e.target : e.target.closest('button');
                if (!btn.classList.contains('quiz-option') &&
                    !btn.classList.contains('topic-question-option') &&
                    !btn.id.includes('sound')) {
                    // Don't double-play for buttons with their own handlers
                }
            }
        });
    }

    // ===== Navigation =====
    navigate(page) {
        this.currentPage = page;

        // Update nav items
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.toggle('active', item.dataset.page === page);
        });

        // Update pages
        document.querySelectorAll('.page').forEach(p => {
            p.classList.toggle('active', p.id === `page-${page}`);
        });

        // Render page content
        switch (page) {
            case 'home':
                this.renderHome();
                break;
            case 'topics':
                this.renderTopics();
                break;
            case 'quiz':
                this.populateQuizCategories();
                break;
            case 'flashcards':
                this.populateFlashcardCategories();
                break;
            case 'formulas':
                this.renderFormulas();
                break;
            case 'progress':
                this.renderProgress();
                break;
            case 'topic-detail':
                // Topic detail is rendered separately
                break;
        }

        // Close mobile sidebar
        document.getElementById('sidebar').classList.remove('open');
    }

    // ===== Home Page =====
    renderHome() {
        this.updateStats();

        const categoriesGrid = document.getElementById('categoriesGrid');
        if (!categoriesGrid || !this.data.topics) return;

        categoriesGrid.innerHTML = this.data.topics.categories.map(cat => `
            <div class="category-card" onclick="app.navigate('topics')">
                <div class="category-header">
                    <div class="category-icon" style="background: ${cat.color}20; color: ${cat.color};">
                        ${cat.icon || this.getCategoryIcon(cat.id)}
                    </div>
                    <div class="category-name">${cat.name}</div>
                </div>
                <div class="category-description">${cat.description}</div>
                <div class="category-topics">
                    ${cat.topics.slice(0, 3).map(t => `<span class="topic-tag">${t.name}</span>`).join('')}
                    ${cat.topics.length > 3 ? `<span class="topic-tag">+${cat.topics.length - 3} more</span>` : ''}
                </div>
            </div>
        `).join('');
    }

    getCategoryIcon(categoryId) {
        const icons = {
            number: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
            algebra: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><text x="6" y="18" font-size="16" font-weight="bold">x</text></svg>',
            geometry: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 20h18L12 4z"/></svg>',
            statistics: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>',
            calculus: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3c-2 5-2 10 0 15M16 3c2 5-2 15-2 15"/></svg>'
        };
        return icons[categoryId] || icons.number;
    }

    updateStats() {
        // Total topics
        let totalTopics = 0;
        if (this.data.topics) {
            totalTopics = this.data.topics.categories.reduce((sum, cat) => sum + cat.topics.length, 0);
        }
        document.getElementById('totalTopics').textContent = totalTopics;

        // Total quizzes
        const totalQuizzes = this.data.quizzes?.quizzes?.length || 0;
        document.getElementById('totalQuizzes').textContent = totalQuizzes;

        // Total flashcards
        const totalFlashcards = this.data.memoryAids?.flashcards?.length || 0;
        document.getElementById('totalFlashcards').textContent = totalFlashcards;

        // Accuracy
        const accuracy = this.progress.questionsAnswered > 0
            ? Math.round((this.progress.correctAnswers / this.progress.questionsAnswered) * 100)
            : 0;
        document.getElementById('accuracy').textContent = `${accuracy}%`;
    }

    // ===== Topics Page =====
    renderTopics() {
        const container = document.getElementById('topicsContainer');
        if (!container || !this.data.topics) return;

        container.innerHTML = this.data.topics.categories.map(cat => `
            <div class="topic-section">
                <h2 style="color: ${cat.color}; margin-bottom: var(--spacing-lg);">${cat.name}</h2>
                ${cat.topics.map(topic => `
                    <div class="topic-item" style="cursor: pointer;" onclick="app.openTopicDetail('${cat.id}', '${topic.id}')">
                        <div class="topic-header">
                            <span class="topic-title">${topic.name}</span>
                            <span class="topic-level ${topic.level}">${topic.level}</span>
                        </div>
                        <div class="topic-concepts">
                            <p style="margin-bottom: var(--spacing-sm); color: var(--gray-600);">${topic.description}</p>
                            <ul class="concept-list">
                                ${topic.concepts.map(c => `<li class="concept-item">${c}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                `).join('')}
            </div>
        `).join('');
    }

    // ===== Topic Detail Page =====
    openTopicDetail(categoryId, topicId) {
        this.currentCategory = categoryId;
        this.currentTopic = topicId;
        this.currentTab = 'explanation';
        this.navigate('topic-detail');
        this.renderTopicDetail();
    }

    renderTopicDetail() {
        if (!this.data.topics || !this.data.topicDetails) return;

        const category = this.data.topics.categories.find(c => c.id === this.currentCategory);
        const topic = category?.topics.find(t => t.id === this.currentTopic);
        const detail = this.data.topicDetails[this.currentTopic] || this.getDefaultTopicDetail(topic);

        // Render breadcrumb
        document.getElementById('topicBreadcrumb').innerHTML = `
            <span class="category">${category.name}</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M9 18l6-6-6-6"/>
            </svg>
            <span>${topic.name}</span>
        `;

        // Render overview
        document.getElementById('topicOverview').innerHTML = `
            <h1>${topic.name}</h1>
            <div class="topic-meta">
                <span class="topic-level ${topic.level}">${topic.level}</span>
                <span style="color: var(--gray-500);">${category.name}</span>
            </div>
            <p class="description">${topic.description}</p>
        `;

        // Render explanation tab
        this.renderExplanationTab(detail);

        // Render examples tab
        this.renderExamplesTab(detail);

        // Render quiz tab
        this.renderTopicQuizTab(detail);

        // Render formulas tab
        this.renderTopicFormulasTab(detail);

        // Reset tabs
        this.switchTab('explanation');
    }

    switchTab(tabName) {
        this.currentTab = tabName;

        // Update tab buttons
        document.querySelectorAll('.topic-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        document.getElementById(`tab-${tabName}`).classList.add('active');
    }

    renderExplanationTab(detail) {
        const container = document.getElementById('tab-explanation');
        container.innerHTML = detail.explanation.map(section => `
            <div class="explanation-section">
                <h3>${section.title}</h3>
                ${section.content.map(item => {
                    if (item.type === 'text') {
                        return `<p style="color: var(--gray-600); line-height: 1.7; margin-bottom: var(--spacing-md);">${item.content}</p>`;
                    } else if (item.type === 'keyPoint') {
                        return `<div class="key-point">${item.content}</div>`;
                    } else if (item.type === 'warning') {
                        return `<div class="warning-box">${item.content}</div>`;
                    } else if (item.type === 'info') {
                        return `<div class="info-box">${item.content}</div>`;
                    } else if (item.type === 'concept') {
                        return `
                            <div class="concept-card">
                                <h4>${item.title}</h4>
                                <p>${item.content}</p>
                            </div>
                        `;
                    }
                    return '';
                }).join('')}
            </div>
        `).join('');
    }

    renderExamplesTab(detail) {
        const container = document.getElementById('tab-examples');
        container.innerHTML = detail.examples.map(example => `
            <div class="example-card">
                <div class="example-header">
                    <span class="example-badge">${example.difficulty || 'Basic'}</span>
                </div>
                <div class="example-question">${example.question}</div>
                <div class="example-solution">
                    <div class="solution-title">Solution:</div>
                    <ol class="solution-steps">
                        ${example.steps.map(step => `<li>${step}</li>`).join('')}
                    </ol>
                    ${example.answer ? `<p style="margin-top: var(--spacing-sm); font-weight: 600;">Answer: <span class="math-formula">${example.answer}</span></p>` : ''}
                </div>
            </div>
        `).join('');
    }

    renderTopicQuizTab(detail) {
        const container = document.getElementById('tab-quiz');
        const topicQuestions = (this.data.quizzes?.quizzes || []).filter(q => q.topicId === this.currentTopic);

        if (topicQuestions.length === 0) {
            container.innerHTML = `
                <div class="topic-quiz-container">
                    <div class="topic-quiz-intro">
                        <p style="color: var(--gray-500);">No quiz questions available for this topic yet.</p>
                    </div>
                </div>
            `;
            return;
        }

        // Initialize topic quiz
        this.topicQuiz.questions = this.shuffleArray(topicQuestions);
        this.topicQuiz.currentIndex = 0;
        this.topicQuiz.score = 0;
        this.topicQuiz.answered = false;

        this.renderTopicQuestion();
    }

    renderTopicQuestion() {
        const container = document.getElementById('tab-quiz');
        const q = this.topicQuiz.questions[this.topicQuiz.currentIndex];
        const total = this.topicQuiz.questions.length;

        container.innerHTML = `
            <div class="topic-quiz-container">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: var(--spacing-lg);">
                    <span style="font-weight: 600;">Question ${this.topicQuiz.currentIndex + 1} of ${total}</span>
                    <span style="color: var(--blue); font-weight: 600;">Score: ${this.topicQuiz.score}/${this.topicQuiz.currentIndex}</span>
                </div>
                <div class="quiz-progress-bar">
                    <div class="quiz-progress-fill" style="width: ${((this.topicQuiz.currentIndex + 1) / total) * 100}%"></div>
                </div>
                <div class="topic-question-card">
                    <div class="topic-question-text">${q.question}</div>
                    <div class="topic-question-options">
                        ${q.options.map((opt, i) => `
                            <button class="topic-question-option" onclick="app.selectTopicAnswer(${i})">
                                ${String.fromCharCode(65 + i)}. ${opt}
                            </button>
                        `).join('')}
                    </div>
                    <div class="topic-feedback" id="topicFeedback">
                        <p id="topicFeedbackText"></p>
                        <button class="btn btn-primary" style="margin-top: var(--spacing-sm);" onclick="app.nextTopicQuestion()">
                            ${this.topicQuiz.currentIndex === total - 1 ? 'Finish Quiz' : 'Next Question'}
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.topicQuiz.answered = false;
    }

    selectTopicAnswer(index) {
        if (this.topicQuiz.answered) return;
        this.topicQuiz.answered = true;

        const q = this.topicQuiz.questions[this.topicQuiz.currentIndex];
        const isCorrect = index === q.correctAnswer;
        const options = document.querySelectorAll('.topic-question-option');

        options.forEach((opt, i) => {
            opt.classList.add('disabled');
            if (i === q.correctAnswer) {
                opt.classList.add('correct');
            } else if (i === index && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });

        const feedback = document.getElementById('topicFeedback');
        const feedbackText = document.getElementById('topicFeedbackText');

        feedback.classList.remove('correct', 'incorrect');
        feedback.classList.add(isCorrect ? 'correct' : 'incorrect', 'show');
        feedbackText.textContent = (isCorrect ? 'Correct! ' : 'Incorrect. ') + q.explanation;

        // Play sound for answer
        this.soundManager.play(isCorrect ? 'correct' : 'incorrect');

        // Update progress
        this.progress.questionsAnswered++;
        if (isCorrect) {
            this.progress.correctAnswers++;
            this.topicQuiz.score++;
        }

        const topicId = q.topicId;
        if (!this.progress.topicProgress[topicId]) {
            this.progress.topicProgress[topicId] = { correct: 0, total: 0 };
        }
        this.progress.topicProgress[topicId].total++;
        if (isCorrect) this.progress.topicProgress[topicId].correct++;

        this.updateStreak();
        this.saveProgress();
    }

    nextTopicQuestion() {
        if (this.topicQuiz.currentIndex < this.topicQuiz.questions.length - 1) {
            this.topicQuiz.currentIndex++;
            this.renderTopicQuestion();
        } else {
            // Show final score
            const container = document.getElementById('tab-quiz');
            const score = Math.round((this.topicQuiz.score / this.topicQuiz.questions.length) * 100);

            // Play appropriate sound based on score
            if (score >= 70) {
                this.soundManager.play('stars3');
            } else {
                this.soundManager.play('stars12');
            }

            container.innerHTML = `
                <div class="topic-quiz-container" style="text-align: center;">
                    <h3 style="margin-bottom: var(--spacing-lg);">Quiz Complete!</h3>
                    <div class="score-circle" style="margin: 0 auto var(--spacing-lg);">
                        <svg viewBox="0 0 100 100" style="width: 120px; height: 120px;">
                            <circle cx="50" cy="50" r="45" fill="none" stroke="var(--border-color)" stroke-width="8"/>
                            <circle cx="50" cy="50" r="45" fill="none" stroke="${score >= 70 ? 'var(--success)' : score >= 40 ? 'var(--warning)' : 'var(--error)'}" stroke-width="8" stroke-dasharray="283" stroke-dashoffset="${283 - (283 * score / 100)}" transform="rotate(-90 50 50)"/>
                        </svg>
                        <div class="score-text">
                            <span style="font-size: 1.5rem;">${score}%</span>
                        </div>
                    </div>
                    <p style="margin-bottom: var(--spacing-lg); color: var(--text-secondary);">You scored ${this.topicQuiz.score} out of ${this.topicQuiz.questions.length}</p>
                    <button class="btn btn-primary" onclick="app.soundManager.play('click'); app.renderTopicQuizTab(app.data.topicDetails[app.currentTopic] || app.getDefaultTopicDetail())">Try Again</button>
                </div>
            `;
        }
    }

    renderTopicFormulasTab(detail) {
        const container = document.getElementById('tab-formulas');
        let html = '';

        // Formulas
        if (detail.formulas && detail.formulas.length > 0) {
            html += '<div class="formula-section"><h3>Key Formulas</h3>';
            detail.formulas.forEach(formula => {
                html += `
                    <div class="formula-card">
                        <div class="formula-display">
                            <div class="formula">${formula.formula}</div>
                            <div class="formula-name">${formula.name}</div>
                        </div>
                        ${formula.notes ? `<div class="formula-notes">${formula.notes}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Mnemonics
        if (detail.mnemonics && detail.mnemonics.length > 0) {
            html += '<div class="formula-section"><h3>Memory Aids</h3>';
            detail.mnemonics.forEach(mnemonic => {
                html += `
                    <div class="mnemonic-card">
                        <div class="mnemonic-title">${mnemonic.title}</div>
                        <div class="mnemonic-content">${mnemonic.content}</div>
                        ${mnemonic.example ? `<div class="mnemonic-example">Example: ${mnemonic.example}</div>` : ''}
                    </div>
                `;
            });
            html += '</div>';
        }

        // Tips
        if (detail.tips && detail.tips.length > 0) {
            html += '<div class="formula-section"><h3>Exam Tips</h3>';
            detail.tips.forEach(tip => {
                html += `<div class="key-point">${tip}</div>`;
            });
            html += '</div>';
        }

        container.innerHTML = html || '<p style="color: var(--gray-500); text-align: center;">No formulas available for this topic.</p>';
    }

    getDefaultTopicDetail(topic) {
        return {
            explanation: [
                {
                    title: 'Overview',
                    content: [
                        { type: 'text', content: topic.description || 'Learn about this topic.' }
                    ]
                }
            ],
            examples: [],
            formulas: [],
            mnemonics: [],
            tips: []
        };
    }

    // ===== Quiz =====
    populateQuizCategories() {
        const select = document.getElementById('quizCategory');
        if (!select || !this.data.topics) return;

        select.innerHTML = '<option value="all">All Categories</option>' +
            this.data.topics.categories.map(cat =>
                `<option value="${cat.id}">${cat.name}</option>`
            ).join('');
    }

    startQuiz() {
        const category = document.getElementById('quizCategory').value;
        const level = document.getElementById('quizLevel').value;

        let questions = this.data.quizzes?.quizzes || [];

        if (category !== 'all') {
            questions = questions.filter(q => q.category === category);
        }
        if (level !== 'all') {
            questions = questions.filter(q => q.level === level);
        }

        if (questions.length === 0) {
            alert('No questions found for this selection.');
            return;
        }

        // Shuffle and limit to 10
        this.quiz.questions = this.shuffleArray(questions).slice(0, 10);
        this.quiz.currentIndex = 0;
        this.quiz.score = 0;
        this.quiz.answered = false;

        document.querySelector('.quiz-setup').style.display = 'none';
        document.getElementById('quizActive').style.display = 'block';
        document.getElementById('quizResults').style.display = 'none';

        this.renderQuestion();
    }

    renderQuestion() {
        const q = this.quiz.questions[this.quiz.currentIndex];
        const total = this.quiz.questions.length;

        document.getElementById('quizQuestionNum').textContent = `${this.quiz.currentIndex + 1} / ${total}`;
        document.getElementById('quizProgressFill').style.width = `${((this.quiz.currentIndex + 1) / total) * 100}%`;
        document.getElementById('quizQuestionText').textContent = q.question;

        const optionsContainer = document.getElementById('quizOptions');
        optionsContainer.innerHTML = q.options.map((opt, i) => `
            <button class="quiz-option" data-index="${i}" onclick="app.selectAnswer(${i})">
                ${String.fromCharCode(65 + i)}. ${opt}
            </button>
        `).join('');

        document.getElementById('quizFeedback').style.display = 'none';
        this.quiz.answered = false;
    }

    selectAnswer(index) {
        if (this.quiz.answered) return;
        this.quiz.answered = true;

        const q = this.quiz.questions[this.quiz.currentIndex];
        const isCorrect = index === q.correctAnswer;
        const options = document.querySelectorAll('.quiz-option');

        options.forEach((opt, i) => {
            opt.classList.add('disabled');
            if (i === q.correctAnswer) {
                opt.classList.add('correct');
            } else if (i === index && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });

        const feedback = document.getElementById('quizFeedback');
        const feedbackText = document.getElementById('quizFeedbackText');

        feedback.classList.remove('correct', 'incorrect');
        feedback.classList.add(isCorrect ? 'correct' : 'incorrect');
        feedbackText.textContent = (isCorrect ? 'Correct! ' : 'Incorrect. ') + q.explanation;
        feedback.style.display = 'block';

        // Play sound for answer
        this.soundManager.play(isCorrect ? 'correct' : 'incorrect');

        // Update progress
        this.progress.questionsAnswered++;
        if (isCorrect) {
            this.progress.correctAnswers++;
            this.quiz.score++;
        }

        // Update topic progress
        const topicId = q.topicId;
        if (!this.progress.topicProgress[topicId]) {
            this.progress.topicProgress[topicId] = { correct: 0, total: 0 };
        }
        this.progress.topicProgress[topicId].total++;
        if (isCorrect) this.progress.topicProgress[topicId].correct++;

        this.updateStreak();
        this.saveProgress();

        // Update button text for last question
        const nextBtn = document.getElementById('nextQuestion');
        nextBtn.textContent = this.quiz.currentIndex === this.quiz.questions.length - 1 ? 'See Results' : 'Next';
    }

    nextQuestion() {
        if (this.quiz.currentIndex < this.quiz.questions.length - 1) {
            this.quiz.currentIndex++;
            this.renderQuestion();
        } else {
            this.showQuizResults();
        }
    }

    showQuizResults() {
        document.getElementById('quizActive').style.display = 'none';
        document.getElementById('quizResults').style.display = 'block';

        const score = Math.round((this.quiz.score / this.quiz.questions.length) * 100);
        document.getElementById('finalScore').textContent = `${score}%`;

        const circle = document.getElementById('scoreCircle');
        const offset = 283 - (283 * score / 100);
        circle.style.strokeDashoffset = offset;

        // Play appropriate sound based on score
        if (score >= 70) {
            circle.style.stroke = '#4A6741'; // success green
            this.soundManager.play('stars3');
        } else if (score >= 40) {
            circle.style.stroke = '#9B7E4E'; // warning gold
            this.soundManager.play('stars12');
        } else {
            circle.style.stroke = '#8B3A3A'; // error red
            this.soundManager.play('stars12');
        }

        let message = '';
        if (score >= 90) message = 'Excellent work!';
        else if (score >= 70) message = 'Great job! Keep it up!';
        else if (score >= 50) message = 'Good effort! Keep practicing!';
        else message = 'Keep studying, you\'ll improve!';
        document.getElementById('resultsMessage').textContent = message;
    }

    resetQuiz() {
        document.querySelector('.quiz-setup').style.display = 'block';
        document.getElementById('quizActive').style.display = 'none';
        document.getElementById('quizResults').style.display = 'none';
        this.updateStats();
    }

    // ===== Flashcards =====
    populateFlashcardCategories() {
        const select = document.getElementById('flashcardCategory');
        if (!select || !this.data.topics) return;

        select.innerHTML = '<option value="all">All Categories</option>' +
            this.data.topics.categories.map(cat =>
                `<option value="${cat.id}">${cat.name}</option>`
            ).join('');
    }

    startFlashcards() {
        const category = document.getElementById('flashcardCategory').value;
        let cards = this.data.memoryAids?.flashcards || [];

        if (category !== 'all') {
            cards = cards.filter(c => c.category === category);
        }

        if (cards.length === 0) {
            alert('No flashcards found for this selection.');
            return;
        }

        this.flashcards.cards = cards;
        this.flashcards.currentIndex = 0;
        this.flashcards.flipped = false;

        document.querySelector('.flashcard-setup').style.display = 'none';
        document.getElementById('flashcardActive').style.display = 'block';

        this.renderFlashcard();
    }

    renderFlashcard() {
        const card = this.flashcards.cards[this.flashcards.currentIndex];
        const total = this.flashcards.cards.length;

        document.getElementById('flashcardCounter').textContent = `${this.flashcards.currentIndex + 1} / ${total}`;
        document.getElementById('flashcardFrontText').textContent = card.front;
        document.getElementById('flashcardBackText').textContent = card.back;

        document.getElementById('flashcard').classList.remove('flipped');
        this.flashcards.flipped = false;
    }

    flipFlashcard() {
        const flashcard = document.getElementById('flashcard');
        flashcard.classList.toggle('flipped');
        this.flashcards.flipped = !this.flashcards.flipped;
    }

    prevFlashcard() {
        if (this.flashcards.currentIndex > 0) {
            this.flashcards.currentIndex--;
            this.renderFlashcard();
        }
    }

    nextFlashcard() {
        if (this.flashcards.currentIndex < this.flashcards.cards.length - 1) {
            this.flashcards.currentIndex++;
            this.renderFlashcard();
        } else {
            document.querySelector('.flashcard-setup').style.display = 'block';
            document.getElementById('flashcardActive').style.display = 'none';
        }
    }

    // ===== Formulas =====
    renderFormulas() {
        const container = document.getElementById('formulasContainer');
        if (!container || !this.data.memoryAids) return;

        const formulas = this.data.memoryAids.formulas || [];

        container.innerHTML = formulas.map(formulaSection => `
            <div class="formula-card">
                <h3>${formulaSection.name}</h3>
                <div class="formula-list">
                    ${formulaSection.formulas.map(f => `
                        <div class="formula-item">
                            <div class="formula-name">${f.name}</div>
                            <div class="formula-expression">${f.formula}</div>
                            ${f.notes ? `<div class="formula-notes">${f.notes}</div>` : ''}
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    // ===== Progress =====
    renderProgress() {
        document.getElementById('questionsAnswered').textContent = this.progress.questionsAnswered;
        document.getElementById('correctAnswers').textContent = this.progress.correctAnswers;
        document.getElementById('studyStreak').textContent = `${this.progress.streak} day${this.progress.streak !== 1 ? 's' : ''}`;

        const byTopicContainer = document.getElementById('progressByTopic');
        const topicProgress = [];

        for (const [topicId, data] of Object.entries(this.progress.topicProgress)) {
            if (data.total > 0) {
                const topicName = this.findTopicName(topicId);
                const score = Math.round((data.correct / data.total) * 100);
                topicProgress.push({ name: topicName, score, ...data });
            }
        }

        if (topicProgress.length === 0) {
            byTopicContainer.innerHTML = '<p style="text-align: center; color: var(--gray-500);">Complete some quizzes to see your progress by topic.</p>';
            return;
        }

        byTopicContainer.innerHTML = topicProgress.map(tp => `
            <div class="topic-progress-item">
                <div class="topic-progress-header">
                    <span class="topic-progress-name">${tp.name}</span>
                    <span class="topic-progress-score">${tp.score}%</span>
                </div>
                <div class="topic-progress-bar">
                    <div class="topic-progress-fill" style="width: ${tp.score}%"></div>
                </div>
            </div>
        `).join('');
    }

    findTopicName(topicId) {
        for (const cat of this.data.topics?.categories || []) {
            const topic = cat.topics.find(t => t.id === topicId);
            if (topic) return topic.name;
        }
        return topicId;
    }

    // ===== Utilities =====
    shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
}

// Initialize the app
const app = new MathReviewer();
