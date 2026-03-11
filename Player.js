import Entity from "./Entity.js";

export default class Player extends Entity {
  constructor(game, x, y) {
    super(game, x, y, 50, 80);

    // Movement
    this.velocityX = 0;
    this.velocityY = 0;

    this.speed = 300;
    this.maxSpeed = 300;
    this.acceleration = 2000;
    this.friction = 2500;

    // Gravity & Jump
    this.gravity = 2000;
    this.jumpForce = 800; // positive number now
    this.fallMultiplier = 2.2;
    this.lowJumpMultiplier = 3;

    this.onGround = false;

    // Health
    this.maxHealth = 3;
    this.health = 3;
    this.invincible = false;
    this.invincibleTimer = 0;

    // Coyote + Buffer
    this.coyoteTime = 0.1;
    this.coyoteTimer = 0;

    this.jumpBufferTime = 0.1;
    this.jumpBufferTimer = 0;
  }

  update(input, platforms, deltaTime) {
    // Clamp deltaTime (prevents tunneling on lag spikes)
    deltaTime = Math.min(deltaTime, 0.02);

    const previousX = this.x;
    const previousY = this.y;

    // ---------------------------
    // INPUT
    // ---------------------------
    if (input.keys.includes("ArrowUp")) {
      this.jumpBufferTimer = this.jumpBufferTime;
    }

    const movingRight = input.keys.includes("ArrowRight");
    const movingLeft = input.keys.includes("ArrowLeft");

    if (movingRight) {
      this.velocityX += this.acceleration * deltaTime;
    }

    if (movingLeft) {
      this.velocityX -= this.acceleration * deltaTime;
    }

    // Friction
    if (!movingRight && !movingLeft) {
      if (this.velocityX > 0) {
        this.velocityX -= this.friction * deltaTime;
        if (this.velocityX < 0) this.velocityX = 0;
      } else if (this.velocityX < 0) {
        this.velocityX += this.friction * deltaTime;
        if (this.velocityX > 0) this.velocityX = 0;
      }
    }

    // Clamp horizontal speed
    this.velocityX = Math.max(
      -this.maxSpeed,
      Math.min(this.velocityX, this.maxSpeed)
    );

    // ---------------------------
    // HORIZONTAL MOVE + RESOLVE
    // ---------------------------
    this.x += this.velocityX * deltaTime;

    for (let platform of platforms) {
      const overlap =
        this.x < platform.x + platform.width &&
        this.x + this.width > platform.x &&
        this.y < platform.y + platform.height &&
        this.y + this.height > platform.y;

      if (!overlap) continue;

      if (previousX + this.width <= platform.x) {
        this.x = platform.x - this.width;
        this.velocityX = 0;
      } else if (previousX >= platform.x + platform.width) {
        this.x = platform.x + platform.width;
        this.velocityX = 0;
      }
    }

    this.x = Math.max(0, Math.min(this.x, this.game.worldWidth - this.width));

    // ---------------------------
    // GRAVITY
    // ---------------------------
    this.velocityY += this.gravity * deltaTime;

    if (this.velocityY > 0) {
      this.velocityY +=
        this.gravity * (this.fallMultiplier - 1) * deltaTime;
    }

    if (
      this.velocityY < 0 &&
      !input.keys.includes("ArrowUp")
    ) {
      this.velocityY +=
        this.gravity * (this.lowJumpMultiplier - 1) * deltaTime;
    }

    // ---------------------------
    // VERTICAL MOVE
    // ---------------------------
    this.y += this.velocityY * deltaTime;
    this.onGround = false;

    for (let platform of platforms) {
      const overlapX =
        this.x < platform.x + platform.width &&
        this.x + this.width > platform.x;

      if (!overlapX) continue;

      const wasAbove =
        previousY + this.height <= platform.y;

      const isBelowNow =
        this.y + this.height >= platform.y;

      const wasBelow =
        previousY >= platform.y + platform.height;

      const isAboveNow =
        this.y <= platform.y + platform.height;

      // LANDING (crossing detection)
      if (wasAbove && isBelowNow) {
        this.y = platform.y - this.height;
        this.velocityY = 0;
        this.onGround = true;
      }

      // HEAD HIT
      else if (wasBelow && isAboveNow) {
        this.y = platform.y + platform.height;
        this.velocityY = 0;
      }
    }

    // ---------------------------
    // COYOTE TIMER
    // ---------------------------
    if (this.onGround) {
      this.coyoteTimer = this.coyoteTime;
    } else {
      this.coyoteTimer -= deltaTime;
      if (this.coyoteTimer < 0) this.coyoteTimer = 0;
    }

    // ---------------------------
    // JUMP EXECUTION
    // ---------------------------
    if (this.jumpBufferTimer > 0 && this.coyoteTimer > 0) {
      this.velocityY = -this.jumpForce;
      this.jumpBufferTimer = 0;
      this.coyoteTimer = 0;
      this.onGround = false;
    }

    // Reduce jump buffer
    if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer -= deltaTime;
      if (this.jumpBufferTimer < 0) this.jumpBufferTimer = 0;
    }

    // ---------------------------
    // INVINCIBILITY
    // ---------------------------
    if (this.invincible) {
      this.invincibleTimer -= deltaTime;
      if (this.invincibleTimer <= 0) {
        this.invincible = false;
      }
    }
  }

  bounce() {
    this.velocityY = -this.jumpForce / 1.5;
  }

  takeDamage() {
    if (this.invincible) return;

    this.health--;
    this.invincible = true;
    this.invincibleTimer = 1;

    if (this.health <= 0) {
      this.game.saveHighScore();
      this.game.gameOver = true;
    }
  }

  extendInvincibility() {
    this.invincible = true;
    this.invincibleTimer = 5;
  }

  draw(ctx) {
    const x = this.x;
    const y = this.y;
    const s = 6;

    ctx.save();
    if (this.invincible && Math.floor(Date.now() / 100) % 2 === 0) {
      ctx.globalAlpha = 0.5;
    }

    ctx.fillStyle = "#8B4513";
    ctx.fillRect(x + 2*s, y + 5*s, 3*s, 3*s);
    ctx.fillRect(x + s, y + 6*s, s, 3*s);
    ctx.fillRect(x + 6*s, y + 6*s, s, 3*s);

    ctx.fillStyle = "#654321";
    ctx.fillRect(x + s, y + 5*s, s, 5*s);
    ctx.fillRect(x + 6*s, y + 5*s, s, 5*s);

    ctx.fillStyle = "#FFE4C4";
    ctx.fillRect(x + s, y, 5*s, 4*s);

    ctx.fillStyle = "#8B4513";
    ctx.fillRect(x, y, s, 4*s);
    ctx.fillRect(x + 6*s, y, s, 4*s);
    ctx.fillRect(x + s, y - s, 5*s, s);

    ctx.fillStyle = "#3d2314";
    ctx.fillRect(x + 2*s, y + s, s, s);
    ctx.fillRect(x + 4*s, y + s, s, s);

    ctx.fillStyle = "#2d1810";
    ctx.fillRect(x + 3*s, y + 2*s, s, s);

    ctx.fillStyle = "#FFE4C4";
    ctx.fillRect(x + 2*s, y + 3*s, s, s);
    ctx.fillRect(x + 4*s, y + 3*s, s, s);

    ctx.fillStyle = "#8B4513";
    ctx.fillRect(x + 2*s, y + 8*s, 3*s, s);
    ctx.fillRect(x + 2*s, y + 9*s, s, 2*s);
    ctx.fillRect(x + 4*s, y + 9*s, s, 2*s);

    ctx.fillStyle = "#D2691E";
    ctx.fillRect(x + s, y + 10*s, 2*s, s);
    ctx.fillRect(x + 5*s, y + 10*s, 2*s, s);

    ctx.fillStyle = "#654321";
    ctx.fillRect(x + s, y + 11*s, s, s);
    ctx.fillRect(x + 6*s, y + 11*s, s, s);

    ctx.fillStyle = "#FFD700";
    ctx.fillRect(x + 2*s, y + 5*s, s, s);
    ctx.fillRect(x + 4*s, y + 5*s, s, s);

    ctx.restore();
  }
}