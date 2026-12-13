let keyCode = "KeyF";
let isToggle = false;
const flagButton = document.querySelector('#flagButton');
const settingsInterface = document.querySelector('#settingsInterface');
const resumeButton = document.querySelector('#resumeButton');

canvas.addEventListener('click', (e) => {
    const bounds = canvas.getBoundingClientRect();
    let i = Math.max(0, Math.min(Math.floor((e.clientX - bounds.x) / 50), boardSize.width - 1));
    let j = Math.max(0, Math.min(Math.floor((e.clientY - bounds.y) / 50), boardSize.height - 1));

    if (board[i][j].state === TileState.drawn) {
        if (isFlagging) {
            flags++;
            if (board[i][j].isMine) {
                console.log("correct");
                correctFlags++;
            }
            document.querySelector('#flagCounter').innerHTML = flags;
            board[i][j].state = TileState.flagged;
            board[i][j].draw();
        } else if (board[i][j].isMine) {
            explode();
        } else {
            clearTiles(i, j);
        }
    } else if (isFlagging && board[i][j].state === TileState.flagged) {
        flags--;
        if (board[i][j].isMine) {
            console.log("undo");
            correctFlags--;
        }
        document.querySelector('#flagCounter').innerHTML = flags;
        board[i][j].state = TileState.drawn;
        board[i][j].draw();
    }
})

flagButton.addEventListener('click', () => {
    if (isFlagging) {
        flagButton.innerHTML = "Flag";
        isFlagging = false;
    } else {
        flagButton.innerHTML = "Sweep";
        isFlagging = true;
    }
})

window.addEventListener('keydown', (e) => {
    if (isToggle) {
        isToggle = false;
        keyCode = e.code;
        document.querySelector('#flagKey').innerHTML = e.code.slice(3);
        document.querySelector('#toggleKey').innerHTML = "Change";
    } else if (e.code === keyCode) {
        if (isFlagging) {
            flagButton.innerHTML = "Flag";
            isFlagging = false;
        } else {
            flagButton.innerHTML = "Sweep";
            isFlagging = true;
        }
    }
})

document.querySelector('#pauseButton').addEventListener('click', () => {
    if (settingsInterface.style.display === "flex") {
        slideOutimation(settingsInterface);
    }
    gameStarted = false;
    resumeButton.style.display = "block";
    const newContent = `
        <div>Game paused.</div>
        <div>Flags placed correctly: ${correctFlags}</div>
        <div>New game?</div>
    `;
    document.querySelector('#playMessage').innerHTML = newContent;
    interface.style.display = "flex";

    slideInAnimation(interface);
})

document.querySelector('#eightGame').addEventListener('click', () => {
    boardSize = { width: 8, height: 8 };
    canvas.width = tileSize * boardSize.width;
    canvas.height = tileSize * boardSize.height;
    slideOutAnimation(interface);
    initBoard();
})

document.querySelector('#sixteenGame').addEventListener('click', () => {
    boardSize = { width: 16, height: 16 };
    canvas.width = tileSize * boardSize.width;
    canvas.height = tileSize * boardSize.height;
    slideOutAnimation(interface);
    initBoard();
})

document.querySelector('#thirtytwoGame').addEventListener('click', () => {
    boardSize = { width: 32, height: 16 };
    canvas.width = tileSize * boardSize.width;
    canvas.height = tileSize * boardSize.height;
    slideOutAnimation(interface);
    initBoard();
})

document.querySelector('settings-button').addEventListener('click', () => {
    if (interface.style.display !== "none") {
        slideOutAnimation(interface);
    }
    if (settingsInterface.style.display === "flex") {
        gameStarted = true;
        slideOutAnimation(settingsInterface);
    } else {
        gameStarted = false;
        settingsInterface.style.display = "flex";
        slideInAnimation(settingsInterface);
    }
})

document.querySelector('#toggleKey').addEventListener('click', () => {
    isToggle = true;
    document.querySelector('#toggleKey').innerHTML = "Listening";
})

document.querySelector('#simpleGrass').addEventListener('click', () => {
    if (isSimple.grass) {
        isSimple.grass = false;
    } else {
        isSimple.grass = true;
    }
    drawBoard();
})

document.querySelector('#simpleDirt').addEventListener('click', () => {
    if (isSimple.dirt) {
        isSimple.dirt = false;
    } else {
        isSimple.dirt = true;
    }
    drawBoard();
})

document.querySelector('#simpleFlag').addEventListener('click', () => {
    if (isSimple.flag) {
        isSimple.flag = false;
    } else {
        isSimple.flag = true;
    }
    drawBoard();
})

resumeButton.addEventListener('click', () => {
    resumeButton.style.display = "none";
    gameStarted = true;
    slideOutAnimation(interface);
})