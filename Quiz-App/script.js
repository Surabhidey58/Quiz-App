let timer;
let timeLeft = 10;
let timeSpent = []; // stores time per question
let selectedLevel = "";



console.log("script.js loaded");

const quizData = {
    easy: [
        {
            question: "What does CPU stand for?",
            options: [
                "Central Processing Unit",
                "Computer Personal Unit",
                "Central Program Utility",
                "Control Processing User"
            ],
            correct: 0
        },
        {
            question: "Which of the following is an output device?",
            options: [
                "Keyboard",
                "Mouse",
                "Monitor",
                "Scanner"
            ],
            correct: 2
        },
        {
            question: "Which data structure follows FIFO?",
            options: [
                "Stack",
                "Queue",
                "Tree",
                "Graph"
            ],
            correct: 1
        }
    ],

    medium: [
        {
            question: "Which normal form removes partial dependency?",
            options: ["1NF", "2NF", "3NF", "BCNF"],
            correct: 1
        },
        {
            question: "Which keyword is used to create an object in Java?",
            options: ["class", "new", "this", "object"],
            correct: 1
        },
        {
            question: "Which data structure is used in Depth First Search?",
            options: ["Queue", "Stack", "Array", "Heap"],
            correct: 1
        }
    ],

    hard: [
        {
            question: "Which scheduling algorithm may cause starvation?",
            options: ["FCFS", "Round Robin", "Priority Scheduling", "Multilevel Queue"],
            correct: 2
        },
        {
            question: "Which SQL join returns only matching records?",
            options: ["LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "INNER JOIN"],
            correct: 3
        },
        {
            question: "Which OOPS concept supports runtime polymorphism?",
            options: ["Overloading", "Inheritance", "Overriding", "Encapsulation"],
            correct: 2
        }
    ]
};

let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestions = quizData[selectedLevel];
    currentQuestionIndex = 0;
    score = 0;
    timeSpent = [];

    document.querySelector(".difficulty-wrapper").style.display = "none";
    document.getElementById("quiz-screen").style.display = "flex";

    loadQuestion();
}


function loadQuestion() {
    clearInterval(timer);

    timeLeft = 10;
    document.getElementById("time").innerText = timeLeft;

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("time").innerText = timeLeft;

        if (timeLeft === 0) {
            clearInterval(timer);
            timeSpent.push(10); // full time used
            currentQuestionIndex++;
            currentQuestionIndex < currentQuestions.length
                ? loadQuestion()
                : showResult();
        }
    }, 1000);

    const questionObj = currentQuestions[currentQuestionIndex];
    document.getElementById("question").innerText = questionObj.question;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    questionObj.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => checkAnswer(index);
        optionsDiv.appendChild(btn);
    });
}


function checkAnswer(selectedIndex) {
    clearInterval(timer);

    const correctIndex = currentQuestions[currentQuestionIndex].correct;
    timeSpent.push(10 - timeLeft);

    if (selectedIndex === correctIndex) {
        score++;
    }

    currentQuestionIndex++;

    // If there are more questions, load next
    if (currentQuestionIndex < currentQuestions.length) {
        loadQuestion();
    }
    // If this was the last question
    else {
        // Stop timer
        clearInterval(timer);

        // Disable options so user can't click again
        document
            .querySelectorAll(".options-container button")
            .forEach(btn => btn.disabled = true);

        // Show submit button
        document.getElementById("submit-btn").style.display = "block";
    }
}


function showResult() {
    document.getElementById("quiz-screen").style.display = "none";
    document.getElementById("result-screen").style.display = "flex";

    const total = currentQuestions.length;
    const correct = score;
    const wrong = total - score;

    const correctPercent = Math.round((correct / total) * 100);
    const wrongPercent = 100 - correctPercent;

    // Score heading
    document.getElementById("final-score").innerText =
        `You scored ${correct} out of ${total}`;

    // Message logic
    let message =
        correct === 0 ? "Better luck next time"
            : correct < total ? "Good job"
                : "Great job";

    document.getElementById("result-message").innerText = message;

    // Breakdown with percentages + time
    document.getElementById("breakdown").innerHTML = `
        Correct Answers: ${correct} (${correctPercent}%)<br>
        Incorrect Answers: ${wrong} (${wrongPercent}%)<br>
        Avg Time Per Question: ${(timeSpent.reduce((a,b)=>a+b) / total).toFixed(1)} s
    `;

    // Keep existing chart
    drawChart(correct, wrong);
}



function drawChart(correct, wrong) {
    const canvas = document.getElementById("chart");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const total = correct + wrong;
    const correctAngle = (correct / total) * Math.PI * 2;

    // Correct
    ctx.beginPath();
    ctx.moveTo(150,150);
    ctx.fillStyle = "#2ecc71";
    ctx.arc(150,150,100,0,correctAngle);
    ctx.fill();

    // Wrong
    ctx.beginPath();
    ctx.moveTo(150,150);
    ctx.fillStyle = "#e74c3c";
    ctx.arc(150,150,100,correctAngle,Math.PI*2);
    ctx.fill();
}

function selectDifficulty(level) {
    selectedLevel = level;
    document.getElementById("start-btn").disabled = false;
}
function submitQuiz() {
    clearInterval(timer);
    showResult();
}


