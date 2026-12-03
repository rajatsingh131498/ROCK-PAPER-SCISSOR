
let userScore = 0;
let computerScore = 0;

function playGame(userChoice) {

    const choices = ["rock", "paper", "scissors"];

    const computerChoice =
        choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (userChoice === computerChoice) {
        result = "It's a Draw! 🤝";
    }

    else if (
        (userChoice === "rock" && computerChoice === "scissors") ||
        (userChoice === "paper" && computerChoice === "rock") ||
        (userChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You Win! 🎉";
        userScore++;
    }

    else {
        result = "Computer Wins! 🤖";
        computerScore++;
    }

    document.getElementById("user-score").innerText = userScore;

    document.getElementById("computer-score").innerText = computerScore;

    document.getElementById("result").innerText = result;

    document.getElementById("moves").innerText =
        "You: " + userChoice + " | Computer: " + computerChoice;
}

function resetGame() {

    userScore = 0;
    computerScore = 0;

    document.getElementById("user-score").innerText = 0;
    document.getElementById("computer-score").innerText = 0;

    document.getElementById("result").innerText =
        "Make your move!";

    document.getElementById("moves").innerText =
        "You: - | Computer: -";
}
