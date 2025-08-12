var live = document.getElementById("live");
var msg = document.getElementById("message");
var submit = document.getElementById("submit");

var randomNumber = Math.floor(Math.random() * 100) + 1;
console.log(randomNumber);

var lives = 5;

submit.onclick = () => {
  var userInput = parseInt(document.getElementById("num").value);
  let message = "";
  if (!userInput || userInput < 1 || userInput > 100) {
    msg.style.display = "block";
    msg.style.color = "red";
    msg.innerHTML = "Please enter a valid number between 1 and 100.";
    return;
  }
  lives--;
  if (userInput === randomNumber) {
    location.href = "win.html";
  } else if (lives === 0) {
    location.href = "lose.html";
  } else if (userInput > randomNumber) {
    message = "Your guess is too high. Try again!";
  } else if (userInput < randomNumber) {
    message = "Your guess is too low. Try again!";
  }
  msg.style.display = "block";
  msg.innerHTML = message;
  live.innerHTML = lives;
};

// Example additions to your existing game.js:

// 1. Initialize the number of attempts (live count)
let liveCount = 5; // starting value

// 2. Grab references to the DOM elements
const liveNo = document.getElementById("liveNo");
const submitBtn = document.getElementById("submit");
const messageEl = document.getElementById("message");
const inputEl = document.getElementById("num");

// 3. Update the displayed count initially
liveNo.textContent = liveCount;

// 4. Add click handler to submit button
submitBtn.addEventListener("click", function () {
  const userGuess = Number(inputEl.value);

  // Decrement live count
  liveCount--;
  liveNo.textContent = liveCount;

  if (liveCount <= 0) {
    // No attempts left — game over
    messageEl.textContent = "Game over! You’ve used all attempts.";
    submitBtn.disabled = true;
    inputEl.disabled = true;
    return;
  }

  // Add your existing guess logic here, e.g.:
  // Compare userGuess to the secret number, display hints, etc.
});
