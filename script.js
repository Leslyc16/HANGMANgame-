const words = ["apple", "house", "tiger", "plant", "chair"];

let chosenWord = "";
let correct = [];
let wrong = [];
let gameOver = false;

const parts = ["head", "body", "leftArm", "rightArm", "leftLeg", "rightLeg"];

function startGame() {
chosenWord = words[Math.floor(Math.random() * words.length)];
correct = [];
wrong = [];
gameOver = false;

document.getElementById("message").textContent = "";
document.getElementById("wrong").textContent = "";

// Reset body
parts.forEach(p => {
document.getElementById(p).style.display = "none";
});

document.getElementById("figure").classList.remove("fall");

updateWord();
}

function updateWord() {
let display = "";

for (let letter of chosenWord) {
if (correct.includes(letter)) {
display += letter + " ";
} else {
display += "_ ";
}
}

document.getElementById("word").textContent = display;
}

document.addEventListener("keydown", function(e) {
if (gameOver) return;

let letter = e.key.toLowerCase();

if (!letter.match(/[a-z]/)) return;

if (correct.includes(letter) || wrong.includes(letter)) return;

if (chosenWord.includes(letter)) {
correct.push(letter);
} else {
wrong.push(letter);

let part = parts[wrong.length - 1];
document.getElementById(part).style.display = "block";
}

updateGame();
});

function updateGame() {
updateWord();

document.getElementById("wrong").textContent =
"Wrong: " + wrong.join(", ");

checkWin();
}

function checkWin() {
let win = chosenWord.split("").every(l => correct.includes(l));

if (win) {
document.getElementById("message").textContent = "You Win!";
gameOver = true;
}

if (wrong.length === parts.length) {
document.getElementById("message").textContent =
"Game Over! Word: " + chosenWord;

document.getElementById("figure").classList.add("fall");

gameOver = true;
}
}

// Start automatically
startGame();

