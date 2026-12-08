
// PAGE NAVIGATION
function showPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    // Load activities when their page is opened
    if (pageId === "alphabet") {
        createAlphabets();
    }

    if (pageId === "numbers") {
        showNumbers(1);
    }

    if (pageId === "pictures") {
        loadPicture();
    }

    if (pageId === "quiz") {
        loadQuestion();
    }

    window.scrollTo(0, 0);
}


// TEXT TO SPEECH
function speak(text) {
    if (!("speechSynthesis" in window)) {
        alert("Speech is not supported in this browser.");
        return;
    }

    window.speechSynthesis.cancel();

    let speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-US";
    speech.rate = 0.85;

    window.speechSynthesis.speak(speech);
}


// ALPHABET SECTION
let alphabetWords = {
    A: "Apple",
    B: "Ball",
    C: "Cat",
    D: "Dog",
    E: "Elephant",
    F: "Fish",
    G: "Grapes",
    H: "House",
    I: "Ice Cream",
    J: "Jug",
    K: "Kite",
    L: "Lion",
    M: "Mango",
    N: "Nest",
    O: "Orange",
    P: "Parrot",
    Q: "Queen",
    R: "Rabbit",
    S: "Sun",
    T: "Tiger",
    U: "Umbrella",
    V: "Van",
    W: "Watch",
    X: "Xylophone",
    Y: "Yak",
    Z: "Zebra"
};

let alphabetCreated = false;

function createAlphabets() {
    if (alphabetCreated) return;

    let grid = document.getElementById("alphabetGrid");

    for (let i = 65; i <= 90; i++) {
        let letter = String.fromCharCode(i);
        let box = document.createElement("div");

        box.className = "letter-box";
        box.innerText = letter;

        box.onclick = function() {
            let word = alphabetWords[letter];

            document.getElementById("letterInfo").innerText =
                letter + " for " + word;

            speak(letter + " for " + word);
        };

        grid.appendChild(box);
    }

    alphabetCreated = true;
}


// NUMBER SECTION
function numberToWords(number) {
    let ones = [
        "", "One", "Two", "Three", "Four",
        "Five", "Six", "Seven", "Eight", "Nine",
        "Ten", "Eleven", "Twelve", "Thirteen",
        "Fourteen", "Fifteen", "Sixteen",
        "Seventeen", "Eighteen", "Nineteen"
    ];

    let tens = [
        "", "", "Twenty", "Thirty", "Forty",
        "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"
    ];

    if (number < 20) {
        return ones[number];
    }

    let ten = Math.floor(number / 10);
    let unit = number % 10;

    if (unit === 0) {
        return tens[ten];
    }

    return tens[ten] + " " + ones[unit];
}


function showNumbers(start) {
    let grid = document.getElementById("numberGrid");
    grid.innerHTML = "";

    let end = start + 19;

    for (let i = start; i <= end; i++) {
        let box = document.createElement("div");

        box.className = "number-box";
        box.innerText = i;

        box.onclick = function() {
            let word = numberToWords(i);

            document.getElementById("numberInfo").innerText =
                i + " = " + word;

            speak(word);
        };

        grid.appendChild(box);
    }
}


// PICTURE LEARNING SECTION
let pictures = [
    {
        emoji: "🍎",
        answer: "Apple",
        options: ["Apple", "Mango", "Banana", "Orange"]
    },
    {
        emoji: "🐘",
        answer: "Elephant",
        options: ["Lion", "Elephant", "Cat", "Dog"]
    },
    {
        emoji: "🍌",
        answer: "Banana",
        options: ["Apple", "Grapes", "Banana", "Orange"]
    },
    {
        emoji: "🐶",
        answer: "Dog",
        options: ["Cat", "Dog", "Cow", "Lion"]
    },
    {
        emoji: "🚗",
        answer: "Car",
        options: ["Bus", "Train", "Car", "Bicycle"]
    },
    {
        emoji: "🌞",
        answer: "Sun",
        options: ["Moon", "Star", "Cloud", "Sun"]
    },
    {
        emoji: "🐟",
        answer: "Fish",
        options: ["Bird", "Fish", "Horse", "Rabbit"]
    },
    {
        emoji: "🥭",
        answer: "Mango",
        options: ["Apple", "Mango", "Grapes", "Cherry"]
    }
];

let pictureIndex = 0;
let pictureScore = 0;
let pictureAnswered = false;

function loadPicture() {
    let picture = pictures[pictureIndex];

    document.getElementById("pictureEmoji").innerText =
        picture.emoji;

    document.getElementById("pictureResult").innerText = "";

    let optionsBox = document.getElementById("pictureOptions");
    optionsBox.innerHTML = "";

    pictureAnswered = false;

    picture.options.forEach(function(option) {
        let button = document.createElement("button");

        button.innerText = option;

        button.onclick = function() {
            checkPicture(option);
        };

        optionsBox.appendChild(button);
    });

    document.getElementById("pictureScore").innerText = pictureScore;
}


function checkPicture(selected) {
    if (pictureAnswered) return;

    pictureAnswered = true;

    let correctAnswer = pictures[pictureIndex].answer;

    if (selected === correctAnswer) {
        pictureScore++;

        document.getElementById("pictureResult").innerText =
            "Correct Answer! 🎉";

        speak("Correct! " + correctAnswer);
    } else {
        document.getElementById("pictureResult").innerText =
            "Correct answer is " + correctAnswer;

        speak("The correct answer is " + correctAnswer);
    }

    document.getElementById("pictureScore").innerText = pictureScore;
}


function nextPicture() {
    pictureIndex++;

    if (pictureIndex >= pictures.length) {
        pictureIndex = 0;
    }

    loadPicture();
}


// QUIZ SECTION
let questions = [
    {
        question: "How many letters are there in the English alphabet?",
        options: ["24", "25", "26", "27"],
        answer: "26"
    },
    {
        question: "Which animal is called the King of the Jungle?",
        options: ["Elephant", "Lion", "Tiger", "Horse"],
        answer: "Lion"
    },
    {
        question: "What is 5 + 5?",
        options: ["8", "9", "10", "11"],
        answer: "10"
    },
    {
        question: "Which fruit is yellow?",
        options: ["Apple", "Banana", "Grapes", "Cherry"],
        answer: "Banana"
    },
    {
        question: "How many days are there in a week?",
        options: ["5", "6", "7", "8"],
        answer: "7"
    },
    {
        question: "Which planet do we live on?",
        options: ["Mars", "Venus", "Earth", "Jupiter"],
        answer: "Earth"
    },
    {
        question: "What colour is the sky on a clear day?",
        options: ["Green", "Blue", "Red", "Black"],
        answer: "Blue"
    },
    {
        question: "What comes after number 9?",
        options: ["8", "10", "11", "12"],
        answer: "10"
    },
    {
        question: "Which animal gives us milk?",
        options: ["Cow", "Lion", "Dog", "Tiger"],
        answer: "Cow"
    },
    {
        question: "How many sides does a triangle have?",
        options: ["2", "3", "4", "5"],
        answer: "3"
    }
];

let questionIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;


function loadQuestion() {
    if (quizFinished) {
        document.getElementById("quizQuestion").innerText =
            "Quiz Completed! 🎉";

        document.getElementById("questionNumber").innerText =
            "Your final result";

        document.getElementById("quizOptions").innerHTML = "";

        document.getElementById("quizResult").innerText =
            "You scored " + quizScore + " out of " + questions.length;

        document.getElementById("nextQuestionBtn").innerText =
            "Play Again";

        return;
    }

    let currentQuestion = questions[questionIndex];

    document.getElementById("questionNumber").innerText =
        "Question " + (questionIndex + 1) + " of " + questions.length;

    document.getElementById("quizQuestion").innerText =
        currentQuestion.question;

    document.getElementById("quizResult").innerText = "";

    document.getElementById("nextQuestionBtn").innerText =
        "Next Question →";

    let optionsBox = document.getElementById("quizOptions");
    optionsBox.innerHTML = "";

    quizAnswered = false;

    currentQuestion.options.forEach(function(option) {
        let button = document.createElement("button");

        button.innerText = option;

        button.onclick = function() {
            checkAnswer(option);
        };

        optionsBox.appendChild(button);
    });

    document.getElementById("quizScore").innerText = quizScore;
}


function checkAnswer(selected) {
    if (quizAnswered || quizFinished) return;

    quizAnswered = true;

    let correctAnswer = questions[questionIndex].answer;

    if (selected === correctAnswer) {
        quizScore++;

        document.getElementById("quizResult").innerText =
            "Correct Answer! ⭐";

        speak("Correct answer");
    } else {
        document.getElementById("quizResult").innerText =
            "Wrong! Correct answer: " + correctAnswer;

        speak("The correct answer is " + correctAnswer);
    }

    document.getElementById("quizScore").innerText = quizScore;
}


function nextQuestion() {
    if (quizFinished) {
        questionIndex = 0;
        quizScore = 0;
        quizFinished = false;

        document.getElementById("quizScore").innerText = 0;

        loadQuestion();
        return;
    }

    if (!quizAnswered) {
        document.getElementById("quizResult").innerText =
            "Please select an answer first!";
        return;
    }

    questionIndex++;

    if (questionIndex >= questions.length) {
        quizFinished = true;
    }

    loadQuestion();
}


// INITIAL PAGE SETUP
createAlphabets();
showNumbers(1);
loadPicture();
loadQuestion();
