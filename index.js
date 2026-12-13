const canvas = document.querySelector('canvas');
const c = canvas.getContext('2d');
const interface = document.querySelector('#gameInterface');

const tileSize = 50;
let boardSize = {
    width: 0,
    height: 0
}
canvas.width = boardSize.width;
canvas.height = boardSize.height;
let board = [];
let isFlagging = false;
let mines = 0;
let flags = 0;
let correctFlags = 0;
let clearedTiles = 0;
let dest;
let gameStarted = false;
let timer = {
    seconds: -1,
    minutes: 0
}

function setMine(x, y) {
    for (let i = Math.max(0, x - 1); i <= Math.min(boardSize.width - 1, x + 1); i++) {
        for (let j = Math.max(0, y - 1); j <= Math.min(boardSize.height - 1, y + 1); j++) {
            if (i === x && j === y) {
                board[i][j].isMine = true;
            } else if (board[i]?.[j]) {
                board[i][j].neighbours++;
            }
        }
    }
}

function initBoard() {
    mines = 0;
    flags = 0;
    clearedTiles = 0;
    correctFlags = 0;
    dest = 25 * (boardSize.height / 8);
    for (let i = 0; i < boardSize.width; i++) {
        board[i] = [];
        for (let j = 0; j < boardSize.height; j++) {
            board[i][j] = new Tile({
                x: i * tileSize,
                y: j * tileSize,
                tileX: Math.floor(Math.random() * 3),
                tileY: Math.floor(Math.random() * 3)
            });
        }
    }

    for (let i = 0; i < boardSize.width; i++) {
        for (let j = 0; j < boardSize.height; j++) {
            if (Math.random() < 0.2) {
                setMine(i, j);
                mines++;
            }
        }
    }

    document.querySelector('#mineCounter').innerHTML = mines;
    document.querySelector('#flagCounter').innerHTML = flags;
    drawBoard();

    gameStarted = true;
    timer = { seconds: -1, minutes: 0 };
}

function drawBoard() {
    for (let i = 0; i < boardSize.width; i++) {
        for (let j = 0; j < boardSize.height; j++) {
            board[i][j].draw();
        }
    }
}

function clearTiles(x, y) {
    board[x][y].state = TileState.cleared;
    board[x][y].draw();
    if (board[x][y].neighbours === 0) {
        for (let i = Math.max(0, x - 1); i <= Math.min(boardSize.width - 1, x + 1); i++) {
            for (let j = Math.max(0, y - 1); j <= Math.min(boardSize.height - 1, y + 1); j++) {
                if (board[i]?.[j].state !== TileState.cleared) {
                    clearTiles(i, j);
                }
            }
        }
    }
    clearedTiles++;
    if (clearedTiles === ((boardSize.width * boardSize.height) - mines)) {
        gameStarted = false;
        interface.style.display = "flex";
        const newContent = `
            <div>You win!</div>
            <div>Time taken: ${timer.minutes}:${timer.seconds}</div>
            <div>Play again?</div>
        `;
        document.querySelector('#playMessage').innerHTML = newContent;
        slideInAnimation(interface);
    }
}

function explode() {
    gameStarted = false;
    for (let i = 0; i < boardSize.width; i++) {
        for (let j = 0; j < boardSize.height; j++) {
            board[i][j].state = TileState.cleared;
            board[i][j].draw();
        }
    }
    gameOver();
}

function gameOver() {
    interface.style.display = "flex";
    const newContent = `
        <div>You lost.</div>
        <div>Flags placed correctly: ${correctFlags}</div>
        <div>Play again?</div>
    `;
    document.querySelector('#playMessage').innerHTML = newContent;
    slideInAnimation(interface);
}

function slideInAnimation(object) {
    TweenMax.set(object, { y: "-100%" });
    TweenMax.to(object, 1, { y: `${dest}%`, ease: "Power2.easeInOut" });
}

function slideOutAnimation(object) {
    TweenMax.set(object, { y: `${dest}%` });
    TweenMax.to(object, 1, { y: "-100%", ease: "Power2.easeInOut", onComplete: () => { object.style.display = "none" } });
}

setInterval(() => {
    if (gameStarted) {
        timer.seconds++;
        if (timer.seconds >= 60) {
            timer.minutes++;
            timer.seconds = 0;
        }
        if (timer.seconds < 10) {
            document.querySelector('#timerCounter').innerHTML = timer.minutes + ":0" + timer.seconds;
        } else {
            document.querySelector('#timerCounter').innerHTML = timer.minutes + ":" + timer.seconds;
        }
    } else if (interface.style.display === "none") {
        gameOver();
    }
}, 1000)