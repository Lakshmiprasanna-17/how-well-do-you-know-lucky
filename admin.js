

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
    getFirestore,
    collection,
    getDocs,
    query,
    orderBy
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
const auth = getAuth(app);
const db = getFirestore(app);

// Google sign-in
const provider = new GoogleAuthProvider();

// HTML elements
const loginButton = document.getElementById("login-btn");
const loginStatus = document.getElementById("login-status");
const resultsContainer = document.getElementById("results-container");

const refreshButton = document.getElementById("refresh-btn");
const logoutButton = document.getElementById("logout-btn");

// Display saved results
async function loadResults() {

    loginStatus.textContent = "Loading quiz results...";

    try {

        const resultsQuery = query(
            collection(db, "quizResults"),
            orderBy("createdAt", "desc")
        );

        const querySnapshot = await getDocs(resultsQuery);

        resultsContainer.replaceChildren();

        if (querySnapshot.empty) {
            loginStatus.textContent = "No quiz results yet!";
            return;
        }

        loginStatus.textContent =
            "Total players: " + querySnapshot.size;

        querySnapshot.forEach((doc) => {

            const result = doc.data();

            const card = document.createElement("div");
            card.classList.add("result-card");

            const name = document.createElement("h3");
            name.textContent = result.playerName;

            const score = document.createElement("p");
            score.textContent = "Score: " + result.score + "/10";

            const percentage = document.createElement("p");
            percentage.textContent =
                "Percentage: " + result.percentage + "%";

            const grade = document.createElement("p");
            grade.textContent = "Grade: " + result.grade;

            const date = document.createElement("p");
            date.textContent = result.createdAt
                ? result.createdAt.toDate().toLocaleString()
                : "Date unavailable";

            card.append(name, score, percentage, grade, date);

            resultsContainer.appendChild(card);

        });

    } catch (error) {

        console.error("Error loading results:", error);

        loginStatus.textContent =
            "Could not load results. Please check Console.";

    }
}

// Google login
loginButton.addEventListener("click", async function () {

    try {

        const result = await signInWithPopup(auth, provider);

        loginStatus.textContent =
            "Welcome, " + result.user.displayName + "! 💗";

        loginButton.style.display = "none";
        refreshButton.style.display = "inline-block";
        logoutButton.style.display = "inline-block";

        await loadResults();

    } catch (error) {

        console.error("Login error:", error);

        loginStatus.textContent =
            "Login failed. Please try again.";

    }

});

// Refresh results
refreshButton.addEventListener("click", async function () {

    if (auth.currentUser) {
        await loadResults();
    }

});

// Logout
logoutButton.addEventListener("click", async function () {

    try {

        await signOut(auth);

        resultsContainer.replaceChildren();

        loginStatus.textContent =
            "You have logged out successfully! 💗";

        loginButton.style.display = "inline-block";
        refreshButton.style.display = "none";
        logoutButton.style.display = "none";

    } catch (error) {

        console.error("Logout error:", error);

        loginStatus.textContent =
            "Logout failed. Please try again.";

    }

});
