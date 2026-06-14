const board = document.querySelector('#board');

const mistakeWarning = document.querySelector('#mistakeWarning');

const newGameBtn = document.querySelector('#newGameBtn');

const winX = document.querySelector('#winX');
const winRemis = document.querySelector('#winRemis');
const winO = document.querySelector('#winO');

const whatTurn = document.querySelector('#whatTurn');
const turnWarning = document.querySelector('#turnWarning');

const resultInfo = document.querySelector('#result');

let turn = 1;
let gameOver = false;

let scoreO = 0;
let scoreX = 0;

const wins = [[0,1,2], [3,4,5], [6,7,8], [0,3,6], [1,4,7], [2,5,8], [0,4,8], [2,4,6]];

function game(field){
    let circleTurn = false;
    let iksTurn = false;

    if(turn % 2 == 0) iksTurn = true;
    else circleTurn = true;

    if(circleTurn){
        const circle = document.createElement('div');
        circle.innerHTML = "O";
        field.appendChild(circle);
        whatTurn.textContent = "X";
    } else if(iksTurn){
        const iks = document.createElement('div');
        iks.innerHTML = "X";
        field.appendChild(iks);
        whatTurn.textContent = "O";
    }

    turn++;
}

const fields = board.querySelectorAll('.field');
let lockedFields = [];

function winners(){
    const mappedFields = [...fields].map(element => element.textContent);
    // console.log(mappedFields);
    let winner = null;
    wins.forEach(([a, b, c]) => {
        if(mappedFields[a] && mappedFields[a] === mappedFields[b] && mappedFields[b] === mappedFields[c]){
            winner = mappedFields[a];
        }
    });
    if(winner) return winner;
    if(mappedFields.every(f => f !== "")) return "remis";
}

fields.forEach((element, index) => {
    element.addEventListener('click', () => {
        
        if(gameOver) return;

        mistakeWarning.textContent = "";
        
        if(lockedFields.includes(index)) {
            mistakeWarning.textContent = "te pole jest zajęte";
            return;
        }

        lockedFields.push(index)
        game(element);

        const result = winners();
        if(result == "remis") {
            winRemis.style.backgroundColor = "green";
            board.style.display = "none";
            turnWarning.style.display = "none";
            gameOver = true;
        }
        else if(result == "X") {
            board.style.display = "none";
            winX.style.backgroundColor = "green";
            turnWarning.style.display = "none";
            scoreX++;
            gameOver = true;
        }
        else if(result == "O") {
            board.style.display = "none";
            winO.style.backgroundColor = "green";
            turnWarning.style.display = "none";
            scoreO++;
            gameOver = true;
        }

        resultInfo.innerHTML = `
            Wynik O: ${scoreO} <br> <hr>
            Wynik X: ${scoreX}
        `;

        // console.log(`kliknieto ${index + 1}`);
    });
})

newGameBtn.addEventListener('click', () => {
    fields.forEach(element => element.textContent = "");
    turn = 1;
    lockedFields = [];
    gameOver = false;
    whatTurn.textContent = "O";
    turnWarning.style.display = "block";
    mistakeWarning.textContent = "";
    winX.style.backgroundColor = "rgba(0, 0, 0, 0)";
    winRemis.style.backgroundColor = "rgba(0, 0, 0, 0)";
    winO.style.backgroundColor = "rgba(0, 0, 0, 0)";
    board.style.display = "grid";
})
