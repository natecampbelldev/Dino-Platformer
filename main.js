import Game from './Game.js';

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

canvas.width = 800;
canvas.height = 450;

const game = new Game(canvas.width, canvas.height);

let lastTime = 0;

function animate(timeStamp) {
    if (!lastTime) lastTime = timeStamp;
  const deltaTime = (timeStamp - lastTime) / 1000; // convert to seconds
  lastTime = timeStamp;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  game.update(deltaTime);
  game.draw(ctx);

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);