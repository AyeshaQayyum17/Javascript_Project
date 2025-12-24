const quizData = [
    {
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language"
        ],
        answer: 0
    },
    {
        question: "CSS is used for?",
        options: ["Styling", "Programming", "Database"],
        answer: 0
    },
    {
        question: "JavaScript is used for?",
        options: ["Logic", "Design", "Markup"],
        answer: 0
    }
];

let index = 0;
let score = 0;

const welcomeScreen = document.getElementById("welcomeScreen");
const quizScreen = document.getElementById("quizScreen");
const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultEl = document.getElementById("result");

function startQuiz() {
    welcomeScreen.style.display = "none";
    quizScreen.style.display = "block";
    loadQuestion();
}

function loadQuestion() {
    questionEl.innerHTML = quizData[index].question;
    answersEl.innerHTML = "";

    quizData[index].options.forEach((option, i) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(i);
        answersEl.appendChild(btn);
    });
}

function checkAnswer(selected) {
    if (selected === quizData[index].answer) {
        score++;
    }
    nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
    index++;
    nextBtn.style.display = "none";

    if (index < quizData.length) {
        loadQuestion();
    } else {
        questionEl.style.display = "none";
        answersEl.style.display = "none";
        resultEl.innerHTML = `🎉 Your Score: ${score}/${quizData.length}`;
    }
});
