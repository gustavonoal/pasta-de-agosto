document.addEventListener('DOMContentLoaded', () => {
    const currentLevelEl = document.getElementById('current-level');
    const currentMoneyEl = document.getElementById('current-money');
    const questionTextEl = document.getElementById('question-text');
    const optionsArea = document.getElementById('options-area');
    const optionButtons = document.querySelectorAll('.option-btn'); // Corrigido
    const startGameBtn = document.getElementById('start-game-btn');
    const messageBox = document.getElementById('message-box');
    const messageText = document.getElementById('message-text');
    const closeMessageBtn = document.getElementById('close-message-btn');
    const questions = [{
        question: 'Qual é a capital de Brasil?',
        options: ['Rio de Janeiro', 'Brasília', 'São Paulo', 'Salvador'],
        correctAnswer: 'Brasília', // Corrigido
        level: 1,
        moneyValue: 1000
    }, {
        question: 'Quantos dias tem uma semana?',
        options: ['5', '6', '7', '8'],
        correctAnswer: '7',
        level: 1,
        moneyValue: 2000
    }, {
        question: "Qual animal é conhecido como o 'Rei da Selva'?",
        options: ['Tigre', 'Leão', 'Elefante', 'Gorila'],
        correctAnswer: 'Leão',
        level: 1,
        moneyValue: 3000
    }, {
        question: 'Qual é o maior oceano do mundo?',
        options: ['Oceano Atlântico', 'Oceano Índico', 'Oceano Pacífico', 'Oceano Ártico'],
        correctAnswer: 'Oceano Pacífico',
        level: 2,
        moneyValue: 5000
    }, {
        question: 'Quem pintou a Mona Lisa?',
        options: ['Vicent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'],
        correctAnswer: 'Leonardo da Vinci', // Corrigido
        level: 2,
        moneyValue: 10000
    }, {
        question: 'Qual o nome da montanha mais alta do mundo?',
        options: ['K2', 'Monte Everest', 'Monte Fuji', 'Kilimanjaro'],
        correctAnswer: 'Monte Everest', // Corrigido
        level: 2,
        moneyValue: 15000
    }, {
        question: 'Qual é o elemento químico com o símbolo "Fe"?',
        options: ['Flúor', 'Ferro', 'Fósforo', 'Frâncio'],
        correctAnswer: 'Ferro',
        level: 3,
        moneyValue: 25000
    }, {
        question: 'Em que ano a Segunda Guerra Mundial terminou?',
        options: ['1942', '1945', '1950', '1939'],
        correctAnswer: '1945',
        level: 3,
        moneyValue: 50000
    }, {
        question: 'Qual país tem a maior população do mundo?',
        options: ['Índia', 'Estados Unidos', 'China', 'Indonésia'],
        correctAnswer: 'Índia', // Corrigido
        level: 3,
        moneyValue: 75000
    }, {
        question: 'Qual é a capital da Austrália?',
        options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'],
        correctAnswer: 'Canberra',
        level: 4,
        moneyValue: 200000
    }, {
        question: 'Qual é o menor país do mundo?',
        options: ['Mônaco', 'Nauru', 'Vaticano', 'San Marino'],
        correctAnswer: 'Vaticano',
        level: 4,
        moneyValue: 250000
    }, {
        question: 'Quem escreveu "Dom Quixote"?',
        options: ['William Shakespeare', 'Miguel de Cervantes', 'Gabriel García', 'Machado de Assis'], // Corrigido
        correctAnswer: 'Miguel de Cervantes', // Corrigido
        level: 4,
        moneyValue: 500000
    }, {
        question: 'Qual é a velocidade da luz no vácuo?',
        options: ['300.000 km/s', '150.000 km/s', '500.000 km/s', '1.000.000 km/s'],
        correctAnswer: '300.000 km/s',
        level: 5,
        moneyValue: 1000000
    }, ];
    let currentLevel = 1;
    let currentMoney = 0;
    let currentQuestionIndex = 0;
    let shuffledQuestions = [];
    let gameActive = false;

    function showMessage(message) {
        messageText.textContent = message;
        messageBox.style.display = 'flex';
    }

    function hideMessage() {
        messageBox.style.display = 'none';
    }

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1)); // Corrigido
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function prepareQuestionsForLevel() {
        const levelQuestions = questions.filter(q => q.level === currentLevel);
        shuffledQuestions = shuffleArray(levelQuestions);
        currentQuestionIndex = 0; // Corrigido
    }

    function updateGameInfo() {
        currentLevelEl.textContent = currentLevel;
        currentMoneyEl.textContent = `R$${currentMoney.toLocaleString('pt-BR')}`;
    }

    function displayQuestion() {
        if (currentQuestionIndex < shuffledQuestions.length) {
            const question = shuffledQuestions[currentQuestionIndex];
            questionTextEl.textContent = question.question; // Corrigido
            const shuffledOptions = shuffleArray([...question.options]);
            optionButtons.forEach((button, index) => {
                button.textContent = shuffledOptions[index];
                button.classList.remove('correct', 'incorrect');
                button.disabled = false;
            });
        } else {
            advanceLevel();
        }
    }

    function checkAnswer(selectedAnswer) {
        if (!gameActive) return;
        const currentQuestion = shuffledQuestions[currentQuestionIndex];
        const isCorrect = (selectedAnswer === currentQuestion.correctAnswer); // Corrigido
        optionButtons.forEach(button => button.disabled = true);
        optionButtons.forEach(button => {
            if (button.textContent === currentQuestion.correctAnswer) {
                button.classList.add('correct');
            } else if (button.textContent === selectedAnswer && !isCorrect) { // Corrigido
                button.classList.add('incorrect');
            }
        });
        setTimeout(() => {
            if (isCorrect) {
                currentMoney += currentQuestion.moneyValue;
                updateGameInfo();
                showMessage(`Correto! Você ganhou R$ ${currentQuestion.moneyValue.toLocaleString('pt-BR')}!`);
                currentQuestionIndex++;
                setTimeout(() => {
                    hideMessage();
                    if (gameActive) {
                        displayQuestion();
                    }
                }, 2000); // Corrigido
            } else {
                showMessage(`Incorreto! A resposta era "${currentQuestion.correctAnswer}". Fim de Jogo! Você terminou com R$ ${currentMoney.toLocaleString('pt-BR')}.`); // Corrigido
                endGame();
            }
        }, 1500);
    }

    function advanceLevel() {
        currentLevel++;
        if (currentLevel > 5) {
            showMessage(`Parabéns! Você se tornou um milionário! Você terminou com R$ ${currentMoney.toLocaleString('pt-BR')}!`); // Corrigido
            endGame();
        } else {
            showMessage(`Parabéns! Avançando para o Nível ${currentLevel}!`);
            prepareQuestionsForLevel();
            updateGameInfo();
            setTimeout(() => {
                hideMessage();
                displayQuestion();
            }, 2000);
        }
    }

    function endGame() {
        gameActive = false;
        optionButtons.forEach(button => button.disabled = true);
        startGameBtn.textContent = 'Reiniciar Jogo';
        startGameBtn.classList.add('primary');
        showMessage(`Fim de Jogo! Você terminou com R$ ${currentMoney.toLocaleString('pt-BR')}.`);
    }

    function startGame() {
        currentLevel = 1;
        currentMoney = 0;
        currentQuestionIndex = 0;
        gameActive = true;
        updateGameInfo();
        prepareQuestionsForLevel();
        displayQuestion();
        optionButtons.forEach(button => { // Corrigido
            button.classList.remove('correct', 'incorrect');
            button.disabled = false;
        });
        startGameBtn.textContent = 'Começar Jogo'; // Corrigido
        startGameBtn.classList.remove('primary'); // Corrigido
        hideMessage();
    }
    
    startGameBtn.addEventListener('click', startGame);
    optionButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            checkAnswer(e.target.textContent);
        });
    });
    closeMessageBtn.addEventListener('click', hideMessage);
    messageBox.addEventListener('click', (e) => {
        if (e.target === messageBox) {
            hideMessage();
        }
    });

    updateGameInfo();
    optionButtons.forEach(button => button.disabled = true);
});