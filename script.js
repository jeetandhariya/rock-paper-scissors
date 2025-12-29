let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomNum = Math.random();
    const randomIndex = Math.floor(randomNum * choices.length);
    console.log("length:", choices.length, "math random:", randomNum, "math floor:", Math.floor(randomNum * choices.length));
    return choices[randomIndex];
}

function getHumanChoice() {
    const userInput = prompt("Enter rock, paper, or scissors:");
    return userInput;
}

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice === computerChoice) {
        return "It's a tie!";
    }
    else if ((humanChoice === 'rock' && computerChoice === 'scissors') ||
             (humanChoice === 'paper' && computerChoice === 'rock') ||
             (humanChoice === 'scissors' && computerChoice === 'paper')) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}.`;
    }
    else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}.`;
    }
}

const resultDiv = document.getElementById('result');

function updateResult(humanChoice, computerChoice) {
    const result = playRound(humanChoice, computerChoice);
    resultDiv.textContent = result + ` Score - You: ${humanScore}, Computer: ${computerScore}`;
}

const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const humanChoice = button.id;
        const computerChoice = getComputerChoice();
        updateResult(humanChoice, computerChoice);
    });
})