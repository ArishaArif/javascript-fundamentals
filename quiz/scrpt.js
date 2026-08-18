let currentQuestion = 1;
let score = 0;
let selectedAnswer = -1;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const quizEl = document.getElementById("quiz");
const resultEl = document.getElementById("result");
const scoreText = document.getElementById("scoreText");
const restartBtn = document.getElementById("restartBtn");

function showQuestion1() {
  selectedAnswer = -1;
  questionEl.textContent = "Which keyword is used for a block-scoped variable?";
  optionsEl.innerHTML = `
    <button class="option-btn" onclick="selectOption(0)">var</button>
    <button class="option-btn" onclick="selectOption(1)">let</button>
    <button class="option-btn" onclick="selectOption(2)">function</button>
  `;
}

function showQuestion2() {
  selectedAnswer = -1;
  questionEl.textContent = "What does DOM stand for?";
  optionsEl.innerHTML = `
    <button class="option-btn" onclick="selectOption(0)">Document Object Model</button>
    <button class="option-btn" onclick="selectOption(1)">Data Object Mode</button>
    <button class="option-btn" onclick="selectOption(2)">Digital Operations Method</button>
  `;
}

function showQuestion3() {
  selectedAnswer = -1;
  questionEl.textContent = "Which method selects an element by its ID?";
  optionsEl.innerHTML = `
    <button class="option-btn" onclick="selectOption(0)">getElement()</button>
    <button class="option-btn" onclick="selectOption(1)">querySelectorID()</button>
    <button class="option-btn" onclick="selectOption(2)">getElementById()</button>
  `;
}

function selectOption(index) {
  selectedAnswer = index;
  const buttons = optionsEl.getElementsByClassName("option-btn");
  
  buttons[0].classList.remove("selected");
  buttons[1].classList.remove("selected");
  buttons[2].classList.remove("selected");

  buttons[index].classList.add("selected");
}

nextBtn.addEventListener("click", function() {
  if (selectedAnswer === -1) {
    alert("Please select an answer!");
    return;
  }

  if (currentQuestion === 1) {
    if (selectedAnswer === 1) {
      score++;
    }
    currentQuestion = 2;
    showQuestion2();
  } else if (currentQuestion === 2) {
    if (selectedAnswer === 0) {
      score++;
    }
    currentQuestion = 3;
    showQuestion3();
  } else if (currentQuestion === 3) {
    if (selectedAnswer === 2) {
      score++;
    }
    quizEl.classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreText.textContent = "You scored " + score + " out of 3";
  }
});

restartBtn.addEventListener("click", function() {
  currentQuestion = 1;
  score = 0;
  resultEl.classList.add("hidden");
  quizEl.classList.remove("hidden");
  showQuestion1();
});

showQuestion1();
