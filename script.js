
function getComputerChoice(){
    let x = Math.random();
    if (x < 1/3){
        return "ROCK";
    } else if(x >= 1/3 && x <2/3 ){
        return "PAPER";
    } else {
        return "SCISSORS";
    }
} 

function getHumanChoice(){
    return  prompt("What's your choice?").toUpperCase();
}

//this will tell if who wins. TRUE means computer won.
function playRound(humanChoice, computerChoice){
    if (humanChoice === computerChoice){
        return "DRAW";
    } else {
        return computerWins(humanChoice, computerChoice);
    }
}

//check if computer wins or not
function computerWins(humanChoice,computerChoice){
    return computerChoice === "ROCK" && humanChoice === "SCISSORS" || computerChoice === "PAPER" && humanChoice === "ROCK" || computerChoice === "SCISSORS" && humanChoice === "PAPER";
}

//make 5 rounds and track the scores
function playGame(){
    let computerScore = 0;
    let humanScore = 0;
    
    for (let i = 0; i < 5; i++){
        let computerSelection = getComputerChoice();
        let humanSelection = getHumanChoice();
        let result = playRound(humanSelection,computerSelection);
        selectionUpdate(humanSelection,computerSelection);
        if (result === true){
            computerScore++;
            scoreUpdate(humanScore,computerScore);
        } else if (result === false){
            humanScore++;
            scoreUpdate(humanScore,computerScore);
        } else {
            scoreUpdate(humanScore,computerScore);
        }
    }
}

function selectionUpdate(humanSelection,computerSelection){
     console.log(`Human: ${humanSelection}; Computer: ${computerSelection}`);
    }
   
function scoreUpdate(humanScore,computerScore){
    console.log(`Human: ${humanScore} ; Computer: ${computerScore}`);
}