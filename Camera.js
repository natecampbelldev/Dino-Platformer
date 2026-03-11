export default class Camera {
  constructor(game) {
    this.game = game;
    this.x = 0;
  }

  update(player) {
    const centerX = player.x - this.game.width / 2 + player.width / 2;

    this.x = Math.max(0, centerX);

    if (this.game.worldWidth !== Infinity) {
      const maxCameraX = Math.max(0, this.game.worldWidth - this.game.width);
      this.x = Math.min(this.x, maxCameraX);
    }
  }
}