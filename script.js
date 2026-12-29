const questions = [
    {
        question: "Начнём с протого: моё отчество?",
        options: ["Григорьевич", "Алексеевич", "Александрович", "Егорович"],
        correct: 1,
        correctReply: "Начало положено, молодец, дальше меньше",
        wrongReply: "Есть вероятность что ты работаешь в моей больнице"
    },
    {
        question: "Сколько раз я ездил на республику на математике и сколько раз брал там диплом?",
        options: ["3/1", "2/1", "3/0", "2/0"],
        correct: 0,
        correctReply: "Правильно, хотя хотелось бы 3/3",
        wrongReply: "Не-а, был целых 3, но взял всего раз"
    },
    {
        question: "Какой мой любимый фрукт на новогоднем столе?",
        options: ["Мандарины", "Ананас", "Киви", "Обожаю всё"],
        correct: 3,
        correctReply: "Ну тут очевидно было",
        wrongReply: "Как в здравом уме вообще можно выбрать что-то одно?"
    },
    {
        question: "Сколько конструкторов висит у меня на стене?",
        options: ["1", "3", "5", "7"],
        correct: 2,
        correctReply: "Будем считать тебе повезло",
        wrongReply: "Не верно: две Феррари, Рэд Бул, Бугатти и Макларен"
    },
    {
        question: "Какой последний элемент я научился делать на турнике?",
        options: ["360", "Импульсо", "Внутряк", "Подтягивание на одной"],
        correct: 1,
        correctReply: "Именно! Хотя и подтягивание на одной научился тоже недавно",
        wrongReply: "Не-а, импульсо, а первое и третье вообще не умею"
    },
    {
        question: "В какой день я научился делать сальто?",
        options: ["4 августа", "17 августа", "30 августа", "4 сентября"],
        correct: 2,
        correctReply: "Лучший день в моей жизни",
        wrongReply: "Эту дату знать надо, она вторая по важности после нового года"
    },
    {
        question: "Какой мой любимый новогодний фильм?",
        options: ["Один дома", "Гринч", "Гарри Поттер", "Ирония судьбы"],
        correct: 0,
        correctReply: "Ну что сказать, база",
        wrongReply: "Ну что сказать, база"
    },
    {
        question: "Какая моя любимая плюшевая игрушка?",
        options: ["Человек паук", "Крипер", "Моль", "Гусь"],
        correct: 2,
        correctReply: "Дааа, самое дорогое что у меня есть",
        wrongReply: "Как можно не знать этой легендарной моли.."
    },
    {
        question: "Когда я впервые заинтересовался формулой 1?",
        options: ["Сентябрь 2025", "Октябрь 2025", "Ноябрь 2025", "Декабрь 2025"],
        correct: 2,
        correctReply: "Агась, первой гонкой был Гран При Сан Паулу",
        wrongReply: "Не-а, с ноября начался этот период"
    },
    {
        question: "И последний, самый сложный вопрос: чему равен tg(π/3)",
        options: ["1", "√3", "1/√3", "√2/2"],
        correct: 1,
        correctReply: "Ну хоть тут повезло, поздравляю",
        wrongReply: "Осуждаю, такое знать надо"
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById('start-screen');
const startBtn = document.getElementById('start-btn');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackText = document.getElementById('feedback-text');
const nextBtn = document.getElementById('next-btn');
const questionCounter = document.getElementById('question-counter');
const scoreCounter = document.getElementById('score-counter');
const progressFill = document.getElementById('progress-fill');

// Генерация большого количества снежинок
function createSnowflakes() {
    const container = document.getElementById('snowflakes');
    const symbols = ['❅', '❆', '❄', '•'];
    const count = 100; // Количество снежинок

    for (let i = 0; i < count; i++) {
        const flake = document.createElement('div');
        flake.className = 'snowflake';
        flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        
        flake.style.left = `${Math.random() * 100}%`;
        flake.style.fontSize = `${Math.random() * 14 + 15}px`;
        flake.style.opacity = `${Math.random() * 0.5 + 0.4}`;
        
        const fallDuration = Math.random() * 7 + 6; // от 6 до 13 сек
        const shakeDuration = Math.random() * 3 + 2; // от 2 до 5 сек
        const delay = Math.random() * 10;
        
        flake.style.animationDuration = `${fallDuration}s, ${shakeDuration}s`;
        flake.style.animationDelay = `-${delay}s, -${Math.random() * 3}s`;
        
        container.appendChild(flake);
    }
}

// Генератор звуков
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playSound(type) {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const now = audioCtx.currentTime;

    if (type === 'start') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.15);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
    } else if (type === 'correct') {
        const notes = [523.25, 783.99];
        notes.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now + i * 0.12);
            gain.gain.setValueAtTime(0.2, now + i * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.35);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + i * 0.12);
            osc.stop(now + i * 0.12 + 0.35);
        });
    } else if (type === 'wrong') {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, now);
        osc.frequency.linearRampToValueAtTime(120, now + 0.3);
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.35);
    } else if (type === 'finish') {
        const fanfare = [523.25, 659.25, 783.99, 1046.50];
        fanfare.forEach((freq, i) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now + i * 0.12);
            gain.gain.setValueAtTime(0.2, now + i * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.5);
            osc.connect(gain);
            gain.connect(audioCtx.destination);
            osc.start(now + i * 0.12);
            osc.stop(now + i * 0.12 + 0.5);
        });
    }
}

startBtn.addEventListener('click', () => {
    playSound('start');
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    loadQuestion();
});

function loadQuestion() {
    nextBtn.classList.add('hidden');
    feedbackText.classList.add('hidden');
    feedbackText.className = 'feedback-text hidden';
    optionsContainer.innerHTML = '';

    const currentQuestion = questions[currentQuestionIndex];
    questionText.textContent = currentQuestion.question;
    questionCounter.textContent = `🎄 Вопрос ${currentQuestionIndex + 1} из ${questions.length}`;
    scoreCounter.textContent = `Мандаринки: ${score} 🍊`;
    progressFill.style.width = `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectAnswer(index, button));
        optionsContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex, selectedButton) {
    const currentQuestion = questions[currentQuestionIndex];
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === currentQuestion.correct) {
        selectedButton.classList.add('correct');
        score++;
        scoreCounter.textContent = `Мандаринки: ${score} 🍊`;
        feedbackText.textContent = `✅ ${currentQuestion.correctReply}`;
        feedbackText.className = 'feedback-text correct-msg';
        playSound('correct');
    } else {
        selectedButton.classList.add('wrong');
        buttons[currentQuestion.correct].classList.add('correct');
        feedbackText.textContent = `❌ ${currentQuestion.wrongReply}`;
        feedbackText.className = 'feedback-text wrong-msg';
        playSound('wrong');
    }

    nextBtn.classList.remove('hidden');
    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = 'Забрать подарки (итоги) 🎁';
    } else {
        nextBtn.textContent = 'Го некст ➔';
    }
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResults();
    }
});

function showResults() {
    playSound('finish');
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    document.getElementById('final-score').textContent = `${score} / ${questions.length}`;
    const resultMessage = document.getElementById('result-message');

    if (score === 10) {
        resultMessage.textContent = "🎅 Ты просто босс, я восхищён";
    } else if (score >= 7) {
        resultMessage.textContent = "🥂 Ты срожался достойно, за это можно выпить";
    } else if (score >= 4) {
        resultMessage.textContent = "🍊 Прикинь я проиграл, чуть-чуть не хватило";
    } else {
        resultMessage.textContent = "❄️ Ну хотя бы попытка была, и на том спасибо";
    }
}

createSnowflakes();