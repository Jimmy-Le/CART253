/**
 * Bunny and Blade
 * Jimmy Le
 *
 * Survive or be destroyed!
 *
 */

//#region Global Variables
// Canvas Size
let maxX = 1000;
let maxY = 1000;

// Images
let lives = 3;
let playerSprites = []; // Array of the different heart images
let skillIcons = []; // Array of skill icons
let controlIcons = []; // Array of control button icons (mouse, space, R)
let abilityCooldowns = [];
let knifeSprite = undefined;
let syringeSprite = undefined;
let badBunnySprite = undefined;

// Time
let timer = 999; // Time being kept track of
let startTime; // Initial time, used to subtract from the timer
let timeLimit = 999; // 120 seconds, the inital time to survive
let lastTriggerSecond = -1; // The time to keep track of so that the functions don't trigger multiple time within a single second

// Game States
let isGameOver = false; // The current Game State
let isWin = false; // Did the player win or lose
let maxBossLvl = 7;

// Attack Patterns
let lineAttacks = []; // Array of lines for the Line Attack
let ballAttacks = []; // Array of balls for the ball attack

//Line Attack Properties:
let baseLineSize = 2; // the base size of a line indicator
let growLineSize = 30; // The size that the lines grow to during the attack

// Other Game Parameters
let hpThresholdBonus = 0.25; // The amount of hp % that the player will get a bonus when healing

// Audio
let backgroundMusic = undefined;
let isMusicPlaying = false;

//#endregion

//#region UI Objects
// UI Header
let header = {
  x: maxX / 2,
  y: 50,
  width: maxX,
  height: 100,
  color: "#000000",
  borderColor: "#ffffff",
};

// UI Bottom of Screen
let bottomHeader = {
  x: maxX / 2,
  y: maxY - 75,
  width: maxX,
  height: 150,
  color: "#000000",
  borderColor: "#ffffff",
};

// Timer Text Box
let timerText = {
  x: maxX / 2,
  y: 64,
  size: 32,
  color: "#ffffff",
};

// GameState Text Box
let gameStateText = {
  x: maxX / 2,
  y: maxY / 2,
  size: 50,
  color: "#ffffff",
  win: "You Win!",
  lose: "You Lose!",
};

// Restart Button
let restart = {
  x: maxX / 2,
  y: maxY / 2 + 100,
  size: 32,
  height: 100,
  width: 300,
  text: "Play Again",
  color: "#FFFFFF",
};

// Ability Cooldown
let abilityCooldownTemplate = {
  x: 0,
  y: 0,
  size: 50,
  height: 50,
  width: 50,
  color: "#FFFFFF00",
  activeColor: "#FFFFFF00",
  inactiveColor: "#9b3946a6",
};
//#endregion

//#region Characters Object
// Player Object
let player = {
  pos: undefined, // Apparently we need to use vectors to easily snapshot the player's position
  h: 75,
  w: 45,
  size: 50,
  speed: 5,
  isInvincible: false, // Invincibility State
  atk: 5,
  lvl: 1,
  dmgBoost: 1.0,
  healBoost: 1.0,
  xDirection: 1,
  yDirection: 0,
  baseHP: 100,
  maxHP: 100,
  hp: 100,
  baseMP: 5,
  maxMP: 5,
  mp: 5,
  exp: 0,
  expToNextLevel: 20,
  hpPerLvl: 20,
  mpPerLvl: 1,
  expPerLvl: 20,
  damageTaken: 1,
  atkPerLvl: 2,
};

// Boss Object
let boss = {
  lvl: 1,
  baseHP: 100,
  maxHP: 100,
  hp: 100,
  atk: 10,
  atkPerLvl: 5,
  hpPerLvl: 100,
  attacks: [],
  hpThresholdHit: false,
  hpThreshold: 0.5,
  dmgBoost: 1,
  x: 0,
  y: 50,
};

//#endregion

//#region Character Spells

// The basic attack will automatically shoot projectiles towards the top of the screen (into the enemy)
let bulletTracker = []; // This will hold and cycle through the projectiles of the player
let currentBullet = 0;
let basicAttack = {
  base: 1,
  scaling: 0.5,
  cd: 0,
  cost: 0,
  x: 0, // We will spawn it in at the players position
  y: 0,
  h: 30,
  w: 30,
  speed: 4,
  interval: 500,
  enabled: false,
  maxInstance: 10,
  internalTime: 0,
  dirX: 0,
  dirY: -1,
};

// This will heal the player by a small amount when the mouse is pressed over them.
let basicHeal = {
  base: 5,
  scaling: 0.2,
  cd: 0,
  cost: 0,
  x: 0, // We will set it to be at the mouse cursor
  y: 0,
  h: 10,
  w: 10,
  speed: 0,
  interval: 250,
  enabled: true,
  maxInstance: -1,
  internalTime: 0,
  dirX: 0,
  dirY: 0,
};

// This ability will deploy a wall at the mouse position which will heal the player when they walk into it
let wallsDeployed = []; // Max 5 walls
let currentWall = 0;
let wallAbility = {
  base: 10,
  scaling: 2,
  cd: 1,
  cost: 2,
  x: 0, // This will be placed at the mouse position
  y: 0,
  h: 10,
  w: 30,
  speed: 0,
  interval: 500, // This is the internal cooldown of the wall, aka, if the player
  enabled: false,
  maxInstance: 5,
  internalTime: 0,
  dirX: 0,
  dirY: 0,
};

// This ability will send a projectile from one of the border of the screen. If it touches the player, heals them
let syringeTracker = []; // This will hold and cycle through the projectiles of the player
let currentSyringe = 0;
let syringeToss = {
  base: 20,
  scaling: 0.5,
  cd: 0.5,
  cost: 0,
  x: 0, // We will spawn it in at the x mouse position
  y: -100, // We will spawn from the headers (flip based on mouse scroll up or down)
  h: 30,
  w: 30,
  speed: 3,
  interval: 500,
  enabled: false,
  maxInstance: -1,
  internalTime: 0,
  dirX: 0,
  dirY: -1,
};

// This ability deploys a field that reduces the amount of damage received when the player is inside it
let barrierField = {
  base: 0.5, // Reduces the damage received by half
  scaling: 5, // Increase the height and width of the area
  cd: 3,
  cost: 5,
  x: 0, // We will spawn it at the player's position
  y: 0,
  h: 50,
  w: 50,
  size: 150,
  speed: 0,
  interval: 2000,
  enabled: false,
  maxInstance: 1,
  internalTime: 0,
  dirX: 0,
  dirY: 0,
};

// Array of all abilities (for easy looping)
let abilityList = [basicHeal, syringeToss, wallAbility, barrierField];

//#endregion

//#region Setup & Draw
/**
 * Create the canvas
 */
async function setup() {
  let canvas = createCanvas(maxX, maxY);

  // Set the starting time
  startTime = millis();

  // Set up the drawing modes
  rectMode(CENTER);
  imageMode(CENTER);
  textAlign(CENTER);

  // Set the font
  textFont("Silkscreen");

  // Setup the sprites
  let bunnyAnim = await loadImage("assets/images/Bunny_Anim.gif");
  let bunnyAnim2 = await loadImage("assets/images/Bunny_Anim_2.gif");

  knifeSprite = await loadImage("assets/images/Knife.gif");
  syringeSprite = await loadImage("assets/images/Projectile.gif");
  badBunnySprite = await loadImage("assets/images/Bad_Bunny_Anim.gif");

  let skillIcon1 = await loadImage("assets/images/Icon_Heal.png");
  let skillIcon2 = await loadImage("assets/images/Icon_Shoot.png");
  let skillIcon3 = await loadImage("assets/images/Icon_Wall.png");
  let skillIcon4 = await loadImage("assets/images/Icon_Barrier.png");
  let reloadIcon = await loadImage("assets/images/Icon_Reload.png");
  let leftMouseIcon = await loadImage("assets/images/Icon_Mouse_Left.png");
  let middleMouseIcon = await loadImage("assets/images/Icon_Mouse_Middle.png");
  let rightMouseIcon = await loadImage("assets/images/Icon_Mouse_Right.png");
  let spaceIcon = await loadImage("assets/images/Icon_Space.png");
  let rIcon = await loadImage("assets/images/Icon_R.png");

  // Store the sprites into arrays
  playerSprites.push(bunnyAnim);
  playerSprites.push(bunnyAnim2);
  currentSprite = playerSprites[0];

  // All the big skill icons
  skillIcons.push(skillIcon1);
  skillIcons.push(skillIcon2);
  skillIcons.push(skillIcon3);
  skillIcons.push(skillIcon4);
  skillIcons.push(reloadIcon);

  // All the control icons
  controlIcons.push(leftMouseIcon);
  controlIcons.push(middleMouseIcon);
  controlIcons.push(rightMouseIcon);
  controlIcons.push(spaceIcon);
  controlIcons.push(rIcon);

  // Add Cooldown "Icons"
  skillIcons.forEach((element, index) => {
    let newCooldown = { ...abilityCooldownTemplate };
    abilityCooldowns.push(newCooldown);
  });

  abilityCooldowns.push(abilityCooldownTemplate);

  // Initialize Player
  player.pos = createVector(maxX / 2, maxY / 2);

  // Setup the abilities
  setupAbilities();
  // Setup the attack patterns
  setupLines();
  setupBalls();

  // Setup music
  backgroundMusic = await loadSound("assets/sounds/gameSong.wav");
  backgroundMusic.amp(0.3);

  // Disable the rightclick
  canvas.elt.addEventListener("contextmenu", (e) => e.preventDefault());
}

/**
 * Draw and update the position of the player and coin
 */
function draw() {
  background(0);

  // If the time did not run out yet or the game is not over, reduce the game timer
  // Otherwise, the game is over and determine if the win condition is acheived by checking the amount of lives left
  if (timer >= 0 && !isGameOver) {
    timer = Math.floor(timeLimit - (millis() - startTime) / 1000);
  } else {
    timer = timeLimit; // reset the timer
    // isWin = player.hp > 0;
  }

  // Draw the player
  image(currentSprite, player.pos.x, player.pos.y, player.w, player.h);

  // Move the player
  movePlayer();

  // Initiate the line attack every 2 seconds while the game is not over, and make sure that it triggers once in that second
  if (!isGameOver && timer % 2 === 0 && lastTriggerSecond !== timer) {
    initiateLineAttack(); // Snapshot the players position and initialize the lines attributes
    lastTriggerSecond = timer; // Make sure that it only calls the function once during that second (instead of 60 times or # of frames)
  }

  // If the game is not over, draw the lines from the line attack
  if (!isGameOver) {
    if (boss.lvl >= 2) {
      drawLineAttack();
    }
    drawBallAttack();
    shootBasicAttack();
    moveSyringe();
    loadWalls();
    checkBarrier();
  }

  // Draw out the UI
  drawHeader();
  drawBoss();
}

//#endregion

// ---------------------------------------------- Player Functions -------------------------------------

//#region Player Actions
/***
 * This function handles the movement input for players
 */
function movePlayer() {
  // If the player presses up or down
  if (keyIsDown(UP_ARROW) || keyIsDown("w") || keyIsDown("W")) {
    // Include capital letters in case caps lock is on
    player.pos.y -= player.speed;
  } else if (keyIsDown(DOWN_ARROW) || keyIsDown("s") || keyIsDown("S")) {
    player.pos.y += player.speed;
  }

  // If the player presses left or right
  if (keyIsDown(LEFT_ARROW) || keyIsDown("a") || keyIsDown("A")) {
    player.pos.x -= player.speed;
  } else if (keyIsDown(RIGHT_ARROW) || keyIsDown("d") || keyIsDown("D")) {
    player.pos.x += player.speed;
  }

  // Constrain the player movements to inside the canvas and under the UI Header
  player.pos.x = constrain(player.pos.x, 0 + player.w / 2, maxX - player.w / 2); // Constrain the player to the canvas
  player.pos.y = constrain(
    player.pos.y,
    0 + player.h / 2 + header.height,
    maxY - player.h / 2 - bottomHeader.height,
  );
}

/***
 * This function makes the player lose a life (or more) and sets them in the invincible state for a set duration
 * While in the invicible state, the player changes color and won't take any damage for the duration
 * If the player's hp reaches 0 or below, they lose the game
 */
function takeDamage(damage = 1) {
  // If the player is not invincible, take damage
  if (!player.isInvincible) {
    player.isInvincible = true; // Set the player to invincible
    player.hp -= damage * player.damageTaken;

    currentSprite = playerSprites[1]; // Set the player sprite to the yellow heart

    // If the player runs out of lives, set the isGameOver flag to true and immediately return
    if (player.hp <= 0) {
      isGameOver = true;
      return;
    }

    // After a certain amount of time, the player will no longer be invincible and set its sprite back to the red heart
    setTimeout(() => {
      player.isInvincible = false;
      currentSprite = playerSprites[0];
    }, 1500);
  }
}

//#region Player Abilities

/***
 * This function will setup the abilities of the player
 */
function setupAbilities() {
  populateAbilityArray(syringeToss, syringeTracker);
  populateAbilityArray(wallAbility, wallsDeployed);
}

/***
 * This function will deal damage to the boss
 */
function dealDamage(attack) {
  let damage =
    (attack.base +
      (player.atk + player.atkPerLvl * player.lvl) * attack.scaling) *
    player.dmgBoost;
  boss.hp -= damage;

  if (!boss.hpThresholdHit && boss.hp / boss.maxHP <= boss.hpThreshold) {
    boss.hpThresholdHit = true;
    addExp(10 * boss.lvl);
  }

  if (boss.hp <= 0) {
    bossReward();
    levelUpBoss();
  }
}

function shootBasicAttack() {
  if (millis() - basicAttack.internalTime > basicAttack.interval) {
    let newBullet = { ...basicAttack, x: player.pos.x, y: player.pos.y };
    bulletTracker.push(newBullet);
    basicAttack.internalTime = millis();
  }
  for (let i = bulletTracker.length - 1; i >= 0; i--) {
    let bullet = bulletTracker[i];

    bullet.y += bullet.speed * bullet.dirY;

    image(knifeSprite, bullet.x, bullet.y, bullet.w, bullet.h);

    if (bullet.y < header.y) {
      dealDamage(bullet);
      bulletTracker.splice(i, 1);
    }
  }
}

function placeWall() {
  currentSelectedWall = wallsDeployed[currentWall];

  if (
    millis() - currentSelectedWall.internalTime >
      currentSelectedWall.interval &&
    player.mp >= currentSelectedWall.cost
  ) {
    currentSelectedWall.x = random(
      0 + currentSelectedWall.w,
      maxX - currentSelectedWall.w,
    );
    currentSelectedWall.y = random(
      header.y + header.height + currentSelectedWall.h + 100,
      bottomHeader.y - currentSelectedWall.h - 100,
    );
    currentSelectedWall.enabled = true;
    currentWall++;
    currentWall = (currentWall + wallsDeployed.length) % wallsDeployed.length;
    player.mp -= currentSelectedWall.cost;
    currentSelectedWall.internalTime = millis();
  }
}

function loadWalls() {
  wallsDeployed.forEach((wall) => {
    if (wall.enabled) {
      push();
      noFill();
      stroke("#00eeff");
      rect(wall.x, wall.y, wall.w, wall.h);
      pop();

      if (checkCollisionPlus(wall)) {
        healPlayer(wall);
        wall.enabled = false;
        player.mp += wall.cost;
      }
    }
  });
}

function shootSyringeAttack(direction) {
  if (millis() - syringeToss.internalTime > syringeToss.interval) {
    let newBullet = {
      ...syringeToss,
      x: mouseX,
      y: direction === -1 ? bottomHeader.height - syringeToss.h : maxY,
      dirY: -direction,
    };
    syringeTracker.push(newBullet);
    syringeToss.internalTime = millis();
  }
}

function moveSyringe() {
  for (let i = syringeTracker.length - 1; i >= 0; i--) {
    let bullet = syringeTracker[i];

    bullet.y += bullet.speed * bullet.dirY;

    image(syringeSprite, bullet.x, bullet.y, bullet.w, bullet.h);

    // Delete the bullet if it goes out of bounds
    if (bullet.y < header.y || bullet.y > maxY) {
      syringeTracker.splice(i, 1);
    }

    if (checkCollisionPlus(bullet)) {
      healPlayer(bullet);
      syringeTracker.splice(i, 1);
    }
  }
}

function useBasicHeal() {
  if (millis() - basicHeal.internalTime > basicHeal.interval) {
    healPlayer(basicHeal);
    basicHeal.internalTime = millis();
  }
}

function deployBarrier() {
  if (
    millis() - barrierField.internalTime > barrierField.interval &&
    player.mp >= barrierField.cost
  ) {
    if (!barrierField.enabled) {
      player.mp -= barrierField.cost;
    }
    // player.mp -= barrierField.cost;
    barrierField.x = player.pos.x;
    barrierField.y = player.pos.y;
    barrierField.enabled = true;

    barrierField.internalTime = millis();
  }
}

function checkBarrier() {
  if (barrierField.enabled) {
    push();
    fill("#ffff0048");
    stroke("#FFFF00");

    ellipse(
      barrierField.x,
      barrierField.y,
      barrierField.size +
        barrierField.scaling * (player.atk + player.atkPerLvl * player.lvl),
      barrierField.size +
        barrierField.scaling * (player.atk + player.atkPerLvl * player.lvl),
    );

    pop();
    player.damageTaken = checkCollisionPlus(barrierField)
      ? barrierField.base
      : 1;
  }
}

function lowHPBuffs() {
  let isLowHP = player.hp / player.maxHP <= hpThresholdBonus;
  player.dmgBoost = isLowHP ? 2 : 1;
  player.healBoost = isLowHP ? 2 : 1;
}

function healPlayer(ability) {
  let isLowHP = player.hp / player.maxHP <= hpThresholdBonus;

  if (isLowHP) {
    addExp(5);
  }

  // At lvl 3, overhealing will deal damage equals to half the healing received
  if (player.lvl >= 3 && player.hp >= player.maxHP) {
    dealDamage(ability);
  }

  player.hp +=
    (ability.base +
      (player.atk + player.atkPerLvl * player.lvl) * ability.scaling) *
    player.healBoost;

  player.hp = constrain(player.hp, 0, player.maxHP);
}

//#endregion

//#region Boss Attacks

function drawBoss() {
  boss.dmgBoost = boss.hpThresholdHit ? 1.5 : 1;
  image(badBunnySprite, player.pos.x, boss.y, 60, 100);
}

// ---------------------------------- Line Attack --------------------------------

/***
 * This function setups the lines and attacks into their respective attack array.
 */
function setupLines() {
  // Setup the line attack pattern
  let lineAmount = 10;

  // Create the amount of lines needed and set up its basic attributes
  for (let i = 0; i < lineAmount; i++) {
    let newLine = {
      x: -100,
      y: maxY / 2,
      color: "#FF0000",
      width: baseLineSize,
      height: maxY,
      attackColor: "#FFFFFF",
      target: player.pos.copy(),
      spawnTime: millis(),
      mode: 0,
    };

    lineAttacks.push(newLine); // Push each new line into the lineAttacks Array
  }
}

/***
 * This function snapshots the players current position and stores them in the lines.
 * It also randomly chooses to set the lines horizontally or vertically and sets the lines attributes appropriately
 */
function initiateLineAttack() {
  let currentSnapShot = player.pos.copy(); // Snapshot the player's position before spawning

  let randomMode = Math.floor(random(0, 2)); // Randomly choose to make the lines vertical or horizontal

  // Update the attributes of all the lines in the line attack
  for (const lineAttack of lineAttacks) {
    // Lock the attack to the player's static X coordinate at this exact moment
    lineAttack.target = currentSnapShot;

    // Reset properties to warning phase
    lineAttack.color = "#FF0000"; // Initial red color
    lineAttack.width = randomMode === 0 ? baseLineSize : maxX; // Set the size of the width based on if it is vertical or horizontal
    lineAttack.height = randomMode === 0 ? maxY : baseLineSize; // Set the size of the height based on if it is vertical or horizontal
    lineAttack.spawnTime = millis(); // Record when this attack started
    lineAttack.mode = randomMode; // Remember which mode it is set to (vertical / horizontal)
  }
}

/***
 * This function draws the lines from the lineAttacks on screen
 * After an initial line has been draw, after a certain period of time from its creation, it will activate, becoming bigger and deal damage to players on contact
 */
function drawLineAttack() {
  // Draw each line
  for (const lineAttack of lineAttacks) {
    let timeElapsed = millis() - lineAttack.spawnTime; // find the amount of time that has passed since the lines have been spawned in

    // If the lines are in mode 0 (vertical), make its x be at the player's snapshotted x position and y in the middle of the screen
    if (lineAttack.mode === 0) {
      lineAttack.x = lineAttack.target.x + random(-50, 50);
      lineAttack.y = maxY / 2;
    }
    // Otherwise, it is in mode 1 (horizontal), make its y be at the player's snapshotted y position and x in the middle of the screen
    else {
      lineAttack.x = maxX / 2;
      lineAttack.y = lineAttack.target.y + random(-50, 50);
    }

    // If the line is still young, keep it in red indicator mode (harmless)
    if (timeElapsed < 750) {
      push();
      fill(lineAttack.color);
      rect(lineAttack.x, lineAttack.y, lineAttack.width, lineAttack.height);
      pop();
    }
    // Otherwise, make it into attack mode, which changes its appearance and damages the player on collision
    else {
      push();
      lineAttack.color = lineAttack.attackColor;
      lineAttack.width = lineAttack.mode === 0 ? growLineSize : maxX;
      lineAttack.height = lineAttack.mode === 0 ? maxY : growLineSize;
      fill(lineAttack.color);
      rect(lineAttack.x, lineAttack.y, lineAttack.width, lineAttack.height);

      pop();

      triggerAttackCollision(lineAttack); // Check if there is a collision between a line and player
    }
  }
}

// ----------------------------------------- Ball Attacks ------------------------------
/***
 * This function sets up the amount of balls on the screen and intializes their original positions and attributes
 */
function setupBalls() {
  // Setup the ball attack pattern
  let ballAmount = 5;

  // Create the amount of balls needed and set up its basic attributes
  for (let i = 0; i < ballAmount; i++) {
    let newBall = {
      x: -100,
      y: maxY / 2,
      color: "#ffffff",
      width: 50,
      height: 50,
      target: player.pos.copy(),
      velocityX: 0, // The x direction it needs to go towards the target
      velocityY: 0, // The y direction it needs to go towards the target
      speed: random(3, 6),
    };

    ballAttacks.push(newBall); // Push each new ball into the ballAttacks Array
  }

  // Itinitalizes the velocity of the ball with the snapshotted player position
  for (const ballAttack of ballAttacks) {
    initiateBallAttack(ballAttack);
  }
}

/***
 * This function calculates the velocity of the ball needed to move towards the players snapshotted position
 * It also handles the respawn of the ball
 */
function initiateBallAttack(ballAttack) {
  let currentSnapShot = player.pos.copy(); // Snapshot the player's position before spawning

  ballAttack.target = currentSnapShot;
  ballAttack.x = random(ballAttack.width - 500, maxX - ballAttack.width + 500);
  ballAttack.y = random(
    ballAttack.height + header.height - 500,
    maxY - ballAttack.height + 500,
  );

  let direction = p5.Vector.sub(
    ballAttack.target,
    createVector(ballAttack.x, ballAttack.y),
  ).normalize(); // This apparently will find the x / y direction towards the player
  ballAttack.velocityX = direction.x;
  ballAttack.velocityY = direction.y;
}

/***
 * This function draws the balls from the ballAttacks on screen
 * once a ball goes off screen, it will reinitialize itself
 */
function drawBallAttack() {
  // Draw each line
  for (const ballAttack of ballAttacks) {
    // If the ball goes out of bounds, reinitialize it
    if (
      ballAttack.x < -200 ||
      ballAttack.x > maxX + 200 ||
      ballAttack.y < -200 + header.height ||
      ballAttack.y > maxY + 200
    ) {
      initiateBallAttack(ballAttack);
    }

    // Move the ball
    ballAttack.x += ballAttack.velocityX * ballAttack.speed;
    ballAttack.y += ballAttack.velocityY * ballAttack.speed;

    // Draw the ball
    push();
    fill(ballAttack.color);
    ellipse(ballAttack.x, ballAttack.y, ballAttack.width, ballAttack.height);
    pop();

    // Check for collisions
    triggerAttackCollision(ballAttack);
  }
}

//#endregion

//#region UI
// ---------------------------------------------- UI -----------------------------------

/***
 * This function will draw out the UI elements
 */
function drawHeader() {
  // Header
  push();
  fill(header.color);
  stroke(header.borderColor);
  rect(header.x, header.y, header.width, header.height);
  rect(bottomHeader.x, bottomHeader.y, bottomHeader.width, bottomHeader.height);
  pop();

  drawResources();
  drawIcons();

  push();
  fill("#ff000d");
  textSize(timerText.size);
  text("Lvl: " + int(boss.lvl), 70, 50);
  pop();

  // Boss HP Text
  push();
  fill(boss.hp / boss.maxHP <= boss.hpThreshold ? "#eeff00" : "#FFFFFF");
  textSize(timerText.size);
  text(
    "BOSS HP: " + int(boss.hp) + " / " + int(boss.maxHP),
    timerText.x,
    timerText.y,
  );
  pop();

  // Game State Text
  if (isGameOver) {
    // Game Over Text
    push();
    fill(gameStateText.color);
    textSize(gameStateText.size);
    text(
      isWin ? gameStateText.win : gameStateText.lose,
      gameStateText.x,
      gameStateText.y,
    ); // If the player won, display "You Win!" otherwise display "You Lose!"
    pop();

    // Restart Button Box
    push();
    stroke(restart.color);
    noFill();
    rect(restart.x, restart.y, restart.width, restart.height);
    pop();

    // Restart Button Text
    push();
    textSize(restart.size);
    fill(restart.color);
    text(restart.text, restart.x, restart.y);
    pop();
  }
}

function drawIcons() {
  skillIcons.forEach((element, index) => {
    image(element, maxX / 2 - 100 + 75 * index, maxY - 75, 50, 50);
  });
  controlIcons.forEach((element, index) => {
    image(element, maxX / 2 - 100 + 75 * index, maxY - 25, 50, 25);
  });

  abilityCooldowns.forEach((element, index) => {
    element.x = maxX / 2 - 100 + 75 * index;
    element.y = maxY - 75;

    if (index < abilityList.length) {
      element.color =
        millis() - abilityList[index].internalTime > abilityList[index].interval
          ? element.activeColor
          : element.inactiveColor;
    }

    push();
    fill(element.color);
    rect(element.x, element.y, element.size);

    pop();
  });

  // Label for skills
  abilityList.forEach((currentAbility, index) => {
    push();
    fill("#5353aa");
    text("MP: " + currentAbility.cost, maxX / 2 - 100 + 75 * index, maxY - 110);
    pop();

    if (currentAbility.maxInstance > 0) {
      push();
      fill("#ffffff");
      text(
        "Max: " + currentAbility.maxInstance,
        maxX / 2 - 100 + 75 * index,
        maxY - 125,
      );
      pop();
    }
  });
}

/***
 * This function will draw out the player's resources on screen
 */
function drawResources() {
  // Box
  push();
  fill("#000000");
  stroke("#ffffff");
  rect(145, maxY - 75, 250, 130);
  pop();

  // Labels
  push();
  fill(restart.color);
  textAlign(LEFT);
  textSize(20);
  text("HP: ", 30, maxY - 100);
  text("MP: ", 30, maxY - 70);
  text("EXP: ", 30, maxY - 40);
  pop();

  // Values
  push();
  if (player.hp / player.maxHP <= hpThresholdBonus) {
    fill("#ff50d3");
  } else {
    fill("#f03d3d");
  }
  textAlign(RIGHT);
  textSize(20);
  text(int(player.hp) + " / " + int(player.maxHP), 250, maxY - 100);

  if (player.mp === 0) {
    fill("#565064");
  } else {
    fill("#5353aa");
  }
  text(player.mp + " / " + player.maxMP, 250, maxY - 70);
  fill("#f5f573");
  text(int(player.exp) + " / " + int(player.expToNextLevel), 250, maxY - 40);
  pop();

  push();
  fill("#f5f573");
  textSize(timerText.size);
  text("Lvl: " + int(player.lvl), maxX - 100, maxY - 60);
  pop();
}

//#endregion

//#region Other Actions
/***
 * This function is one of the event handlers that is called when the mouse is pressed.
 * If the mouse is pressed and the mouse is over the reset or toggle button, do the appropriate action
 */
function mousePressed(event) {
  if (mouseButton.right) {
    placeWall();
  }

  if (
    mouseX >= player.pos.x &&
    mouseX <= player.pos.x + player.w &&
    mouseY >= player.pos.y &&
    mouseY <= player.pos.y + player.h &&
    !isGameOver
  ) {
    useBasicHeal();
  }
  // Reset the canvas by turning the background black
  if (
    mouseX >= restart.x - restart.width / 2 &&
    mouseX <= restart.x + restart.width / 2 &&
    mouseY >= restart.y - restart.height / 2 &&
    mouseY < restart.y + restart.height / 2 &&
    isGameOver
  ) {
    restartGame();
  }
}

function mouseWheel(event) {
  if (event.delta > 0) {
    shootSyringeAttack(-1);
  } else if (event.delta < 0) {
    shootSyringeAttack(1);
  }
}

function keyPressed() {
  if (key === "r" || key === "R") {
    reload();
  } else if (key === " ") {
    deployBarrier();
  }

  if (!isMusicPlaying && backgroundMusic) {
    userStartAudio();
    backgroundMusic.loop(); // Loops continuously until stopped
    backgroundMusic.start();
    isMusicPlaying = true;
  }
}

function reload() {
  wallsDeployed.forEach((wall) => {
    wall.enabled = false;
  });

  barrierField.enabled = false;

  player.mp = player.maxMP;
}

/***
 * This function will restart the game
 */
function restartGame() {
  // Reset Time
  timer = timeLimit;
  startTime = millis();
  lastTriggerSecond = -1;

  // Reset Game state
  isGameOver = false;

  // Reset Player stats
  resetPlayer();
  player.isInvincible = false;
  player.currentSprite = playerSprites[0];

  //Reset Boss
  boss.hp = boss.maxHP;

  // Reset ability
  bulletTracker = [];
  syringeTracker = [];

  reload();

  // Reset Game state
  isGameOver = false;
}
//#region Game Systems

function bossReward() {
  addExp(10 * boss.lvl);
}

function addExp(exp) {
  player.exp += exp;

  while (player.exp >= player.expToNextLevel) {
    levelUpPlayer();
  }
}

function levelUpBoss() {
  if (boss.lvl <= maxBossLvl) {
    boss.lvl++;
    boss.maxHP = boss.baseHP + boss.hpPerLvl * boss.lvl;
    boss.hp = boss.maxHP;
  } else {
    isGameOver = true;
    isWin = true;
  }
}

function levelUpPlayer() {
  player.lvl++;
  player.maxHP = player.baseHP + player.hpPerLvl * player.lvl;
  player.maxMP = player.baseMP + player.mpPerLvl * player.lvl;
  player.mp += player.mpPerLvl * player.lvl;
  player.expToNextLevel = player.expToNextLevel + player.expPerLvl * player.lvl;
}

function resetPlayer() {
  player.hp = player.maxHP;
  player.mp = player.maxMP;
}

//#endregion

//#region Helper Functions
/***
 * This function checks if an object (with a width and height) intersects with a player
 */
function checkCollision(object) {
  const nearestX = constrain(
    player.pos.x,
    object.x - object.width / 2,
    object.x + object.width / 2,
  ); // finds the side of the object that is closest to the player (left or right)
  const nearestY = constrain(
    player.pos.y,
    object.y - object.height / 2,
    object.y + object.height / 2,
  ); // finds the side of the object that is closest to the player (top or bottom)

  return (
    dist(player.pos.x, player.pos.y, nearestX, nearestY) <= player.size / 2
  ); // Returns whether the distance between the player and the closests points of the object is within the player's "body"
}

//#region Helper Functions
/***
 * This function checks if an object (with a width and height) intersects with a player
 * Yeah sometimes i use width and sometimes i use w. so this one is for w
 */
function checkCollisionPlus(object) {
  const nearestX = constrain(
    player.pos.x,
    object.x - object.w / 2,
    object.x + object.w / 2,
  ); // finds the side of the object that is closest to the player (left or right)
  const nearestY = constrain(
    player.pos.y,
    object.y - object.h / 2,
    object.y + object.h / 2,
  ); // finds the side of the object that is closest to the player (top or bottom)

  return (
    dist(player.pos.x, player.pos.y, nearestX, nearestY) <= player.size / 2
  ); // Returns whether the distance between the player and the closests points of the object is within the player's "body"
}

/***
 * This function deals damage to the player when an attack collides with them
 */
function triggerAttackCollision(attack) {
  if (checkCollision(attack)) {
    takeDamage((boss.atk + boss.atkPerLvl * boss.lvl) * boss.dmgBoost); // Take damage if the player is not invincible
  }
}

/***
 * This function will populate the arrays of the associated ability that will be reused later
 * REMEMBER IT IS INCLUSIVE TO THE MAX INSTANCE
 */
function populateAbilityArray(ability, abilityArray) {
  // Setup the array of premade instances that we will loop through later
  for (let i = 0; i <= ability.maxInstance; i++) {
    let newInstance = { ...ability };
    abilityArray.push(newInstance);
  }
}

//#endregion
