import Entity from './Entity.js';

export default class Enemy extends Entity {
  constructor(game, x, y, platform) {
    super(game, x, y, 40, 40);
    this.platform = platform;
    this.speed = 80;
    this.direction = Math.random() < 0.5 ? 1 : -1;

    this.velocityY = 0;
    this.gravity = 2000;

    this.dead = false;
  }

  update(deltaTime) {
    if (this.dead || !this.platform) return;

    this.x += this.speed * this.direction * deltaTime;

    if (this.x <= this.platform.x) {
      this.x = this.platform.x;
      this.direction = 1;
    } else if (this.x + this.width >= this.platform.x + this.platform.width) {
      this.x = this.platform.x + this.platform.width - this.width;
      this.direction = -1;
    }
  }

  die() {
    this.dead = true;
  }

  draw(ctx) {
    if (this.dead) return;

    const x = this.x;
    const y = this.y;
    const s = 5;

    ctx.fillStyle = "#2E8B57";
    ctx.fillRect(x + 2*s, y + s, 3*s, 2*s);

    ctx.fillRect(x + s, y + 2*s, s, 2*s);
    ctx.fillRect(x + 5*s, y + 2*s, s, 2*s);

    ctx.fillRect(x + s, y + 3*s, 5*s, 2*s);

    ctx.fillStyle = "#1a5233";
    ctx.fillRect(x + 2*s, y + 2*s, s, s);
    ctx.fillRect(x + 4*s, y + 2*s, s, s);

    ctx.fillStyle = "#8B0000";
    ctx.fillRect(x + (this.direction === 1 ? 5*s : 0), y + 1*s, s, s);

    ctx.fillStyle = "#2E8B57";
    ctx.fillRect(x + s, y + 5*s, s, s);
    ctx.fillRect(x + 5*s, y + 5*s, s, s);

    ctx.fillStyle = "#1a5233";
    ctx.fillRect(x + s, y + 6*s, s, s);
    ctx.fillRect(x + 5*s, y + 6*s, s, s);
  }
}
