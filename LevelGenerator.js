import Platform from "./Platform.js";
import Enemy from "./Enemy.js";
import Fruit from "./Fruit.js";

export default class LevelGenerator {
  constructor(game) {
    this.game = game;
    this.tileSize = 50;
    this.lastPlatformX = 0;
    this.lastPlatformY = 400;
    this.generationDistance = 2000;
    this.cleanupDistance = 500;

    this.platforms = [];
    this.enemies = [];
    this.fruits = [];

    this.difficulty = 1;
  }

  generate(playerX) {
    while (this.lastPlatformX < playerX + this.generationDistance) {
      this.generatePlatform();
      this.difficulty = 1 + Math.floor(playerX / 10000) * 0.5;
    }
  }

  generatePlatform() {
    const maxJumpDistance = 180;
    const minGap = 60;
    const gap = minGap + Math.random() * (maxJumpDistance - minGap);

    const minWidth = 2;
    const maxWidth = 5 + Math.floor(this.difficulty);
    const width = minWidth + Math.floor(Math.random() * (maxWidth - minWidth));

    const minY = 150;
    const maxY = 350;
    let y = this.lastPlatformY + (Math.random() - 0.5) * 100;
    y = Math.max(minY, Math.min(maxY, y));

    const x = this.lastPlatformX + gap;

    const platform = new Platform(
      x,
      y,
      width * this.tileSize,
      this.tileSize
    );
    this.platforms.push(platform);

    this.lastPlatformX = x + (width * this.tileSize);
    this.lastPlatformY = y;

    if (Math.random() < 0.3 + this.difficulty * 0.05) {
      this.addEnemy(platform);
    }

    if (Math.random() < 0.5) {
      this.addFruit(platform);
    }
  }

  addEnemy(platform) {
    const enemy = new Enemy(
      this.game,
      platform.x + platform.width / 2 - 25,
      platform.y - 50,
      platform
    );
    this.enemies.push(enemy);
  }

  addFruit(platform) {
    const rand = Math.random();
    let type = "normal";
    if (rand < 0.03) {
      type = "power";
    } else if (rand < 0.18) {
      type = "health";
    }
    
    const fruit = new Fruit(
      this.game,
      platform.x + Math.random() * (platform.width - 30),
      platform.y - 60 - Math.random() * 40,
      type
    );
    this.fruits.push(fruit);
  }

  cleanup(playerX) {
    this.platforms = this.platforms.filter(
      p => p.x + p.width > playerX - this.cleanupDistance
    );
    this.enemies = this.enemies.filter(
      e => e.x + e.width > playerX - this.cleanupDistance
    );
    this.fruits = this.fruits.filter(
      f => f.x + f.width > playerX - this.cleanupDistance
    );
  }

  reset() {
    this.platforms = [];
    this.enemies = [];
    this.fruits = [];
    this.lastPlatformX = 0;
    this.lastPlatformY = 400;
    this.difficulty = 1;

    const startPlatform = new Platform(0, 400, 250, 50);
    this.platforms.push(startPlatform);
    this.lastPlatformX = 250;
  }
}
