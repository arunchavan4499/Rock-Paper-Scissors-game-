// Declareing scores

let yourScore = 0;
let computerScore = 0;


// Accessing all Elements

const choices = document.querySelectorAll('.choice');
const result = document.querySelector('#result');
const userScore = document.querySelector('#player1');
const compScore = document.querySelector('#player2');
const items = ['rock', 'paper', 'scissors'];


// Computer choices

const computerChoice = () => {
    const randomNumber = Math.floor(Math.random() * 3);
    return items[randomNumber];
};


// Show Winner

let Winner = (userWin, userChoice, compChoice) => {
    const resultP = result.querySelector('p');
    if (userWin) {
        yourScore++
        userScore.innerText = `YOU: ${yourScore}`;
        console.log("User Wins!");
        resultP.innerHTML = `🎉 YOU WIN! Your ${userChoice} beats ${compChoice}`;
        resultP.className = 'win';
    } else {
        computerScore++
        compScore.innerText = `COMP: ${computerScore}`;
        console.log("Computer Wins!");
        resultP.innerHTML = `😢 YOU LOSE! ${compChoice} beats your ${userChoice}`;
        resultP.className = 'lose';
    }

}


//  Draw Game
const Draw = () => {
    const resultP = result.querySelector('p');
    console.log("Game Draw!");
    resultP.innerHTML = `🤝 DRAW! Try Again`;
    resultP.className = 'draw';
}


// Game function

const playGame = (userChoice) => {
    console.log("userChoice:", userChoice);

    const compChoice = computerChoice();
    console.log("compChoice:", compChoice);

    let userWin = true;

    if (userChoice === compChoice) {
        Draw();

    } else {

        if (userChoice === "rock") {
            //scissors, paper
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            //rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        } else {
            //rock, paper
            userWin = compChoice === "rock" ? false : true;
        }
        // Calling To Winner Function-show winner
        Winner(userWin, userChoice, compChoice);
    }
}


// Reset Game Function

const resetGame = () => {
    yourScore = 0;
    computerScore = 0;
    userScore.innerText = 'YOU :';
    compScore.innerText = 'COMP :';
    const resultP = result.querySelector('p');
    resultP.innerHTML = 'Make your move!';
    resultP.className = '';
    console.log("Game Reset!");
}

// Reset button event listener

const resetBtn = document.querySelector('#resetBtn');
resetBtn.addEventListener('click', resetGame);


// User choices

choices.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});


