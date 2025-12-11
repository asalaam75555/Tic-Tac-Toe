function GameBoard(){
    //constructing a gameboard;
    const rows = 3;
    const colums = 3;
    const gameBoard = [];

    for (let i = 0; i < rows; i++){
        gameBoard[i] = [];
        for (let j = 0; j < colums; j++){
            gameBoard[i].push(Cell()); 
        }
    }

    const getGameBoard = () => gameBoard;

    const addMark = (rowno, columnno, playerMarker) => {
        
        const availableCells = gameBoard.filter((row) => 
            row[columnno].getValue() === "")//.map(row => row[columnno]);

        if (!availableCells.length) return;
        //if (gameBoard[rowno][columnno].getValue() === ""){
            gameBoard[rowno][columnno].mark(playerMarker);
        //}
    }

    const printBoard = function (){
        const boardValues = gameBoard.map((row) => 
            row.map((cell) => cell.getValue()));
        console.log(boardValues);
    }

    const checkIfGameEnd = function (playerMarker){
        let patterRepeateTimes = 3;
        const checkrRow = function(){
            for (const element of gameBoard) {
                if (element.filter( cell => cell.getValue() === playerMarker).length === patterRepeateTimes)
                    return true;
            }
        }

        const checkColumn = function(){
            for(let i = 0; i < gameBoard.length; i++){
                let count = 0
                for (let j = 0; j < gameBoard.length; j++ ){
                    if(gameBoard[j][i].getValue() === playerMarker)
                        count += 1; 
                }
                if (count === patterRepeateTimes)
                    return true;
            }
        }

        const checkDiagonal = function(){
            let count = 0; 
            let j = 2;
            let i = 0;
            let k = 0;
            while (i < 3 && j >= 0){
                if (gameBoard[i][j].getValue() === playerMarker)
                    count += 1;
                i++;
                j--;
            }
            if (count === patterRepeateTimes)
                return true;
            else 
            {
                count = 0;

                while (k <3){
                    if (gameBoard[k][k].getValue() === playerMarker)
                        count += 1;
                    k++;
                }
                if (count === patterRepeateTimes)
                    return true;
            }
                
        }

        const ifCellsAvaialable = function (){
            let availableCells = 0;
            for(let i = 0; i < 3; i++){
                for(let j = 0; j < 3; j++){
                    if (gameBoard[i][j].getValue() === ""){
                        availableCells += 1;
                    }
                }
            }

            if (!availableCells) return false;
        }

        return checkrRow() || checkColumn() || checkDiagonal() || ifCellsAvaialable();
    }

    function refreshGameBoard () {
        for(let i = 0; i < 3; i++){
            for(let j = 0; j < 3; j++){
                gameBoard[i][j].mark("");
            }
        }
    }

    return{
        getGameBoard,
        addMark,
        printBoard,
        checkIfGameEnd,
        refreshGameBoard
    }
}

// const Player = function(name, marker){
//     return { name, marker }
// }

const GameController = function( player1 = "player1", player2 = "player2"){
    const board = GameBoard();
    
    const player = [
        {
            name : player1,
            marker: "X"
        },
        {
            name: player2,
            marker: "O"
        }
    ];

    let activePlayer = player[0];

    const switchPlayerTurn = () => {
        activePlayer = activePlayer === player[0] 
        ? player[1] : player[0];
    }

    const getActivePlayer = () => activePlayer;

    const printNewRound = () => {
        // awaiting implementation
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn`);
    }

    const gameEndCondition = function(playerMarker){
        return board.checkIfGameEnd(playerMarker)
    }

    const endGame = function(player){
        const boardDiv = document.querySelector('.game-board');
        const resultDiv = document.getElementById('result-div');
        const playerTurnDiv = document.getElementById('active-player');

        if (resultDiv.classList.contains('hide')){
            resultDiv.classList.remove('hide');
        }
        if (!boardDiv.classList.contains('hide')){
            boardDiv.classList.add('hide');
        }

        if (!playerTurnDiv.classList.contains('hide')){
            playerTurnDiv.classList.add('hide');
        }

        resultDiv.textContent = `${player.name} is the winner of this Game`;
        board.refreshGameBoard();
        //console.log(``);
    }

    const showGameTied = function(){
        const boardDiv = document.querySelector('.game-board');
        const resultDiv = document.getElementById('result-div');
        const playerTurnDiv = document.getElementById('active-player');

        if (resultDiv.classList.contains('hide')){
            resultDiv.classList.remove('hide');
        }
        if (!boardDiv.classList.contains('hide')){
            boardDiv.classList.add('hide');
        }
        if (!playerTurnDiv.classList.contains('hide')){
            playerTurnDiv.classList.add('hide');
        }
        resultDiv.textContent = `the game was a tie`;
        board.refreshGameBoard()
        //console.log(``);
    }

    const playRound = (row, column) => {
        const player = getActivePlayer()
        board.addMark(row, column,player.marker );
        const endTheGame = gameEndCondition(player.marker);
        if (endTheGame === true){
            endGame(player);
        }
        else if (endTheGame === false){
            showGameTied();
        }
        else{
            switchPlayerTurn();
            printNewRound();
        }
    };

    printNewRound();

    return{
        playRound,
        getActivePlayer,
        getBoard : board.getGameBoard,
        resetBoard: board.refreshGameBoard
    }
}

const Cell = function(){
    let value = '';


    const mark = function(playerMarker){
        value = playerMarker
    }

    const getValue = () => value;

    return{
        mark,
        getValue
    }
}

const DisplayController = function(){
    let player1Name = prompt("please enter player 1 name");
    let player2Name = prompt("please enter player 2 name");
    let game = GameController(player1Name || undefined, player2Name || undefined);
    const playerTurnDiv = document.getElementById('active-player');
    const boardDiv = document.querySelector('.game-board'); 


        


    const updateScreen = () => {
        boardDiv.textContent = "";

        const gameBoard = game.getBoard();
        const player = game.getActivePlayer();

        playerTurnDiv.textContent = `${player.name}'s turn...`;

        gameBoard.forEach((row, rowIndex) => {
            row.forEach((cell, columnIndex) => {
                const cellButton = document.createElement('button');
                cellButton.classList.add('cell')
                cellButton.dataset.row = rowIndex;
                cellButton.dataset.column = columnIndex;
                cellButton.textContent = cell.getValue();
                boardDiv.appendChild(cellButton);
            });
        });
    }

    function clickHandlerBoard(e) {
        const gameBoard = game.getBoard();
        const selectedRow = e.target.dataset.row;
        const selectedColumn = e.target.dataset.column;
        if (!selectedColumn || !selectedRow) return;
        if (gameBoard[selectedRow][selectedColumn].getValue() === ""){
            game.playRound(selectedRow, selectedColumn);
            updateScreen();
        }
    } 
    boardDiv.addEventListener('click', clickHandlerBoard);

    const startResetButton = document.getElementById('start-reset-button');
    
    function clickHandlerStartResetButton(e) {
        const resultDiv = document.getElementById('result-div');
        if (!resultDiv.classList.contains('hide')){
            resultDiv.classList.add('hide');
            resultDiv.textContent = "";
        }
        if (boardDiv.classList.contains('hide')){
            boardDiv.classList.remove('hide');
        }
        if (playerTurnDiv.classList.contains('hide')){
            playerTurnDiv.classList.remove('hide');
        }
        game.resetBoard();
        updateScreen();
    }
    startResetButton.addEventListener('click', clickHandlerStartResetButton);

    updateScreen();
}




DisplayController();
