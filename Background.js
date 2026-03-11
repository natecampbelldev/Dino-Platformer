export default class Background {
  constructor(game) {
    this.game = game;
    this.tileSize = 50;
  }

  draw(ctx) {
    const camX = this.game.camera.x;
    
    this.drawSky(ctx);
    this.drawSun(ctx, camX);
    this.drawClouds(ctx, camX);
    this.drawVolcano(ctx, camX);
    this.drawMountains(ctx, camX);
    this.drawHills(ctx, camX);
    this.drawGround(ctx);
    this.drawPalmTrees(ctx, camX);
  }

  drawSky(ctx) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 450);
    gradient.addColorStop(0, "#ff9a56");
    gradient.addColorStop(0.5, "#ffbe76");
    gradient.addColorStop(1, "#ffeaa7");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, this.game.width, this.game.height);
  }

  drawSun(ctx, camX) {
    ctx.fillStyle = "#fff2cc";
    const sunX = 100 - camX * 0.02;
    const sunY = 80;
    
    ctx.beginPath();
    ctx.arc(sunX, sunY, 40, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ff9a56";
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + Date.now() / 2000;
      const x = sunX + Math.cos(angle) * 50;
      const y = sunY + Math.sin(angle) * 50;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawClouds(ctx, camX) {
    const spacing = 300;
    const startX = -camX * 0.1 - spacing;
    const endX = -camX * 0.1 + this.game.width + spacing;
    
    for (let x = startX; x < endX; x += spacing) {
      const y = 40 + Math.sin(x * 0.01) * 20;
      this.drawPixelCloud(ctx, x, y);
    }
  }

  drawPixelCloud(ctx, x, y) {
    ctx.fillStyle = "#ffffff";
    const cloudPattern = [
      [0,0,1,1,1,0,0],
      [0,1,1,1,1,1,0],
      [1,1,1,1,1,1,1],
      [1,1,1,1,1,1,1],
      [0,1,1,1,1,1,0],
    ];

    cloudPattern.forEach((row, ry) => {
      row.forEach((pixel, rx) => {
        if (pixel) {
          ctx.fillRect(x + rx * 6, y + ry * 6, 6, 6);
        }
      });
    });
  }

  drawVolcano(ctx, camX) {
    const spacing = 600;
    const startX = -camX * 0.05 - spacing;
    const endX = -camX * 0.05 + this.game.width + spacing;
    
    for (let x = startX; x < endX; x += spacing) {
      const height = 200 + Math.sin(x * 0.005) * 80;
      this.drawPixelVolcano(ctx, x, 450, height);
    }
  }

  drawPixelVolcano(ctx, x, groundY, height) {
    ctx.fillStyle = "#4a4a4a";
    ctx.beginPath();
    ctx.moveTo(x - 100, groundY);
    ctx.lineTo(x - 30, groundY - height);
    ctx.lineTo(x + 30, groundY - height);
    ctx.lineTo(x + 100, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#2d2d2d";
    ctx.beginPath();
    ctx.moveTo(x - 20, groundY - height);
    ctx.lineTo(x, groundY - height - 30);
    ctx.lineTo(x + 20, groundY - height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ff6b35";
    ctx.beginPath();
    ctx.moveTo(x - 10, groundY - height);
    ctx.lineTo(x, groundY - height - 25);
    ctx.lineTo(x + 10, groundY - height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#8b4513";
    for (let i = 0; i < 5; i++) {
      ctx.fillRect(x - 80 + i * 20, groundY - 10, 15, 10);
      ctx.fillRect(x - 70 + i * 20, groundY - 20, 10, 10);
    }
  }

  drawMountains(ctx, camX) {
    const spacing = 250;
    const startX = -camX * 0.03 - spacing;
    const endX = -camX * 0.03 + this.game.width + spacing;
    
    for (let x = startX; x < endX; x += spacing) {
      const height = 120 + Math.sin(x * 0.008) * 60;
      this.drawPixelMountain(ctx, x, 450, height);
    }
  }

  drawPixelMountain(ctx, x, groundY, height) {
    ctx.fillStyle = "#6b5b45";
    ctx.beginPath();
    ctx.moveTo(x - 60, groundY);
    ctx.lineTo(x, groundY - height);
    ctx.lineTo(x + 60, groundY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#8b7355";
    ctx.beginPath();
    ctx.moveTo(x - 30, groundY - height * 0.6);
    ctx.lineTo(x, groundY - height);
    ctx.lineTo(x + 30, groundY - height * 0.6);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#f5f5f5";
    ctx.beginPath();
    ctx.moveTo(x - 10, groundY - height);
    ctx.lineTo(x, groundY - height - 15);
    ctx.lineTo(x + 10, groundY - height);
    ctx.closePath();
    ctx.fill();
  }

  drawHills(ctx, camX) {
    const spacing = 80;
    const startX = -camX * 0.01 - spacing;
    const endX = -camX * 0.01 + this.game.width + spacing;
    
    for (let x = startX; x < endX; x += spacing) {
      const width = 40 + Math.sin(x * 0.02) * 20;
      
      ctx.fillStyle = "#5d8a3c";
      ctx.beginPath();
      ctx.ellipse(x, 450, width, 30, 0, Math.PI, 0);
      ctx.fill();
    }
  }

  drawGround(ctx) {
    ctx.fillStyle = "#8b5a2b";
    ctx.fillRect(0, 440, this.game.width, 10);
    
    ctx.fillStyle = "#6b4423";
    ctx.fillRect(0, 445, this.game.width, 5);
  }

  drawPalmTrees(ctx, camX) {
    const spacing = 150;
    const startX = -camX * 0.02 - spacing;
    const endX = -camX * 0.02 + this.game.width + spacing;
    
    for (let x = startX; x < endX; x += spacing) {
      const offsetY = Math.sin(x * 0.01) * 10;
      this.drawPalmTree(ctx, x, 420 + offsetY);
    }
  }

  drawPalmTree(ctx, x, y) {
    ctx.fillStyle = "#8b4513";
    ctx.fillRect(x + 8, y - 30, 8, 40);
    
    ctx.fillStyle = "#228b22";
    
    const leaves = [
      { angle: -60, length: 40 },
      { angle: -30, length: 50 },
      { angle: 0, length: 45 },
      { angle: 30, length: 50 },
      { angle: 60, length: 40 },
    ];

    leaves.forEach(leaf => {
      const rad = (leaf.angle * Math.PI) / 180;
      const endX = x + 12 + Math.cos(rad) * leaf.length;
      const endY = y - 30 + Math.sin(rad) * leaf.length * 0.5;
      
      ctx.beginPath();
      ctx.moveTo(x + 12, y - 30);
      ctx.quadraticCurveTo(
        x + 12 + Math.cos(rad) * leaf.length * 0.5,
        y - 30 + Math.sin(rad) * leaf.length * 0.3 - 10,
        endX,
        endY
      );
      ctx.lineWidth = 6;
      ctx.strokeStyle = "#228b22";
      ctx.stroke();
    });
  }
}
