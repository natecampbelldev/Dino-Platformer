import Player from "./Player.js";
import Platform from "./Platform.js";
import InputHandler from "./InputHandler.js";
import Camera from "./Camera.js";
import LevelGenerator from "./LevelGenerator.js";
import Background from "./Background.js";
import { getLeaderboard, saveScore, isHighScore } from "./Leaderboard.js";

const HIGH_SCORE_KEY = "dinoPlatformerHighScore";

export default class Game {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.input = new InputHandler();
    this.camera = new Camera(this);
    this.levelGenerator = new LevelGenerator(this);
    this.background = new Background(this);
    this.highScore = this.loadHighScore();
    this.leaderboard = getLeaderboard();

    this.STOMP_THRESHOLD = 20;
    this.PIT_THRESHOLD = 600;

    this.init();
  }

  loadHighScore() {
    const stored = localStorage.getItem(HIGH_SCORE_KEY);
    return stored ? parseInt(stored, 10) : 0;
  }

  saveHighScore() {
    if (this.score > this.highScore) {
      this.highScore = this.score;
      localStorage.setItem(HIGH_SCORE_KEY, this.highScore.toString());
    }
  }

  init() {
    this.score = 0;
    this.gameOver = false;
    this.gameStarted = false;
    this.showLeaderboard = false;
    this.playerName = "";
    this.newHighScore = false;
    this.playerRank = -1;

    this.player = new Player(this, 50, 300);
    this.platforms = [];
    this.enemies = [];
    this.fruits = [];

    this.levelGenerator.reset();
    this.platforms = [...this.levelGenerator.platforms];
    this.enemies = [...this.levelGenerator.enemies];
    this.fruits = [...this.levelGenerator.fruits];

    this.worldWidth = Infinity;
  }

  start() {
    this.gameStarted = true;
  }

  update(deltaTime) {
    if (this.gameOver && !this.showLeaderboard) {
      if (this.input.keys.includes("Enter")) {
        this.submitScore();
      }
      return;
    }

    if (this.showLeaderboard) {
      this.handleLeaderboardInput(deltaTime);
      return;
    }

    if (!this.gameStarted) {
      if (this.input.keys.includes("ArrowRight") || this.input.keys.includes("ArrowLeft")) {
        this.start();
      }
      return;
    }

    this.levelGenerator.generate(this.player.x);
    this.platforms = [...this.levelGenerator.platforms];
    this.enemies = [...this.levelGenerator.enemies];
    this.fruits = [...this.levelGenerator.fruits];
    this.levelGenerator.cleanup(this.player.x);

    this.player.update(this.input, this.platforms, deltaTime);

    this.enemies.forEach((enemy) => enemy.update(deltaTime));
    this.fruits.forEach((fruit) => fruit.update(deltaTime));

    this.checkEnemyCollisions();
    this.checkFruitCollisions();
    this.checkPitFall();

    this.camera.update(this.player);

    this.updateHUD();
  }

  handleLeaderboardInput(deltaTime) {
    if (this.playerRank !== -1) {
      if (this.input.keys.includes("Enter")) {
        this.init();
        this.input.keys = this.input.keys.filter(k => k !== "Enter");
      }
      return;
    }

    this.input.keys.forEach(key => {
      if (key === "Backspace") {
        this.playerName = this.playerName.slice(0, -1);
        this.input.keys = this.input.keys.filter(k => k !== "Backspace");
      } else if (key.length === 1 && this.playerName.length < 10) {
        this.playerName += key.toUpperCase();
        this.input.keys = this.input.keys.filter(k => k !== key);
      }
    });

    if (this.input.keys.includes("Enter") && this.playerName.length > 0) {
      const rank = saveScore(this.playerName, this.score);
      this.playerRank = rank;
      this.leaderboard = getLeaderboard();
      this.input.keys = this.input.keys.filter(k => k !== "Enter");
    }
  }

  submitScore() {
    this.saveHighScore();
    this.newHighScore = isHighScore(this.score);
    if (this.newHighScore) {
      this.showLeaderboard = true;
      this.playerName = "";
    } else {
      this.init();
    }
    this.input.keys = this.input.keys.filter(k => k !== "Enter");
  }

  checkPitFall() {
    if (this.player.y > this.PIT_THRESHOLD) {
      this.gameOver = true;
      this.saveHighScore();
    }
  }

  draw(ctx) {
    this.background.draw(ctx);

    ctx.save();
    ctx.translate(-this.camera.x, 0);

    this.platforms.forEach((p) => p.draw(ctx));
    this.fruits.forEach((f) => f.draw(ctx));
    this.enemies.forEach((e) => e.draw(ctx));
    this.player.draw(ctx);

    ctx.restore();

    this.drawHUD(ctx);
    this.drawStartScreen(ctx);
    this.drawGameOverScreen(ctx);
    this.drawLeaderboardScreen(ctx);
  }

  drawHUD(ctx) {
    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText(`Score: ${this.score}`, 20, 30);
    ctx.fillText(`High Score: ${this.highScore}`, 20, 55);

    ctx.fillStyle = "red";
    for (let i = 0; i < this.player.health; i++) {
      this.drawHeart(ctx, 20 + i * 25, 65, 10);
    }
  }

  drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
    ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size);
    ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
    ctx.fill();
  }

  drawStartScreen(ctx) {
    if (this.gameStarted || this.gameOver) return;

    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("DINO PLATFORMER", this.width / 2, this.height / 2 - 40);

    ctx.font = "20px Arial";
    ctx.fillText("Press Arrow Keys to Start", this.width / 2, this.height / 2 + 20);
    ctx.fillText("Arrow Keys to Move | Up to Jump", this.width / 2, this.height / 2 + 60);
    ctx.textAlign = "left";
  }

  drawGameOverScreen(ctx) {
    if (!this.gameOver || this.showLeaderboard) return;

    ctx.fillStyle = "rgba(0, 0, 0, 0.7)";
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = "white";
    ctx.font = "40px Arial";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", this.width / 2, this.height / 2 - 60);

    ctx.font = "24px Arial";
    ctx.fillText(`Score: ${this.score}`, this.width / 2, this.height / 2 - 10);

    if (this.score >= this.highScore) {
      ctx.fillStyle = "gold";
      ctx.fillText("NEW HIGH SCORE!", this.width / 2, this.height / 2 + 25);
    }

    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.fillText("Press Enter to Continue", this.width / 2, this.height / 2 + 70);
    ctx.textAlign = "left";
  }

  drawLeaderboardScreen(ctx) {
    if (!this.showLeaderboard) return;

    ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = "gold";
    ctx.font = "36px Arial";
    ctx.textAlign = "center";
    ctx.fillText("NEW HIGH SCORE!", this.width / 2, 60);

    if (this.playerRank === -1) {
      ctx.fillStyle = "white";
      ctx.font = "24px Arial";
      ctx.fillText(`Score: ${this.score}`, this.width / 2, 100);
      ctx.fillText("Enter your name:", this.width / 2, 150);

      ctx.fillStyle = "#90EE90";
      ctx.font = "28px Arial";
      ctx.fillText(this.playerName + (Math.floor(Date.now() / 500) % 2 ? "_" : ""), this.width / 2, 190);

      ctx.fillStyle = "#AAAAAA";
      ctx.font = "16px Arial";
      ctx.fillText("Press Enter to submit", this.width / 2, 230);
    } else {
      ctx.fillStyle = "white";
      ctx.font = "24px Arial";
      ctx.fillText(`You ranked #${this.playerRank + 1}!`, this.width / 2, 110);

      ctx.fillStyle = "white";
      ctx.font = "18px Arial";
      ctx.textAlign = "left";
      const startX = this.width / 2 - 100;
      let y = 160;
      
      ctx.fillText("RANK", startX, y);
      ctx.fillText("NAME", startX + 60, y);
      ctx.fillText("SCORE", startX + 180, y);
      
      ctx.fillStyle = "#444";
      ctx.fillRect(startX - 10, y + 5, 280, 2);

      y += 30;
      this.leaderboard.forEach((entry, i) => {
        y += 30;
        if (i === this.playerRank) {
          ctx.fillStyle = "gold";
        } else {
          ctx.fillStyle = "white";
        }
        ctx.fillText(`#${i + 1}`, startX, y);
        ctx.fillText(entry.name, startX + 60, y);
        ctx.fillText(entry.score.toString(), startX + 180, y);
      });

      ctx.fillStyle = "#AAAAAA";
      ctx.font = "16px Arial";
      ctx.textAlign = "center";
      ctx.fillText("Press Enter to Play Again", this.width / 2, this.height - 40);
      ctx.textAlign = "left";

      if (this.input.keys.includes("Enter")) {
        this.init();
        this.input.keys = this.input.keys.filter(k => k !== "Enter");
      }
    }
  }

  checkEnemyCollisions() {
    this.enemies.forEach((enemy) => {
      if (enemy.dead) return;

      if (this.player.intersects(enemy)) {
        if (
          this.player.velocityY > 0 &&
          this.player.y + this.player.height - enemy.y < this.STOMP_THRESHOLD
        ) {
          enemy.die();
          this.player.bounce();
          this.score += 200;
        } else {
          this.player.takeDamage();
        }
      }
    });
  }

  checkFruitCollisions() {
    this.fruits.forEach((fruit) => {
      if (fruit.collected) return;

      if (this.player.intersects(fruit)) {
        fruit.collect();
      }
    });
  }

  addScore(points) {
    this.score += points;
  }

  updateHUD() {
    document.getElementById("score").textContent = `Score: ${this.score}`;
  }
}
