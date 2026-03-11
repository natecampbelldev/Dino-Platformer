import Platform from "./Platform.js";

export default class TileMap {
  constructor(game) {
    this.game = game;
    this.tileSize = 50;

    // 0 = empty
    // 1 = solid ground
    this.map = [
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(0),
      Array(200).fill(1),
    ];

    this.map[5][10] = 1;
    this.map[5][11] = 1;
    this.map[5][12] = 1;

    this.map[8][15] = 0;
    this.map[8][16] = 0;

    this.map[5][20] = 1;
    this.map[5][21] = 1;

    this.map[5][31] = 1;
    this.map[5][32] = 1;
    this.map[4][34] = 1;
    this.map[4][35] = 1;
    this.map[8][32] = 0;
    this.map[8][33] = 0;
    this.map[8][34] = 0;
    this.map[8][35] = 0;
    this.map[8][36] = 0;

    this.map[7][64] = 1;
    this.map[7][65] = 1;
    this.map[7][66] = 1;
    this.map[7][67] = 1;
    this.map[6][65] = 1;
    this.map[6][66] = 1;
    this.map[6][67] = 1;
    this.map[5][66] = 1;
    this.map[5][67] = 1;
    this.map[4][67] = 1;

    this.map[5][100] = 1;
    this.map[5][101] = 1;
    this.map[8][103] = 0;
    this.map[8][104] = 0;
    this.map[8][105] = 0;
    this.map[8][106] = 0;
    this.map[4][105] = 1;
    this.map[5][107] = 1;

    this.platforms = [];
    this.generatePlatforms();
  }

  generatePlatforms() {
  this.platforms = [];

  for (let row = 0; row < this.map.length; row++) {
    let col = 0;

    while (col < this.map[row].length) {

      // If we find solid ground
      if (this.map[row][col] === 1) {

        const startCol = col;

        // Count consecutive 1s
        while (
          col < this.map[row].length &&
          this.map[row][col] === 1
        ) {
          col++;
        }

        const runLength = col - startCol;

        this.platforms.push(
          new Platform(
            startCol * this.tileSize,
            row * this.tileSize,
            runLength * this.tileSize,
            this.tileSize
          )
        );

      } else {
        col++;
      }
    }
  }
}
}
