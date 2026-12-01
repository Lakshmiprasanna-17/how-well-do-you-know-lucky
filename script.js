import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getFirestore,
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";
// Firebase configuration

const firebaseConfig = {
    apiKey: "AIzaSyC1-s0KBLuI5xJfuWQoAdseD18u-zJ0NjA",
    authDomain: "how-well-do-you-know-lucky.firebaseapp.com",
    projectId: "how-well-do-you-know-lucky",
    storageBucket: "how-well-do-you-know-lucky.firebasestorage.app",
    messagingSenderId: "971659291176",
    appId: "1:971659291176:web:2caa0385dd15c3087fe31d",
    measurementId: "G-BWH5TFVKV5"

};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
// Quiz questions, options and correct answers

const questions = [
    {
        question: "What do I do in my free time?",
        options: ["Sleeping", "Playing", "Reading", "Watching TV"],
        answer: "B"
    },
    {
        question: "What is my favorite color?",
        options: ["Blue", "Red", "Green", "Yellow"],
        answer: "D"
    },
    {
        question: "What is my favorite food?",
        options: ["Panipuri", "Biriyani", "Chocolates", "Noodles"],
        answer: "A"
    },
    {
        question: "How many hours do I sleep in a day?",
        options: ["6 hours", "7 hours", "8 hours", "9 hours"],
        answer: "C"
    },
    {
        question: "What is my most favorite thing to do?",
        options: ["Gossipping", "Being silent", "Eating", "Irritating people"],
        answer: "A"
    },
    {
        question: "When was my birthday?",
        options: ["September 16", "September 17", "September 18", "September 19"],
        answer: "B"
    },
    {
        question: "What is my dream place to visit?",
        options: ["Paris", "Korea", "New York", "Switzerland"],
        answer: "A"
    },
    {
        question: "What do I like to wear mostly?",
        options: ["Minimalist", "Casual", "Formal", "Sporty"],
        answer: "B"
    },
    {
        question: "What flavour of ice cream do I like the most?",
        options: ["Chocolate", "Vanilla", "Butterscotch", "Mango"],
        answer: "C"
    },
    {
        question: "What is my favorite spot at uni?",
        options: ["Library", "Food Court", "Playground", "Classroom"],
        answer: "B"
    }
];

// Variables

let currentQuestion = 0;
let score = 0;
let playerName = "";
let selectedAnswer = null;

// HTML elements

const startButton = document.getElementById("start-btn");
const nextButton = document.getElementById("next-btn");

const welcomeScreen = document.getElementById("welcome-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionNumber = document.getElementById("question-number");
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const feedback = document.getElementById("feedback");

// Start Quiz

startButton.addEventListener("click", function () {

    playerName = document.getElementById("player-name").value.trim();

    if (playerName === "") {
        alert("Please enter your name!");
        return;
    }

    welcomeScreen.style.display = "none";
    quizScreen.style.display = "block";

    showQuestion();
    document.body.className = "quiz-background";
});
document.getElementById("player-name").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("start-btn").click();
    }
});
// Display Question

function showQuestion() {

    selectedAnswer = null;
    feedback.textContent = "";

    questionNumber.textContent =
        "Question " + (currentQuestion + 1) + " of " + questions.length;
    progressBar.style.width =
    ((currentQuestion + 1) / questions.length) * 100 + "%";

    questionText.textContent =
        questions[currentQuestion].question;

    optionsContainer.innerHTML = "";

    const options = questions[currentQuestion].options;

    options.forEach(function (option, index) {

        const button = document.createElement("button");

        const letter = String.fromCharCode(65 + index);

        button.textContent = letter + ". " + option;
        button.classList.add("option");

        button.addEventListener("click", function () {

            selectedAnswer = letter;

            const allOptions =
                document.querySelectorAll(".option");

            allOptions.forEach(function (item) {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

        });

        optionsContainer.appendChild(button);

    });

    nextButton.textContent =
        currentQuestion === questions.length - 1 ? "Submit Quiz" : "Next";
}

// Next Question
nextButton.addEventListener("click", function () {

    if (selectedAnswer === null) {
        alert("Please select an answer!");
        return;
    }

    // Confirmation before final submission
    if (currentQuestion === questions.length - 1) {
        const confirmSubmit = confirm(
            "Are you sure you want to submit your quiz? 💗"
        );

        if (!confirmSubmit) {
            return;
        }
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

// Display Final Result

function showResult() {

    quizScreen.style.display = "none";
    resultScreen.style.display = "block";
    document.body.className = "result-background";

    const percentage = (score / questions.length) * 100;

    let grade;
    let message;

    if (percentage === 100) {
        grade = "A+";
        message = "Are you my diary? How do you know me so well? 🤍";
    } else if (percentage >= 90) {
        grade = "A";
        message = "Impressive! You know me so well! ❤️";
    } else if (percentage >= 80) {
        grade = "B";
        message = "You are one of my closest friends! 🩷";
    } else if (percentage >= 70) {
        grade = "C";
        message = "Nice try! There's still more to learn. 🩵";
    } else if (percentage >= 60) {
        grade = "D";
        message = "Time to know Lucky a little better. 💚";
    } else {
        grade = "E";
        message = "Better luck next time! 🤎";
    }

    document.getElementById("result-name").textContent =
        "Player: " + playerName;

    document.getElementById("result-score").textContent =
        "Score: " + score + "/" + questions.length;

    document.getElementById("result-percentage").textContent =
        "Percentage: " + percentage + "%";

    document.getElementById("result-grade").textContent =
        "Grade: " + grade;

    document.getElementById("result-message").textContent =
        message;
        // Save quiz result to Firebase

    addDoc(collection(db, "quizResults"), {
        playerName: playerName,
        score: score,
        percentage: percentage,
        grade: grade,
        createdAt: serverTimestamp()
    })
    .then(() => {
        console.log("Quiz result saved successfully!");
    })
    .catch((error) => {
        console.error("Error saving quiz result:", error);
    });
}
