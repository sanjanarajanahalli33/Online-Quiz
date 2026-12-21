const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["Java", "CSS", "Python", "C++"],
        answer: 1
    },
    {
        question: "Which language makes websites interactive?",
        options: ["HTML", "CSS", "JavaScript", "SQL"],
        answer: 2
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: 2
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    }
];

let currentQuestion = 0;
let score = 0;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

function showQuestion() {
    const quiz = document.querySelector(".quiz-container");
    const q = questions[currentQuestion];

    quiz.innerHTML = `
        <h2>Question ${currentQuestion + 1} of ${questions.length}</h2>
        <h3>${q.question}</h3>
        <div id="options"></div>
    `;

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;
        button.style.display = "block";
        button.style.margin = "10px auto";
        button.style.width = "100%";
        button.onclick = () => checkAnswer(index);

        document.getElementById("options").appendChild(button);
    });
}

function checkAnswer(selected) {
    if (selected === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".quiz-container").innerHTML = `
        <h1>Quiz Completed!</h1>
        <h2>Your Score: ${score}/${questions.length}</h2>
        <button onclick="startQuiz()">Restart Quiz</button>
    `;
}