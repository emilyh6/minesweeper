const TileState = {
    drawn: "drawn",
    flagged: "flagged",
    cleared: "cleared"
}

let isSimple = {
    grass: false,
    dirt: false,
    flag: false
};

const field = new Image();
field.src = "img/MineField.png";
this.uncoveredField = new Image();
this.uncoveredField.src = "img/MineFieldUncovered.png";
const flag = new Image();
flag.src = "img/flag.png";

class Tile {
    constructor({ x, y, tileX, tileY }) {
        this.x = x;
        this.y = y;
        this.isMine = false;
        this.state = TileState.drawn;
        this.neighbours = 0;
        this.tileX = tileX;
        this.tileY = tileY;
    }

    draw() {
        if (this.state === TileState.drawn) {
            this.drawDrawn();
        } if (this.state === TileState.flagged) {
            this.drawFlagged();
        } else if (this.state === TileState.cleared) {
            this.drawCleared();
        }
    }

    drawDrawn() {
        if (!isSimple.grass) {
            if (field.complete) {
                const tileWidth = field.width / 3;
                const tileHeight = field.height / 3;
                const randomTileX = tileWidth * this.tileX;
                const randomTileY = tileHeight * this.tileY;

                c.drawImage(
                    field,
                    randomTileX,
                    randomTileY,
                    tileWidth,
                    tileHeight,
                    this.x,
                    this.y,
                    tileSize,
                    tileSize
                );

            } else {
                field.onload = () => {
                    this.drawDrawn();
                }
            }
        } else {
            c.fillStyle = "#76ff7a";
            c.fillRect(this.x, this.y, tileSize, tileSize);
        }
        c.strokeStyle = "black";
        c.lineWidth = 2;
        c.strokeRect(this.x, this.y, tileSize, tileSize);
    }

    drawFlagged() {
        this.drawDrawn();
        if (!isSimple.flag) {
            c.drawImage(
                flag,
                this.x + tileSize / 3,
                this.y + tileSize / 4,
                tileSize / 2,
                tileSize / 2
            );
        } else {
            c.strokeStyle = "red";
            c.lineWidth = 2;
            c.beginPath();
            c.moveTo(this.x, this.y);
            c.lineTo(this.x + tileSize, this.y + tileSize);
            c.moveTo(this.x + tileSize, this.y);
            c.lineTo(this.x, this.y + tileSize);
            c.stroke();
        }
    }

    drawCleared() {
        if (!isSimple.dirt) {
            if (uncoveredField.complete) {
                const tileWidth = uncoveredField.width / 3;
                const tileHeight = uncoveredField.height / 3;
                const randomTileX = tileWidth * this.tileX;
                const randomTileY = tileHeight * this.tileY;

                c.drawImage(
                    uncoveredField,
                    randomTileX,
                    randomTileY,
                    tileWidth,
                    tileHeight,
                    this.x,
                    this.y,
                    tileSize,
                    tileSize
                );
            } else {
                uncoveredField.onload = () => {
                    this.drawCleared();
                }
            }
        } else {
            c.fillStyle = "#ffdead";
            c.fillRect(this.x, this.y, tileSize, tileSize);
        }
        c.strokeStyle = "black";
        c.lineWidth = 2;
        c.strokeRect(this.x, this.y, tileSize, tileSize);

        if (!(this.isMine) && this.neighbours > 0) {
            c.fillStyle = "black";
            c.font = "20px Arial";
            c.fillText(this.neighbours.toString(), this.x + (tileSize / 2), this.y + (tileSize / 2));
        } else if (this.isMine) {
            c.fillStyle = "red";
            c.beginPath();
            c.arc(this.x + tileSize / 2, this.y + tileSize / 2, tileSize / 4, 0, Math.PI * 2, false);
            c.fill();
        }
    }
}