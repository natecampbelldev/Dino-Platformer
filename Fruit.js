import Entity from './Entity.js';

export default class Fruit extends Entity{
  constructor(game, x, y, type = "normal") {
    super(game, x, y, 30, 30);
    this.type = type;
    this.collected = false;

    this.baseY = y;
    this.bounceOffset = 0;
    this.bounceSpeed = 0.05;
  }

  update(deltaTime) {
    if (this.collected) return;

    this.bounceOffset += this.bounceSpeed * deltaTime;
    if (this.bounceOffset > Math.PI * 2) {
      this.bounceOffset -= Math.PI * 2;
    }
    this.y = this.baseY + Math.sin(this.bounceOffset) * 5;
  }

  collect() {
    this.collected = true;

    if (this.type === "normal") {
      this.game.addScore(100);
    }

    if (this.type === "power") {
      this.game.addScore(500);
      this.game.player.extendInvincibility();
    }

    if (this.type === "health") {
      this.game.addScore(50);
      const player = this.game.player;
      if (player.health < player.maxHealth) {
        player.health++;
      }
    }
  }

  draw(ctx) {
    if (this.collected) return;

    if (this.type === "health") {
      ctx.fillStyle = "#90EE90";
    } else if (this.type === "power") {
      ctx.fillStyle = "gold";
    } else {
      ctx.fillStyle = "red";
    }
    
    ctx.beginPath();
    ctx.arc(
      this.x + this.width / 2,
      this.y + this.height / 2,
      this.width / 2,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }
}