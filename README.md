# Dino Platformer - Documentation

## Overview
An endless side-scrolling platformer built with vanilla JavaScript and HTML5 Canvas. The player controls a caveman navigating platforms, collecting fruit, and avoiding dinosaurs.

## How to Run
Open `index.html` in a modern web browser. No build step or server required.

## Controls
| Key | Action |
|-----|--------|
| Arrow Left/Right | Move |
| Arrow Up | Jump |
| Enter | Submit score / Restart |

## Gameplay

### Objective
- Survive as long as possible by jumping between platforms
- Collect fruit for points
- Stomp on dinosaurs to kill them (+200 pts)
- Avoid falling into pits or getting hit by dinosaurs

### Scoring
| Item | Points |
|------|--------|
| Red Fruit (Normal) | 100 |
| Green Fruit (Health) | 50 |
| Gold Fruit (Power) | 500 |
| Enemy Stomp | 200 |

### Health System
- Player starts with 3 health (displayed as hearts)
- Getting hit by an enemy removes 1 heart and grants brief invincibility
- Green fruits restore 1 health (up to max)
- Gold fruits grant 5 seconds of invincibility
- Game ends when health reaches 0 or player falls into a pit

### Game Over
- If player achieves a high score, they can enter their name
- Top 5 scores are saved to localStorage
- Press Enter to restart after game over

---

## Code Architecture

### File Structure
```
index.html       - Entry point, canvas setup
main.js          - Game loop, initialization
Game.js          - Main game logic, state management
Player.js        - Player physics, movement, rendering
Enemy.js         - Enemy AI, patrol behavior, rendering
Fruit.js         - Fruit types, collision, rendering
Platform.js      - Platform rendering
Camera.js        - Camera following player
LevelGenerator.js - Procedural level generation
Background.js    - Parallax background rendering
Leaderboard.js   - LocalStorage management
InputHandler.js  - Keyboard input
Entity.js        - Base class with collision detection
```

### Core Classes

#### Game.js
The main controller that manages:
- Game state (playing, game over, leaderboard)
- Score tracking
- Collision detection
- Rendering pipeline
- Camera, player, enemies, fruits, platforms

**Key methods:**
- `init()` - Reset game state
- `update(deltaTime)` - Game logic per frame
- `draw(ctx)` - Render everything
- `checkEnemyCollisions()` - Player vs enemy logic
- `checkFruitCollisions()` - Player vs fruit logic
- `checkPitFall()` - Detect if player fell

#### Player.js
Handles player physics including:
- Acceleration/friction-based movement
- Variable jump height (hold longer = jump higher)
- Coyote time (brief grace period after leaving platform)
- Jump buffering (queue jumps slightly before landing)
- Gravity with fall multiplier for snappy feel

**Physics constants:**
- `speed: 300` - Max horizontal speed
- `acceleration: 2000` - How fast player reaches max speed
- `friction: 2500` - How fast player stops
- `gravity: 2000` - Downward acceleration
- `jumpForce: 800` - Initial jump velocity

#### LevelGenerator.js
Generates endless platforms:
- Creates platforms with gaps jumpable by player (max ~180px)
- Spawns enemies and fruits on platforms
- Difficulty increases slightly over distance
- Removes off-screen objects to manage memory

#### Camera.js
Follows the player horizontally:
- Keeps player centered
- Clamps to 0 (no looking behind start)
- No vertical scrolling

#### Background.js
Parallax background with:
- Sunset gradient sky
- Animated sun with floating rays
- Repeating clouds, volcanoes, mountains
- Foreground palm trees
- All drawn procedurally using canvas shapes

#### Leaderboard.js
Simple localStorage wrapper:
- Stores top 5 scores
- Each entry: `{ name, score }`
- Functions: `getLeaderboard()`, `saveScore()`, `isHighScore()`

---

## Technical Details

### Game Loop
```javascript
function animate(timeStamp) {
  const deltaTime = (timeStamp - lastTime) / 1000;
  lastTime = timeStamp;
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  game.update(deltaTime);
  game.draw(ctx);
  
  requestAnimationFrame(animate);
}
```

### Delta Time
All physics use `deltaTime` (seconds since last frame) to ensure consistent behavior regardless of frame rate. Capped at 0.02s to prevent tunneling on lag spikes.

### Collision Detection
AABB (Axis-Aligned Bounding Box) collision:
```javascript
intersects(other) {
  return (
    this.x < other.x + other.width &&
    this.x + this.width > other.x &&
    this.y < other.y + other.height &&
    this.y + this.height > other.y
  );
}
```

### Platform Collision
Player collision with platforms is resolved separately for X and Y axes:
1. Move horizontally, check collision, resolve
2. Move vertically, check collision, resolve
This prevents getting stuck in corners.

---

## Customization

### Adjust Difficulty
In `LevelGenerator.js`:
- `maxJumpDistance` - Maximum gap between platforms
- `minGap` / `maxGap` - Gap range in pixels

### Adjust Player Physics
In `Player.js` constructor:
- `speed` / `acceleration` / `friction` - Movement feel
- `gravity` - How heavy the player feels
- `jumpForce` - Jump height
- `coyoteTime` - Grace period after leaving platform
- `jumpBufferTime` - How far before landing to queue jump

### Add New Fruit Types
1. Add type in `Fruit.js` constructor
2. Add rendering in `Fruit.draw()`
3. Add collection logic in `Fruit.collect()`
4. Add spawn chance in `LevelGenerator.addFruit()`

### Add New Enemies
1. Create new class extending Entity
2. Add spawning in `LevelGenerator`
3. Add collision logic in `Game.checkEnemyCollisions()`

---

## Browser Compatibility
Uses modern JavaScript (ES6 modules). Requires:
- ES6 Modules support
- Canvas API
- localStorage

Tested in Chrome, Firefox, Edge, Safari.
