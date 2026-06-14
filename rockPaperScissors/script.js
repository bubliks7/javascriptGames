const container = document.querySelector('#container');
const warning = document.querySelector('#warning');

const paper = document.querySelector('#paper');
const rock = document.querySelector('#rock');
const scissors = document.querySelector('#scissors');

const wScore = document.querySelector('#wScore');
const dScore = document.querySelector('#dScore');
const lScore = document.querySelector('#lScore');

const youSpan = document.querySelector('#youSpan');
const drawSpan = document.querySelector('#drawSpan');
const pcSpan = document.querySelector('#pcSpan');

const yourIcon = document.querySelector('#yourIcon');
const pcIcon = document.querySelector('#pcIcon');

const choices = ['paper', 'rock', 'scissors'];

let result = '';
let playerChoice = '';

let playerTranslate = '';
let computerTranslate = '';

let scoreY = 0;
let scoreD = 0;
let scoreP = 0;

container.querySelectorAll('div').forEach(element => {
    element.addEventListener('click', () => {
        const computerChoice = choices[Math.floor(Math.random() * 3)];

        youSpan.style.backgroundColor = "";
        drawSpan.style.backgroundColor = "";
        pcSpan.style.backgroundColor = "";
        drawSpan.style.color = "";

        if(element.id == "paper"){
            playerChoice = "paper";
            playerTranslate = "papier";
            yourIcon.textContent = "📜";
        } else if(element.id == "rock"){
            playerChoice = "rock";
            playerTranslate = "kamień";
            yourIcon.textContent = "🪨";
        } else if(element.id == "scissors"){
            playerChoice = "scissors";
            playerTranslate = "nożyce";
            yourIcon.textContent = "✂️";
        }

        if (playerChoice === computerChoice) {
            scoreD++;
            drawSpan.style.backgroundColor = "yellow";
            drawSpan.style.color = "#232323";
            warning.style.color = 'yellow';
            result = 'Zremisowałeś!';
        }
        else if (
            playerChoice === 'paper' && computerChoice === 'rock' ||
            playerChoice === 'rock' && computerChoice === 'scissors' ||
            playerChoice === 'scissors' && computerChoice === 'paper'
        ) {
            scoreY++;
            youSpan.style.backgroundColor = "green";
            warning.style.color = 'green';
            result = 'Wygrałeś!!';
        } else {
            scoreP++;
            pcSpan.style.backgroundColor = "red";
            warning.style.color = 'red';
            result = 'Przegrałeś :(';
        }

        switch (computerChoice) {
            case "paper":
                pcIcon.textContent = "📜";
                break;
            case "rock":
                pcIcon.textContent = "🪨";
                break;
            case "scissors":
                pcIcon.textContent = "✂️";
                break;
            default:
                break;
        }
        
        warning.textContent = `${result}`;
        wScore.textContent = scoreY;
        dScore.textContent = scoreD;
        lScore.textContent = scoreP;
        
    });
})
 