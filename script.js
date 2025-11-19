/* =================== INITIAL SCORES =================== */
let userScore = 0; // Track user's score
let computerScore = 0; // Track computer's score

/* =================== DOM ELEMENTS =================== */
const choices = document.querySelectorAll(".choice"); // All choice buttons (rock, paper, scissors)
const msg = document.querySelector("#msg"); // Message display element
const userScorePara = document.querySelector("#user-score"); // User score display
const compScorePara = document.querySelector("#computer-score"); // Computer score display

/* =================== COMPUTER CHOICE GENERATOR =================== */
const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"]; // Possible choices
  const randIdx = Math.floor(Math.random() * 3); // Random index between 0-2
  return options[randIdx]; // Return computer's choice
};

/* =================== DRAW GAME HANDLER =================== */
const drawGame = () => {
  msg.innerText = `Game was Draw. Play Again!`; // Display draw message
  msg.style.backgroundColor = "#1d1128"; // Reset background color
};

/* =================== WINNER DISPLAY HANDLER =================== */
const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin === true) {
    userScore++; // Increment user score
    userScorePara.innerText = userScore; // Update score on page
    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`; // Winning message
    msg.style.backgroundColor = "green"; // Green for win
  } else {
    computerScore++; // Increment computer score
    compScorePara.innerText = computerScore; // Update score on page
    msg.innerText = `You Lose! ${compChoice} beats Your ${userChoice}`; // Losing message
    msg.style.backgroundColor = "red"; // Red for loss
  }
};

/* =================== GAME LOGIC =================== */
const playGame = (userChoice) => {
  const compChoice = genCompChoice(); // Get computer choice

  if (userChoice === compChoice) {
    // If both choices are same, it's a draw
    drawGame();
  } else {
    let userWin = true; // Assume user wins by default

    // Compare choices to determine winner
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }

    // Display result
    showWinner(userWin, userChoice, compChoice);
  }
};

/* =================== EVENT LISTENERS =================== */
// Add click events to each choice
choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id"); // Get user's choice (rock/paper/scissors)
    playGame(userChoice); // Start game
  });
});
