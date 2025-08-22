// Quiz data
const questions = [
    {
        id: 1,
        category: "Science",
        question: "What is the chemical symbol for gold?",
        options: ["Go", "Gd", "Au", "Ag"],
        correct: 2,
        explanation: "Au comes from the Latin word 'aurum', meaning gold."
    },
    {
        id: 2,
        category: "Geography",
        question: "Which is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3,
        explanation: "The Pacific Ocean covers about 46% of the world's water surface."
    },
    {
        id: 3,
        category: "History",
        question: "In which year did World War II end?",
        options: ["1944", "1945", "1946", "1947"],
        correct: 1,
        explanation: "World War II ended in 1945 with Japan's surrender in September."
    },
    {
        id: 4,
        category: "Science",
        question: "What is the speed of light in vacuum?",
        options: ["300,000 km/s", "299,792,458 m/s", "186,000 miles/s", "All of the above"],
        correct: 3,
        explanation: "All these values represent the same speed of light, just in different units."
    },
    {
        id: 5,
        category: "Literature",
        question: "Who wrote the novel '1984'?",
        options: ["Aldous Huxley", "George Orwell", "Ray Bradbury", "Kurt Vonnegut"],
        correct: 1,
        explanation: "George Orwell published '1984' in 1949, depicting a dystopian future."
    },
    {
        id: 6,
        category: "Mathematics",
        question: "What is the value of π (pi) to two decimal places?",
        options: ["3.14", "3.15", "3.13", "3.16"],
        correct: 0,
        explanation: "π (pi) is approximately 3.14159..., so 3.14 to two decimal places."
    },
    {
        id: 7,
        category: "Geography",
        question: "What is the capital of Australia?",
        options: ["Sydney", "Melbourne", "Canberra", "Brisbane"],
        correct: 2,
        explanation: "Canberra is the capital city of Australia, located between Sydney and Melbourne."
    },
    {
        id: 8,
        category: "Science",
        question: "Which planet is known as the 'Red Planet'?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        explanation: "Mars is called the Red Planet due to iron oxide (rust) on its surface."
    },
    {
        id: 9,
        category: "History",
        question: "Who was the first person to walk on the moon?",
        options: ["Buzz Aldrin", "Neil Armstrong", "John Glenn", "Alan Shepard"],
        correct: 1,
        explanation: "Neil Armstrong was the first person to walk on the moon on July 20, 1969."
    },
    {
        id: 10,
        category: "Literature",
        question: "Which Shakespeare play features the character Hamlet?",
        options: ["Macbeth", "Romeo and Juliet", "Hamlet", "Othello"],
        correct: 2,
        explanation: "Hamlet is the protagonist of Shakespeare's tragedy 'Hamlet, Prince of Denmark'."
    }
];

// Quiz state
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 30;
let timerInterval;
let selectedAnswer = null;
let userAnswers = [];

// DOM elements
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultsScreen = document.getElementById('results-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const nextBtn = document.getElementById('next-btn');

const questionCounter = document.getElementById('question-counter');
const categoryBadge = document.getElementById('category-badge');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const explanationContainer = document.getElementById('explanation-container');
const explanationText = document.getElementById('explanation-text');
const progressFill = document.getElementById('progress-fill');
const timerText = document.getElementById('timer-text');
const timerProgress = document.getElementById('timer-progress');

const correctCount = document.getElementById('correct-count');
const incorrectCount = document.getElementById('incorrect-count');
const finalScore = document.getElementById('final-score');
const scoreMessage = document.getElementById('score-message');
const correctAnswers = document.getElementById('correct-answers');
const accuracyPercentage = document.getElementById('accuracy-percentage');

// Event listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', restartQuiz);
nextBtn.addEventListener('click', nextQuestion);

// Initialize quiz
function startQuiz() {
    showScreen('quiz');
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    loadQuestion();
}

function restartQuiz() {
    showScreen('start');
    currentQuestionIndex = 0;
    score = 0;
    userAnswers = [];
    selectedAnswer = null;
    clearInterval(timerInterval);
}

function showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    if (screenName === 'start') {
        startScreen.classList.add('active');
    } else if (screenName === 'quiz') {
        quizScreen.classList.add('active');
    } else if (screenName === 'results') {
        resultsScreen.classList.add('active');
    }
}

function loadQuestion() {
    const question = questions[currentQuestionIndex];
    selectedAnswer = null;
    
    // Update question info
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    categoryBadge.textContent = question.category;
    categoryBadge.className = `category-badge ${question.category.toLowerCase()}`;
    questionText.textContent = question.question;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Load options
    optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'option';
        optionElement.innerHTML = `
            <span>${option}</span>
            <span class="option-icon"></span>
        `;
        optionElement.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(optionElement);
    });
    
    // Hide explanation
    explanationContainer.classList.add('hidden');
    
    // Start timer
    startTimer();
    
    // Update score display
    updateScoreDisplay();
}

function selectAnswer(answerIndex) {
    if (selectedAnswer !== null) return;
    
    selectedAnswer = answerIndex;
    userAnswers.push(answerIndex);
    clearInterval(timerInterval);
    
    const question = questions[currentQuestionIndex];
    const options = document.querySelectorAll('.option');
    
    // Disable all options
    options.forEach(option => option.classList.add('disabled'));
    
    // Show correct/incorrect styling
    options.forEach((option, index) => {
        const iconSpan = option.querySelector('.option-icon');
        if (index === question.correct) {
            option.classList.add('correct');
            iconSpan.textContent = '✓';
        } else if (index === selectedAnswer && selectedAnswer !== question.correct) {
            option.classList.add('incorrect');
            iconSpan.textContent = '✗';
        }
    });
    
    // Update score
    if (answerIndex === question.correct) {
        score++;
    }
    
    // Show explanation
    explanationText.textContent = question.explanation;
    explanationContainer.classList.remove('hidden');
    
    // Update score display
    updateScoreDisplay();
}

function nextQuestion() {
    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        loadQuestion();
    } else {
        showResults();
    }
}

function startTimer() {
    timeLeft = 30;
    timerText.textContent = timeLeft;
    timerText.classList.remove('warning');
    
    // Reset timer circle
    timerProgress.style.strokeDashoffset = '0';
    
    timerInterval = setInterval(() => {
        timeLeft--;
        timerText.textContent = timeLeft;
        
        // Update timer circle
        const circumference = 157; // 2 * π * 25
        const offset = circumference - (timeLeft / 30) * circumference;
        timerProgress.style.strokeDashoffset = offset;
        
        // Add warning style when time is low
        if (timeLeft <= 5) {
            timerText.classList.add('warning');
        }
        
        // Auto-select when time runs out
        if (timeLeft === 0) {
            clearInterval(timerInterval);
            if (selectedAnswer === null) {
                // Auto-select a random wrong answer or the first option
                const question = questions[currentQuestionIndex];
                let autoAnswer = 0;
                if (autoAnswer === question.correct && question.options.length > 1) {
                    autoAnswer = 1;
                }
                selectAnswer(autoAnswer);
            }
        }
    }, 1000);
}

function updateScoreDisplay() {
    const incorrect = currentQuestionIndex + 1 - score - (selectedAnswer === null ? 1 : 0);
    correctCount.textContent = score;
    incorrectCount.textContent = Math.max(0, incorrect);
}

function showResults() {
    showScreen('results');
    
    // Calculate results
    const percentage = Math.round((score / questions.length) * 100);
    
    // Update final score
    finalScore.textContent = `${score}/${questions.length}`;
    correctAnswers.textContent = score;
    accuracyPercentage.textContent = `${percentage}%`;
    
    // Set score message and styling
    let message, messageClass;
    if (percentage >= 80) {
        message = "Excellent! 🎉";
        messageClass = "excellent";
    } else if (percentage >= 60) {
        message = "Good job! 👍";
        messageClass = "good";
    } else if (percentage >= 40) {
        message = "Not bad! 👌";
        messageClass = "average";
    } else {
        message = "Keep practicing! 💪";
        messageClass = "poor";
    }
    
    scoreMessage.textContent = message;
    scoreMessage.className = `score-message ${messageClass}`;
}

// Initialize the quiz on page load
document.addEventListener('DOMContentLoaded', () => {
    showScreen('start');
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (quizScreen.classList.contains('active') && selectedAnswer === null) {
        const options = document.querySelectorAll('.option');
        if (e.key >= '1' && e.key <= '4') {
            const optionIndex = parseInt(e.key) - 1;
            if (optionIndex < options.length) {
                selectAnswer(optionIndex);
            }
        }
    }
    
    if (e.key === 'Enter') {
        if (startScreen.classList.contains('active')) {
            startQuiz();
        } else if (explanationContainer && !explanationContainer.classList.contains('hidden')) {
            nextQuestion();
        } else if (resultsScreen.classList.contains('active')) {
            restartQuiz();
        }
    }
});

// Add visual feedback for button interactions
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousedown', () => {
        btn.style.transform = 'translateY(0px) scale(0.98)';
    });
    
    btn.addEventListener('mouseup', () => {
        btn.style.transform = '';
    });
    
    btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
    });
});

// Add option hover sound effect simulation
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('option') || e.target.closest('.option')) {
        // Visual feedback for option selection
        const option = e.target.classList.contains('option') ? e.target : e.target.closest('.option');
        option.style.transform = 'scale(0.98)';
        setTimeout(() => {
            option.style.transform = '';
        }, 150);
    }
});