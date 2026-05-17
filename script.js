// =======================
// QUIZ APP
// =======================

const questions = [

    {
        question: "Which language is used for web styling?",
        answers: ["HTML", "CSS", "Python", "Java"],
        correct: "CSS"
    },

    {
        question: "Which language is used for web interactivity?",
        answers: ["JavaScript", "C++", "SQL", "Java"],
        correct: "JavaScript"
    },

    {
        question: "Which tag is used for headings in HTML?",
        answers: ["<p>", "<div>", "<h1>", "<span>"],
        correct: "<h1>"
    }
];

let currentQuestion = 0;

let score = 0;

const questionElement = document.getElementById("question");

const answersElement = document.getElementById("answers");

const nextBtn = document.getElementById("nextBtn");

const scoreElement = document.getElementById("score");


// Load Question
function loadQuestion() {

    const current = questions[currentQuestion];

    questionElement.innerText = current.question;

    answersElement.innerHTML = "";

    current.answers.forEach(answer => {

        const button = document.createElement("button");

        button.innerText = answer;

        button.classList.add("answer-btn");

        button.onclick = () => checkAnswer(answer);

        answersElement.appendChild(button);
    });
}


// Check Answer
function checkAnswer(answer) {

    if(answer === questions[currentQuestion].correct) {

        score++;
    }

    nextBtn.style.display = "block";
}


// Next Question
nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length) {

        loadQuestion();

        nextBtn.style.display = "none";
    }
    else {

        questionElement.innerText = "Quiz Completed!";

        answersElement.innerHTML = "";

        nextBtn.style.display = "none";

        scoreElement.innerText =
            `Your Score: ${score} / ${questions.length}`;
    }
});


// Initial Load
loadQuestion();

nextBtn.style.display = "none";



// =======================
// FETCH API DATA
// =======================

async function getJoke() {

    const jokeElement = document.getElementById("joke");

    jokeElement.innerText = "Loading joke...";

    try {

        const response = await fetch(
            "https://official-joke-api.appspot.com/random_joke"
        );

        const data = await response.json();

        jokeElement.innerText =
            `${data.setup} - ${data.punchline}`;

    }
    catch(error) {

        jokeElement.innerText =
            "Failed to fetch joke. Please try again.";
    }
}